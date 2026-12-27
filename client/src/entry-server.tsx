import { renderToString } from "react-dom/server";
import { Router } from "wouter";
import App from "./App";
import { properties } from "./data/properties";
import { site } from "./data/site";
import { dataErrors, publishIssues } from "./lib/publishCheck";
import { imageNames } from "./lib/seo";

export { allRoutes, headHtml, robotsTxt, sitemapXml } from "./lib/seo";
export const render = (path: string) => renderToString(<Router ssrPath={path}><App /></Router>);
export const checkData = () => dataErrors(properties, imageNames);
export const checkPublish = () => publishIssues(site, properties);
