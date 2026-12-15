import { c, f, p } from "./helpers.js";

export default {
  slug: "video-production",
  title: "Video Production",
  category: "create",
  short_description:
    "We produce brand videos, ads and social clips that explain your business and hold attention.",
  chips: ["Brand videos", "Ad creatives", "Short-form clips"],
  footer_line: "Professional video that makes your story easy to watch and share.",
  icon_key: "video",
  hero: {
    heading: "Video that tells your story clearly",
    text: "From short social clips to brand films, we plan, shoot and edit videos that show what makes your business worth choosing.",
  },
  overview: [
    c("Plan", "Concept, script and shot plan agreed with you before filming."),
    c("Shoot", "Professional filming with proper light and sound."),
    c("Edit", "Clean editing, music, text and colour, ready to publish."),
  ],
  problems: [
    c("Your story is hard to explain in text", "Video shows your product or service in seconds."),
    c("Social media needs video", "Platforms favour video, and posts without it get less attention."),
    c("Poor quality footage", "Shaky or badly lit videos make a business look careless."),
    c("No time to produce it", "Good video needs planning, filming and editing skills."),
  ],
  features: [
    c("Concept and scripting", "A clear idea and message before we film."),
    c("Professional filming", "Quality cameras, lighting and audio."),
    c("Editing and graphics", "Smooth cuts, text, subtitles and branding."),
    c("Short-form clips", "Vertical videos made for Reels, TikTok and Shorts."),
    c("Ad creatives", "Videos built for paid campaigns."),
    c("Multiple formats", "Versions for your website and each social platform."),
  ],
  tools: ["Adobe Premiere Pro", "After Effects", "DaVinci Resolve", "Final Cut Pro", "Canva", "CapCut"],
  plans: [
    p("Starter", "A short video for social media or your website.", ["One short video", "Basic editing", "One revision round"]),
    p("Business", "A set of videos for a campaign.", ["Several short clips", "Scripting support", "Branded graphics and subtitles", "Two revision rounds"], true),
    p("Custom", "Brand films and larger productions.", ["Brand film", "Multi-day shoot", "Motion graphics"]),
  ],
  industries: ["Restaurants", "Real estate", "Education", "Fashion", "Events", "Startups"],
  faqs: [
    f("How long does a video take?", "A short clip takes about a week. Larger productions take longer."),
    f("Do you provide scripts?", "Yes. We help with concept and script, or work from yours."),
    f("Can you film at my location?", "Yes. We can film at your office, shop or event."),
    f("In which formats do I get the videos?", "We deliver versions for your website and for each social platform."),
  ],
};