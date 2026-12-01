export function buildEnquiryMailto(form, email) {
  const subject = `Bali Spiritual Journey enquiry: ${form.offering}`;
  const lines = [
    "Hello Bali Spiritual Journey,",
    "",
    `I would like to enquire about: ${form.offering}`,
    `Preferred date: ${form.date}`,
    `Total people: ${form.people}`,
    "",
    `Name: ${form.firstName} ${form.lastName}`,
    `Email: ${form.email}`,
    `Phone: ${form.phone}`,
    `How did you find us: ${form.referral}`,
    "",
    `Special requirements: ${form.requirements || "None provided"}`,
    "",
    "Please contact me about availability and the next steps.",
  ];
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
}

export function validateEnquiry(form) {
  const errors = {};
  const required = ["offering", "firstName", "lastName", "email", "phone", "date", "people", "referral"];
  required.forEach((field) => {
    if (!String(form[field] || "").trim()) errors[field] = "This field is required.";
  });
  if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = "Enter a valid email address.";
  if (form.people && (!/^\d+$/.test(form.people) || Number(form.people) < 1)) errors.people = "Enter at least one person.";
  if (form.spam !== "11") errors.spam = "Answer the anti-spam question.";
  return errors;
}
