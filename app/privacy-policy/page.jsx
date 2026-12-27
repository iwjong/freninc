import SitePage from "../../components/site-page";
import { readPage } from "../../lib/read-page";
import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata({
  path: "/privacy-policy",
  title: "Privacy policy | FREN Inc.",
  description: "How FREN handles website information, project inquiries and privacy requests.",
});

export default async function Page() {
  return <SitePage html={await readPage("privacy-policy")} />;
}
