/// <reference path="../pb_data/types.d.ts" />

/**
 * The survey used to be its own page (/survey/, then /survey/thanks.html). It's now a section of
 * the one page, so old links (emails, posts) land there.
 */
routerAdd("GET", "/survey", (e) => e.redirect(302, "/#survey"));
routerAdd("GET", "/survey/{path...}", (e) => e.redirect(302, "/#survey"));
