import type { CollectionConfig } from "payload"

import { slugify } from "../src/modules/blog/domain/slugify"

export const Categories: CollectionConfig = {
  slug: "categories",
  labels: {
    singular: "Categoria",
    plural: "Categories",
  },
  admin: {
    useAsTitle: "title",
    group: "Contingut",
    defaultColumns: ["title", "slug", "updatedAt"],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: "title",
      type: "text",
      label: "Nom",
      required: true,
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
}
