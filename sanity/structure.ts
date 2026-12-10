import type { StructureResolver } from "sanity/structure";
import { apiVersion } from "./env";

const PAGES = [
  "Site",
  "Home",
  "About",
  "Business Advisory",
  "Business Coaching",
  "Business Workshops",
  "Mentorship",
  "Speaker",
  "Weekly letter",
  "Knowledge Hub",
  "Contact",
];

/**
 * Studio navigation, organized like a site map: Pages (each page's sections
 * in one folder), then the Knowledge Hub (blog posts and case studies kept
 * apart), then quotes and categories.
 */
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Anjan Prasad — Website")
    .items([
      S.listItem()
        .title("Pages")
        .child(
          S.list()
            .title("Pages")
            .items(
              PAGES.map((page) =>
                S.listItem()
                  .title(page)
                  .child(
                    S.documentList()
                      .title(`${page} — sections`)
                      .apiVersion(apiVersion)
                      .filter('_type == "pageSection" && page == $page')
                      .params({ page })
                  )
              )
            )
        ),
      S.documentTypeListItem("heroBanner").title("Home hero banners"),
      S.documentTypeListItem("heroSlide").title("Home hero text slides"),
      S.divider(),
      S.listItem()
        .title("Brands")
        .child(
          S.list()
            .title("Brands")
            .items([
              S.documentTypeListItem("brand").title("All brands"),
              S.documentTypeListItem("brandCategory").title("Categories"),
            ])
        ),
      S.divider(),
      S.listItem()
        .title("Blog Posts")
        .child(
          S.documentList()
            .title("Blog Posts")
            .apiVersion(apiVersion)
            .filter('_type == "blogPost" && !defined(caseStudy.sector)')
            .schemaType("blogPost")
            .initialValueTemplates([S.initialValueTemplateItem("blogPost")])
        ),
      S.listItem()
        .title("Case Studies")
        .child(
          S.documentList()
            .title("Case Studies")
            .apiVersion(apiVersion)
            .filter('_type == "blogPost" && defined(caseStudy.sector)')
            .schemaType("blogPost")
            .initialValueTemplates([S.initialValueTemplateItem("blogPost-case-study")])
        ),
      S.divider(),
      S.documentTypeListItem("quote").title("Business Quotes"),
      S.documentTypeListItem("category").title("Categories"),
      S.divider(),
      S.documentTypeListItem("brandLogo").title("Brand Logos"),
      S.documentTypeListItem("wheelArea").title("360° Areas"),
      S.divider(),
      S.documentTypeListItem("pageSeo").title("SEO (per page)"),
      S.listItem()
        .title("Site Settings & SEO")
        .child(S.document().schemaType("siteSeo").documentId("siteSeo")),
    ]);
