import { inbox } from "../contact/fields";
import { siteUrl, type pageMetadata } from "../site";

const organization = {
  "@type": "Organization",
  "@id": siteUrl("/#organization"),
  name: "Fangs Dev",
  legalName: "Fangs Dev LLC",
  url: siteUrl("/"),
  logo: siteUrl("/mark.webp"),
  email: inbox,
};

const website = {
  "@type": "WebSite",
  "@id": siteUrl("/#website"),
  url: siteUrl("/"),
  name: "Fangs Dev",
  inLanguage: "en-US",
  publisher: organization,
};

type Props = {
  metadata: ReturnType<typeof pageMetadata>;
  label: string;
  questions?: readonly { question: string; answer: string }[];
  article?: { publishedAt?: string; updatedAt?: string; author?: string };
  type?: "WebPage" | "CollectionPage" | "ContactPage" | "AboutPage" | "FAQPage" | "Service" | "CreativeWork" | "Article";
};

function breadcrumb(url: string, label: string) {
  const path = new URL(url).pathname;
  if (path === "/") return;
  const crumbs = [{ name: "Home", item: siteUrl("/") }];
  const [, section, slug] = path.split("/");
  if (slug) {
    crumbs.push({ name: section[0].toUpperCase() + section.slice(1), item: siteUrl(`/${section}`) });
  }
  crumbs.push({ name: label, item: url });

  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem", position: index + 1, ...crumb,
    })),
  };
}

function mainEntity({ metadata, label, type, article, questions }: Props) {
  const { description, alternates: { canonical: url } } = metadata;
  const entity = { "@type": type, name: label, url, description };
  const publisher = { "@id": organization["@id"] };
  switch (type) {
    case "FAQPage":
      return questions?.map(({ question, answer }) => ({
        "@type": "Question", name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      }));
    case "Service":
      return { ...entity, serviceType: label, provider: publisher };
    case "CreativeWork":
      return { ...entity, genre: "Interactive design concept", creator: publisher };
    case "Article":
      return {
        ...entity, headline: label, publisher,
        author: article?.author && ![organization.name, organization.legalName].includes(article.author)
          ? { "@type": "Person", name: article.author } : publisher,
        datePublished: article?.publishedAt,
        dateModified: article?.updatedAt,
        image: metadata.openGraph.images[0].url,
        mainEntityOfPage: { "@id": `${url}#webpage` },
      };
    case "AboutPage":
      return publisher;
    default:
      return url === website.url ? publisher : undefined;
  }
}

export default function StructuredData(props: Props) {
  const { metadata, label, type = "WebPage" } = props;
  const { title, description, alternates: { canonical: url } } = metadata;
  const page = {
    "@type": type.endsWith("Page") ? type : "WebPage",
    "@id": `${url}#webpage`,
    url, name: title, description, inLanguage: "en-US",
    isPartOf: website,
    breadcrumb: breadcrumb(url, label),
    mainEntity: mainEntity(props),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", ...page }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
