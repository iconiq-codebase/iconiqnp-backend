import { c, f, p } from "./helpers.js";

export default {
  slug: "paid-ads-management",
  title: "Paid Ads Management",
  category: "grow",
  short_description:
    "We run targeted Google and Facebook ad campaigns that bring the right customers to your business quickly.",
  chips: ["Google Ads", "Meta campaigns", "Retargeting"],
  footer_line: "Focused campaigns that reach high-intent customers faster.",
  icon_key: "target",
  hero: {
    heading: "Ads that reach the right people at the right time",
    text: "We plan, launch and manage Google and Meta ads that bring in enquiries, and we keep adjusting them to improve results.",
  },
  overview: [
    c("Setup", "Campaigns, audiences, tracking and ad creative prepared properly."),
    c("Management", "We watch performance and adjust budgets, audiences and messages."),
    c("Reporting", "Simple reports showing spend, leads and cost per result."),
  ],
  problems: [
    c("Ad money is wasted", "Poorly targeted ads spend your budget on the wrong people."),
    c("Clicks without enquiries", "Traffic is not useful unless it turns into leads or sales."),
    c("No tracking", "Without proper tracking you can't tell which ads work."),
    c("Ads need constant attention", "Campaigns that are not reviewed regularly lose performance."),
  ],
  features: [
    c("Google Search ads", "Reach people actively searching for what you offer."),
    c("Meta ads", "Reach the right audience on Facebook and Instagram."),
    c("Retargeting", "Bring back visitors who didn't enquire the first time."),
    c("Audience targeting", "Location, interests and behaviour chosen with care."),
    c("Conversion tracking", "Calls, forms and purchases measured accurately."),
    c("Budget control", "Spend watched and adjusted toward what works."),
  ],
  tools: ["Google Ads", "Meta Ads Manager", "Google Analytics", "Google Tag Manager", "Meta Pixel", "Looker Studio"],
  plans: [
    p("Starter", "One ad platform for a small budget.", ["Campaign setup", "One platform", "Conversion tracking", "Monthly report"]),
    p("Growth", "Both Google and Meta, actively managed.", ["Everything in Starter", "Google and Meta campaigns", "Retargeting", "Ongoing optimisation", "Priority support"], true),
    p("Custom", "Large budgets and several campaigns.", ["Multiple campaigns", "Creative testing", "Dedicated manager", "Custom reporting"]),
  ],
  industries: ["Retail", "Education", "Travel", "Hospitality", "Real estate", "Services"],
  faqs: [
    f("What ad budget do I need?", "You can start small. We recommend a budget after learning your goals and how competitive your market is."),
    f("Is the ad spend included in your fee?", "No. Ad spend is paid to the platform. Our fee covers setup and management."),
    f("How quickly do ads start working?", "Ads can bring traffic within days, and results improve as we test and adjust."),
    f("Which platform is better, Google or Meta?", "Google reaches people searching now, and Meta builds awareness. Many businesses use both."),
  ],
};