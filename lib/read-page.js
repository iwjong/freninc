import { readFile } from "node:fs/promises";
import path from "node:path";
import { emailDraftUrl, studioEmail } from "./inquiry";

const contentDir = path.join(process.cwd(), "content");

function readHtml(name) {
  return readFile(path.join(contentDir, `${name}.html`), "utf8");
}

function fillStudioLinks(html) {
  return html
    .replaceAll("{{studio-email-url}}", emailDraftUrl().replaceAll("&", "&amp;"))
    .replaceAll("{{studio-email}}", studioEmail);
}

export async function readSiteFrame() {
  const [header, footer, cookie] = await Promise.all([
    readHtml("header"),
    readHtml("footer"),
    readHtml("cookie"),
  ]);
  return { header: fillStudioLinks(header), footer: fillStudioLinks(footer + cookie) };
}

export async function readPage(name) {
  const [{ header, footer }, body] = await Promise.all([readSiteFrame(), readHtml(name)]);
  let content = body;
  for (const section of ["process-feature", "project-start"]) {
    const marker = `<!-- ${section} -->`;
    if (content.includes(marker)) content = content.replace(marker, await readHtml(section));
  }

  return `${header}<main id="main-content">${fillStudioLinks(content)}</main>${footer}`;
}
