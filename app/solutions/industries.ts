import type { Project } from "../work/projects";
import type { servicePages } from "../services/catalog";

type Application = {
  title: string;
  approach: string;
  check: string;
  service: (typeof servicePages)[number]["slug"];
};

type Industry = {
  slug: string;
  updatedAt: string;
  name: string;
  seoTitle: string;
  summary: string;
  audience: string;
  question: string;
  applications: Application[];
  project: Project["slug"];
  brief: string;
};

export const industries = [
  {
    slug: "real-estate",
    updatedAt: "2026-12-29",
    name: "Real estate",
    seoTitle: "Real Estate Marketplace Development",
    summary: "Help buyers compare homes, save a shortlist and arrange a viewing without losing their place on the map.",
    audience: "Property marketplaces and brokerages",
    question: "How does a search turn into a viewing?",
    applications: [
      {
        title: "Map and listing search",
        approach: "Keep filters, map bounds and the selected home in a shareable URL. On a phone, buyers can open a listing and return to the same block with their price range intact.",
        check: "Can a buyer send a search to a partner who opens it on a different device?",
        service: "nextjs-development",
      },
      {
        title: "Side-by-side comparisons",
        approach: "Let buyers save a few homes and compare price, floor area and recurring fees in the same order. Flag missing fees and homes that have gone off the market.",
        check: "Can a buyer tell the difference between a missing fee and a fee of zero?",
        service: "ui-ux-design",
      },
      {
        title: "Viewing requests",
        approach: "Pass the property ID, preferred viewing times and contact details to the assigned agent. Show a pending state until the agent confirms a time.",
        check: "What happens when two people request the same time slot?",
        service: "backend-systems",
      },
    ],
    project: "northline",
    brief: "Tell us where your listings come from, how often they change and who handles a viewing request.",
  },
  {
    slug: "saas",
    updatedAt: "2026-12-29",
    name: "SaaS analytics",
    seoTitle: "SaaS Analytics Dashboard Development",
    summary: "Give teams a way to trace a change in revenue back to the subscriptions, orders and refunds behind it.",
    audience: "Subscription platforms and operations teams",
    question: "What changed in this month’s numbers?",
    applications: [
      {
        title: "Consistent reporting",
        approach: "Define when an order counts, how refunds affect totals and which time zone closes the month. Process repeat billing events once and keep the underlying records available for review.",
        check: "Does the same reporting period reconcile with the billing export?",
        service: "saas-development",
      },
      {
        title: "Metric comparisons",
        approach: "Keep the date range and customer segment fixed while people switch from orders to revenue. Show partial periods clearly so a week of sales never looks like a full month.",
        check: "Can a team explain why orders rose while revenue fell?",
        service: "ui-ux-design",
      },
      {
        title: "Account-level reports",
        approach: "Let an account owner open the transactions behind a chart, filter by plan and export the visible rows. Apply the same workspace permissions to the report and the export.",
        check: "Do the rows, filters and totals in the file match the on-screen report?",
        service: "web-development",
      },
    ],
    project: "forma",
    brief: "Bring one report your team builds by hand and a few fictional records. Tell us which decision depends on that report.",
  },
  {
    slug: "fitness",
    updatedAt: "2026-12-29",
    name: "Fitness",
    seoTitle: "Fitness App Development",
    summary: "Make it easy to log a session, review daily activity and follow progress across a week.",
    audience: "Fitness studios and activity app teams",
    question: "How do people keep track between sessions?",
    applications: [
      {
        title: "Personal goals",
        approach: "Start with one activity and a goal the person can change. Explain what each ring measures and pair color with a label and a number.",
        check: "Can someone understand today’s progress with color turned off?",
        service: "ui-ux-design",
      },
      {
        title: "Workout logging",
        approach: "Save sessions locally when a connection drops. Show which entries are waiting to sync and let people correct a duration before the next upload.",
        check: "Does a workout logged offline appear exactly once after reconnecting?",
        service: "app-development",
      },
      {
        title: "Weekly summaries",
        approach: "Group sessions into local days and distinguish a rest day from a missing sync. Let people open a day to see which sessions contributed to its total.",
        check: "Can a person trace a weekly total back to a workout that crossed midnight?",
        service: "backend-systems",
      },
    ],
    project: "pulse",
    brief: "Tell us what people track, which devices they use and which parts of a session need to work offline.",
  },
] as const satisfies readonly Industry[];

export type IndustrySlug = (typeof industries)[number]["slug"];
