
import type { Access, CollectionConfig } from 'payload'

const isPayloadAdmin: Access = ({ req }) =>
  req.user?.collection === 'admins'

export const Admins: CollectionConfig = {
  slug: 'admins',

  access: {
    create: async ({ req }) => {
      // Allow existing administrators to create another admin.
      if (req.user?.collection === 'admins') {
        return true
      }

      // Check whether an administrator already exists.
      const { totalDocs } = await req.payload.count({
        collection: 'admins',
        overrideAccess: true,
      })

      // Allow creation only when this is the first administrator.
      return totalDocs === 0
    },

    delete: isPayloadAdmin,
    read: isPayloadAdmin,
    update: isPayloadAdmin,
  },

  admin: {
    useAsTitle: 'email',
  },

  auth: true,

  fields: [],

  versions: false,
}
