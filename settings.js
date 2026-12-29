// ============================================================
//  Matcha 作品小屋 設定檔
//  平常只要改這個檔案。只改「引號裡面的字」，引號和逗號要留著。
//  改壞時網頁上方會出現提醒，把剛剛改的地方還原即可。
// ============================================================

// ===== 1. 連結 =====
// 換成你的網址。留空 "" 就會隱藏那個圖示。
// email 是信封圖示的連結，點了會開啟寄信。
var LINKS = {
  x:       "https://x.com/MATCha59821",
  vgen:    "https://vgen.co/MACha59821",
  straw:   "https://matcha59821.straw.page/",
  email:   "icecreamsoda0213@gmail.com"
};

// ===== 2. 關於作者 =====
var ABOUT = {
  name: "Matcha",
  role: "Artist",
  // 一行一段，可增減
  text: [
    "自我介紹準備中。"
  ]
};

// ===== 3. 圖片 =====
// 最簡單的換圖方法：用「同樣的檔名」蓋掉 images 資料夾裡的圖，這裡就不用改。
var IMG = {
  logo:   "images/logo.png",                  // 建議 195x325，可用透明背景
  avatar: "images/avatar.jpg",                // 建議 200x200，會自動裁成圓形
  hero: [                                     // 首頁輪播，建議 1600x1200，可增減
    "images/hero/1.jpg",
    "images/hero/2.jpg",
    "images/hero/3.jpg"
  ],
  icons: { home: "", x: "", vgen: "", straw: "", mail: "" }   // 留空＝用內建圖示
};

// ===== 4. 本月推薦（好友網站的橫幅）=====
// name 好友或網站名稱　banner 橫幅圖（建議 920x418）　url 好友的網址，點了會開新分頁
// url 留空 "" 就只顯示圖片，不能點。一位好友一行，可增減；不用的在行首加 //
var REC = [
  { name: "好友 1", banner: "images/banner/1.jpg", url: "" },
  { name: "好友 2", banner: "images/banner/2.jpg", url: "" },
  { name: "好友 3", banner: "images/banner/3.jpg", url: "" },
  { name: "好友 4", banner: "images/banner/4.jpg", url: "" },
  { name: "好友 5", banner: "images/banner/5.jpg", url: "" },
  { name: "好友 6", banner: "images/banner/6.jpg", url: "" },
  { name: "好友 7", banner: "images/banner/7.jpg", url: "" },
];

// ===== 背景音樂 =====
// 只有一首時會自動重複播放，面板只顯示播放鍵。想換歌就改這一行的曲名、作者和檔名
// 之後想放多首，就一首一行，隨機、上下首、循環的按鈕會自動出現
// 在行首加 // 隱藏，左下角的音樂按鈕也會消失
var MUSIC = [
  { title: "Flowers at night", artist: "Flehmann", src: "music/BGM_01.mp3", cover: "music/cover01.jpg" },
];
var MUSIC_VOLUME = 0.1;       // 預設音量，0 到 1，0.4 就是 40%
var MUSIC_AUTOPLAY = true;    // true＝訪客第一次點網頁時開始播；false＝要自己按播放

