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

Em **Gerenciar anúncios**, informe o produto, a URL HTTPS da imagem e o preço. Publique o anúncio e volte a **Ver ofertas**. A pesquisa por Câm encontra a câmera ativa.

_Interface executada localmente com React Native Web. A captura não inclui recursos nativos, como notificações e alertas do sistema._

| Busca de ofertas | Anúncio publicado | Resultado da busca |
| --- | --- | --- |
| <img src="docs/fluxo/1.png" width="310" alt="Busca de ofertas"> | <img src="docs/fluxo/2.png" width="310" alt="Anúncio publicado"> | <img src="docs/fluxo/3.png" width="310" alt="Resultado da busca"> |
<!-- /fluxo -->
