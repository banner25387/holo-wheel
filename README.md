# Wheel / ルーレット / 轉盤

An unofficial, fan-made wheel for streams: select members, then draw or split them into teams. Can be used with OBS Window Capture.

非公式のファンメイドによる配信用ルーレットです。メンバーを選んで抽選やチーム分けができ、OBS のウィンドウキャプチャと組み合わせて使えます。

非官方粉絲自製的直播用轉盤：勾選成員後抽人或分隊，可搭配 OBS 視窗擷取使用。

> This tool is not affiliated with COVER. Please follow the hololive production derivative works guidelines (<https://hololivepro.com/en/terms/>) when using it.
>
> 本ツールは COVER とは関係ありません。ご利用の際はホロライブプロダクションの二次創作ガイドライン（<https://hololivepro.com/terms/>）を守ってください。
>
> 本工具與 COVER 無關，使用時請遵守 hololive production 二次創作規範。

> The code, data collection and verification, and the Japanese and English translations of this tool were produced with AI assistance and published after human review.
>
> 本ツールのプログラム、データの収集と検証、日本語・英語への翻訳は、AI の支援を受けて作成し、人による確認を経て公開しています。
>
> 本工具的程式、資料蒐集與查證，以及日文、英文翻譯，由 AI 協助完成，經人工確認後發布。

- **Online / オンライン版 / 線上版**: <https://banner25387.github.io/holo-wheel/>
- **How to use / 使い方 / 使用方法**: <https://banner25387.github.io/holo-wheel/help.html>
- **Offline download / オフライン版 / 單機版**: <https://banner25387.github.io/holo-wheel/holo-wheel.zip>

## Features / 機能 / 功能

- **Draw / 抽選 / 抽人**: weights, remove winner, auto-split when 2 remain
- **Teams / チーム分け / 分隊**: team count, labels (ABCD / 1234 / custom), team sizes; one slot per segment, shuffled
- **History / 履歴 / 紀錄**: every spin is saved in your browser; export to CSV
- **Languages / 言語 / 語言**: 日本語 / English / 繁體中文 (`?lang=ja` / `?lang=en` / `?lang=zh`)

## Use with OBS / OBS での使い方 / OBS 用法

1. Open the wheel in your browser and press **🪟 Open display window**. A green-screen window with only the wheel opens.
2. In OBS, add a "Window Capture" and select the "Wheel (display)" window. Set "Window Match Priority" to "Window title must match".
3. Right-click the source → "Filters" → add "Color Key", set "Key Color Type" to "Custom Color" with `#00FF00`, and keep "Similarity" low so only the green is removed.
4. Then add "Crop/Pad" and set "Top" to about 70 to cut off the window's title bar and address bar.
5. After that, operate on the original page; the display window stays in sync.

See [How to use](https://banner25387.github.io/holo-wheel/help.html?lang=en) for details.

---

1. ブラウザでルーレットを開き、**🪟 表示ウィンドウを開く** を押すと、ルーレットだけのグリーンバックのウィンドウが開きます。
2. OBS で「ウィンドウキャプチャ」を追加し、「ルーレット（表示用）」のウィンドウを選びます。「ウィンドウの一致優先順位」は「ウィンドウのタイトルに一致する必要があります」にします。
3. ソースを右クリック →「フィルタ」→「カラーキー」を追加し、「色キーの種類」を「カスタム色」にして `#00FF00` を入力、「類似性」を低めにして緑だけを消します。
4. さらに「クロップ/パッド」を追加し、「上」を 70 前後にして、ウィンドウのタイトルバーとアドレスバーを切り取ります。
5. あとは元のページで操作すれば、表示ウィンドウが同期します。

詳しくは[使い方](https://banner25387.github.io/holo-wheel/help.html?lang=ja)をご覧ください。

---

1. 用瀏覽器開轉盤，按 **🪟 開啟顯示視窗**，會開出只有轉盤的綠幕視窗。
2. OBS 新增「視窗擷取」，選「轉盤（投影）」視窗，「視窗匹配優先度」選「視窗標題必須相符」。
3. 對來源按右鍵 →「濾鏡」→ 加「色彩鍵」，「關鍵顏色類型」選「自訂色彩」填 `#00FF00`、「相似性」調低，只去掉綠色。
4. 再加「剪裁/填充」，「上方」填 70 左右，裁掉視窗的標題列和網址列。
5. 之後在原本的頁面操作，顯示視窗會同步。

詳見[使用方法](https://banner25387.github.io/holo-wheel/help.html?lang=zh)。

## Offline / オフライン版 / 單機版

Download `holo-wheel.zip`, unzip it, and open `index.html`. No internet connection is needed.

`holo-wheel.zip` をダウンロードし、解凍して `index.html` を開くだけで使えます。インターネット接続は不要です。

下載 `holo-wheel.zip`，解壓後開 `index.html` 即可，不需網路。

## Member list / メンバーリスト / 成員名單

You can add or remove members in `members.js`. Oshi marks are taken from each member's official X display name (as of 2026-11-30).

メンバーリストは `members.js` で追加・削除できます。推しマークは各メンバーの公式 X アカウントの表示名から取得しています（2026-11-30 時点）。

成員名單可在 `members.js` 增刪。推しマーク取自各成員官方 X 帳號的顯示名稱（2026-11-30 當時）。

## Terms of use / 利用規約 / 使用條款

- Anyone may use it for free, including hololive talents and other streamers, also on monetized streams and videos. No attribution is required.
- You may modify it for your own use.
- Selling this tool, including it in paid content, or redistributing it for profit is prohibited.
- Rights to member names and the like belong to COVER and are outside the scope of these terms.

---

- hololive のメンバーやほかの配信者を含め、どなたでも無料で使えます。収益化された配信や動画でも使用でき、出典の表記は不要です。
- ご自身で使うための改変はできます。
- 本ツールの販売、有料コンテンツへの組み込み、営利目的での再配布は禁止します。
- メンバー名などの権利は COVER に帰属し、本規約の対象外です。

---

- 任何人皆可免費使用，包含 hololive 成員與其他實況主，收益化的直播與影片也可以，不需標註出處。
- 可為自己使用而修改。
- 禁止販售本工具、放進付費內容，或以營利目的再散布。
- 成員名稱等權利屬於 COVER，不在本條款範圍內。

## References / 参考資料 / 參考資料

1. COVER. (2026). *hololive production talents* [Web page]. Retrieved November 30, 2026, from <https://hololive.hololivepro.com/talents>  
   Used for: Member list and groups / 用途：メンバーリストとグループ分け / 用途：成員名單與分組
2. COVER. (2026, August 31). *二次創作ガイドライン / Derivative works guidelines*. <https://hololivepro.com/terms/>  
   Used for: Basis for the terms of use and disclaimer / 用途：利用条件と免責事項の根拠 / 用途：使用條件與免責聲明的依據
3. COVER. (2026). *hololive 7th fes. Ridin' on Dreams: PENLIGHT COLORS* [Image]. Retrieved November 30, 2026, from <https://hololivesuperexpo.hololivepro.com/2026/fes/cast/>  
   Used for: Penlight colors shown when a member is selected / 用途：メンバー選択時のペンライトカラー / 用途：選取成員時的手燈色
4. Official X accounts of each talent, as linked from each talent page of hololive production. (2026). *Display names and profile banners*. Retrieved November 30, 2026, from <https://x.com/>  
   Used for: Oshi marks; selection colors of the four アソビ★まわり隊！ members are based on their profile banners / 用途：推しマーク。アソビ★まわり隊！の 4 人の選択色は、各アカウントのヘッダー画像を参考 / 用途：推しマーク；アソビ★まわり隊！四位的選取色參考其帳號橫幅
5. ホロライブ非公式wiki. (n.d.). *AZKi*; *Nerissa Ravencroft*; *Takanashi Kiara*. Seesaa Wiki. Retrieved November 30, 2026, from <https://seesaawiki.jp/hololivetv/>  
   Used for: Oshi marks of AZKi, Nerissa and Kiara / 用途：AZKi、ネリッサ、キアラの推しマーク / 用途：AZKi、ネリッサ、キアラ 的推しマーク
6. OBS Project. (2026). *OBS Studio* (ja-JP, zh-TW, en-US locale files) [Computer software]. GitHub. <https://github.com/obsproject/obs-studio>  
   Used for: OBS menu and setting names on this page / 用途：このページの OBS メニュー名と設定名 / 用途：本頁 OBS 選單與設定名稱

Akai Haato and Inugami Korone did not appear in 7th fes., so their selection colors are close colors without a source. / 赤井はあと、戌神ころねは 7th fes. に出演していないため、選択色は近い色を使っており、出典はありません。 / 赤井はあと、戌神ころね未出演 7th fes.，選取色為相近顏色，無出處。

The official pages of the three holoAN talents do not link to personal X accounts, so no oshi marks are shown. They also did not appear in 7th fes., so all three use sky blue as their selection color, without a source. / holoAN の 3 人は、公式サイトのページに個人の X アカウントへのリンクがないため、推しマークは載せていません。7th fes. にも出演していないため、選択色は 3 人ともスカイブルーにしており、出典はありません。 / holoAN 三位的官網頁面沒有連到個人 X，所以不放推しマーク；她們也沒有出演 7th fes.，選取色統一用天空藍，沒有出處。