// ===== 5. 作品 =====
// t        標題
// folder   代號（只用小寫英文、數字、-，不能重複）。公開後盡量不要改，否則別人存的連結會失效
// tags     標籤
// cover    作品頁最上面的圖（建議 1600x900），可左右滑動，一張一行，可增減；第一張也是列表的封面
//          不用的那張，在行首加 // 就會隱藏。只剩一張時就固定顯示
// syn      作品簡介
// episodes 漫畫連載，一話一行。ep 是圖片資料夾名，pages 是這一話有幾頁
//          圖片放在 comics/作品代號/ep/ 裡：cover.jpg（列表小圖）、01.jpg、02.jpg、03.jpg…
//          圖片是 png 的話加上 ext: "png"。不用的那一話，在行首加 // 就會隱藏
// url      填了就不進作品頁，直接開新分頁連到那個網址
// soon     { t: "準備中", soon: true }, 會在選單顯示一行不能點的字
// hide     想暫時隱藏某件作品，在 t 的上一行加上 hide: true,
var CAT = {
  // ARTICLES：一篇文章一行。file 是內文檔名，內文放在 articles/檔名.txt
  // 暫時不用的文章，在那一行最前面加 // 就會隱藏；新的文章放最上面就會排第一
  articles: { n: "ARTICLES", lead: "文章與隨筆。", list: true, items: [
    { t: "示意文章三", date: "2026.12.24", file: "sample-3" },
    { t: "示意文章二", date: "2026.12.10", file: "sample-2" },
    { t: "示意文章一", date: "2026.11.28", file: "sample-1" },
  ]},
  original: { n: "ORIGINAL", lead: "從世界觀到角色，都是自己一手搭起來的故事。", items: [
    {
      t: "本　家",
      folder: "main-story",
      tags: ["極長篇", "群像劇"],
      cover: [
        "images/covers/main-story.jpg",
        "images/covers/main-story-2.jpg",
        "images/covers/main-story-3.jpg",
      ],
      syn: "",
      episodes: [
      ]
    },
    {
      t: "【星星之子】",
      folder: "star-child",
      tags: ["中篇", "完結"],
      cover: [
        "images/covers/star-child.jpg",
        "images/covers/star-child-2.jpg",
        "images/covers/star-child-3.jpg",
      ],
      syn: "",
      episodes: [
        { ep: "01", t: "第一話", date: "2026.12.21", pages: 3 },
        { ep: "02", t: "第二話", date: "2026.12.22", pages: 3 },
        { ep: "03", t: "第三話", date: "2026.12.23", pages: 3 },
      ]
    },
    {
      t: "【妖怪旅館】",
      folder: "monster-inn",
      tags: ["短篇", "完結"],
      cover: [
        "images/covers/monster-inn.jpg",
        "images/covers/monster-inn-2.jpg",
        "images/covers/monster-inn-3.jpg",
      ],
      syn: "",
      episodes: [
       // { ep: "01", t: "第一話", date: "2026.12.21", pages: 3 },
       // { ep: "02", t: "第二話", date: "2026.12.22", pages: 3 },
       // { ep: "03", t: "第三話", date: "2026.12.23", pages: 3 },
      ]
    }
  ]},
  fanwork: { n: "DERIVATIVE", lead: "對喜歡的作品與角色，寫下的心意。", items: [
    {
      t: "【A Date with Death 2】",
      folder: "adwd2",
      tags: ["作品名", "短篇"],
      cover: [
        "images/covers/adwd2.jpg",
        "images/covers/adwd2-2.jpg",
        "images/covers/adwd2-3.jpg",
      ],
      syn: "",
      url: ""   // 填上網址後，選單和卡片會直接開新分頁連過去
    },
    {
      t: "【Orion Blue】",
      folder: "orion-blue",
      tags: ["作品名", "連載"],
      cover: [
        "images/covers/orion-blue.jpg",
        "images/covers/orion-blue-2.jpg",
        "images/covers/orion-blue-3.jpg",
      ],
      syn: "",
      episodes: [
       // { ep: "01", t: "第一話", date: "2026.12.21", pages: 3 },
       // { ep: "02", t: "第二話", date: "2026.12.22", pages: 3 },
       // { ep: "03", t: "第三話", date: "2026.12.23", pages: 3 },
      ]
    },
    {
      t: "【Baldur's Gate 3】",
      folder: "bg3",
      tags: ["作品名", "賀圖文"],
      cover: [
        "images/covers/bg3.jpg",
        "images/covers/bg3-2.jpg",
        "images/covers/bg3-3.jpg",
      ],
      syn: "",
      episodes: [
       // { ep: "01", t: "第一話", date: "2026.12.21", pages: 3 },
       // { ep: "02", t: "第二話", date: "2026.12.22", pages: 3 },
       // { ep: "03", t: "第三話", date: "2026.12.23", pages: 3 },
      ]
    },
    {
      t: "【Honkai: Star Rail】",
      folder: "star-rail",
      tags: ["作品名", "短篇"],
      cover: [
        "images/covers/star-rail.jpg",
        "images/covers/star-rail-2.jpg",
        "images/covers/star-rail-3.jpg",
      ],
      syn: "",
      episodes: [
       // { ep: "01", t: "第一話", date: "2026.12.21", pages: 3 },
       // { ep: "02", t: "第二話", date: "2026.12.22", pages: 3 },
       // { ep: "03", t: "第三話", date: "2026.12.23", pages: 3 },
      ]
    },
    {
      t: "二創標題 E",
      folder: "fanwork-e",
      tags: ["作品名", "中篇"],
      cover: [
        "images/covers/fanwork-e.jpg",
        "images/covers/fanwork-e-2.jpg",
        "images/covers/fanwork-e-3.jpg",
      ],
      syn: "",
      episodes: [
       // { ep: "01", t: "第一話", date: "2026.12.21", pages: 3 },
       // { ep: "02", t: "第二話", date: "2026.12.22", pages: 3 },
      //  { ep: "03", t: "第三話", date: "2026.12.23", pages: 3 },
      ]
    }
  ]},
  // GAMES：每個子項目可以放 text（文字介紹，一行一段）或 games（遊戲清單）
  // games 裡一款遊戲寫一行，結尾加逗號：
  //   { t: "遊戲名稱", desc: "一句介紹", cover: "images/covers/檔名.jpg", url: "遊戲網址" },
  games: { n: "GAMES", lead: "自己製作的遊戲。", items: [
    { t: "準備中", soon: true },
    // ↓ 之後要公開時：把下面每行最前面的 // 拿掉，再把上面「準備中」那行加上 //
    // {
    //   t: "【前言】",
    //   folder: "preface",
    //   text: [
    //     "用 AI 輔助程式製作的遊戲集中。"
    //   ]
    // },
    // {
    //   t: "【小遊戲類】",
    //   folder: "mini",
    //   games: [
    //   ]
    // },
    // {
    //   t: "【同人遊戲】",
    //   folder: "fan",
    //   games: [
    //   ]
    // },
    // {
    //   t: "【原創遊戲】",
    //   folder: "original-games",
    //   games: [
    //   ]
    // }
  ]},
  aus: { n: "AUs", lead: "同一組角色，換一個世界重新相遇。", items: [
    { t: "準備中", soon: true },
    // ↓ 之後要公開時：把下面每行最前面的 // 拿掉，再把上面「準備中」那行加上 //
    // {
    //   t: "現代都會 AU",
    //   folder: "modern",
    //   tags: ["短篇", "完結"],
    //   cover: [
    //     "images/covers/modern.jpg",
    //     "images/covers/modern-2.jpg",
    //     "images/covers/modern-3.jpg",
    //   ],
    //   syn: "",
    //   episodes: [
    //     { ep: "01", t: "第一話", date: "2026.12.21", pages: 3 },
    //     { ep: "02", t: "第二話", date: "2026.12.22", pages: 3 },
    //     { ep: "03", t: "第三話", date: "2026.12.23", pages: 3 },
    //   ]
    // },
    // {
    //   t: "咖啡店 AU",
    //   folder: "cafe",
    //   tags: ["中篇", "連載中"],
    //   cover: [
    //     "images/covers/cafe.jpg",
    //     "images/covers/cafe-2.jpg",
    //     "images/covers/cafe-3.jpg",
    //   ],
    //   syn: "",
    //   episodes: [
    //     { ep: "01", t: "第一話", date: "2026.12.21", pages: 3 },
    //     { ep: "02", t: "第二話", date: "2026.12.22", pages: 3 },
    //     { ep: "03", t: "第三話", date: "2026.12.23", pages: 3 },
    //   ]
    // },
    // {
    //   t: "古風 AU",
    //   folder: "ancient",
    //   tags: ["長篇", "連載中"],
    //   cover: [
    //     "images/covers/ancient.jpg",
    //     "images/covers/ancient-2.jpg",
    //     "images/covers/ancient-3.jpg",
    //   ],
    //   syn: "",
    //   episodes: [
    //     { ep: "01", t: "第一話", date: "2026.12.21", pages: 3 },
    //     { ep: "02", t: "第二話", date: "2026.12.22", pages: 3 },
    //     { ep: "03", t: "第三話", date: "2026.12.23", pages: 3 },
    //   ]
    // },
    // {
    //   t: "異世界 AU",
    //   folder: "otherworld",
    //   tags: ["短篇", "完結"],
    //   cover: [
    //     "images/covers/otherworld.jpg",
    //     "images/covers/otherworld-2.jpg",
    //     "images/covers/otherworld-3.jpg",
    //   ],
    //   syn: "",
    //   episodes: [
    //     { ep: "01", t: "第一話", date: "2026.12.21", pages: 3 },
    //     { ep: "02", t: "第二話", date: "2026.12.22", pages: 3 },
    //     { ep: "03", t: "第三話", date: "2026.12.23", pages: 3 },
    //   ]
    // },
    // {
    //   t: "校園 AU",
    //   folder: "school",
    //   tags: ["短篇", "準備中"],
    //   cover: [
    //     "images/covers/school.jpg",
    //     "images/covers/school-2.jpg",
    //     "images/covers/school-3.jpg",
    //   ],
    //   syn: "",
    //   episodes: [
    //     { ep: "01", t: "第一話", date: "2026.12.21", pages: 3 },
    //     { ep: "02", t: "第二話", date: "2026.12.22", pages: 3 },
    //     { ep: "03", t: "第三話", date: "2026.12.23", pages: 3 },
    //   ]
    // }
  ]},
  ncc: { n: "COMMISSIONS", lead: "非商業委託的服務項目。",
    // ↓ 介紹頁的段落（一行一段），要公開時一樣把 // 拿掉
    // intro: [
    //   "這裡是委託介紹頁。簡單說明目前開放的委託範圍與創作風格。",
    //   "流程：來信洽詢 → 確認需求與時程 → 製作與確認 → 完成交件。",
    //   "注意事項：這裡寫可接與不可接的內容、交件時間與版權使用範圍。"
    // ],
    // gallery：展示圖，可增減　desc：圖片下方的說明文字
    items: [
    { t: "準備中", soon: true },
    // ↓ 之後要公開時：把下面每行最前面的 // 拿掉，再把上面「準備中」那行加上 //
    // {
    //   t: "Graphic Design",
    //   folder: "graphic",
    //   tags: ["Non-commercial", "Commission"],
    //   gallery: [
    //     "images/commissions/graphic-1.jpg",
    //     "images/commissions/graphic-2.jpg",
    //     "images/commissions/graphic-3.jpg",
    //     "images/commissions/graphic-4.jpg"
    //   ],
    //   desc: ""
    // },
    // {
    //   t: "Character Design",
    //   folder: "character",
    //   tags: ["Non-commercial", "Commission"],
    //   gallery: [
    //     "images/commissions/character-1.jpg",
    //     "images/commissions/character-2.jpg",
    //     "images/commissions/character-3.jpg",
    //     "images/commissions/character-4.jpg"
    //   ],
    //   desc: ""
    // },
    // {
    //   t: "3D Modeling",
    //   folder: "3d",
    //   tags: ["Non-commercial", "Commission"],
    //   gallery: [
    //     "images/commissions/3d-1.jpg",
    //     "images/commissions/3d-2.jpg",
    //     "images/commissions/3d-3.jpg",
    //     "images/commissions/3d-4.jpg"
    //   ],
    //   desc: ""
    // },
    // {
    //   t: "浮水印設計",
    //   folder: "watermark",
    //   tags: ["Non-commercial", "Commission"],
    //   gallery: [
    //     "images/commissions/watermark-1.jpg",
    //     "images/commissions/watermark-2.jpg",
    //     "images/commissions/watermark-3.jpg",
    //     "images/commissions/watermark-4.jpg"
    //   ],
    //   desc: ""
    // },
    // {
    //   t: "LOGO 設計",
    //   folder: "logo",
    //   tags: ["Non-commercial", "Commission"],
    //   gallery: [
    //     "images/commissions/logo-1.jpg",
    //     "images/commissions/logo-2.jpg",
    //     "images/commissions/logo-3.jpg",
    //     "images/commissions/logo-4.jpg"
    //   ],
    //   desc: ""
    // }
  ]}
};
