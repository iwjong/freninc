import SitePage from "../../components/site-page";
import { readPage } from "../../lib/read-page";
import { pageMetadata } from "../../lib/site";
import "./about.css";

export const metadata = pageMetadata({
  path: "/about",
  title: "About our experience design studio | FREN Inc.",
  description: "Meet the team behind FREN, a Savannah, Georgia design studio working across spatial design, illustration and interactive media.",
});

export default async function Page() {
  return <SitePage html={await readPage("about")} />;
}
