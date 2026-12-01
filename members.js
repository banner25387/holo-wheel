// 轉盤 / ルーレット / Wheel — member list
// 格式 Format：{ group: '分組名', en: 'English group name', members: [ ['日文名', 'English name', '推しマーク', '手燈色 penlight'], ... ] }
// 名單依官網 Source: https://hololive.hololivepro.com/talents（2026-11-30）。可自行增刪，改完重新整理頁面即可。
// 推しマーク：取自各成員官方 X 帳號的顯示名稱（2026-11-30）；AZKi、ネリッサ、キアラ參考ホロライブ非公式wiki（https://seesaawiki.jp/hololivetv/）。
// Oshi marks: from each talent's official X display name (2026-11-30); AZKi, Nerissa and Kiara from the unofficial hololive wiki (seesaawiki).
// 手燈色 Penlight color：hololive 7th fes. 官方 PENLIGHT COLORS（https://hololivesuperexpo.hololivepro.com/2026/fes/cast/）；未出演者用相近的色名。完整參考資料見 help.html 頁尾。
// 同一人出現在多組時勾選同步，轉盤上只出現一次。This is an unofficial fan-made tool.
window.HOLO_MEMBERS = [
  { group: '0期生', en: 'Gen 0', members: [
    ['ときのそら', 'Tokino Sora', '🐻💿', 'BLUE'], ['ロボ子さん', 'Robocosan', '🤖', 'PINK'], ['AZKi', 'AZKi', '⚒️', 'PINK'],
    ['さくらみこ', 'Sakura Miko', '🌸', 'LIGHT PINK'], ['星街すいせい', 'Hoshimachi Suisei', '☄️', 'BLUE'],
  ]},
  { group: '1期生', en: 'Gen 1', members: [
    ['アキ・ローゼンタール', 'Aki Rosenthal', '🍎', 'LIGHT GREEN'], ['赤井はあと', 'Akai Haato', '❤️‍🔥', 'RED'],
    ['白上フブキ', 'Shirakami Fubuki', '🌽', 'WHITE'], ['夏色まつり', 'Natsuiro Matsuri', '🏮', 'ORANGE'],
  ]},
  { group: '2期生', en: 'Gen 2', members: [
    ['百鬼あやめ', 'Nakiri Ayame', '😈', 'RED'], ['癒月ちょこ', 'Yuzuki Choco', '💋', 'PINK'], ['大空スバル', 'Oozora Subaru', '🚑', 'YELLOW'],
  ]},
  { group: 'ホロライブゲーマーズ', en: 'hololive GAMERS', members: [
    ['白上フブキ', 'Shirakami Fubuki', '🌽', 'WHITE'], ['大神ミオ', 'Ookami Mio', '🌲', 'GREEN'],
    ['猫又おかゆ', 'Nekomata Okayu', '🍙', 'PURPLE'], ['戌神ころね', 'Inugami Korone', '🥐', 'YELLOW'],
  ]},
  { group: '3期生', en: 'Gen 3', members: [
    ['兎田ぺこら', 'Usada Pekora', '👯‍♀️', 'LIGHT BLUE'], ['不知火フレア', 'Shiranui Flare', '🔥', 'ORANGE'],
    ['白銀ノエル', 'Shirogane Noel', '⚔️', 'WHITE'], ['宝鐘マリン', 'Houshou Marine', '🏴‍☠️', 'RED'],
  ]},
  { group: '4期生', en: 'Gen 4', members: [
    ['角巻わため', 'Tsunomaki Watame', '🐏', 'YELLOW'], ['常闇トワ', 'Tokoyami Towa', '👾', 'VIOLET'], ['姫森ルーナ', 'Himemori Luna', '🍬', 'LIGHT PINK'],
  ]},
  { group: '5期生', en: 'Gen 5', members: [
    ['雪花ラミィ', 'Yukihana Lamy', '☃️', 'LIGHT BLUE'], ['桃鈴ねね', 'Momosuzu Nene', '🍑🥟', 'ORANGE'],
    ['獅白ぼたん', 'Shishiro Botan', '♌️', 'WHITE'], ['尾丸ポルカ', 'Omaru Polka', '🎪', 'RED'],
  ]},
  { group: '秘密結社holoX', en: 'holoX', members: [
    ['ラプラス・ダークネス', 'La+ Darknesss', '🛸💜', 'PURPLE'], ['鷹嶺ルイ', 'Takane Lui', '🥀', 'RED'],
    ['博衣こより', 'Hakui Koyori', '🧪', 'LIGHT PINK'], ['風真いろは', 'Kazama Iroha', '🍃', 'LIGHT GREEN'],
  ]},
  { group: 'AREA15', en: 'AREA15', members: [
    ['アユンダ・リス', 'Ayunda Risu', '🐿️', 'LIGHT PINK'], ['ムーナ・ホシノヴァ', 'Moona Hoshinova', '🔮', 'PURPLE'],
    ['アイラニ・イオフィフティーン', 'Airani Iofifteen', '🎨', 'GREEN'],
  ]},
  { group: 'holoro', en: 'holoro', members: [
    ['クレイジー・オリー', 'Kureiji Ollie', '🧟‍♀️', 'RED'], ['アーニャ・メルフィッサ', 'Anya Melfissa', '🍂', 'YELLOW'],
    ['パヴォリア・レイネ', 'Pavolia Reine', '🦚', 'BLUE'],
  ]},
  { group: 'holoh3ro', en: 'holoh3ro', members: [
    ['ベスティア・ゼータ', 'Vestia Zeta', '📜', 'WHITE'], ['カエラ・コヴァルスキア', 'Kaela Kovalskia', '🔨', 'RED'],
    ['こぼ・かなえる', 'Kobo Kanaeru', '☔', 'LIGHT BLUE'],
  ]},
  { group: 'Myth', en: 'Myth', members: [
    ['森カリオペ', 'Mori Calliope', '💀', 'LIGHT PINK'], ['小鳥遊キアラ', 'Takanashi Kiara', '🐔', 'ORANGE'],
    ['一伊那尓栖', "Ninomae Ina'nis", '🐙', 'VIOLET'],
  ]},
  { group: 'Promise', en: 'Promise', members: [
    ['IRyS', 'IRyS', '💎', 'PINK'], ['オーロ・クロニー', 'Ouro Kronii', '⏳', 'BLUE'], ['ハコス・ベールズ', 'Hakos Baelz', '🎲', 'RED'],
  ]},
  { group: 'Advent', en: 'Advent', members: [
    ['シオリ・ノヴェラ', 'Shiori Novella', '👁‍🗨', 'WHITE'], ['古石ビジュー', 'Koseki Bijou', '🗿', 'PURPLE'],
    ['ネリッサ・レイヴンクロフト', 'Nerissa Ravencroft', '🎼', 'BLUE'], ['フワワ・アビスガード', 'Fuwawa Abyssgard', '🐾', 'LIGHT BLUE'],
    ['モココ・アビスガード', 'Mococo Abyssgard', '🐾', 'LIGHT PINK'],
  ]},
  { group: 'Justice', en: 'Justice', members: [
    ['エリザベス・ローズ・ブラッドフレイム', 'Elizabeth Rose Bloodflame', '💄', 'RED'], ['ジジ・ムリン', 'Gigi Murin', '👧', 'ORANGE'],
    ['セシリア・イマーグリーン', 'Cecilia Immergreen', '🍵', 'GREEN'], ['ラオーラ・パンテーラ', 'Raora Panthera', '🐱', 'PINK'],
  ]},
  { group: 'ReGLOSS', en: 'ReGLOSS', members: [
    ['音乃瀬奏', 'Otonose Kanade', '🎹✨', 'YELLOW'], ['一条莉々華', 'Ichijou Ririka', '🌃', 'PINK'],
    ['儒烏風亭らでん', 'Juufuutei Raden', '🐚', 'GREEN'], ['轟はじめ', 'Todoroki Hajime', '🐧⚡', 'PURPLE'],
  ]},
  { group: 'FLOW GLOW', en: 'FLOW GLOW', members: [
    ['響咲リオナ', 'Isaki Riona', '🎤👑', 'PINK'], ['虎金妃笑虎', 'Koganei Niko', '☺️🐅', 'RED'], ['水宮枢', 'Mizumiya Su', '💬🔁💙', 'LIGHT BLUE'],
    ['輪堂千速', 'Rindo Chihaya', '🎧🔧', 'LIGHT GREEN'], ['綺々羅々ヴィヴィ', 'Kikirara Vivi', '💅✨', 'LIGHT PINK'],
  ]},
  { group: 'アソビ★まわり隊！', en: 'アソビ★まわり隊！', members: [
    ['熱千めら', 'Achichi Mela', '🧯', 'LIGHT BLUE'], ['宙科そぴあ', 'Sorashina Sopia', '📡', 'BLUE'],
    ['鈴鳴つづり', 'Suzuna Tsuzuri', '🐐💌', 'RED'], ['百灯キョーコ', 'Hyakuto Kyoko', '👮📢', 'ORANGE'],
  ]},
  // holoAN：官網個人頁未連個人 X，不放推しマーク；不在 7th fes. 手燈色表，選取色統一用天空藍
  { group: 'holoAN', en: 'holoAN', members: [
    ['井月みちる', 'Izuki Michiru', '', '#87CEEB'], ['花園さやか', 'Hanazono Sayaka', '', '#87CEEB'], ['風白ゆき', 'Kazeshiro Yuki', '', '#87CEEB'],
  ]},
];
