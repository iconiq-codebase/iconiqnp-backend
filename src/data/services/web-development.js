import { c, f, p } from "./helpers.js";

export default {
  slug: "web-development",
  title: "Web Development",
  category: "build",
  short_description:
    "We design and develop fast, modern, and mobile-friendly websites that convert visitors into customers.",
  chips: ["Business websites", "Ecommerce", "Responsive development"],
  footer_line: "A fast, credible digital home built to convert attention into action.",
  icon_key: "code",
  hero: {
    heading: "Websites that turn visitors into customers",
    text: "We design and build fast, mobile-friendly websites that present your business clearly and make it easy for people to contact or buy from you.",
  },
  overview: [
    c("Design", "Clean, modern layouts that match your brand and guide visitors to take action."),
    c("Development", "Reliable code that loads quickly and works on every phone, tablet and computer."),
    c("Launch and support", "We take care of go-live and stay available for updates and fixes."),
  ],
  problems: [
    c("Your website looks outdated", "An old design makes a business look less trustworthy than it really is."),
    c("It doesn't work well on phones", "Most visitors browse on mobile, and a poor layout sends them away."),
    c("Visitors leave without enquiring", "Without a clear path to contact or buy, interest is lost."),
    c("Updating it is difficult", "Small content changes should not need a developer every time."),
  ],
  features: [
    c("Custom design", "A layout made for your business, not a generic template."),
    c("Mobile-first build", "Designed for small screens first, then scaled up."),
    c("Fast loading", "Optimised images and clean code for quick page loads."),
    c("SEO-ready structure", "Proper headings, metadata and page structure from day one."),
    c("Easy content updates", "Change text, images and pages without touching code."),
    c("Secure setup", "Sensible security practices and safe forms."),
  ],
  tools: ["Next.js", "React", "Node.js", "MySQL", "Tailwind CSS", "WordPress"],
  plans: [
    p("Starter", "A simple website for a small business.", ["Up to 5 pages", "Mobile-friendly design", "Contact form", "Basic SEO setup"]),
    p("Business", "A complete website for a growing company.", ["Up to 12 pages", "Custom design", "Blog or news section", "Admin panel for updates", "Priority support"], true),
    p("Custom", "Larger or more complex projects.", ["Ecommerce or web app", "Custom features", "Third-party integrations", "Ongoing maintenance"]),
  ],
  industries: ["Retail", "Education", "Healthcare", "Hospitality", "Real estate", "Startups"],
  faqs: [
    f("How long does a website take?", "A typical business website takes two to six weeks, depending on the number of pages and how quickly content is ready."),
    f("Can I update the website myself?", "Yes. We can add an admin panel so you can edit content without a developer."),
    f("Will my website work on mobile?", "Yes. Every website we build is designed to work on phones, tablets and desktops."),
    f("Do you provide hosting and a domain?", "We can arrange both for you, or work with the hosting you already have."),
  ],
};