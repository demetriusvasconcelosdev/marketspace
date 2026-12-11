# Marketspace

Publish local listings, preview images and search active offers.

## Run locally

Install dependencies with `npm install`. Run `npm run check` for TypeScript and `npx expo start` to launch the Metro server. Open the app in a compatible Expo client.

Single-user prototype with URL images. Account authentication, server synchronization and file uploads are pending. Records are stored locally on this device.

## Project structure

The native screen in src/ui consumes listings rules from src/domain. The state hook accepts a storage contract and uses AsyncStorage through the infrastructure adapter.

## Verification

Run `node --test tests/*.mjs` on Node 24 and `npm run check`.
