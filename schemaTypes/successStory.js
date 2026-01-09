export default {
  name: 'successStory',
  title: 'Success Story',
  type: 'document',
  fields: [
    // 1. Industry (Dropdown)
    {
      name: 'industry',
      title: 'Industry',
      type: 'string',
      options: {
        list: [
          { title: 'Banking & Financial Services', value: 'Banking & Financial Services' },
          { title: 'Healthcare & Life Sciences', value: 'Healthcare & Life Sciences' },
          { title: 'Retail & E-Commerce', value: 'Retail & E-Commerce' },
          { title: 'Manufacturing', value: 'Manufacturing' },
          { title: 'Logistics & Supply Chain', value: 'Logistics & Supply Chain' },
          { title: 'Education', value: 'Education' },
          { title: 'Public Sector', value: 'Public Sector' },
          { title: 'Blockchain / Crypto / Web3', value: 'Blockchain / Crypto / Web3' },
        ],
      },
      validation: Rule => Rule.required()
    },

    // 2. Short Summary (For the card)
    {
      name: 'summary',
      title: 'Short Summary',
      type: 'text',
      rows: 3,
      validation: Rule => Rule.required().max(180)
    },

    // 3. Client Challenge (Rich Text)
    {
      name: 'challenge',
      title: 'Client Challenge',
      type: 'array',
      of: [{type: 'block'}], 
      validation: Rule => Rule.required()
    },

    // 4. Our Solution (Rich Text)
    {
      name: 'solution',
      title: 'Our Solution',
      type: 'array',
      of: [{type: 'block'}], 
      validation: Rule => Rule.required()
    },

    // 5. Cover Image
    {
      name: 'coverImage',
      title: 'Cover Image',
      type: 'image',
      options: { hotspot: true },
      validation: Rule => Rule.required()
    },

    // Technical Field: Slug (Needed for the Detail Page URL)
    {
      name: 'slug',
      title: 'Slug (URL Generator)',
      type: 'slug',
      description: 'Click "Generate" to create the URL for this story.',
      options: {
        source: 'summary', // Generates URL from the summary
        maxLength: 96,
      },
      validation: Rule => Rule.required()
    }
  ],
  
  // Custom Preview so the list looks good in Sanity
  preview: {
    select: {
      title: 'industry',
      subtitle: 'summary',
      media: 'coverImage'
    }
  }
}