import { c, f, p } from "./helpers.js";

export default {
  slug: "brand-identity-design",
  title: "Branding",
  category: "create",
  short_description:
    "We build a consistent visual identity that makes your business look professional and memorable.",
  chips: ["Logo design", "Brand guidelines", "Visual identity"],
  footer_line: "A clear brand identity that makes your business look unmistakably professional.",
  icon_key: "palette",
  hero: {
    heading: "A brand people recognise and remember",
    text: "We create logos, colours, typography and guidelines that make your business look consistent everywhere customers see it.",
  },
  overview: [
    c("Discover", "We learn about your business, customers and competitors."),
    c("Design", "We create the logo, colours, fonts and visual style."),
    c("Deliver", "You receive final files and simple guidelines for everyday use."),
  ],
  problems: [
    c("Your brand looks inconsistent", "Different logos and styles across channels weaken trust."),
    c("You look like everyone else", "A generic identity makes it hard to stand out."),
    c("No guidelines", "Without rules, every new design looks a little different."),
    c("Your look doesn't match your quality", "Customers judge your business by how it looks."),
  ],
  features: [
    c("Logo design", "A distinct logo with versions for different uses."),
    c("Colour and typography", "A palette and fonts chosen to suit your brand."),
    c("Brand guidelines", "A short guide that explains how to use everything."),
    c("Business stationery", "Cards, letterheads and other printed essentials."),
    c("Social media kit", "Profile images, covers and post templates."),
    c("Final files", "Print-ready and web-ready files in the right formats."),
  ],
  tools: ["Adobe Illustrator", "Adobe Photoshop", "Figma", "Adobe InDesign", "Canva", "Procreate"],
  plans: [
    p("Starter", "Essential identity for a new business.", ["Logo design", "Colour palette", "Typography", "Final files"]),
    p("Business", "A complete identity for your company.", ["Everything in Starter", "Brand guidelines", "Business stationery", "Social media kit", "Priority support"], true),
    p("Custom", "A full rebrand or a larger organisation.", ["Brand strategy", "Multiple applications", "Packaging or signage"]),
  ],
  industries: ["Startups", "Retail", "Restaurants", "Education", "Healthcare", "Services"],
  faqs: [
    f("How long does a branding project take?", "A logo and basic identity usually take two to four weeks, depending on feedback."),
    f("Can I see options before deciding?", "Yes. We present concepts and refine your chosen direction."),
    f("Will I own the final files?", "Yes. You receive all final files once the project is complete."),
    f("Can you refresh an existing logo?", "Yes. We can modernise what you have or create something new."),
  ],
};