# Marketspace

Publish local listings, preview images and search active offers.

## Run locally

Install dependencies with `npm install`. Run `npm run check` for TypeScript and `npx expo start` to launch the Metro server. Open the app in a compatible Expo client.

Single-user prototype with URL images. Account authentication, server synchronization and file uploads are pending. Records are stored locally on this device.

## Project structure

The native screen in src/ui consumes listings rules from src/domain. The state hook accepts a storage contract and uses AsyncStorage through the infrastructure adapter.

## Verification

Run `node --test tests/*.mjs` on Node 24 and `npm run check`.

<!-- fluxo -->
## Fluxo da aplicação

Em **Gerenciar anúncios**, informe o produto, a URL HTTPS da imagem e o preço. O anúncio publicado aparece com as opções de pausar e excluir.

_Capturas da interface com React Native Web. Recursos nativos do dispositivo não foram exercitados._

| Busca de ofertas | Anúncio de câmera no gerenciamento |
| --- | --- |
| <img src="docs/fluxo/1.png" width="310" alt="Busca de ofertas"> | <img src="docs/fluxo/2.png" width="310" alt="Anúncio de câmera no gerenciamento"> |
<!-- /fluxo -->
