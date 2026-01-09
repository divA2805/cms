// schemas/jobOpening.js
export default {
  name: 'jobOpening',
  title: 'Job Openings',
  type: 'document',
  fields: [
    // --- SECTION A: CORE INFO ---
    { name: 'title', title: 'Job Title', type: 'string', validation: Rule => Rule.required() },
    { name: 'location', title: 'Location', type: 'string', validation: Rule => Rule.required() },
    { 
      name: 'employmentType', 
      title: 'Employment Type', 
      type: 'string', 
      options: { list: ['Full Time', 'Contract', 'Internship', 'Remote'] },
      validation: Rule => Rule.required() 
    },
    { name: 'experience', title: 'Experience Level', type: 'string' },
    { name: 'summary', title: 'Short Summary', type: 'text', rows: 3, validation: Rule => Rule.required().max(160) },

    // --- SECTION B: DETAILED CONTENT ---
    { 
      name: 'description', 
      title: 'Job Description', 
      type: 'array', 
      of: [{type: 'block'}], 
      validation: Rule => Rule.required() 
    },

    // --- SECTION C: APPLY CONFIG ---
    {
      name: 'applyMode',
      title: 'Apply Mode',
      type: 'string',
      options: { list: ['Email', 'External Link', 'Internal Form'] },
      validation: Rule => Rule.required()
    },
    {
      name: 'applyEmail',
      title: 'Apply Email',
      type: 'string',
      hidden: ({document}) => document?.applyMode !== 'Email'
    },
    {
      name: 'applyUrl',
      title: 'Apply URL',
      type: 'url',
      hidden: ({document}) => document?.applyMode !== 'External Link'
    },
    {
      name: 'enableInternalApply',
      title: 'Enable Internal Apply Form',
      type: 'boolean',
      initialValue: false,
      hidden: ({document}) => document?.applyMode !== 'Internal Form'
    }
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'location'
    }
  }
}