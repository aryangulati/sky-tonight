# SkyTonight Push Alert Server

Real push needs three pieces:
1. Browser subscription (implemented in the web app with service worker `sw.js`)
2. Stored subscription + alert preferences in Firestore under the signed-in user
3. Sender server with VAPID private key secret

Deploy sender on Cloudflare Workers free plan:
- Create Worker `skytonight-push`
- Add secrets: `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT`, `ADMIN_TOKEN`
- Add cron trigger every 15 minutes
- Sender checks ISS pass, aurora Kp, Starlink train, launch and meteor windows, then sends only the best-minute alert

Never commit VAPID private key or Firebase service-account JSON.
