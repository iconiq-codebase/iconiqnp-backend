export const c = (title, text) => ({ title, text });

export const f = (question, answer) => ({ question, answer });

export const p = (name, description, features, highlighted = false) => ({
  name,
  price: "Custom quote",
  description,
  features,
  highlighted,
});