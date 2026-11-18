/// <reference path="../pb_data/types.d.ts" />

/**
 * Public form submissions (the waitlist and the survey).
 *
 *  - Honeypot: the forms carry a hidden "website" input that people never see. A bot that fills
 *    it in gets a normal-looking success, and nothing is stored.
 *  - Emails are trimmed and lower-cased, so "Ann@Example.com " and "ann@example.com" are one person.
 *  - Waitlist: every accepted signup answers { ok: true }, new or repeat (a repeat stores no second
 *    row), so the form never tells anyone whether an address is already on the list.
 *
 * Superusers (the dashboard) skip all of this.
 */
onRecordCreateRequest((e) => {
  if (e.hasSuperuserAuth()) {
    return e.next();
  }

  const body = e.requestInfo().body || {};
  if (body.website) {
    return e.json(200, { ok: true });
  }

  const email = String(e.record.get("email") || "").trim().toLowerCase();
  e.record.set("email", email);

  if (e.collection.name === "subscribers") {
    try {
      e.app.findFirstRecordByData("subscribers", "email", email);
      return e.json(200, { ok: true }); // already on the list
    } catch (_) {
      // not found: a new subscriber
    }
    // save it ourselves and answer exactly like a duplicate, so the reply never reveals
    // whether an address was already on the list (validation errors still come back as 400)
    e.app.save(e.record);
    return e.json(200, { ok: true });
  }

  return e.next();
}, "subscribers", "survey_responses");
