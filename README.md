# Wheel / ルーレット / 轉盤

An unofficial, fan-made spinning wheel for streams: pick members, then draw winners or split them into teams. Works as an OBS browser source.

非公式のファンメイドツールです。メンバーを選んで抽選・チーム分けができる配信用ルーレットで、OBS のブラウザソースとして使えます。

非官方粉絲自製的直播用轉盤：勾選成員後抽人或分隊，可直接當 OBS 瀏覽器來源。

> This project is not affiliated with or endorsed by COVER Corporation. Talent names belong to their respective owners. Please follow COVER's derivative work guidelines (https://hololivepro.com/en/terms/).
> 本ツールはカバー株式会社とは関係ありません。カバー株式会社の二次創作ガイドライン（https://hololivepro.com/terms/）に従ってご利用ください。
> 本工具與 COVER 公司無關，請遵守 COVER 二次創作規範。

- **Online / オンライン / 線上版**: https://banner25387.github.io/holo-wheel/
- **Offline download / オフライン版 / 單機版**: https://banner25387.github.io/holo-wheel/holo-wheel.zip

## Features / 機能 / 功能

- **Draw / 抽選 / 抽人**: weights, remove winner, auto-split when 2 remain
- **Teams / チーム分け / 分隊**: team count, labels (ABCD / 1234 / custom), team sizes; one slot per segment, shuffled
- **History / 履歴 / 紀錄**: every spin is saved in your browser; export to CSV
- **Languages / 言語 / 語言**: 日本語 / English / 中文 (`?lang=ja` / `?lang=en` / `?lang=zh`)

## Use with OBS / OBS での使い方 / OBS 用法

1. Open the page, click **📺 OBS setup** and copy the two URLs.
2. **Control panel**: OBS → Docks → Custom Browser Docks → paste the `?view=control` URL.
3. **Display**: add a Browser source → uncheck "Local file" → paste the `?view=display` URL (1920×1080).
4. Set the background to **Transparent** in the control panel.

---

1. ページを開き **📺 OBS設定** から2つのURLをコピー。
2. **操作パネル**：OBS →「ドック」→「カスタムブラウザドック」に `?view=control` のURL。
3. **表示用**：「ブラウザ」ソースを追加 →「ローカルファイル」のチェックを外し `?view=display` のURL（1920×1080）。
4. 操作パネルで背景を **透過** に。

---

1. 開啟頁面，按 **📺 OBS 設定**，複製兩個網址。
2. **控制台**：OBS →「停駐窗」→「自訂瀏覽器停駐窗」，貼 `?view=control` 網址。
3. **顯示頁**：新增「瀏覽器」來源 → 取消「本機檔案」→ 貼 `?view=display` 網址（1920×1080）。
4. 在控制台把背景設成 **透明**。

## Offline / オフライン版 / 單機版

Download `holo-wheel.zip`, unzip, and open `index.html` (no internet needed). In OBS, add `index.html` as a Browser source with "Local file" checked, and operate it with right-click → Interact.

`holo-wheel.zip` を解凍して `index.html` を開くだけで使えます（ネット不要）。OBS では「ローカルファイル」にチェックして `index.html` をブラウザソースにし、右クリック →「対話」で操作してください。

下載 `holo-wheel.zip`，解壓後直接開 `index.html`（不用網路）。OBS 裡新增瀏覽器來源、勾「本機檔案」選 `index.html`，右鍵 →「互動」操作。

## Member list / メンバーリスト / 成員名單

Edit `members.js` to add or remove members. Colors are approximate, not official.

## Terms of use / 利用規約 / 使用條款

- Free for anyone to use, including hololive talents and other streamers, on monetized streams and videos. No credit required.
- You may modify it for your own use.
- Do not sell this tool, include it in paid products, or redistribute it for commercial purposes.
- Talent names belong to COVER Corporation and are not covered by these terms.

---

- hololive 所属タレントの皆さまを含め、どなたでも無料でご利用いただけます（収益化された配信・動画も可）。クレジット表記は不要です。
- ご自身の利用のための改変は自由です。
- 本ツールの販売、有料コンテンツへの組み込み、営利目的での再配布はご遠慮ください。
- タレント名の権利はカバー株式会社に帰属し、本規約の対象外です。

---

- 任何人皆可免費使用，包含 hololive 成員與其他實況主，收益化的直播與影片也可以，不需標註出處。
- 可為自己使用而修改。
- 禁止販售本工具、放進付費內容，或以營利目的再散布。
- 成員名稱的權利屬於 COVER 公司，不在本條款範圍內。
