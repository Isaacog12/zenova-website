import { siteMarkup } from "../content/site";
import parse from "html-react-parser";
import SiteInteractions from "./site-interactions";
export default function HomePage() { return <>{parse(siteMarkup)}<SiteInteractions /></>; }
