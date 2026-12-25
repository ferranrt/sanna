import type { CollectionConfig } from "payload"

export const Users: CollectionConfig = {
  slug: "users",
  labels: {
    singular: "Usuari",
    plural: "Usuaris",
  },
  admin: {
    useAsTitle: "email",
    group: "Administració",
  },
  auth: true,
  fields: [
    {
      name: "name",
      type: "text",
      label: "Nom",
    },
  ],
}
