# Change Log

## Current project changes

- Added an `event` document schema with date, title, type, status, time, location, facilitator, description, image, seating information, and registration link fields. The event date and title are required.
- Added a `newsletter` document schema with a required title and a required PDF file.
- Registered both schemas in `schemaTypes/index.ts` so they are available in the Sanity Studio.
- Added inline comments to the event and newsletter schema definitions to summarize their purpose.
