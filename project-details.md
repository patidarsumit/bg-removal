# Project Details

## Overview

This project is a background-removal web application for product images. It is designed as a lightweight internal studio tool where a user can upload one or more product shots, remove the background locally on the server, review the output, and store the final cutouts in a gallery.

The current implementation is positioned as a POC, but the structure is already clean enough to extend into a more production-ready workflow.

## Overall Flow

1. A user lands on the upload page.
2. They drag and drop PNG or JPG product images.
3. They choose a product category and whether they want:
   - preview before save
   - direct save
4. The frontend sends the files to the upload API.
5. The server stores the original file in `public/uploads`.
6. The server runs background removal using the local IMG.LY model.
7. The processed transparent PNG is written to `public/processed`.
8. Prisma stores image metadata in SQLite, including:
   - original file path
   - processed file path
   - category
   - status
   - saved flag
   - timestamps
9. If preview mode is enabled, the image goes to a review state and the user is redirected to a compare screen.
10. If direct save is enabled, the image is immediately marked as saved and appears in the gallery.
11. In the gallery, users can:
   - filter images
   - open preview
   - download images
   - toggle saved state
   - delete images

## Tech Stack

### 1. Next.js 14

We are using Next.js 14 with the App Router.

Why:
- It gives us a simple full-stack structure in a single project.
- API routes and frontend pages live in one codebase.
- It works well for internal tools and fast prototyping.
- Server routes make it easy to handle file uploads and background processing.

Where it is used:
- `app/page.tsx` for upload
- `app/gallery/page.tsx` for gallery
- `app/preview/[id]/page.tsx` for comparison/review
- `app/api/*` for backend endpoints

### 2. React

React is the UI layer used through Next.js.

Why:
- It makes the upload flow, gallery interactions, and preview UX easy to build.
- Component reuse keeps the UI maintainable.

Where it is used:
- `components/Dropzone.tsx`
- `components/ImageCard.tsx`
- `components/BeforeAfterSlider.tsx`
- `components/FilterBar.tsx`
- `components/Navbar.tsx`

### 3. TypeScript

The app is written in TypeScript.

Why:
- It makes API and component contracts safer.
- It reduces mistakes when working with image records, route params, and UI props.
- It is a good default for growing a codebase beyond a quick prototype.

### 4. Tailwind CSS

Tailwind is used for styling, with a small layer of custom global CSS.

Why:
- Fast UI iteration.
- Good fit for building a branded internal tool without a heavy CSS architecture.
- Easy to keep styling consistent across upload, preview, and gallery screens.

Where it is used:
- utility classes throughout the app
- shared styling in `app/globals.css`
- design tokens in `tailwind.config.js`

### 5. Prisma

Prisma is the ORM used to talk to the database.

Why:
- It gives us a clean database access layer.
- It is easy to model and query images and settings.
- Good developer experience for a small full-stack app.

Where it is used:
- `lib/db.ts`
- `prisma/schema.prisma`
- all API routes that read or write image/settings data

### 6. SQLite

SQLite is the current database.

Why:
- Very simple setup for a local POC.
- No separate database server required.
- Easy to run locally and test quickly.

Tradeoff:
- Fine for local/internal prototype usage.
- Not ideal for high concurrency or large-scale deployment.

### 7. @imgly/background-removal-node

This is the core background-removal engine.

Why:
- Runs locally on the server.
- No external API key needed.
- Good fit for privacy-sensitive image handling.
- Keeps the product experience simple: upload, process, review.

Where it is used:
- `lib/removeBackground.ts`

## Why This Stack Makes Sense

This stack is a strong fit for the current goal because it optimizes for:

- fast development
- simple local setup
- minimal infrastructure
- full control over uploaded images
- no dependency on third-party SaaS APIs for the core background-removal step

For a POC or internal studio tool, this is a practical combination. It keeps the architecture small while still supporting a complete product flow.

## Current Data Model

### Image

Stores:
- filename
- original image path
- processed image path
- processing status
- saved state
- category
- created and processed timestamps

### Settings

Currently stores:
- `previewBeforeSave`

Note:
- the settings API exists, but this setting is not fully wired into the UI yet

## Current API Endpoints

### `POST /api/upload`

Handles:
- multipart upload
- local file storage
- background removal
- database record creation and update

### `GET /api/images`

Handles:
- gallery listing
- filtering by category
- filtering by saved/pending state
- search by filename
- date filtering

### `PATCH /api/images/[id]`

Handles:
- save toggle
- status updates

### `DELETE /api/images/[id]`

Handles:
- deleting DB records
- deleting original and processed files from disk

### `GET/PATCH /api/settings`

Handles:
- fetching and updating app-level settings

## File Storage Strategy

The app currently stores files on the local filesystem:

- originals in `public/uploads`
- processed outputs in `public/processed`

Why:
- simplest possible setup for a POC
- fast to implement
- no cloud storage dependency

Tradeoff:
- not ideal for distributed or serverless production deployment
- would likely move to object storage later, such as S3 or similar

## Current Strengths

- Clean end-to-end upload to review to gallery flow
- Local AI processing
- Minimal infrastructure requirements
- Easy to run and demo
- Good UI separation with reusable components

## Current Limitations

- File storage is local-only
- SQLite is local-only for practical purposes
- Upload processing is sequential
- Error feedback in the UI can still be improved
- Settings support exists but is only partially integrated
- Preview page currently fetches all images and then filters client-side for one item

## Good Next Steps

If this project evolves beyond a POC, strong next steps would be:

1. Improve upload error feedback in the UI.
2. Fetch preview data by image id directly instead of loading the full list.
3. Move file storage to cloud/object storage.
4. Move from SQLite to Postgres if multi-user or hosted deployment is needed.
5. Add job progress tracking if processing larger batches.
6. Add authentication if this becomes a shared internal tool.

