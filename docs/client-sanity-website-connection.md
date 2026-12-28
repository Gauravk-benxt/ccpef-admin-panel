# Connect the client's Sanity project to the website

## What this repository contains

This repository contains the Sanity Studio, not the public website. The Studio is currently configured to use project `6yb0i9jf` and dataset `production` in `sanity.config.ts` and `sanity.cli.ts`. Its schemas define `event` and `newsletter` documents.

The website must be connected separately in its own frontend repository. Signing in to the client's Sanity account in VS Code or the Studio does not make website pages fetch or display content.

## 1. Confirm project access and content

1. Have the client invite your Sanity user to project `6yb0i9jf` with the access needed to work on the Studio and dataset.
2. Confirm the dataset name with the client. This Studio currently uses `production`.
3. Confirm that the content was created in this project and dataset, uses the `event` or `newsletter` document type, and is published if it should appear on a public website.

The Organization ID is for organization-level management. The Studio and website need the project ID and dataset name.

## 2. Point and deploy the Studio

Keep the `projectId` and `dataset` values in `sanity.config.ts` and `sanity.cli.ts` aligned with the client's project and dataset. The current values are `6yb0i9jf` and `production`.

Run the Studio locally with `npm run dev`. When ready to publish Studio changes, sign in to the Sanity CLI with an account that can deploy to the client project, then run `npm run deploy`. Deploying the Studio does not copy documents from another Sanity project.

## 3. Connect the website frontend

In the website's frontend repository:

1. Install the Sanity client:

   ```sh
   npm install @sanity/client
   ```

2. Add the public project settings to the frontend's local environment file and its hosting provider's environment settings:

   ```env
   VITE_SANITY_PROJECT_ID=6yb0i9jf
   VITE_SANITY_DATASET=production
   ```

   These values identify the project and dataset; they are not credentials. Do not put an API token in a `VITE_*`, `NEXT_PUBLIC_*`, `PUBLIC_*`, or other browser-exposed variable.

3. Create a client in the frontend, for example `src/lib/sanity.ts` in a Vite app:

   ```ts
   import {createClient} from '@sanity/client'

   const projectId = import.meta.env.VITE_SANITY_PROJECT_ID
   const dataset = import.meta.env.VITE_SANITY_DATASET

   if (!projectId || !dataset) {
     throw new Error('Set VITE_SANITY_PROJECT_ID and VITE_SANITY_DATASET')
   }

   export const sanity = createClient({
     projectId,
     dataset,
     apiVersion: '2026-12-28',
     useCdn: true,
     perspective: 'published',
   })
   ```

   For a different frontend framework, use that framework's supported environment-variable syntax. Keep the project ID and dataset aligned with the Studio.

4. Fetch only the fields needed by the page. These example GROQ queries match the schemas in this repository:

   ```ts
   import {sanity} from './lib/sanity'

   export function fetchEvents() {
     return sanity.fetch(`
       *[_type == "event"] | order(date asc) {
         _id,
         title,
         date,
         type,
         status,
         time,
         place,
         facilitator,
         text,
         seats,
         registerHref,
         "imageUrl": image.asset->url
       }
     `)
   }

   export function fetchNewsletters() {
     return sanity.fetch(`
       *[_type == "newsletter"] | order(date desc) {
         _id,
         title,
         date,
         description,
         "imageUrl": image.asset->url,
         "pdfUrl": pdf.asset->url
       }
     `)
   }
   ```

5. Render the returned data in the website's pages/components, then test with a published document in the client's project.

## Dataset access and tokens

For a website that displays only published content, use a public dataset and query it without a token. The client should decide whether the dataset may be public; never make a dataset public if it contains private or unreleased content.

If the dataset is private or the website needs drafts, fetch through server-only code. Store any required token in the hosting provider's secret settings and never expose it to browser code, Studio configuration, or source control. Preview access should also go through server-side code.

If browser requests are blocked by CORS, have a project administrator configure the exact website origin in the Sanity project's CORS settings. Do not use a wildcard origin as a shortcut.

## If content still does not appear

- Check that the website and Studio both use project `6yb0i9jf` and dataset `production`.
- Check that the document type is `event` or `newsletter`; those are the types currently defined by this Studio.
- Publish the document. The website client above uses the `published` perspective, so drafts are not returned.
- Check that the GROQ query requests the correct fields and that the page renders the query result.
- If content lives in the old project, export/import it separately; changing the project ID does not migrate data.
