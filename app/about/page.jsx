import SitePage from "../../components/site-page";
import { readPage } from "../../lib/read-page";
import "./about.css";

export const metadata = {
  title: "About | FREN Inc.",
  description: "Meet FREN, an experience design agency in Savannah, Georgia, working across spatial design, illustration and interactive media.",
  alternates: { canonical: "/about" },
};

export default async function Page() {
  return <SitePage html={await readPage("about")} />;
}
