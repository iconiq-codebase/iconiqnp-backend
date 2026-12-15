import { c, f, p } from "./helpers.js";

export default {
  slug: "social-media-management",
  title: "Social Media Management",
  category: "grow",
  short_description:
    "We manage your social media accounts with consistent content, engagement, and growth strategies.",
  chips: ["Content planning", "Publishing", "Community growth"],
  footer_line: "A consistent brand presence that stays active and relevant.",
  icon_key: "share",
  hero: {
    heading: "A social media presence that stays active",
    text: "We plan, create and publish content for your accounts, and respond to your community, so your brand stays visible.",
  },
  overview: [
    c("Plan", "A monthly content plan matched to your brand and audience."),
    c("Create and publish", "Posts, captions and designs made and scheduled for you."),
    c("Engage", "We reply to comments and messages and grow your community."),
  ],
  problems: [
    c("Posting is irregular", "Long gaps make a brand look inactive."),
    c("Content lacks direction", "Random posts rarely build a recognisable brand."),
    c("Little engagement", "Followers don't respond to content that isn't made for them."),
    c("No time to manage it", "Doing it well takes steady daily effort."),
  ],
  features: [
    c("Monthly content calendar", "Posts planned ahead and approved by you."),
    c("Post design", "Graphics and short videos in your brand style."),
    c("Scheduling and publishing", "Content posted at the right times."),
    c("Community management", "Comments and messages answered promptly."),
    c("Hashtag and trend research", "Topics and tags that help the right people find you."),
    c("Performance reports", "A clear view of reach, engagement and growth."),
  ],
  tools: ["Meta Business Suite", "Canva", "Instagram", "Facebook", "TikTok", "LinkedIn"],
  plans: [
    p("Starter", "Regular posting on one or two platforms.", ["Content calendar", "Scheduled posts", "Monthly report"]),
    p("Growth", "Active management across platforms.", ["Everything in Starter", "More posts each month", "Community management", "Short video content", "Priority support"], true),
    p("Custom", "Larger brands with several accounts.", ["Multiple accounts", "Campaign content", "Dedicated manager"]),
  ],
  industries: ["Restaurants", "Retail", "Education", "Healthcare", "Fashion", "Events"],
  faqs: [
    f("Which platforms do you manage?", "Facebook, Instagram, TikTok and LinkedIn, depending on where your customers are."),
    f("Do I approve posts before they go out?", "Yes. You see the monthly calendar and can ask for changes before anything is published."),
    f("Who creates the photos and videos?", "We design the graphics and short videos. For original photos and video, see our Photography and Video services."),
    f("Can you handle comments and messages?", "Yes. Community management is part of our Growth plan."),
  ],
};