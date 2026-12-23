import { c, f, p } from "./helpers.js";

export default {
  slug: "photography-creatives",
  title: "Photography",
  category: "create",
  short_description:
    "We take premium photos of your products, team and spaces that make your brand feel trustworthy.",
  chips: ["Product photography", "Team and portraits", "Event coverage"],
  footer_line: "Premium visuals that make products and brands feel trustworthy.",
  icon_key: "camera",
  hero: {
    heading: "Photos that make your business look its best",
    text: "We photograph your products, people and places with care, so your website and marketing show your business the way it deserves.",
  },
  overview: [
    c("Plan", "We agree the shots, style and location before the day."),
    c("Shoot", "Professional lighting and equipment, with direction where needed."),
    c("Edit", "Colour correction and retouching, delivered ready to use."),
  ],
  problems: [
    c("Phone photos look unprofessional", "Poor lighting and framing make good products look ordinary."),
    c("Stock images feel generic", "Customers want to see your real business."),
    c("Inconsistent visuals", "Photos in different styles make a brand look disorganised."),
    c("Images that don't sell", "Products need clear, attractive photos to attract buyers."),
  ],
  features: [
    c("Product photography", "Clean, detailed photos for your shop and catalogues."),
    c("Team and portraits", "Professional photos of you and your staff."),
    c("Location and interiors", "Your office, shop or venue shown at its best."),
    c("Event coverage", "Photos that capture the day and the people there."),
    c("Photo editing", "Colour correction and retouching on every image."),
    c("Web-ready files", "Images sized for your website and social media."),
  ],
  tools: ["Canon", "Sony", "Adobe Lightroom", "Adobe Photoshop", "Capture One", "Studio lighting"],
  plans: [
    p("Starter", "A short session for a few key photos.", ["Half-day session", "Selected edited photos", "Web-ready files"]),
    p("Business", "A full session for your website and marketing.", ["Full-day session", "More edited photos", "Product or team coverage", "Web and print files"], true),
    p("Custom", "Large catalogues and events.", ["Large product catalogues", "Multi-day events", "Dedicated photographer"]),
  ],
  industries: ["Retail", "Restaurants", "Real estate", "Fashion", "Hospitality", "Events"],
  faqs: [
    f("Do you photograph products in a studio?", "Yes. We can shoot in a studio or at your location."),
    f("How many photos will I receive?", "That depends on the session. We agree the number of edited photos before we start."),
    f("How soon will I get the photos?", "Most edited photos are delivered within a few days of the shoot."),
    f("Can I use the photos anywhere?", "Yes. You can use them on your website, social media and printed material."),
  ],
};