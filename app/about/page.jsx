import SitePage from "../../components/site-page";
import { readPage } from "../../lib/read-page";
import "./about.css";

export const metadata = {
  title: "About the Studio | FREN Inc.",
  description: "Meet FREN, a Georgia experience design agency working across exhibitions, public spaces and interactive media. Discover the four principles that guide our work.",
  alternates: { canonical: "/about" },
};

export default async function Page() {
  return <SitePage html={await readPage("about")} />;
}
