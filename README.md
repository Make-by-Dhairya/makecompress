# MakeCompress
Firebase project: makebytechd. Hosting site: makecompress.

## One-time setup (Firebase console)
1. Project settings > Your apps: add a Web app (if there isn't one for this site) and link it to the makecompress hosting site.
2. Authentication > Sign-in method: enable Google.
3. Authentication > Settings > Authorized domains: make sure makecompress.web.app is listed.

## Deploy
    npm install -g firebase-tools
    firebase login
    firebase hosting:sites:create makecompress   # only if the site doesn't exist yet
    firebase deploy --only hosting

## Run locally
    firebase serve --only hosting

## Good to know
- Photos (JPG, PNG, WebP, HEIC) are re-encoded, or have metadata removed if that doesn't help. PDFs have their JPG pictures re-compressed and document details removed; signed and password-protected PDFs are left unchanged. Other files are zipped as is, metadata included.
- Target size is best effort: images are resized if needed, PDFs may stay over the limit.
- Libraries are bundled in `public/vendor/` (fflate MIT, pdf-lib MIT, libheif LGPL-3.0, WebP encoder Apache-2.0). No build step.
- Installable and works offline after the first visit (`sw.js`). Change the cache name there if you rename or remove files.
