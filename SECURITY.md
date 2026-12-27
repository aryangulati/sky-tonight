# SkyTonight Security

Frontend is public static code hosted on GitHub Pages. No secrets belong in this repository.

Never commit:
- Stripe secret keys or webhook secrets
- Firebase Admin SDK keys
- Apple private keys (.p8)
- Passwords, tokens, database credentials

Security model:
- Firebase Authentication for Google, Apple and user ID/password
- Firestore rules: users can read/write only `users/{theirUid}/**`
- Payment checkout handled by provider; Premium unlock only after verified webhook on a server/Cloudflare Worker
- GitHub account protected with strong password and 2FA
