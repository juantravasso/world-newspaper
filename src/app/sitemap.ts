import type {
  MetadataRoute,
} from "next";

import {
  cacheLife,
  cacheTag,
} from "next/cache";

import {
  listCountryCatalog,
} from "@/server/countries/country-catalog";

import {
  WORLD_NEWS_CACHE_TAG,
} from "@/server/news/news-cache";

import {
  getSiteUrl,
  getStoryUrl,
} from "@/server/site/get-site-url";

import {
  findStoredStories,
} from "@/server/stories/story.persistence";

const SITEMAP_STORY_LIMIT =
  500;

const STATIC_PATHS = [
  "/",
  "/noticias",
  "/politica",
  "/economia",
  "/paises",
  "/termos",
  "/privacidade",
];

export default async function sitemap():
  Promise<
    MetadataRoute.Sitemap
  > {
  "use cache";

  cacheLife(
    "hours",
  );

  cacheTag(
    WORLD_NEWS_CACHE_TAG,
  );

  const siteUrl =
    getSiteUrl();

  const stories =
    await findStoredStories(
      {
        take:
          SITEMAP_STORY_LIMIT,
      },
    );

  return [
    ...STATIC_PATHS.map(
      (path) => ({
        url:
          new URL(
            path,
            siteUrl,
          ).toString(),
      }),
    ),

    ...listCountryCatalog().map(
      (country) => ({
        url:
          new URL(
            `/paises/${country.slug}`,
            siteUrl,
          ).toString(),
      }),
    ),

    ...stories.map(
      (story) => ({
        url:
          getStoryUrl(
            story.id,
          ).toString(),

        lastModified:
          story.publishedAtISO ??
          undefined,
      }),
    ),
  ];
}
