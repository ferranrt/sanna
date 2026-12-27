import type { CollectionConfig } from "payload"
import { revalidatePath } from "next/cache"
import {
  FixedToolbarFeature,
  HeadingFeature,
  HorizontalRuleFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from "@payloadcms/richtext-lexical"

import { slugify } from "../src/modules/blog/domain/slugify"

function revalidateBlog(slug?: string | null) {
  revalidatePath("/blog/")
  revalidatePath("/")
  revalidatePath("/sitemap.xml")
  if (slug) {
    revalidatePath(`/blog/${slug}/`)
  }
}

export const Posts: CollectionConfig = {
  slug: "posts",
  labels: {
    singular: "Article",
    plural: "Articles",
  },
  admin: {
    useAsTitle: "title",
    group: "Contingut",
    defaultColumns: ["title", "slug", "updatedAt", "_status"],
    preview: (doc) =>
      typeof doc.slug === "string" ? `/blog/${doc.slug}/` : "/blog/",
  },
  access: {
    read: ({ req: { user } }) => {
      if (user) return true
      return {
        _status: {
          equals: "published",
        },
      }
    },
  },
  versions: {
    drafts: true,
  },
  fields: [
    {
      name: "title",
      type: "text",
      label: "Títol",
      required: true,
    },
    {
      name: "excerpt",
      type: "textarea",
      label: "Resum",
      required: true,
      admin: {
        description: "Text curt que es mostra al llistat del blog.",
      },
    },
    {
      name: "featuredImage",
      type: "upload",
      label: "Imatge destacada",
      relationTo: "media",
    },
    {
      name: "category",
      type: "relationship",
      label: "Categoria",
      relationTo: "categories",
    },
    {
      name: "content",
      type: "richText",
      label: "Contingut",
      required: true,
      editor: lexicalEditor({
        features: ({ rootFeatures }) => [
          ...rootFeatures,
          HeadingFeature({ enabledHeadingSizes: ["h2", "h3", "h4"] }),
          FixedToolbarFeature(),
          InlineToolbarFeature(),
          HorizontalRuleFeature(),
        ],
      }),
    },
    {
      name: "publishedAt",
      type: "date",
      label: "Data de publicació",
      admin: {
        position: "sidebar",
        date: {
          pickerAppearance: "dayAndTime",
        },
      },
      hooks: {
        beforeChange: [
          ({ siblingData, value }) => {
            if (siblingData._status === "published" && !value) {
              return new Date()
            }
            return value
          },
        ],
      },
    },
    {
      name: "slug",
      type: "text",
      label: "Slug",
      required: true,
      unique: true,
      index: true,
      admin: {
        position: "sidebar",
      },
      hooks: {
        beforeValidate: [
          ({ value, data }) => {
            if (typeof value === "string" && value.length > 0) {
              return slugify(value)
            }
            if (typeof data?.title === "string") {
              return slugify(data.title)
            }
            return value
          },
        ],
      },
    },
  ],
  hooks: {
    afterChange: [
      ({ doc, previousDoc }) => {
        revalidateBlog(typeof doc.slug === "string" ? doc.slug : null)
        if (
          previousDoc &&
          typeof previousDoc.slug === "string" &&
          previousDoc.slug !== doc.slug
        ) {
          revalidateBlog(previousDoc.slug)
        }
      },
    ],
    afterDelete: [
      ({ doc }) => {
        revalidateBlog(typeof doc.slug === "string" ? doc.slug : null)
      },
    ],
  },
}
