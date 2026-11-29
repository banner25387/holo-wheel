// 轉盤 / ルーレット / Wheel — member list
// 格式 Format：{ group: '分組名', en: 'English group name', members: [ ['日文名', 'English name', '#color'], ... ] }
// 名單依官網 Source: https://hololive.hololivepro.com/talents（2026-11-30）。可自行增刪，改完重新整理頁面即可。
// 同一人出現在多組時勾選同步，轉盤上只出現一次。代表色為近似色，非官方色碼。
// Colors are approximate, not official. This is an unofficial fan-made tool.
window.HOLO_MEMBERS = [
  { group: '0期生', en: 'Gen 0', members: [
    ['ときのそら', 'Tokino Sora', '#3d8bff'], ['ロボ子さん', 'Robocosan', '#c49a6c'], ['AZKi', 'AZKi', '#e91e63'],
    ['さくらみこ', 'Sakura Miko', '#ff6fa8'], ['星街すいせい', 'Hoshimachi Suisei', '#4fc3f7'],
  ]},
  { group: '1期生', en: 'Gen 1', members: [
    ['アキ・ローゼンタール', 'Aki Rosenthal', '#f48fb1'], ['赤井はあと', 'Akai Haato', '#e53935'],
    ['白上フブキ', 'Shirakami Fubuki', '#5ec8e5'], ['夏色まつり', 'Natsuiro Matsuri', '#ff8a3d'],
  ]},
  { group: '2期生', en: 'Gen 2', members: [
    ['百鬼あやめ', 'Nakiri Ayame', '#d32f2f'], ['癒月ちょこ', 'Yuzuki Choco', '#ec407a'], ['大空スバル', 'Oozora Subaru', '#ffd600'],
  ]},
  { group: 'ホロライブゲーマーズ', en: 'hololive GAMERS', members: [
    ['白上フブキ', 'Shirakami Fubuki', '#5ec8e5'], ['大神ミオ', 'Ookami Mio', '#d84315'],
    ['猫又おかゆ', 'Nekomata Okayu', '#9575cd'], ['戌神ころね', 'Inugami Korone', '#fbc02d'],
  ]},
  { group: '3期生', en: 'Gen 3', members: [
    ['兎田ぺこら', 'Usada Pekora', '#64b5f6'], ['不知火フレア', 'Shiranui Flare', '#ff7043'],
    ['白銀ノエル', 'Shirogane Noel', '#90a4ae'], ['宝鐘マリン', 'Houshou Marine', '#c62828'],
  ]},
  { group: '4期生', en: 'Gen 4', members: [
    ['角巻わため', 'Tsunomaki Watame', '#fff176'], ['常闇トワ', 'Tokoyami Towa', '#ab47bc'], ['姫森ルーナ', 'Himemori Luna', '#f8bbd0'],
  ]},
  { group: '5期生', en: 'Gen 5', members: [
    ['雪花ラミィ', 'Yukihana Lamy', '#4dd0e1'], ['桃鈴ねね', 'Momosuzu Nene', '#ffb74d'],
    ['獅白ぼたん', 'Shishiro Botan', '#b0bec5'], ['尾丸ポルカ', 'Omaru Polka', '#ef5350'],
  ]},
  { group: '秘密結社holoX', en: 'holoX', members: [
    ['ラプラス・ダークネス', 'La+ Darknesss', '#7e57c2'], ['鷹嶺ルイ', 'Takane Lui', '#ad1457'],
    ['博衣こより', 'Hakui Koyori', '#f06292'], ['風真いろは', 'Kazama Iroha', '#26a69a'],
  ]},
  { group: 'AREA15', en: 'AREA15', members: [
    ['アユンダ・リス', 'Ayunda Risu', '#f48fb1'], ['ムーナ・ホシノヴァ', 'Moona Hoshinova', '#7e57c2'],
    ['アイラニ・イオフィフティーン', 'Airani Iofifteen', '#81c784'],
  ]},
  { group: 'holoro', en: 'holoro', members: [
    ['クレイジー・オリー', 'Kureiji Ollie', '#e53935'], ['アーニャ・メルフィッサ', 'Anya Melfissa', '#ffb74d'],
    ['パヴォリア・レイネ', 'Pavolia Reine', '#1e88e5'],
  ]},
  { group: 'holoh3ro', en: 'holoh3ro', members: [
    ['ベスティア・ゼータ', 'Vestia Zeta', '#9e9e9e'], ['カエラ・コヴァルスキア', 'Kaela Kovalskia', '#d32f2f'],
    ['こぼ・かなえる', 'Kobo Kanaeru', '#29b6f6'],
  ]},
  { group: 'Myth', en: 'Myth', members: [
    ['森カリオペ', 'Mori Calliope', '#c2185b'], ['小鳥遊キアラ', 'Takanashi Kiara', '#ff7043'],
    ['一伊那尓栖', "Ninomae Ina'nis", '#7e57c2'],
  ]},
  { group: 'Promise', en: 'Promise', members: [
    ['IRyS', 'IRyS', '#e91e63'], ['オーロ・クロニー', 'Ouro Kronii', '#3f51b5'], ['ハコス・ベールズ', 'Hakos Baelz', '#e53935'],
  ]},
  { group: 'Advent', en: 'Advent', members: [
    ['シオリ・ノヴェラ', 'Shiori Novella', '#7e57c2'], ['古石ビジュー', 'Koseki Bijou', '#ba68c8'],
    ['ネリッサ・レイヴンクロフト', 'Nerissa Ravencroft', '#283593'], ['フワワ・アビスガード', 'Fuwawa Abyssgard', '#81d4fa'],
    ['モココ・アビスガード', 'Mococo Abyssgard', '#f8bbd0'],
  ]},
  { group: 'Justice', en: 'Justice', members: [
    ['エリザベス・ローズ・ブラッドフレイム', 'Elizabeth Rose Bloodflame', '#c62828'], ['ジジ・ムリン', 'Gigi Murin', '#ffb300'],
    ['セシリア・イマーグリーン', 'Cecilia Immergreen', '#43a047'], ['ラオーラ・パンテーラ', 'Raora Panthera', '#f06292'],
  ]},
  { group: 'ReGLOSS', en: 'ReGLOSS', members: [
    ['音乃瀬奏', 'Otonose Kanade', '#fdd835'], ['一条莉々華', 'Ichijou Ririka', '#ff80ab'],
    ['儒烏風亭らでん', 'Juufuutei Raden', '#00897b'], ['轟はじめ', 'Todoroki Hajime', '#e0e0e0'],
  ]},
  { group: 'FLOW GLOW', en: 'FLOW GLOW', members: [
    ['響咲リオナ', 'Isaki Riona', '#ff5252'], ['虎金妃笑虎', 'Koganei Niko', '#ffa000'], ['水宮枢', 'Mizumiya Su', '#4fc3f7'],
    ['輪堂千速', 'Rindo Chihaya', '#66bb6a'], ['綺々羅々ヴィヴィ', 'Kikirara Vivi', '#f48fb1'],
  ]},
  { group: 'アソビ★まわり隊！', en: 'アソビ★まわり隊！', members: [
    ['熱千めら', 'Achichi Mela', '#ff7043'], ['宙科そぴあ', 'Sorashina Sopia', '#5c6bc0'],
    ['鈴鳴つづり', 'Suzuna Tsuzuri', '#ffd54f'], ['百灯キョーコ', 'Hyakuto Kyoko', '#ec407a'],
  ]},
  { group: 'holoAN', en: 'holoAN', members: [
    ['井月みちる', 'Izuki Michiru', '#80cbc4'], ['花園さやか', 'Hanazono Sayaka', '#f48fb1'], ['風白ゆき', 'Kazeshiro Yuki', '#b3e5fc'],
  ]},
];
