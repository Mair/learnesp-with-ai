// Talk to the Listmonk instance: upload the template, create/update a campaign as a draft,
// send a test, then start or schedule it. Campaigns are described in site/email/campaigns.json.
//
// Credentials: site/email/.env (not in git) or the environment:
//   LISTMONK_URL=https://lists.example.com
//   LISTMONK_USER=api-user          (Admin → Users → new API user)
//   LISTMONK_TOKEN=xxxxxxxx
//
// Usage: node site/email/tools/listmonk.mjs <command>
//   status                      check the connection; show lists, templates, campaigns
//   push-template               create or update the campaign template (matched by name)
//   push <campaign>             create or update the campaign as a draft (matched by name)
//   test <campaign> <email…>    send a test to these addresses (they must be subscribers in Listmonk)
//   start <campaign> --yes      SEND NOW to the campaign's lists
//   schedule <campaign> <ISO time> --yes   schedule it, e.g. 2026-11-26T09:00:00+02:00
// Nothing goes to subscribers without --yes. start/schedule first check every image loads.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const envFile = path.join(dir, '.env');
if (fs.existsSync(envFile)) {
  for (const line of fs.readFileSync(envFile, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}
const { LISTMONK_URL, LISTMONK_USER, LISTMONK_TOKEN } = process.env;
const cfg = JSON.parse(fs.readFileSync(path.join(dir, 'campaigns.json'), 'utf8'));
const [cmd, ...args] = process.argv.slice(2);
const yes = args.includes('--yes');
const pos = args.filter((a) => a !== '--yes');

function die(msg) { console.error('✗ ' + msg); process.exit(1); }
if (!cmd) die('command missing: status | push-template | push <c> | test <c> <email…> | start <c> --yes | schedule <c> <time> --yes');
if (!LISTMONK_URL || !LISTMONK_USER || !LISTMONK_TOKEN) die(`set LISTMONK_URL, LISTMONK_USER, LISTMONK_TOKEN (in ${envFile} or the environment)`);

async function api(method, p, body) {
  const res = await fetch(LISTMONK_URL.replace(/\/$/, '') + '/api' + p, {
    method,
    headers: { Authorization: `token ${LISTMONK_USER}:${LISTMONK_TOKEN}`, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let json; try { json = JSON.parse(text); } catch { json = { message: text.slice(0, 300) }; }
  if (!res.ok) die(`${method} ${p}: HTTP ${res.status} ${json.message || ''}`);
  return json.data;
}

const read = (f) => fs.readFileSync(path.join(dir, f), 'utf8');
const templates = () => api('GET', '/templates');
async function findCampaign(name) {
  const r = await api('GET', `/campaigns?per_page=all&no_body=true&query=${encodeURIComponent(name)}`);
  return (r.results || []).find((c) => c.name === name);
}
function campaignCfg(key) {
  const c = cfg.campaigns[key];
  if (!c) die(`no campaign "${key}" in campaigns.json (have: ${Object.keys(cfg.campaigns).join(', ')})`);
  return c;
}
async function templateId() {
  const t = (await templates()).find((x) => x.name === cfg.template.name);
  if (!t) die(`template "${cfg.template.name}" not in Listmonk yet: run push-template`);
  return t.id;
}
function payload(c, tplId) {
  if (!c.lists?.length) die('campaigns.json: "lists" is empty. Run status to see the list IDs');
  return {
    name: c.name, subject: c.subject, lists: c.lists, type: 'regular', content_type: 'html',
    body: read(c.file), altbody: c.altbody || null, template_id: tplId, messenger: 'email',
    tags: c.tags || [], ...(c.from_email ? { from_email: c.from_email } : {}),
  };
}
// every <img src> in the template and the body must load before anything is sent
async function checkImages(c) {
  const srcs = [...new Set([...(read(cfg.template.file) + read(c.file)).matchAll(/<img[^>]+src="([^"]+)"/g)].map((m) => m[1]))];
  let bad = 0;
  for (const s of srcs) {
    const r = await fetch(s, { method: 'HEAD' }).catch(() => null);
    const ok = r && r.ok && /^image\//.test(r.headers.get('content-type') || '');
    console.log(`  ${ok ? '✓' : '✗'} ${s}`);
    if (!ok) bad++;
  }
  if (bad) die(`${bad} image(s) don't load. Deploy the site first`);
}

switch (cmd) {
  case 'status': {
    const lists = await api('GET', '/lists?per_page=all');
    console.log(`Connected to ${LISTMONK_URL}\n\nLists (id · subscribers · name):`);
    for (const l of lists.results) console.log(`  ${l.id} · ${l.subscriber_count ?? '?'} · ${l.name} (${l.type}, ${l.optin})`);
    console.log('\nTemplates:');
    for (const t of await templates()) console.log(`  ${t.id} · ${t.name} (${t.type})${t.is_default ? ' default' : ''}`);
    const cs = await api('GET', '/campaigns?per_page=20&no_body=true&order_by=created_at&order=DESC');
    console.log('\nCampaigns (latest 20):');
    for (const c of cs.results) console.log(`  ${c.id} · ${c.status} · ${c.name} · sent ${c.sent}/${c.to_send}`);
    break;
  }
  case 'push-template': {
    const body = { name: cfg.template.name, type: 'campaign', body: read(cfg.template.file) };
    const t = (await templates()).find((x) => x.name === body.name);
    const r = t ? await api('PUT', `/templates/${t.id}`, body) : await api('POST', '/templates', body);
    const id = t ? t.id : (Array.isArray(r) ? r[0]?.id : r?.id);
    console.log(`✓ template "${body.name}" ${t ? 'updated' : 'created'} (id ${id})`);
    break;
  }
  case 'push': {
    const c = campaignCfg(pos[0]);
    const p = payload(c, await templateId());
    const existing = await findCampaign(c.name);
    if (existing && existing.status !== 'draft') die(`campaign "${c.name}" is ${existing.status}, not a draft; won't change it`);
    const r = existing ? await api('PUT', `/campaigns/${existing.id}`, p) : await api('POST', '/campaigns', p);
    console.log(`✓ campaign "${c.name}" ${existing ? 'updated' : 'created'} as draft (id ${r.id}), to lists ${c.lists.join(', ')}`);
    console.log(`  preview: ${LISTMONK_URL.replace(/\/$/, '')}/admin/campaigns/${r.id}`);
    break;
  }
  case 'test': {
    const c = campaignCfg(pos[0]);
    const emails = pos.slice(1);
    if (!emails.length) die('give one or more email addresses');
    const existing = await findCampaign(c.name);
    if (!existing) die('campaign not in Listmonk yet: run push first');
    await api('POST', `/campaigns/${existing.id}/test`, { ...payload(c, existing.template_id), subscribers: emails });
    console.log(`✓ test of "${c.name}" sent to ${emails.join(', ')}`);
    break;
  }
  case 'start':
  case 'schedule': {
    const c = campaignCfg(pos[0]);
    const existing = await findCampaign(c.name);
    if (!existing) die('campaign not in Listmonk yet: run push first');
    if (existing.status !== 'draft') die(`campaign is ${existing.status}, not a draft`);
    const sendAt = cmd === 'schedule' ? pos[1] : null;
    if (cmd === 'schedule' && !(sendAt && !isNaN(Date.parse(sendAt)))) die('give a time, e.g. 2026-11-26T09:00:00+02:00');
    console.log(`Campaign ${existing.id} "${c.name}" → lists ${existing.lists.map((l) => `${l.id} ${l.name}`).join(', ')}`);
    console.log('Checking images:');
    await checkImages(c);
    if (!yes) die(`not sent. Add --yes to ${cmd === 'start' ? 'send it NOW' : 'schedule it'} to these lists`);
    if (sendAt) await api('PUT', `/campaigns/${existing.id}`, { ...payload(c, existing.template_id), send_at: new Date(sendAt).toISOString() });
    await api('PUT', `/campaigns/${existing.id}/status`, { status: cmd === 'start' ? 'running' : 'scheduled' });
    console.log(cmd === 'start' ? '✓ sending now' : `✓ scheduled for ${new Date(sendAt).toString()}`);
    break;
  }
  default: die(`unknown command "${cmd}"`);
}
