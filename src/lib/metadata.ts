import type { CMSContent } from "@leadcms/sdk";
import metadataJson from "../../.leadcms/content/metadata.json";

export function generatePageMetadata(
  cmsContent: CMSContent,
  slug: string,
  userUid?: string | null
) {
  const cleanSlug = userUid ? slug.replace(`-${userUid}`, "") : slug;

  const pageUrl =
    slug === "home"
      ? metadataJson.siteMetadata.baseUrl
      : `${metadataJson.siteMetadata.baseUrl}/${cleanSlug}`;

  return {
    title: cmsContent.title,
    description: cmsContent.description,
    keywords: cmsContent.tags,
    url: pageUrl,
    image: cmsContent.coverImageUrl,
    imageAlt: cmsContent.coverImageAlt || cmsContent.title,
    noindex: !!userUid,
  };
}