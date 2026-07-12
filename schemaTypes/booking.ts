export default {
  name: 'booking',
  title: 'Booking Enquiry',
  type: 'document',
  fields: [

    {
  name: 'bookingId',
  title: 'Booking ID',
  type: 'string',
},

    {
      name: 'fullName',
      title: 'Full Name',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'phone',
      title: 'Phone Number',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'email',
      title: 'Email Address',
      type: 'string',
    },
    {
      name: 'eventDate',
      title: 'Event Date',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'eventType',
      title: 'Event Type',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'eventTypeOther',
      title: 'Event Type (Other)',
      type: 'string',
    },
    {
      name: 'eventVenue',
      title: 'Event Venue',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'hostsRequired',
      title: 'Number of Hosts Required',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'callUpTime',
      title: 'Call-Up Time',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'closingTime',
      title: 'Expected Closing Time',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'outfitPreference',
      title: 'Outfit Preference',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'outfitColour',
      title: 'Outfit Colour or Theme',
      type: 'string',
    },
    {
      name: 'additionalInfo',
      title: 'Additional Information',
      type: 'text',
    },
    {
      name: 'submittedAt',
      title: 'Submitted At',
      type: 'datetime',
    },
    {
      name: 'status',
      title: 'Status',
      type: 'string',
      options: {
        list: [
          { title: 'New', value: 'new' },
          { title: 'Contacted', value: 'contacted' },
          { title: 'Quoted', value: 'quoted' },
          { title: 'Confirmed', value: 'confirmed' },
          { title: 'Declined', value: 'declined' },
        ],
        layout: 'radio',
      },
      initialValue: 'new',
    },
  ],
  preview: {
    select: {
      title: 'fullName',
      subtitle: 'eventType',
    },
  },
  orderings: [
    {
      title: 'Newest First',
      name: 'submittedAtDesc',
      by: [{ field: 'submittedAt', direction: 'desc' }],
    },
  ],
}