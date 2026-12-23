
import {defineField, defineType} from 'sanity'

// Defines the event document and its editable fields.
export const event = defineType({
  name: 'event',
  title: 'Events',
  type: 'document',

  fields: [
    // The date on which the event takes place.
    defineField({
      name: 'date',
      title: 'Event Date',
      type: 'date',
      validation: (Rule) => Rule.required(),
    }),
    // The event category, selected from the listed options.
    defineField({
      name: 'type',
      title: 'Event Type',
      type: 'string',
      options: {
        list: [
          {title: 'Community Meetup', value: 'Community Meetup'},
          {title: 'Workshop', value: 'Workshop'},
          {title: 'Training', value: 'Training'},
          {title: 'Other', value: 'Other'},
        ],
      },
    }),
    // Whether the event is upcoming, completed, or cancelled.
    defineField({
      name: 'status',
      title: 'Event Status',
      type: 'string',
      options: {
        list: [
          {title: 'Upcoming', value: 'Upcoming'},
          {title: 'Completed', value: 'Completed'},
          {title: 'Cancelled', value: 'Cancelled'},
        ],
      },
    }),
    // The event name; every event must have one.
    defineField({
      name: 'title',
      title: 'Event Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    // The event's time or duration.
    defineField({
      name: 'time',
      title: 'Event Duration / Time',
      type: 'string',
    }),
    // The venue or location for the event.
    defineField({
      name: 'place',
      title: 'Event Location',
      type: 'string',
    }),
    // The person leading or hosting the event.
    defineField({
      name: 'facilitator',
      title: 'Facilitator',
      type: 'string',
    }),
    // A longer description of the event.
    defineField({
      name: 'text',
      title: 'Event Description',
      type: 'text',
    }),
    // The event image, with hotspot cropping enabled.
    defineField({
      name: 'image',
      title: 'Event Image',
      type: 'image',
      options: {hotspot: true},
    }),
    // Text describing the number or availability of seats.
    defineField({
      name: 'seats',
      title: 'Seats Information',
      type: 'string',
    }),
    // The link attendees use to register.
    defineField({
      name: 'registerHref',
      title: 'Registration Link',
      type: 'string',
    }),
  ],
})
