import { env } from "@/lib/env";

/**
 * WebPage + BreadcrumbList structured data for a static page. Rendered inside
 * the page's <main>, so every page states what it is and where it sits.
 */
export function WebPageSchema({ path, name, description }: { path: string; name: string; description: string }) {
  const site = env.siteUrl.replace(/\/$/, "");
  const url = `${site}${path}`;
  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name,
      description,
      inLanguage: "en-IN",
      isPartOf: { "@type": "WebSite", name: "Anjan Prasad", url: site },
      about: { "@type": "Person", name: "Anjan Prasad", url: site },
    },
  ];
  if (path !== "/") {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site },
        { "@type": "ListItem", position: 2, name, item: url },
      ],
    });
  }
  const jsonLd = { "@context": "https://schema.org", "@graph": graph };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />;
}
