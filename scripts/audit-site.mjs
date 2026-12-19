const BASE = (process.env.AUDIT_BASE ?? "http://localhost:3000").replace(/\/+$/, "");
const EXPECT = (process.env.AUDIT_EXPECT_ORIGIN ?? "https://trazox.in").replace(/\/+$/, "");
const CONCURRENCY = 8;

const failures = [];
const warnings = [];
const fail = (where, message) => failures.push(`${where}: ${message}`);
const warn = (where, message) => warnings.push(`${where}: ${message}`);

async function request(path) {
  try {
    const res = await fetch(BASE + path, { redirect: "manual" });
    const type = res.headers.get("content-type") ?? "";
    let html = "";
    if (res.status === 200 && type.includes("text/html")) html = await res.text();
    else await res.arrayBuffer();
    return { status: res.status, html, location: res.headers.get("location") };
  } catch (error) {
    return { status: 0, html: "", location: null, error: String(error) };
  }
}

async function pool(items, worker) {
  const queue = [...items];
  await Promise.all(
    Array.from({ length: CONCURRENCY }, async () => {
      while (queue.length > 0) await worker(queue.shift());
    }),
  );
}

const tagsOf = (html, name) => html.match(new RegExp(`<${name}\\s[^>]*>`, "g")) ?? [];
const attr = (tag, name) => {
  const match = tag.match(new RegExp(`\\s${name}="([^"]*)"`));
  return match ? match[1] : null;
};
function metaContent(html, key, value) {
  for (const tag of tagsOf(html, "meta")) {
    if (attr(tag, key) === value) return attr(tag, "content");
  }
  return null;
}
function canonicalOf(html) {
  for (const tag of tagsOf(html, "link")) {
    if (attr(tag, "rel") === "canonical") return attr(tag, "href");
  }
  return null;
}
const trimSlash = (value) => value.replace(/\/+$/, "");

console.log(`Auditing ${BASE} (expecting canonical origin ${EXPECT})\n`);

// 1. Sitemap
const sitemap = await request("/sitemap.xml");
if (sitemap.status !== 200) {
  console.error(`Cannot read /sitemap.xml (status ${sitemap.status}). Is the server running?`);
  process.exit(1);
}
const sitemapXml = await (await fetch(BASE + "/sitemap.xml")).text();
const locs = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
const pages = [];
for (const loc of locs) {
  const url = new URL(loc);
  if (trimSlash(url.origin) !== EXPECT) {
    fail("sitemap", `${loc} does not start with ${EXPECT}. Set NEXT_PUBLIC_SITE_URL correctly.`);
  }
  pages.push(url.pathname);
}
if (new Set(pages).size !== pages.length) fail("sitemap", "contains duplicate URLs");
if (pages.includes("/search")) fail("sitemap", "must not contain /search");

// 2. robots.txt
const robots = await (await fetch(BASE + "/robots.txt")).text();
if (!robots.includes(`Sitemap: ${EXPECT}/sitemap.xml`)) {
  warn("robots.txt", `no "Sitemap: ${EXPECT}/sitemap.xml" line (expected on the production site)`);
}
if (/Disallow:\s*\/\s*$/m.test(robots)) {
  warn("robots.txt", "blocks the whole site (correct for previews, wrong for production)");
}

// 3. Pages in the sitemap
const internalLinks = new Set();
let externalLinks = 0;

await pool(pages, async (path) => {
  const { status, html } = await request(path);
  if (status !== 200) return fail(path, `status ${status}`);

  if (!/<html[^>]*\slang="en/.test(html)) fail(path, 'missing <html lang="en...">');

  const h1Count = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1Count !== 1) fail(path, `expected exactly 1 <h1>, found ${h1Count}`);

  const title = (html.match(/<title>([^<]*)<\/title>/) ?? [])[1];
  if (!title?.trim()) fail(path, "missing <title>");
  else if (title.length > 70) warn(path, `title is ${title.length} characters (long)`);

  const description = metaContent(html, "name", "description");
  if (!description) fail(path, "missing meta description");
  else if (description.length < 40 || description.length > 175) {
    warn(path, `meta description is ${description.length} characters`);
  }

  const canonical = canonicalOf(html);
  const expected = trimSlash(`${EXPECT}${path}`);
  if (!canonical) fail(path, "missing canonical link");
  else if (trimSlash(canonical) !== expected) {
    fail(path, `canonical is ${canonical}, expected ${expected}`);
  }

  if (!metaContent(html, "property", "og:image")) fail(path, "missing og:image");
  if (!metaContent(html, "property", "og:title")) warn(path, "missing og:title");

  const robotsMeta = metaContent(html, "name", "robots");
  if (robotsMeta && /noindex/i.test(robotsMeta)) fail(path, "is in the sitemap but is noindex");

  for (const tag of tagsOf(html, "img")) {
    if (attr(tag, "alt") === null) fail(path, "an <img> has no alt attribute");
  }

  for (const tag of tagsOf(html, "a")) {
    const href = attr(tag, "href");
    if (!href) continue;
    if (href.startsWith("#")) {
      const id = href.slice(1);
      if (id && !html.includes(`id="${id}"`)) fail(path, `anchor ${href} has no matching id`);
    } else if (href.startsWith("/") && !href.startsWith("//")) {
      internalLinks.add(href.split("#")[0].split("?")[0] || "/");
    } else if (/^https?:/i.test(href)) {
      externalLinks++;
    }
  }
});

// 4. Internal links that are not themselves in the sitemap
const known = new Set(pages);
const toCheck = [...internalLinks].filter((path) => !known.has(path));
await pool(toCheck, async (path) => {
  const { status, location } = await request(path);
  if (status >= 300 && status < 400) warn(path, `linked page redirects (${status}) to ${location}`);
  else if (status !== 200) fail(path, `linked page returned ${status}`);
});

// 5. A missing page must be a real 404
const missing = await request("/this-page-does-not-exist-xyz");
if (missing.status !== 404) fail("/this-page-does-not-exist-xyz", `expected 404, got ${missing.status}`);

// Report
const groups = new Map();
for (const path of pages) {
  const parts = path.split("/").filter(Boolean);
  const key = `${parts[0] ?? "home"} (depth ${parts.length})`;
  groups.set(key, (groups.get(key) ?? 0) + 1);
}
console.log(`Pages in sitemap: ${pages.length}`);
for (const [key, count] of [...groups.entries()].sort()) console.log(`  ${key}: ${count}`);
console.log(`Extra internal links checked: ${toCheck.length}`);
console.log(`External links found (not checked): ${externalLinks}\n`);

if (warnings.length > 0) {
  console.log(`WARNINGS (${warnings.length})`);
  for (const message of warnings.slice(0, 40)) console.log(`  - ${message}`);
  if (warnings.length > 40) console.log(`  ... and ${warnings.length - 40} more`);
  console.log("");
}
if (failures.length > 0) {
  console.log(`FAILED (${failures.length})`);
  for (const message of failures.slice(0, 60)) console.log(`  - ${message}`);
  if (failures.length > 60) console.log(`  ... and ${failures.length - 60} more`);
  process.exit(1);
}
console.log("PASSED: no failures.");