export const inbox = "fang@fangs.dev";
export const turnstileAction = "contact";

export const projectTypes = [
  "Website", "Web platform", "Mobile app", "Website + app",
  "UI/UX design", "Backend systems", "Something else",
] as const;
// An MVP can be a website, an app or both. Let the visitor choose.
const serviceTypes = new Map<string, (typeof projectTypes)[number]>([
  ["web-development", "Website"],
  ["app-development", "Mobile app"],
  ["ui-ux-design", "UI/UX design"],
  ["backend-systems", "Backend systems"],
  ["nextjs-development", "Website"],
  ["ios-development", "Mobile app"],
  ["android-development", "Mobile app"],
  ["saas-development", "Web platform"],
  ["ecommerce-development", "Website"],
  ["product-configurators", "Web platform"],
  ["booking-systems", "Web platform"],
  ["workflow-automation", "Backend systems"],
  ["offline-first-apps", "Mobile app"],
]);

export function projectTypeForService(slug: string) {
  return serviceTypes.get(slug) ?? "";
}

export const budgets = ["Under $5,000", "$5,000 – $15,000", "$15,000 – $50,000", "$50,000+", "Not sure yet"] as const;
export const timelines = ["Within a month", "1 – 3 months", "3 – 6 months", "6+ months", "Not sure yet"] as const;

export const limits = { name: 100, email: 254, company: 150, message: 5000 };

export type ContactFields = {
  name: string;
  email: string;
  company: string;
  projectType: string;
  message: string;
  budget?: string;
  timeline?: string;
};

export function inquiryText(data: ContactFields) {
  return [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Company: ${data.company || "Not provided"}`,
    `Project type: ${data.projectType}`,
    `Estimated budget (USD): ${data.budget || "Not provided"}`,
    `Target launch: ${data.timeline || "Not provided"}`,
    "",
    "Project details:",
    data.message,
  ].join("\n");
}
