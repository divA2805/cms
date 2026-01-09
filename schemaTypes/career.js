export default {
  name: 'jobPost',
  title: 'Job Postings',
  type: 'document',
  fields: [
    {
      name: 'role',
      title: 'Job Role',
      type: 'string',
      validation: Rule => Rule.required()
    },
    {
      name: 'department',
      title: 'Department',
      type: 'string'
    },
    {
      name: 'location',
      title: 'Location',
      type: 'string'
    },
    {
      name: 'description',
      title: 'Job Description',
      type: 'array',
      of: [{type: 'block'}]
    },
    {
      name: 'isActive',
      title: 'Is Hiring?',
      type: 'boolean',
      initialValue: true
    }
  ],
}