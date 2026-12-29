import Document, { documentMetadata } from "../components/document";

export function generateMetadata() {
  return documentMetadata("/privacy");
}

export default function Policy() {
  return <Document path="/privacy" />;
}
