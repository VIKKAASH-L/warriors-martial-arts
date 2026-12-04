# Warriors Martial Arts Academy — Premium local full-stack website

A local-first React + Vite + Node.js + Express + MongoDB website. The design uses a premium black/red martial-arts identity and the academy banners supplied by the owner. Deployment is intentionally not configured; finish local testing first.

## Included updates

- Cinematic black/red public website, responsive for mobile/tablet/desktop.
- Automatic Warriors logo-reveal intro using the exact video supplied by the academy; no logo overlay, text or Enter button. The intro plays on each fresh page load and the homepage appears automatically when the video ends.
- Larger red/black Warriors logo treatment.
- Admin-editable homepage hero text, about text, facilities copy, contact information, logo URL and intro-video URL.
- Homepage photo slider: upload images in Admin → Gallery & slider and choose category `Hero`; slides rotate every 2 seconds.
- Editable programs (add, edit, delete).
- Public Trainer and Player profile pages/sections, managed by admin.
- Achievement entries support an image URL; upload the photo to Gallery and paste its URL into the achievement form.
- Gallery media upload, edit title/category, copy image URL and delete. Gallery category `Hero` controls the homepage slider.
- Dojo management supports add, edit and delete. Admin clicks the map to select the exact location; reverse geocoding attempts to fill the address. Latitude/longitude can also be edited manually.
- Public directions use the saved latitude/longitude, not a text-only approximate address.
- Existing enquiry submission/status management and review moderation retained.
- Local MongoDB Compass connection by default; later switch to Atlas by changing only `MONGODB_URI`.

## Requirements

- Node.js 20.19+ or 22.12+ recommended (LTS)
- npm
- MongoDB Community Server running locally
- MongoDB Compass (optional visual database browser)
- Cloudinary account for admin media uploads (the text/content features work without uploading media)

## 1. Extract and open

Extract the ZIP. Open the extracted `warriors-martial-arts` folder in VS Code.

## 2. Configure the backend

Open a terminal in `server`:

```powershell
Copy-Item .env.example .env
npm install
```

Open `server/.env`. The local MongoDB value should be:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/warriors_martial_arts
```

Set a strong `JWT_SECRET`, your admin email/password, and Cloudinary credentials if you want admin media uploads. Do not share `.env` or commit it.

Then create the admin and start the API:

```bash
npm run seed:admin
npm run dev
```

Health check: http://localhost:5000/api/health

## 3. Configure the frontend

Open a second terminal in `client`:

```powershell
Copy-Item .env.example .env
npm install
npm run dev
```

Keep `VITE_API_URL=http://localhost:5000` in `client/.env`.

Open the website: http://localhost:5173
Admin: http://localhost:5173/admin

## 4. First admin tasks

1. **Website content:** update phone, WhatsApp, address, email, about text and facilities. Set logo/video URL if you upload replacements to Gallery.
2. **Gallery & slider:** upload academy photographs. Use category `Hero` for the homepage slideshow; upload several Hero photos to make the two-second slider run.
3. **Programs:** confirm and edit Karate, Judo, Silambam and Self Defence.
4. **Trainers & players:** upload profile photographs to Gallery, copy the image URL shown on the media card, and paste it into the profile form. Publish trainer and athlete details.
5. **Achievements:** upload a result/medal photograph to Gallery and paste its URL into the achievement form.
6. **Dojo locations:** click the map on the exact dojo entrance/building. Verify the selected marker and coordinates, then save. Edit an existing dojo using the pencil button. Public directions use those saved coordinates.
7. **Enquiries and reviews:** update enquiry statuses and approve only reviews you want published.

## 5. Local database and later Atlas migration

The project uses `MONGODB_URI`. It currently points to local MongoDB Compass/Community Server. After all local testing is complete, change that one variable to your Atlas connection string, allow the server's IP in Atlas Network Access, and restart the backend. No frontend code change is required.

## Notes and limitations

- The academy-supplied logo transition video is bundled at `client/public/warriors-intro.mp4`. It autoplays muted and inline, then the homepage appears automatically when playback ends. A custom video URL can still be set in Website Content.
- Cloudinary credentials are required for uploads. Never put Cloudinary secrets in frontend `.env`.
- Map tiles and reverse geocoding require an internet connection. If reverse geocoding does not return an address, fill the address field manually; the selected coordinates are still saved.
- For trainer/player and achievement photos, upload the image to Gallery first and use its displayed URL in the profile/achievement form.
- Existing records in MongoDB are preserved. The Programs API inserts the four standard programs only if the programs collection is empty.
- Deployment is not included. Do not deploy until the public pages, admin CRUD operations, uploads, map coordinates, enquiries and reviews have been tested locally.


## Direct Cloudinary uploads
The admin Website Content, Programs, Trainers & Players, and Achievements forms now provide direct file selection controls. Files are uploaded through the authenticated `POST /api/uploads` backend endpoint to the `warriors-academy/site-media` Cloudinary folder. The browser receives the secure URL; the Cloudinary API secret remains on the server. Gallery uploads continue to use `POST /api/gallery`.
