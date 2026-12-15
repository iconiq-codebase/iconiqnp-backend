import { c, f, p } from "./helpers.js";

export default {
  slug: "digital-marketing",
  title: "Digital Marketing",
  category: "grow",
  short_description:
    "We create smart digital marketing strategies that bring real traffic, leads, and sales to your business.",
  chips: ["Growth strategy", "Campaign planning", "Performance reviews"],
  footer_line: "A coordinated growth plan focused on attention, leads, and sales.",
  icon_key: "megaphone",
  hero: {
    heading: "A marketing plan built around your goals",
    text: "We connect your channels into one clear plan, so every post, ad and page works toward more leads and sales.",
  },
  overview: [
    c("Strategy", "We set clear goals, audiences and channels before spending anything."),
    c("Execution", "We plan and run campaigns across the channels that suit your business."),
    c("Review", "We measure results and improve the plan every month."),
  ],
  problems: [
    c("Marketing feels scattered", "Separate posts and ads without a plan rarely add up to results."),
    c("Unclear return", "It is hard to know which activity brings in customers."),
    c("Not enough qualified leads", "Attention alone doesn't pay the bills."),
    c("No time to manage it", "Consistent marketing needs steady attention."),
  ],
  features: [
    c("Audience research", "We learn who your best customers are and where they spend time."),
    c("Channel planning", "We choose the right mix of search, social and email."),
    c("Campaign calendar", "A clear schedule of what goes out and when."),
    c("Lead tracking", "We track enquiries from first click to conversation."),
    c("Landing pages", "Focused pages that turn campaign traffic into enquiries."),
    c("Monthly performance review", "A simple report and a plan for the next month."),
  ],
  tools: ["Google Analytics", "Meta Business Suite", "Google Ads", "Mailchimp", "Canva", "Looker Studio"],
  plans: [
    p("Starter", "Focused marketing for a small business.", ["Marketing plan", "One or two channels", "Monthly report"]),
    p("Growth", "A full plan across several channels.", ["Everything in Starter", "Campaign calendar", "Landing page support", "Lead tracking", "Priority support"], true),
    p("Custom", "Larger campaigns and multiple brands.", ["Multi-channel campaigns", "Dedicated manager", "Custom reporting"]),
  ],
  industries: ["Retail", "Education", "Hospitality", "Healthcare", "Real estate", "Startups"],
  faqs: [
    f("Which channels should my business use?", "It depends on your customers. We recommend channels after learning who you want to reach."),
    f("How soon will I see results?", "Paid campaigns can bring traffic in days. Organic channels build over several months."),
    f("Do I need a big budget?", "No. We build the plan around what you can invest and focus it where it matters most."),
    f("Will I get reports?", "Yes. You receive a clear monthly report and a plan for the next month."),
  ],
};