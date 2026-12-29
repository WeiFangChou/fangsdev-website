import Document, { documentMetadata } from "../../components/document";
import { articles } from "../../editorial";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map(({slug}) => ({slug}));
}

export async function generateMetadata({ params }: Props) {
  return documentMetadata(`/insights/${(await params).slug}`);
}

export default async function Article({ params }: Props) {
  return <Document path={`/insights/${(await params).slug}`} />;
}
