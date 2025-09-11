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
      name: 'soundCloudEmbedUrl',
      title: 'SoundCloud Embed URL',
      type: 'url',
      validation: (Rule) => Rule.required().uri({scheme: ['https']}),
      description:
        'Paste the SoundCloud embed URL here (required). Example: https://w.soundcloud.com/player/?url=...',
    }),
    defineField({
      name: 'youtubeUrl',
      title: 'YouTube URL',
      type: 'url',
      validation: (Rule) => Rule.required().uri({scheme: ['https']}),
      description:
        'Paste the YouTube URL here (required). Example: https://www.youtube.com/watch?v=yglxiap3qX8',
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
    defineField({
      name: 'primaryGenre',
      title: 'Primary Genre',
      type: 'string',
      validation: (Rule) => Rule.required().error('Primary genre is required'),
      description: 'Main genre of the mix (e.g., Techno, House, Ambient)',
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
