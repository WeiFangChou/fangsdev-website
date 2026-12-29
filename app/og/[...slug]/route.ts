import { publicPages } from "../../public-pages";
import { renderCard } from "../card";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return publicPages.filter(page => page.path !== "/").map(({ path }) => ({
    slug: `${path.slice(1)}.png`.split("/"),
  }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const file = "/" + slug.join("/");
  const page = publicPages.find(({ path }) => path + ".png" === file);
  if (!page) return new Response(null, { status: 404 });
  return renderCard(page);
}
