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
- JPG, PNG and WebP are re-encoded (this removes photo metadata). Everything else is zipped.
- PDFs, videos and Office files are already compressed, so expect small savings.
