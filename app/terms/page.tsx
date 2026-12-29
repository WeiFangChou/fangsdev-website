import Document, { documentMetadata } from "../components/document";

export function generateMetadata() {
  return documentMetadata("/terms");
}

export default function Policy() {
  return <Document path="/terms" />;
}
