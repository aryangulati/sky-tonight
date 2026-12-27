# SkyTonight Privacy

SkyTonight uses your chosen place or browser location only to calculate sky events for that place.

- Sign-in is handled by Firebase Authentication (Google, Apple, or user ID/password). SkyTonight never stores your password.
- Saved places, alert preferences and Premium waitlist choices are stored under your user account in Firestore, protected by rules that allow only you to read/write your data.
- We do not sell location data.
- Satellite, aurora and Moon calculations use public data sources such as CelesTrak and NOAA.
- Payment, when enabled, is handled by the payment provider (for example Stripe or Apple/Google). SkyTonight does not store card numbers.
- You can request deletion of your account data by contacting the project owner through GitHub.

Pass predictions are advisory for sky watching, not navigation or emergency use.
