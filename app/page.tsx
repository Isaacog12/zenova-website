import { readFileSync } from "node:fs";
import { join } from "node:path";
import parse from "html-react-parser";
import SiteInteractions from "./site-interactions";
export default function HomePage() { const markup = readFileSync(join(process.cwd(), "content/site.html"), "utf8"); return <>{parse(markup)}<SiteInteractions /></>; }
