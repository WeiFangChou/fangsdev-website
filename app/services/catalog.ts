import type { Project } from "../work/projects";

export const services = [
  {
    slug: "web-development",
    updatedAt: "2026-12-29",
    name: "Web development",
    seoTitle: "Custom Web Development & E-commerce",
    description: "We build marketing sites, online stores and web platforms. We plan how visitors find your content and how your team will keep it current.",
    question: "Can a visitor find the right listing on a phone?",
    example: "In Northline, selecting a listing highlights its price on the map. On a small screen, the map and list need to share the same selection as people switch between them.",
    work: "Northline",
    deliverables: [
      ["Site structure", "A page map and navigation model based on what visitors come to do, including the routes they can share and return to."],
      ["Responsive pages", "Reusable layouts for phones, tablets and desktops. We check keyboard navigation, image loading and the states visitors see when a search comes up empty."],
      ["Publishing workflow", "A deployment setup and a walkthrough of how to update pages, preview changes and verify the release."],
    ],
    start: "Share your existing URL or a quick outline of the pages you need. Tell us who will update the content and what visitors should do first.",
  },
  {
    slug: "app-development",
    updatedAt: "2026-12-29",
    name: "App development",
    seoTitle: "iOS & Android App Development",
    description: "We design and develop iOS and Android apps, from the first onboarding screen to store submission and updates.",
    question: "What can someone learn in a five-second glance?",
    example: "Pulse puts the daily activity summary on the first screen. A single metric leads, with progress and a short history nearby for people who want a closer look.",
    work: "Pulse",
    deliverables: [
      ["Platform plan", "A choice of native or cross-platform development based on device features, offline needs and how often you expect to ship."],
      ["Test builds", "Installable builds for your team to try. We cover the core flow and what happens when a user loses connectivity or declines a permission."],
      ["Store handoff", "Release builds, submission materials and a checklist for your App Store or Google Play account. You keep control of the listing."],
    ],
    start: "Tell us which devices your customers use, the task they should complete on the go and whether there is an existing service to connect to.",
  },
  {
    slug: "ui-ux-design",
    updatedAt: "2026-12-29",
    name: "UI/UX design",
    seoTitle: "UI/UX Design & Interactive Prototyping",
    description: "We map the tasks people need to finish, test interactive prototypes and turn the patterns that work into a reusable design system.",
    question: "Which number deserves attention first?",
    example: "Forma places the headline figures above a single chart. Keeping the chart in place while the metric changes makes it easier to compare the shape of a trend.",
    work: "Forma",
    deliverables: [
      ["Flow map", "A step-by-step view of a key task, including where people enter, which decisions they make and how they recover from mistakes."],
      ["Clickable prototype", "A realistic version of the core flow for review with the people who will use it. We revise the design around what the test reveals."],
      ["Interface library", "Responsive screens, reusable components, interaction notes and states for loading, errors and empty data."],
    ],
    start: "Send a screen or sketch and describe the point where people get stuck. If you are starting from scratch, a short description of the task is enough.",
  },
  {
    slug: "backend-systems",
    updatedAt: "2026-12-29",
    name: "Backend systems",
    seoTitle: "Backend Development & API Integration",
    description: "We build APIs, databases and integrations that connect your product to the tools your team already uses.",
    question: "When is a sale counted?",
    example: "A dashboard like Forma needs a consistent definition of revenue. We would agree on how to handle refunds, repeated events and time zones before writing the reporting query.",
    work: "Forma",
    deliverables: [
      ["Data model", "A map of the records the product needs, who can read or change them and which system owns each field."],
      ["APIs and integrations", "Documented endpoints, example requests and automated checks for normal use, invalid input and repeated events."],
      ["Operations guide", "Deployment instructions, monitoring checks and recovery steps so your team knows where to look when an integration stops working."],
    ],
    start: "List the services that need to exchange data and describe one complete transaction. A sample with fictional values is enough. Keep credentials and customer records private.",
  },
] as const;

type CoreService = (typeof services)[number];

type Specialty = {
  slug: string;
  updatedAt: string;
  parentSlug: CoreService["slug"];
  name: string;
  seoTitle: string;
  description: string;
  decision: readonly [string, string];
  deliverables: readonly (readonly [string, string])[];
  work: Project["name"];
  question: string;
  example: string;
  start: string;
};

