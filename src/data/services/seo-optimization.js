import { c, f, p } from "./helpers.js";

export default {
  slug: "seo-optimization",
  title: "SEO Optimization",
  category: "build",
  short_description:
    "We optimize your website so the right customers find you on Google and grow your organic traffic.",
  chips: ["Keyword strategy", "On-page SEO", "Local visibility"],
  footer_line: "Stronger discoverability and more qualified organic traffic.",
  icon_key: "search",
  hero: {
    heading: "Get found by customers who are already searching",
    text: "We improve your website's visibility on Google so people looking for your products and services find you first.",
  },
  overview: [
    c("Research", "We find the words your customers actually search for."),
    c("Optimisation", "We improve your pages, structure and speed so search engines understand them."),
    c("Reporting", "Clear updates on rankings, traffic and what to do next."),
  ],
  problems: [
    c("Customers can't find you", "If you don't appear on Google, competitors get the enquiries."),
    c("Traffic that doesn't convert", "Visitors who don't match your offer never become customers."),
    c("No local presence", "Nearby customers can't see your business in local results."),
    c("No idea what is working", "Without tracking, SEO is guesswork."),
  ],
  features: [
    c("Keyword research", "Targets chosen by search demand and buyer intent."),
    c("On-page optimisation", "Titles, headings, content and internal links improved page by page."),
    c("Technical SEO", "Speed, mobile use, indexing and site structure checked and fixed."),
    c("Local SEO", "Google Business Profile and local listings set up properly."),
    c("Content guidance", "Topics and page ideas that attract the right visitors."),
    c("Monthly reports", "Plain-language reports on progress and next steps."),
  ],
  tools: ["Google Search Console", "Google Analytics", "Google Business Profile", "Ahrefs", "Semrush", "PageSpeed Insights"],
  plans: [
    p("Starter", "Basic optimisation for a small website.", ["Website audit", "Keyword research", "On-page fixes for key pages", "Monthly report"]),
    p("Growth", "Ongoing SEO for steady growth.", ["Everything in Starter", "Technical SEO", "Local SEO", "Content recommendations", "Priority support"], true),
    p("Custom", "SEO for larger websites.", ["Multi-location SEO", "Ecommerce SEO", "Dedicated strategy", "Custom reporting"]),
  ],
  industries: ["Retail", "Education", "Healthcare", "Travel", "Real estate", "Professional services"],
  faqs: [
    f("How long does SEO take to work?", "Most websites see early movement in two to three months, with stronger results over six months or more."),
    f("Can you guarantee first place on Google?", "No honest agency can. We focus on steady, measurable improvement in visibility and traffic."),
    f("Do I need a new website for SEO?", "Not always. We start with an audit and tell you what can be improved on your current site."),
    f("Do you work on local search?", "Yes. We set up and improve your Google Business Profile and local listings."),
  ],
};