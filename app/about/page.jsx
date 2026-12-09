import SitePage from "../../components/site-page";
import { readPage } from "../../lib/read-page";
import "./about.css";

export const metadata = {
  title: "About the Studio | FREN Inc.",
  description: "FREN is a local design agency in Savannah, Georgia. Our team designs exhibitions, wayfinding, public art and interactive media.",
  alternates: { canonical: "/about" },
};

export default async function Page() {
  return <SitePage html={await readPage("about")} />;
}
