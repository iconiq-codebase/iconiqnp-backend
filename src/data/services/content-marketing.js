import { c, f, p } from "./helpers.js";

export default {
  slug: "content-marketing",
  title: "Content Marketing",
  category: "grow",
  short_description:
    "We create valuable content that builds authority, drives organic traffic, and turns readers into buyers.",
  chips: ["Content strategy", "Copywriting", "Campaign concepts"],
  footer_line: "Useful content that builds authority and supports conversion.",
  icon_key: "document",
  hero: {
    heading: "Content that earns trust and brings customers",
    text: "We write and plan articles, web copy and campaign content that answer your customers' questions and move them toward buying.",
  },
  overview: [
    c("Strategy", "We decide what to say, to whom, and where."),
    c("Writing", "Clear, accurate copy in your brand's voice."),
    c("Distribution", "Content shared on your website, social channels and email."),
  ],
  problems: [
    c("Nothing new to publish", "A website with no fresh content gives people little reason to return."),
    c("Copy that doesn't convert", "Unclear writing loses customers who were already interested."),
    c("Weak authority", "Without helpful content, customers trust better-known competitors."),
    c("No time to write", "Good content takes research and steady effort."),
  ],
  features: [
    c("Content strategy", "A plan of topics based on customer questions and search demand."),
    c("Blog articles", "Researched articles that support your SEO."),
    c("Website copy", "Clear text for your pages, services and calls to action."),
    c("Email content", "Newsletters and campaigns that keep customers engaged."),
    c("Campaign concepts", "Creative ideas for launches and seasonal campaigns."),
    c("Editing and proofreading", "Polished content that reads well."),
  ],
  tools: ["Google Docs", "Google Search Console", "Grammarly", "Canva", "Mailchimp", "WordPress"],
  plans: [
    p("Starter", "A steady start with a few pieces each month.", ["Content plan", "Two articles per month", "Basic SEO optimisation"]),
    p("Growth", "More content with a clear strategy.", ["Everything in Starter", "More articles each month", "Website copy", "Email content", "Priority support"], true),
    p("Custom", "Larger content programmes.", ["Content calendar", "Multiple writers", "Dedicated editor"]),
  ],
  industries: ["Education", "Healthcare", "Technology", "Travel", "Professional services", "Startups"],
  faqs: [
    f("Do you write in Nepali and English?", "Yes. We can create content in both languages."),
    f("How do you pick topics?", "We start from customer questions, search demand and your business goals."),
    f("Do I review content before it is published?", "Yes. Every piece is shared with you for approval."),
    f("How does content help my sales?", "Helpful content builds trust and brings in search traffic, and it gives interested visitors a reason to contact you."),
  ],
};