export const specialties = [
  {
    slug: "nextjs-development",
    updatedAt: "2026-12-29",
    parentSlug: "web-development",
    name: "Next.js development",
    seoTitle: "Next.js Development Services for Websites & Web Apps",
    description: "Build a Next.js website or migrate an existing one. We plan rendering, content editing and redirects around how often each page changes.",
    decision: [
      "Which pages need live data?",
      "An article can stay the same until an editor publishes a change. A customer’s order history needs a fresh check each time they sign in. We sort pages by audience and freshness before choosing what to render ahead of time, what to cache and what to fetch on request.",
    ],
    deliverables: [
      ["Migration map", "We pair existing URLs with their new destinations, flag pages that can stay put and identify redirects for bookmarks and search results."],
      ["Publishing preview", "Your team can try a real edit in a preview build. We check what a draft looks like, who can see it and how quickly a published change appears."],
      ["Launch checks", "We compare the old and new sites on representative phones, inspect the HTML a crawler receives and test redirects, missing pages and forms before switching traffic."],
    ],
    work: "Northline",
    question: "What should a shared search remember?",
    example: "Try selecting a property in Northline. For a live site, we would give each listing its own address and keep public search filters in the URL. A buyer’s private shortlist would stay in their account.",
    start: "Share a page that changes often, a page that loads slowly and the tools your editors use today.",
  },
  {
    slug: "ios-development",
    updatedAt: "2026-12-29",
    parentSlug: "app-development",
    name: "iOS app development",
    seoTitle: "iOS App Development for iPhone & iPad",
    description: "Plan and build an iPhone or iPad app with Swift and SwiftUI. Test everyday tasks on devices and prepare a release for the App Store.",
    decision: [
      "What belongs on each device?",
      "A phone is handy for a quick entry. On an iPad, someone might want a history list and the selected record side by side. We sketch both tasks, then decide which layouts can share SwiftUI components and which need separate navigation.",
    ],
    deliverables: [
      ["Device prototype", "We build one complete task in Swift and SwiftUI, then check it with larger text, VoiceOver and different window sizes."],
      ["Permission flows", "We identify the point where the app needs access to a device feature, explain the request in context and build a fallback for people who decline."],
      ["TestFlight build", "We prepare a build for selected testers, organize feedback by device and assemble screenshots, review notes and a submission checklist for your team."],
    ],
    work: "Pulse",
    question: "Can a ring tell its story without color?",
    example: "Pulse shows a day of activity in three rings. In an iPhone build, we would pair each ring with a spoken label, current value and goal so someone using VoiceOver can follow progress without reading the chart.",
    start: "Tell us which Apple devices your audience uses and which action they should be able to finish in a few taps.",
  },
  {
    slug: "android-development",
    updatedAt: "2026-12-29",
    parentSlug: "app-development",
    name: "Android app development",
    seoTitle: "Android App Development with Kotlin & Compose",
    description: "Build an Android app with Kotlin and Jetpack Compose. Plan offline access, test across screen sizes and prepare a Google Play release.",
    decision: [
      "Which tasks should work offline?",
      "Reading a saved plan, logging an entry and confirming a live reservation each need different rules. We identify actions the app can finish locally, actions it can queue and actions that require a response from your server.",
    ],
    deliverables: [
      ["Adaptive screens", "We build the core flow in Jetpack Compose and test narrow phones, larger displays, text scaling and back navigation with your target devices in mind."],
      ["Recovery behavior", "We save unfinished work, label entries waiting to sync and define how to handle two edits to the same record. Tests cover interrupted uploads and reopening the app."],
      ["Play release plan", "We prepare a test build, choose a device checklist with your team and outline the signals to monitor as you expand the rollout on Google Play."],
    ],
    work: "Pulse",
    question: "What happens after an offline workout?",
    example: "In Pulse, switch between days and watch the totals change. An Android version could show a pending workout on its original day, even if the phone reconnects after midnight. A retry should count that workout only once.",
    start: "Describe the phones or tablets you support, the data people need on the move and where connections tend to drop.",
  },
  {
    slug: "saas-development",
    updatedAt: "2026-12-29",
    parentSlug: "backend-systems",
    name: "SaaS development",
    seoTitle: "Custom SaaS Development for Subscription Platforms",
    description: "Design and build a SaaS product with team workspaces, role-based access and subscription billing. Plan onboarding, account changes and reporting.",
    decision: [
      "Who owns a subscription?",
      "A consultant might belong to three workspaces while paying for just one. We map how people, accounts and plans relate before designing invitations, billing screens or database tables. That map guides what happens when a member leaves or a team changes plans.",
    ],
    deliverables: [
      ["Workspace permissions", "We define what owners, members and guests can see and change. Tests cover people who switch between accounts and members whose access has been removed."],
      ["Subscription lifecycle", "We connect plan choices to product access and map the steps for upgrades, payment retries, cancellations and account recovery."],
      ["Support tools", "We design an account history that helps support staff explain a change in access, trace a billing event and identify the next step for the customer."],
    ],
    work: "Forma",
    question: "Who can see the numbers behind a chart?",
    example: "Forma lets you compare orders and revenue across months. In a subscription product, we would apply the same workspace and role checks to the chart, the records beneath it and any downloadable report.",
    start: "Bring a sample plan, a list of user roles and one account change that your team currently handles by hand.",
  },
  {
    slug: "mvp-development",
    updatedAt: "2026-12-29",
    parentSlug: "ui-ux-design",
    name: "MVP development",
    seoTitle: "MVP Development for Startups",
    description: "Turn a product idea into a testable first release. Choose a core task, prototype it with prospective users and decide what the pilot needs.",
    decision: [
      "Is a prototype enough to answer the question?",
      "If you need to learn whether people understand a workflow, a clickable prototype may be enough. If you need to see whether they return next week, we plan a small working product that saves their progress. The decision you need to make sets the scope.",
    ],
    deliverables: [
      ["Pilot brief", "We define one audience, the task they need to complete and the behavior that would justify another round of development."],
      ["First working flow", "We test the riskiest step with a prototype, revise it and build the path from a user’s first visit to a useful result. We mark any steps your team will run manually."],
      ["Learning plan", "We agree on what to observe during the pilot, prepare prompts for follow-up interviews and sort the remaining ideas by what the pilot can teach us."],
    ],
    work: "Northline",
    question: "Does a buyer need an account to try the idea?",
    example: "Northline lets a buyer explore a list and map together. A first pilot could test whether that helps someone choose a home to visit. Saved searches and email alerts could wait until we learn what makes buyers return.",
    start: "Tell us who could try the pilot, what they do today and what you hope to learn from their first visit.",
  },
  {
    slug: "ecommerce-development",
    updatedAt: "2026-12-29",
    parentSlug: "web-development",
    name: "E-commerce development",
    seoTitle: "Custom E-commerce Development & Store Integrations",
    description: "Build an online store around your catalog and fulfillment process. Plan product variants, checkout, inventory updates, returns and order tracking.",
    decision: [
      "Where does the store need custom work?",
      "We walk a typical order through your current tools. A hosted checkout may cover the payment step while a custom product selector helps customers choose compatible items. We compare the ongoing work of each option with the time it saves buyers and staff.",
    ],
    deliverables: [
      ["Catalog structure", "We group products, options and variants so buyers can filter the catalog and staff can change a price or replace a photo without duplicating listings."],
      ["Checkout and recovery", "We connect the cart to checkout and test what a shopper sees when inventory changes, a payment fails or the confirmation page is closed early."],
      ["Order handoff", "We follow a sample purchase into fulfillment and back through a partial return. The handoff covers stock adjustments, status messages and how staff can reconcile an order."],
    ],
    work: "Forma",
    question: "Why might orders rise while revenue falls?",
    example: "Compare the order count and revenue views in Forma. For a store, we would let staff trace a change in the totals to discounts, partial refunds and the dates those adjustments appeared.",
    start: "Share a sample product with its options, the tools that track inventory and one order your team finds difficult to fulfill.",
  },
  {
    slug: "product-configurators",
    updatedAt: "2026-12-29",
    parentSlug: "ui-ux-design",
    name: "Product configurators",
    seoTitle: "Product Configurator Design & Development",
    description: "Help shoppers choose sizes, finishes and accessories with a live product preview, clear pricing and a configuration they can share.",
    decision: [
      "Which choices depend on one another?",
      "A finish might come in just one size. We map valid combinations with your catalog team and decide when to explain an unavailable option, suggest a substitute or preserve a selection for later.",
    ],
    deliverables: [
      ["Option model", "We map each valid set of choices to a product code, inventory record and price. Sample orders help uncover missing combinations."],
      ["Live preview", "We pair images or rendered views with named controls. A customer can compare variants with a keyboard and read the selected dimensions without relying on color."],
      ["Cart handoff", "We carry the selected options into a shareable link or cart and check price and availability again before checkout."],
    ],
    work: "Luma",
    question: "Can a shopper see what a size change costs?",
    example: "In Luma, change the height of a lamp while keeping the same finish. The illustration, dimensions and price update together, so the shopper can compare both versions in place.",
    start: "Send one product with its option list, a few images and an example of a combination you cannot sell.",
  },
  {
    slug: "booking-systems",
    updatedAt: "2026-12-29",
    parentSlug: "web-development",
    name: "Booking systems",
    seoTitle: "Online Booking & Scheduling Software Development",
    description: "Build a booking system for venues, classes or appointments with live availability, scheduling rules, reminders and cancellation flows.",
    decision: [
      "When does a time slot become unavailable?",
      "A hold during checkout needs an expiry time. We plan what happens if payment takes too long, two visitors choose the same slot or a staff member blocks the resource for maintenance.",
    ],
    deliverables: [
      ["Availability rules", "We model opening hours, time zones, setup buffers and exceptions for each room, instructor or piece of equipment."],
      ["Reservation flow", "We connect the calendar to the reservation record, check availability at confirmation and show nearby alternatives if the slot was taken."],
      ["Staff calendar", "Staff can move bookings, block time and review cancellations. We test how each change affects reminders and the customer’s calendar."],
    ],
    work: "Rally",
    question: "Which times fit a longer match?",
    example: "Switch Rally from a one-hour match to a longer session. A start time that runs into another booking becomes unavailable and the preview shows the next valid choice.",
    start: "Share a typical week of availability, one scheduling exception and your cancellation rules.",
  },
  {
    slug: "workflow-automation",
    updatedAt: "2026-12-29",
    parentSlug: "backend-systems",
    name: "Workflow automation",
    seoTitle: "Workflow Automation & Business System Integration",
    description: "Connect orders, inventory and internal tools with automated decisions, retry handling and a clear review queue for exceptions.",
    decision: [
      "Which decisions still need a person?",
      "A routine order can move straight to fulfillment. A missing address, conflicting inventory counts or an unusually large order may need review. We agree on the boundary using examples from your team.",
    ],
    deliverables: [
      ["Decision table", "We document triggers, inputs, owners and outcomes, including the cases where an automation should stop and ask for help."],
      ["Connected workflow", "We connect the systems involved, track each event and make sure a repeat notification cannot create a second shipment."],
      ["Exception handling", "We give operators a record of what happened, what needs attention and which step they can safely retry."],
    ],
    work: "Dispatch",
    question: "What happens when stock runs low?",
    example: "Change the order quantity in Dispatch. The selected warehouse changes as stock runs out, and the dashboard flags the order for review when neither location can fill it.",
    start: "Describe a repetitive task and share a fictional example that follows the usual path and one that needs an exception.",
  },
  {
    slug: "offline-first-apps",
    updatedAt: "2026-12-29",
    parentSlug: "app-development",
    name: "Offline-first apps",
    seoTitle: "Offline-First Mobile App Development & Data Sync",
    description: "Design mobile apps that work through a lost connection. Plan local storage, offline access, sync queues and conflict resolution.",
    decision: [
      "What must be available before a connection drops?",
      "A field worker may need a route, a checklist and a few recent photos. We choose what to keep on the device, when to refresh it and how to show the age of a local copy.",
    ],
    deliverables: [
      ["Offline scope", "We list the tasks that work locally, the changes that can wait to sync and the actions that must wait for a live connection."],
      ["Sync behavior", "We queue edits, handle interruptions and define how two people can resolve conflicting changes without losing their work."],
      ["Device testing", "We test interrupted downloads, limited storage, app restarts and a return to coverage with several pending changes."],
    ],
    work: "Ridge",
    question: "What did the hiker remember to save?",
    example: "Save a route in Ridge and switch the preview offline. The simulated trail guide distinguishes saved map data from routes that still need a connection.",
    start: "Describe the longest time your users spend offline and one task they need to finish during that time.",
  },
] as const satisfies readonly Specialty[];

export const servicePages = [...services, ...specialties];
