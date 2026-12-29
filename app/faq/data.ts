export const seoTitle = "Website & App Development FAQ";
export const description =
  "Find out how to brief Fangs Dev, choose a web or mobile platform, plan a first release and prepare for launch and handoff.";

export const topics = [
  {
    id: "planning",
    title: "Planning a project",
    questions: [
      {
        question: "What should I send for an estimate?",
        answer: "Describe who will use the product, one task they need to finish and what happens today. Include a public link or a sketch if you have one. Mention any deadline, existing designs and tools the product needs to connect to. Leave out passwords and personal customer data.",
        href: "/pricing",
        link: "See what affects pricing",
      },
      {
        question: "Can we start without a budget or launch date?",
        answer: "Yes. Choose “Not sure yet” for either question in the project form. If you have a fixed event or a spending limit, tell us what it covers. That helps us identify features that can wait until after launch.",
        href: "/contact",
        link: "Start a project inquiry",
      },
      {
        question: "How long does a website or app take to build?",
        answer: "The schedule depends on the features, the material you already have and who needs to review each step. For a website, a full catalog migration can take longer than building the templates. For an app, allow time for device testing and store review. Share your target date and the part that must be ready by then.",
        href: "/studio#process",
        link: "Explore the project stages",
      },
      {
        question: "Can we test an idea before building the product?",
        answer: "Yes. If the question is whether people can complete a task, a clickable prototype may be enough. If you need to see whether a team will use a tool every week, a small working release with one complete workflow gives you more useful evidence.",
        href: "/services/mvp-development",
        link: "Plan a first release",
      },
    ],
  },
  {
    id: "development",
    title: "Design & development",
    questions: [
      {
        question: "Do I need a website, a mobile app or both?",
        answer: "Start with how people reach you. A property listing benefits from a link anyone can open. A workout log that people use offline may work better as a mobile app. If you need both, identify which tasks each audience performs and what data the two experiences share.",
        href: "/solutions",
        link: "Compare industry examples",
      },
      {
        question: "Should we launch on iOS and Android together?",
        answer: "Look at what your first users carry. If a pilot team uses one device type, starting there narrows the testing scope. If both platforms matter from day one, list device features such as camera access, notifications and background syncing so you can compare development options.",
        href: "/services/app-development",
        link: "Compare mobile development options",
      },
      {
        question: "Can you work with an existing design or codebase?",
        answer: "Share a sample screen or a public URL and point out which parts should stay. For an existing codebase, describe the framework, how you release updates and a change that is difficult to make today. We can use that example to decide what needs a closer review.",
        href: "/services/ui-ux-design",
        link: "Review UI and UX design services",
      },
      {
        question: "Can a new site connect to our existing tools?",
        answer: "It depends on the access those tools provide. For example, to send an order to a warehouse we need to know which system owns inventory, what confirms receipt and what to do if the connection fails. A sample order with fictional details helps clarify the work.",
        href: "/services/backend-systems",
        link: "Explore backend integrations",
      },
    ],
  },
  {
    id: "launch",
    title: "Launch & handoff",
    questions: [
      {
        question: "Will our team be able to update the website?",
        answer: "If you need to publish independently, tell us what changes most often and who approves it. We can plan an editing workflow around a real task, such as adding a product, checking the preview and publishing it without changing the page layout.",
        href: "/services/web-development",
        link: "See the website deliverables",
      },
      {
        question: "What should we have ready for launch?",
        answer: "Choose a person to approve the release and confirm who can manage the domain, hosting or app store account. Prepare the final copy, support address and policy links. Pick one important task to test after release, such as placing an order and checking its confirmation.",
        href: "/studio#process",
        link: "See how we approach launch",
      },
      {
        question: "How do we plan for maintenance after launch?",
        answer: "Decide who will monitor errors, update dependencies and handle customer reports. If you want help after handoff, describe the systems you use and the coverage you need. Agree on responsibilities, support hours and costs before the first release.",
        href: "/pricing#ongoing",
        link: "Plan for ongoing costs",
      },
    ],
  },
];
