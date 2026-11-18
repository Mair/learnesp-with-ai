/// <reference path="../pb_data/types.d.ts" />

/**
 * The site's database, in code (PocketBase v0.42).
 *
 *   subscribers        the waitlist: anyone may add an email; only superusers can read
 *   survey_responses   the course survey: anyone may add answers; only superusers can read
 *
 * Both tables are write-only for the public (createRule "" = anyone; list/view/update/delete
 * null = superusers only). pb_hooks/forms.pb.js adds the honeypot check and quiet duplicates;
 * the rate limits below stop floods.
 */
migrate((app) => {
  const subscribers = new Collection({
    type: "base",
    name: "subscribers",
    listRule: null,
    viewRule: null,
    createRule: "",
    updateRule: null,
    deleteRule: null,
    fields: [
      { type: "email", name: "email", required: true },
      // where the person signed up ("home", "survey", …): free text, short
      { type: "text", name: "source", max: 40 },
      { type: "autodate", name: "created", onCreate: true, onUpdate: false },
    ],
    indexes: ["CREATE UNIQUE INDEX idx_subscribers_email ON subscribers (email)"],
  });
  app.save(subscribers);

  const survey = new Collection({
    type: "base",
    name: "survey_responses",
    listRule: null,
    viewRule: null,
    createRule: "",
    updateRule: null,
    deleteRule: null,
    fields: [
      // the whole answer object the survey page builds (site/pb_public/survey/js/survey.js)
      { type: "json", name: "answers", required: true, maxSize: 20000 },
      { type: "text", name: "variant", max: 40 },
      // optional: only if the person wants a follow-up question
      { type: "email", name: "email" },
      { type: "autodate", name: "created", onCreate: true, onUpdate: false },
    ],
  });
  app.save(survey);

  const settings = app.settings();
  settings.meta.appName = "Learn ESP32 with AI";
  // a guest may sign up / send the survey at most 5 times a minute (per IP)
  settings.rateLimits.enabled = true;
  settings.rateLimits.rules = settings.rateLimits.rules.concat([
    { label: "subscribers:create", audience: "@guest", duration: 60, maxRequests: 5 },
    { label: "survey_responses:create", audience: "@guest", duration: 60, maxRequests: 5 },
  ]);
  app.save(settings);
}, (app) => {
  for (const name of ["survey_responses", "subscribers"]) {
    try {
      app.delete(app.findCollectionByNameOrId(name));
    } catch (_) {
      // already gone
    }
  }
});
