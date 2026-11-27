/// <reference path="../pb_data/types.d.ts" />

/**
 * The pages, CSS and JS: browsers check for a newer copy on every visit ("no-cache" means
 * "revalidate", not "don't store"; an unchanged file costs a 304). Without this, browsers guess
 * how long to keep a file from its age, and a deploy can show up as a new page with old JS.
 * Images and video keep the browser's default. The API is left alone.
 */
routerUse((e) => {
  const path = e.request.url.path;
  if (!path.startsWith("/api/") && !path.startsWith("/_/") && (path.endsWith("/") || /\.(html|css|js)$/.test(path))) {
    e.response.header().set("Cache-Control", "no-cache");
  }
  return e.next();
});
