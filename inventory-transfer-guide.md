# Перенос механик инвентаря

Этот файл — практичный чеклист по переносу всех инвентарных механик из текущей сборки в свой проект.

## Что копировать обязательно

Для полного переноса нужно забирать 4 слоя:

1. `out/main/index.js`
2. `out/preload/index.js`
3. `out/renderer/assets/index-BSYD1hhP.js`
4. `out/renderer/assets/index-JWJI8_OS.css`

Также нужно перенести зависимости из `package.json`.

## Что лежит в каждом слое

### 1. Main

Это серверная логика Electron. Без нее UI сам по себе не заработает.

Переносить нужно:

- все IPC-хендлеры `inventory:*`
- все IPC-хендлеры `trade:*`
- все IPC-хендлеры `market:*`
- все IPC-хендлеры `confirmations:*`
- все IPC-хендлеры `badge:*`
- все IPC-хендлеры `checker:*`
- все IPC-хендлеры `storage*`
- связанные `task*`-обработчики, если нужны batch-операции
- события обновления и прогресса для инвентаря, карточек и storage

### 2. Preload

Это мост между UI и `main`.

Переносить нужно весь API-объект `window.api`, особенно методы:

- `getInventoryGames`
- `addCustomGame`
- `removeCustomGame`
- `getInventory`
- `getInventoryCount`
- `getInventorySummary`
- `getInventoryLoadedAccounts`
- `getInventoryLoadStatus`
- `fetchInventory`
- `fetchInventoryMany`
- `clearInventory`
- `getAllGroupedItems`
- `getCardSets`
- `getCardSetsCache`
- `sendCardSets`
- `sendTrade`
- `sendTradeByUrl`
- `tradeItemsAcrossAccounts`
- `getTradeToken`
- `tradeGetOffers`
- `tradeAcceptOffer`
- `tradeDeclineOffer`
- `tradeCancelOffer`
- `marketGetPrice`
- `marketGetPrices`
- `marketSellMany`
- `marketSellAcrossAccounts`
- `marketCancel`
- `marketCancelMany`
- `marketGetMyListings`
- `marketConfirmAll`
- `getConfirmations`
- `respondConfirmation`
- `respondAllConfirmations`
- `getBadgeProgress`
- `getBadgeProgressCache`
- `runBadgeTask`
- `runBadgeIncomplete`
- `stopBadge`
- `stopAllBadges`
- `checkerRun`
- `checkerGetCached`
- `checkerResolveGames`
- `checkerEstimateValue`
- `checkerMarketStatus`
- `storageConnectGC`
- `storageDisconnectGC`
- `storageIsConnected`
- `storageGetUnits`
- `storageGetContents`
- `storageGetInventory`
- `storageDeposit`
- `storageWithdraw`
- `storageRename`

И события:

- `onInventoryUpdated`
- `onCardSetsProgress`
- storage progress/update events

### 3. Renderer

Это весь интерфейс.

Если хочешь перенести именно все механики, нужно переносить:

- модалку инвентаря аккаунта
- вкладку `Инвентарь`
- вкладку `Сеты`
- вкладку `Мои лоты`
- страницу группового инвентаря по всем аккаунтам
- UI массовой продажи
- UI массового трейда
- UI storage units
- роут `/inventory`

### 4. CSS

Нужен стиль для:

- grid инвентаря
- модалок
- trade panel
- listings
- grouped inventory table
- storage UI

Без CSS логика будет работать, но интерфейс развалится.

## Что можно переносить частями

### Вариант A. Только просмотр инвентаря

Нужно:

- `main`: `inventory:*`
- `preload`: методы чтения инвентаря
- `renderer`: вкладка просмотра инвентаря
- `css`: стили модалки и сетки

### Вариант B. Инвентарь + продажа

Дополнительно к просмотру:

- `main`: `market:*`, `confirmations:*`, часть `task*`
- `preload`: все `market*`, `getConfirmations`, `respondConfirmation`
- `renderer`: UI продажи `автобай`, `мин-1`, лоты

### Вариант C. Инвентарь + трейды

Дополнительно к просмотру:

- `main`: `trade:*`
- `preload`: все `trade*`
- `renderer`: отправка на аккаунт и по trade URL

### Вариант D. Полный перенос

Нужно все:

- `inventory`
- `trade`
- `market`
- `confirmations`
- `badge`
- `checker`
- `storage`

## Зависимости

Обязательно проверить и перенести зависимости из `package.json`:

- `axios`
- `globaloffensive`
- `https-proxy-agent`
- `sql.js`
- `steam-session`
- `steam-totp`
- `steam-tradeoffer-manager`
- `steam-user`
- `steamcommunity`
- `ws`

Для UI также нужны:

- `react`
- `react-dom`
- `react-router-dom`

## Практический совет

Если переносишь в свой код, лучше делать так:

1. Сначала перенести `main`-логику и добиться, чтобы IPC работал.
2. Потом перенести `preload`.
3. Потом подключить только просмотр инвентаря.
4. После этого отдельно добавлять продажу, трейды, storage и badges.

## Короткий вывод

Если хочешь перенести вообще все инвентарные механики, не копируй один кусок UI.

Нужен комплект:

- `main`
- `preload`
- `renderer`
- `css`
- `package.json` dependencies

## Быстрый минимум по файлам

- `out/main/index.js`
- `out/preload/index.js`
- `out/renderer/assets/index-BSYD1hhP.js`
- `out/renderer/assets/index-JWJI8_OS.css`
- `package.json`

