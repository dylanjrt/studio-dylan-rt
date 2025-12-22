import {defineField, defineType} from 'sanity'

export const vinylType = defineType({
  name: 'vinyl',
  title: 'Vinyl Writings',
  type: 'document',
  fields: [
    defineField({
      name: 'discogsReleaseId',
      title: 'Discogs Release ID',
      type: 'string',
      validation: (Rule) => Rule.required().error('Discogs Release ID is required'),
      description: 'The Discogs release ID (e.g., "249504" from URL /release/249504-...)',
    }),
    defineField({
      name: 'title',
      title: 'Album Title',
      type: 'string',
      description: 'Auto-filled from Discogs, but can be overridden',
    }),
    defineField({
      name: 'artist',
      title: 'Artist',
      type: 'string',
      description: 'Auto-filled from Discogs, but can be overridden',
    }),
    defineField({
      name: 'writing',
      title: 'Your Writing',
      type: 'array',
      of: [{type: 'block'}],
      description: 'Your personal thoughts, memories, or notes about this record',
    }),
    defineField({
      name: 'rating',
      title: 'Personal Rating',
      type: 'number',
      validation: (Rule) => Rule.min(1).max(10),
      description: 'Optional: Rate this record 1-10',
    }),
    defineField({
      name: 'acquisitionDate',
      title: 'Acquisition Date',
      type: 'date',
      options: {
        dateFormat: 'YYYY-MM-DD',
      },
      description: 'When you acquired this record',
    }),
    defineField({
      name: 'featured',
      title: 'Featured',
      type: 'boolean',
      description: 'Highlight this record on the shelf',
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: 'title',
      artist: 'artist',
      discogsId: 'discogsReleaseId',
    },
    prepare({title, artist, discogsId}) {
      return {
        title: title || `Discogs ID: ${discogsId}`,
        subtitle: artist || 'No artist specified',
      }
    },
  },
})
