# SkyTonight

One sky moment, every night.

SkyTonight watches the real Earth and the satellites above it, then tells millions of people the single moment worth stepping outside for: ISS flyovers, aurora, Starlink trains, Moonlight, meteors and launches.

## Live demo

GitHub Pages: https://aryangulati.github.io/sky-tonight/

## What is built

- Fresh editorial/aurora UI, different from a dark dashboard
- Real-shape Earth: oblate spheroid, flattened at the poles using Earth's equatorial/polar ratio
- Real-time day/night imaging: Blue Marble daylight blending into city lights at the terminator
- Live satellites from CelesTrak orbital elements, propagated with SGP4 every second
- ISS, bright visual satellites and a Starlink sample on the globe
- Click a satellite to select it; follow ISS live
- Tonight Score for a chosen city or browser location
- Next ISS pass search with peak elevation and compass direction
- NOAA planetary Kp index translated into aurora odds by latitude
- Moon phase and moonlight impact
- Cloud cover forecast (Open-Meteo) blended into Tonight Score
- Best-minute countdown and look direction
- Next 7 nights score strip for retention
- Save places and share tonight card
- Pricing approved 2026-12-27: Free; Premium **$0.99/month** or **$9.99/year** (push annual); Family $2.99/month later; Pro/API later. Waitlist only in demo, no card taken
- Sign-in UI for all three: **Google, Apple, and user ID/password** (Firebase Auth-ready; local demo mode until the free Spark project config is added)

## Data sources

- CelesTrak GP/TLE orbital elements
- NOAA Space Weather Prediction Center planetary K-index
- NASA Blue Marble / city-lights Earth textures via three-globe examples
- Three.js + satellite.js

## Honest limits

- Pass predictions are advisory for sky watching, not navigation.
- Weather, horizon and light pollution decide final visibility.
- Premium payment is not connected yet; the demo collects a local waitlist only.
- Starlink layer is a sample for performance, not the full constellation.

## Roadmap

1. Apple Developer setup to enable Apple sign-in; saved places/alerts sync
2. Push alerts for best minute only
3. Photo mode: direction, elevation, countdown, phone settings
4. Dark-sky spots and light-pollution layer
5. Starlink trains, launches, meteors, eclipses
6. Premium checkout after waitlist validation: web Stripe first ($0.99/month hook, $9.99/year push), app-store subscriptions later

## New launch features

- Photo Minute mode: compass needle, direction, elevation, countdown, phone camera settings
- Dark-sky map with NASA GIBS VIIRS Black Marble light-pollution tiles + Open-Meteo cloud grid
- Starlink train cluster check from live orbital sample
- Rocket launch feed from Launch Library 2
- Meteor shower calendar
- Dedicated alert toggles: ISS, aurora, Starlink, launch, meteor
- Web push service worker + subscription storage; sender server code in `worker/push-server.js`
