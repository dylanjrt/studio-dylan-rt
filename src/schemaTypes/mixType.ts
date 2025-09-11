import {defineField, defineType} from 'sanity'

export const mixType = defineType({
  name: 'mixes',
  title: 'Mixes',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required().error('Title is required'),
      description: 'Title of the mix',
    }),
    defineField({
      name: 'soundCloudEmbed',
      title: 'SoundCloud Embed Iframe',
      type: 'text',
      validation: (Rule: RuleType) => Rule.required(),
      description:
        'Paste the full SoundCloud embed iframe here (required). Example: <iframe ... ></iframe>',
    }),
    defineField({
      name: 'youtubeEmbed',
      title: 'YouTube Embed Iframe',
      type: 'text',
      validation: (Rule: RuleType) => Rule.required(),
      description:
        'Paste the full YouTube embed iframe here (required). Example: <iframe ... ></iframe>',
    }),
    defineField({
      name: 'releaseDate',
      title: 'Release Date',
      type: 'date',
      validation: (Rule: RuleType) => Rule.required(),
      options: {
        dateFormat: 'YYYY-MM-DD',
      },
    }),
  ],
  orderings: [
    {
      title: 'Release Date, New → Old',
      name: 'releaseDateDesc',
      by: [{field: 'releaseDate', direction: 'desc'}],
    },
    {
      title: 'Title, A-Z',
      name: 'titleAsc',
      by: [{field: 'title', direction: 'asc'}],
    },
  ],
})
