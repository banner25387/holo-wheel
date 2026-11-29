# Wheel / ルーレット / 轉盤

An unofficial, fan-made spinning wheel for streams: pick members, then draw winners or split them into teams. Works with OBS (Window Capture or Browser source).

非公式のファンメイドツールです。メンバーを選んで抽選・チーム分けができる配信用ルーレットで、OBS で使えます（ウィンドウキャプチャ／ブラウザソース）。

非官方粉絲自製的直播用轉盤：勾選成員後抽人或分隊，可搭配 OBS 使用（視窗擷取或瀏覽器來源）。

> This project is not affiliated with or endorsed by COVER Corporation. Talent names and related rights belong to COVER Corporation. Please follow the hololive production derivative works guidelines (<https://hololivepro.com/en/terms/>).
>
> 本ツールはカバー株式会社とは関係ありません。ホロライブプロダクションの二次創作ガイドライン（<https://hololivepro.com/terms/>）に従ってご利用ください。
>
> 本工具與 COVER 株式會社無關，使用時請遵守 hololive production 二次創作規範。

- **Online / オンライン版 / 線上版**: <https://banner25387.github.io/holo-wheel/>
- **How to use / 使い方 / 使用方法**: <https://banner25387.github.io/holo-wheel/help.html>
- **Offline download / オフライン版 / 單機版**: <https://banner25387.github.io/holo-wheel/holo-wheel.zip>

## Features / 機能 / 功能

- **Draw / 抽選 / 抽人**: weights, remove winner, auto-split when 2 remain
- **Teams / チーム分け / 分隊**: team count, labels (ABCD / 1234 / custom), team sizes; one slot per segment, shuffled
- **History / 履歴 / 紀錄**: every spin is saved in your browser; export to CSV
- **Languages / 言語 / 語言**: 日本語 / English / 繁體中文 (`?lang=ja` / `?lang=en` / `?lang=zh`)

## Use with OBS / OBS での使い方 / OBS 用法

1. Open the wheel in your browser and click **🪟 Open display window**. A green-screen window with only the wheel opens.
2. In OBS, add a **Window Capture** of that window.
3. Right-click the source → Filters → add **Color Key** (Key Color Type: Custom Color, `#00FF00`) with a low Similarity, so only the green is removed.
4. Add **Crop/Pad** and set Top to about 70 to cut off the window's title bar and address bar.
5. Use the original page; the display window stays in sync.

Or add the page itself as a Browser source, set the background to Transparent, and use right-click → Interact. Details: [How to use](https://banner25387.github.io/holo-wheel/help.html?lang=en).

---

1. ブラウザでルーレットを開き、**🪟 表示ウィンドウを開く** を押します。ルーレットだけのグリーンバックのウィンドウが開きます。
2. OBS で、そのウィンドウの **ウィンドウキャプチャ** を追加します。
3. ソースを右クリック →「フィルタ」→ **カラーキー** を追加し、「色キーの種類」を「カスタム色」・`#00FF00` にし、「類似性」を低めにして緑だけを消します。
4. **クロップ/パッド** を追加し、「上」を 70 前後にしてタイトルバーとアドレスバーを切り取ります。
5. あとは元のページで操作すると、表示ウィンドウも同期します。

このページをそのままブラウザソースにして背景を「透過」にし、右クリック →「対話 (操作)」で操作する方法もあります。詳しくは[使い方](https://banner25387.github.io/holo-wheel/help.html?lang=ja)へ。

---

1. 用瀏覽器開轉盤，按 **🪟 開啟顯示視窗**，會開出只有轉盤的綠幕視窗。
2. OBS 新增 **視窗擷取**，選這個視窗。
3. 對來源按右鍵 →「濾鏡」→ 加 **色彩鍵**，「關鍵顏色類型」選「自訂色彩」填 `#00FF00`、「相似性」調低，只去掉綠色。
4. 再加 **剪裁/填充**，「上方」填 70 左右，裁掉視窗的標題列和網址列。
5. 之後在原本的頁面操作，顯示視窗會同步。

也可以把頁面直接當瀏覽器來源，背景切成「透明」，右鍵 →「互動」操作。詳見[使用方法](https://banner25387.github.io/holo-wheel/help.html?lang=zh)。

## Offline / オフライン版 / 單機版

Download `holo-wheel.zip`, unzip, and open `index.html`. No internet connection needed.

`holo-wheel.zip` を解凍して `index.html` を開くだけで、インターネット接続なしで使えます。

下載 `holo-wheel.zip`，解壓後開 `index.html` 即可，不需網路。

## Member list / メンバーリスト / 成員名單

Edit `members.js` to add or remove members. Oshi marks are taken from each talent's official X display name (as of 2026-11-30).

`members.js` でメンバーを追加・削除できます。推しマークは各タレントの公式 X の表示名から取得しています（2026-11-30 時点）。

成員名單可在 `members.js` 增刪。推しマーク取自各成員官方 X 帳號的顯示名稱（2026-11-30 當時）。

## Terms of use / 利用規約 / 使用條款

- Free for anyone to use, including hololive talents and other streamers, on monetized streams and videos. No credit required.
- You may modify it for your own use.
- Do not sell this tool, include it in paid products, or redistribute it for commercial purposes.
- Talent names and related rights belong to COVER Corporation and are not covered by these terms.

---

- hololive 所属タレントの皆さまを含め、どなたでも無料でご利用いただけます（収益化された配信・動画も可）。クレジット表記は不要です。
- ご自身の利用のための改変は自由です。
- 本ツールの販売、有料コンテンツへの組み込み、営利目的での再配布は禁止します。
- タレント名などの権利はカバー株式会社に帰属し、本規約の対象外です。

---

- 任何人皆可免費使用，包含 hololive 成員與其他實況主，收益化的直播與影片也可以，不需標註出處。
- 可為自己使用而修改。
- 禁止販售本工具、放進付費內容，或以營利目的再散布。
- 成員名稱等權利屬於 COVER 株式會社，不在本條款範圍內。
