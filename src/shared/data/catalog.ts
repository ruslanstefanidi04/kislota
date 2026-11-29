export type Track = { id: string; title: string; duration: number | null };

export type ClipCategory =
  | "psych"
  | "vibe"
  | "techno"
  | "rock"
  | "rap"
  | "pop";

export const CLIP_ORDER: ClipCategory[] = [
  "psych",
  "vibe",
  "techno",
  "rock",
  "rap",
  "pop",
];

export const clips: Record<ClipCategory, Track[]> = {
  "psych": [
    {
      "id": "K0HSD_i2DvA",
      "title": "Daft Punk - Around The World (Official Music Video Remastered)",
      "duration": 242
    },
    {
      "id": "IfLqsNRkBIo",
      "title": "Flume - Some Minds feat. Andrew Wyatt",
      "duration": 264
    },
    {
      "id": "dKJfJMMsqX4",
      "title": "Daft Punk - Face to Face (Official Video)",
      "duration": 239
    },
    {
      "id": "c71FWFOmSV0",
      "title": "MODERAT - MORE D4TA - EASY PREY",
      "duration": 206
    },
    {
      "id": "cJwsNUoazUg",
      "title": "Moderat - Reminder (Official Video)",
      "duration": 207
    },
    {
      "id": "u6ECMXk3JAw",
      "title": "Moderat - Eating Hooks (Official Video)",
      "duration": 279
    },
    {
      "id": "5oLgQW_63og",
      "title": "Enter Galactic (Love Connection Part I)",
      "duration": 261
    },
    {
      "id": "UBS4Gi1y_nc",
      "title": "Aphex Twin - Windowlicker (official video) 1080p HD",
      "duration": 634
    },
    {
      "id": "fe4EK4HSPkI",
      "title": "MGMT - Kids (Official HD Video)",
      "duration": 367
    },
    {
      "id": "3V6rjyL_63U",
      "title": "Justice - One Night/All Night (Starring Tame Impala) (Official Video)",
      "duration": 194
    },
    {
      "id": "zlCjrSy0-08",
      "title": "Erol Alkan - \"A Hold on Love\" (Official Music Video)",
      "duration": 353
    },
    {
      "id": "kfoJUeyMsOE",
      "title": "Rone - Bye Bye Macadam (Official Video)",
      "duration": 241
    },
    {
      "id": "vStjmYxetY0",
      "title": "Crystal Castles 'BAPTISM' //official video",
      "duration": 170
    },
    {
      "id": "qR2QIJdtgiU",
      "title": "Crystal Castles \"KEROSENE\" Official",
      "duration": 193
    },
    {
      "id": "a4eav7dFvc8",
      "title": "The Prodigy - Out Of Space (Official Video)",
      "duration": 223
    },
    {
      "id": "auplvmdBBbg",
      "title": "Justice - On'n'On (FATHER Remix)",
      "duration": 741
    },
    {
      "id": "sy1dYFGkPUE",
      "title": "Justice - D.A.N.C.E. (Official Video)",
      "duration": 181
    },
    {
      "id": "m2vOHYbd5Gs",
      "title": "Gesaffelstein - Psycho (Official Visualizer)",
      "duration": 123
    },
    {
      "id": "QWaWsgBbFsA",
      "title": "Justice - Stress (Official Video)",
      "duration": 405
    },
    {
      "id": "Bw-5Lka7gPE",
      "title": "Mob Psycho 100 Opening | 99",
      "duration": 101
    },
    {
      "id": "epZaT8B31-g",
      "title": "Mob Psycho 100 II Opening | 99.9 by Mob Choir",
      "duration": 100
    },
    {
      "id": "MZTg2WMb8Ps",
      "title": "Justice - Generator (Official Video)",
      "duration": 211
    }
  ],
  "vibe": [
    {
      "id": "TgqiSBxvdws",
      "title": "Moonmen Music Video (Complete) feat. Fart and Morty | Rick and Morty | Adult Swim",
      "duration": 139
    },
    {
      "id": "OkscEokV238",
      "title": "Arcane | Ekko vs. Jinx",
      "duration": 143
    },
    {
      "id": "RB4cjrDKGxs",
      "title": "redecorate | animatic",
      "duration": 270
    },
    {
      "id": "_LLCz1FCWrY",
      "title": "Two time - meme",
      "duration": 143
    },
    {
      "id": "8SWhBsbxmpk",
      "title": "The Last of Us | Opening Credits | Max",
      "duration": 80
    },
    {
      "id": "B9qbw7gRmPs",
      "title": "Fog",
      "duration": 122
    },
    {
      "id": "sADmwWhU5ZM",
      "title": "joji - WORLD$TAR MONEY",
      "duration": 197
    },
    {
      "id": "eYDI8b5Nn5s",
      "title": "Jack Stauber - Buttercup | music video",
      "duration": 209
    },
    {
      "id": "S3fTw_D3l10",
      "title": "Alt-J (∆) - Taro",
      "duration": 307
    },
    {
      "id": "lukT_WB5IB0",
      "title": "Yamê - Bécane | A COLORS SHOW",
      "duration": 186
    },
    {
      "id": "N1FDkTO7D_0",
      "title": "Nu Genea - Marechià (with Célia Kameni) (Official Video)",
      "duration": 312
    },
    {
      "id": "0Lb20UOpzv0",
      "title": "Free Nationals, A$AP Rocky, Anderson .Paak - Gangsta (Official Video)",
      "duration": 282
    },
    {
      "id": "8nQLXkl9Zco",
      "title": "Vibe Chemistry - Balling",
      "duration": 221
    },
    {
      "id": "7-lWzQd_xeQ",
      "title": "Jungle - Keep Moving (Official Video)",
      "duration": 322
    },
    {
      "id": "yQrccbjQbP4",
      "title": "$NOT - CRUEL WORLD [Official Video]",
      "duration": 148
    },
    {
      "id": "RyD2xzguP-g",
      "title": "E t h e r e a l",
      "duration": 96
    },
    {
      "id": "9_gkpYORQLU",
      "title": "Polyphia | G.O.A.T. (Official Music Video)",
      "duration": 216
    },
    {
      "id": "Mtd24QIBJ5Y",
      "title": "Polyphia - ABC feat. Sophia Black (Official Music Video)",
      "duration": 187
    },
    {
      "id": "U7L-3VXAkSA",
      "title": "How to Eat Life - Eve MV",
      "duration": 231
    },
    {
      "id": "2qUCyW7ewPs",
      "title": "Jacob Collier - Time Alone With You ft. Daniel Caesar",
      "duration": 321
    },
    {
      "id": "OPtM9PByK_4",
      "title": "Jacob Collier Harmonises The Audience [2019]",
      "duration": 157
    },
    {
      "id": "umeJ19GV0w4",
      "title": "and so, it begins",
      "duration": 232
    },
    {
      "id": "oYxohKbeMZw",
      "title": "Benjamin Earl Turner \"HEADSPACE/BENT\" (Official Video)",
      "duration": 324
    },
    
    {
      "id": "aetXqd9B8WE",
      "title": "【ORIGINAL SONG MV】「Q」- Calliope Mori x Gawr Gura x DECO*27",
      "duration": 158
    },
    
    
    {
      "id": "q9K6-M9gUjY",
      "title": "Deaton Chris Anthony - 1999 She",
      "duration": 168
    },
    {
      "id": "uAIa-JMriag",
      "title": "Aminé - Charmander (Official Music Video)",
      "duration": 147
    },
    {
      "id": "2xomWWncop0",
      "title": "Spider-Man: Across the Spider-Verse | \"Am I Dreaming\" Metro Boomin x A$AP Rocky x Roisee | Lyrics",
      "duration": 197
    },
    {
      "id": "NOuIXUmFc3g",
      "title": "Kunteynir – Не прут колёса | Премьера 2020",
      "duration": 281
    },
    {
      "id": "T89odgxW1Z8",
      "title": "LIL KRYSTALLL - Каждый день",
      "duration": 108
    },
    {
      "id": "5hthMeEqf40",
      "title": "Guilt Trip",
      "duration": 244
    },
    {
      "id": "7jM0fUAR2xg",
      "title": "『チェンソーマン』第１２話ノンクレジットエンディング / CHAINSAW MAN #12  Ending│Eve「ファイトソング」",
      "duration": 94
    },
    {
      "id": "FOFuqVNAL-Q",
      "title": "DJ Gyrotta Zao - Jumping Iz Not A Crime 2K21",
      "duration": 110
    },
    {
      "id": "WCEJs6c6CCI",
      "title": "The Manor - SWAZZ (Prod. by Splurgeboys) [Music Video] | GRM Daily",
      "duration": 215
    },
    {
      "id": "DEZd8I6QMIM",
      "title": "VIVID VICE",
      "duration": 186
    },
    {
      "id": "hP6VM6YAMIE",
      "title": "Vickeblanka / 『Black Catcher』(official music video)",
      "duration": 199
    },
    {
      "id": "VswvCZTSeWE",
      "title": "AKINYEMI - solo [Official Music Video]",
      "duration": 181
    },
    {
      "id": "CmSRd6S9Gx4",
      "title": "Too Many Nights",
      "duration": 200
    },
    {
      "id": "rbZAb3uDn40",
      "title": "Mega Shinnosuke - アイシテル人生 feat.初音ミク / Aishiteru Jinsei feat. Hatsune Miku (Official Music Video)",
      "duration": 244
    },
    {
      "id": "mV30rcc30o4",
      "title": "Pi'erre Bourne - 4U (Official Music Video)",
      "duration": 218
    },
    {
      "id": "e1pZIfretEs",
      "title": "toe - グッドバイ / Goodbye",
      "duration": 270
    },
    {
      "id": "jN59SEJDSoc",
      "title": "One Night/All Night",
      "duration": 277
    },
    {
      "id": "4KZhInodLyY",
      "title": "Midas The Jagaban - Ma Jo Lo (Official Music Video)",
      "duration": 162
    },
    {
      "id": "-0QHXP-oQXg",
      "title": "tobi lou - Darlin' (Official Music Video)",
      "duration": 249
    },
    {
      "id": "1CjM3NLjXnE",
      "title": "tobi lou - Buff Baby (Official Video)",
      "duration": 130
    },
    {
      "id": "OoKbk6Ap2bs",
      "title": "Питерский Щит – Среда обитания",
      "duration": 302
    },
    {
      "id": "g_5qoV1OZ7E",
      "title": "засыпай",
      "duration": 248
    },
    {
      "id": "SrXTJXexuJg",
      "title": "Joey Valence & Brae - Watch Yo Step",
      "duration": 141
    },
    {
      "id": "ZwJ4Q1teAXI",
      "title": "The Originators",
      "duration": 255
    },
    {
      "id": "SWGvGf6gsYc",
      "title": "Маша И Медведи - Земля.",
      "duration": 310
    },
    {
      "id": "_e0mMPqXgwk",
      "title": "Маша и Медведи - Любочка",
      "duration": 257
    },
    {
      "id": "UT8cmozrUFw",
      "title": "Alcemist & Coco - Stan Smith (Official Video)",
      "duration": 234
    },
    {
      "id": "6vKl6Jq6KQY",
      "title": "OM. - Дима Дома",
      "duration": 137
    },
    {
      "id": "ZqWBCR08ZiQ",
      "title": "Anthony B - Ganja Fi Bun",
      "duration": 181
    },
    {
      "id": "__nCSbPDU2s",
      "title": "Yvnnis - GARE DU NORD",
      "duration": 190
    },
    
    {
      "id": "gsee_mJBSdw",
      "title": "SATOH - you hate caffeine (Official Video)",
      "duration": 198
    },
    {
      "id": "6NiQmRs5UEU",
      "title": "Killist Models (feat. Tyxonsmith)",
      "duration": 179
    },
    {
      "id": "MfFAsIkqtc8",
      "title": "Юрий Каплан - Дешевые драмы",
      "duration": 248
    },
    {
      "id": "ErG_1FKoQgk",
      "title": "Филипп Киркоров - Мышь / Лучшая Музыка 90х, Русские Хиты 90х",
      "duration": 209
    },
    
    
    {
      "id": "JtH68PJIQLE",
      "title": "Grimes - Oblivion",
      "duration": 252
    },
    {
      "id": "yb2n43yyThk",
      "title": "Elliot Moss - Slip (Official Music Video)",
      "duration": 304
    },
    {
      "id": "mFNaFeIm4bU",
      "title": "Tyler The Creator - She (feat. Frank Ocean)",
      "duration": 294
    },
    {
      "id": "KfVIRigPyws",
      "title": "A$AP Rocky - Everyday (Official Video) ft. Rod Stewart, Miguel, Mark Ronson",
      "duration": 277
    },
    {
      "id": "yEG2VTHS9yg",
      "title": "A$AP Rocky - L$D (LOVE x $EX x DREAMS)",
      "duration": 328
    },
    {
      "id": "oRdxUFDoQe0",
      "title": "Michael Jackson - Beat It (Official 4K Video)",
      "duration": 299
    },
    {
      "id": "OmQU0bCWV_0",
      "title": "Kai Angel - PRADA PARTY (Official Music Video)",
      "duration": 132
    },
    {
      "id": "eH4F1Tdb040",
      "title": "Stephen - Crossfire",
      "duration": 272
    },
    {
      "id": "tH2w6Oxx0kQ",
      "title": "Kansas - Dust in the Wind (Official Video)",
      "duration": 200
    },
    {
      "id": "fgT9zGkiLig",
      "title": "Incubus - Drive",
      "duration": 234
    },
    {
      "id": "iywaBOMvYLI",
      "title": "System Of A Down - Toxicity (Official HD Video)",
      "duration": 225
    },
    {
      "id": "OPkjnRIdQXQ",
      "title": "Jamiroquai - Space Cowboy (Official Video)",
      "duration": 217
    },
    {
      "id": "vE4VlA_9OrI",
      "title": "Jamiroquai - Canned Heat (Official Video)",
      "duration": 234
    },
    
    {
      "id": "5X-Mrc2l1d0",
      "title": "Michael Jackson - Rock With You (Official Video - Upscaled)",
      "duration": 202
    },
    {
      "id": "1FH-q0I1fJY",
      "title": "Grimes - Genesis",
      "duration": 333
    },
    {
      "id": "emGri7i8Y2Y",
      "title": "Sum 41 - In Too Deep",
      "duration": 221
    },
    {
      "id": "4JkIs37a2JE",
      "title": "Jamiroquai - Virtual Insanity (Official Video)",
      "duration": 235
    },
    {
      "id": "52Gg9CqhbP8",
      "title": "Stuck In the Sound - Let's Go [Official Video]",
      "duration": 215
    },
    {
      "id": "_r-nPqWGG6c",
      "title": "Don Toliver - No Idea [Official Music Video]",
      "duration": 154
    },
    {
      "id": "3O1_3zBUKM8",
      "title": "Naughty Boy - La la la ft. Sam Smith (Official Video)",
      "duration": 244
    },
    {
      "id": "uAOR6ib95kQ",
      "title": "Gorillaz - DARE (Official Video)",
      "duration": 290
    },
    {
      "id": "KDxJlW6cxRk",
      "title": "Duke Dumont - Ocean Drive",
      "duration": 208
    },
    {
      "id": "B6DGB0oESzQ",
      "title": "LIL DARKIE - RAP MUSIC (PROD. WENDIGO) (MUSIC VIDEO)",
      "duration": 200
    },
    {
      "id": "5i6A1IHAQsg",
      "title": "Masego, Don Toliver - Mystery Lady",
      "duration": 232
    },
    {
      "id": "HmAsUQEFYGI",
      "title": "EARFQUAKE",
      "duration": 267
    },
    {
      "id": "KnumAWWWgUE",
      "title": "Playboi Carti - Sky [Official Video]",
      "duration": 193
    },
    {
      "id": "pzPElFdxMCM",
      "title": "Grimes - Shinigami Eyes (Official Video)",
      "duration": 200
    },
    {
      "id": "L1v_po1XAqw",
      "title": "BEAM - FU",
      "duration": 137
    },
    {
      "id": "_GZlJGERbvE",
      "title": "Damian Marley - Welcome To Jamrock",
      "duration": 221
    },
    {
      "id": "sjxpp9tWvog",
      "title": "Не нужна мне корона♔",
      "duration": 267
    },
    {
      "id": "bpOSxM0rNPM",
      "title": "Arctic Monkeys - Do I Wanna Know? (Official Video)",
      "duration": 266
    },
    {
      "id": "9GeAoj-nxLk",
      "title": "Moses Sumney - Cut Me [Official Video]",
      "duration": 301
    },
    {
      "id": "lmc21V-zBq0",
      "title": "Woodkid - Run Boy Run (Official HD Video)",
      "duration": 216
    },
    {
      "id": "GaXuMC_GHEE",
      "title": "Caparezza - Jodellavitanonhocapitouncazzo",
      "duration": 244
    },
    {
      "id": "0CD44ug4gDs",
      "title": "CHR1ST3KK - FRIESENJUNG",
      "duration": 118
    },
    {
      "id": "ZCF9H66l0lE",
      "title": "Щемит в душе тоска...",
      "duration": 230
    },
    {
      "id": "cza-qCl0n80",
      "title": "Я твой рот шляпой",
      "duration": 15
    },
    {
      "id": "FRSH-egVyzk",
      "title": "Jamiroquai - Seven Days In Sunny June",
      "duration": 222
    },
    {
      "id": "DtdLwNYOVVQ",
      "title": "JANE AIR — Junk",
      "duration": 244
    },
    {
      "id": "yNMJfgu8CyU",
      "title": "Tyler, The Creator - EARFQUAKE (feat. Charlie Wilson) (Live at Coachella)",
      "duration": 402
    },
    {
      "id": "x6UZuBG0BIY",
      "title": "9mice - your love (Official Music Video)",
      "duration": 120
    },
    {
      "id": "qR6dzwQahOM",
      "title": "L's theme A",
      "duration": 184
    },
    {
      "id": "Cv6tuzHUuuk",
      "title": "The Bangles - Walk Like an Egyptian (Official Video)",
      "duration": 203
    },
    {
      "id": "dD40VXFkusw",
      "title": "Rusko - Everyday (Netsky Remix)",
      "duration": 252
    },
    {
      "id": "emF_t_rIHcE",
      "title": "Dzharakhov - BLOCKERS",
      "duration": 181
    },
    {
      "id": "UNAr5tzZxdk",
      "title": "Cartoons - Witch Doctor",
      "duration": 204
    },
    {
      "id": "3eNCSxMYSrs",
      "title": "Campbell x Alcemist - Would You (go to bed with me?) - Official Video",
      "duration": 121
    },
    {
      "id": "NO6WJ0hINaQ",
      "title": "New Tank (Alternative Intro) - Playboi Carti",
      "duration": 175
    },
    {
      "id": "TdJjqApa3e0",
      "title": "Clipse - Mr. Me Too (Official Video) ft. Pharrell Williams",
      "duration": 228
    },
    {
      "id": "WuzhdmBcCL4",
      "title": "Тимати feat. L'One, Джиган, Варчун, Крэк, Карандаш - TATTOO",
      "duration": 472
    },
    {
      "id": "UVrwzjtBHq0",
      "title": "The Chemical Brothers - Do It Again (Official Music Video)",
      "duration": 273
    },
    {
      "id": "Xu3FTEmN-eg",
      "title": "The Chemical Brothers - Galvanize featuring Q-Tip (Official Music Video)",
      "duration": 224
    },
    {
      "id": "tpKCqp9CALQ",
      "title": "The Chemical Brothers - Hey Boy Hey Girl (Official Music Video)",
      "duration": 219
    },
    {
      "id": "mRfSM-lv55I",
      "title": "The Chemical Brothers - We've Got To Try (Official Music Video)",
      "duration": 268
    },
    {
      "id": "qP6BQcBy2lk",
      "title": "Yung Bans & Chxpo - Sad Boy Soulja",
      "duration": 189
    },
    {
      "id": "UpVIKdV9Xfs",
      "title": "High Road - Fort Minor (feat. John Legend)",
      "duration": 197
    },
    {
      "id": "bvC_0foemLY",
      "title": "Robin Schulz - Sugar (feat. Francesco Yates) (OFFICIAL MUSIC VIDEO)",
      "duration": 225
    },
    {
      "id": "GvAjonrh5ok",
      "title": "Вертушка кислотушка",
      "duration": 133
    },
    {
      "id": "b-mGA4V2LK0",
      "title": "The Chemical Brothers - The Darkness That You Fear (Official Music Video)",
      "duration": 237
    },
    {
      "id": "IM_nRoJqzYA",
      "title": "Im Kellar - The Scene [MST 036]",
      "duration": 298
    },
    {
      "id": "VlIExbHPWtw",
      "title": "Fat Nick & Shakewell - Pemex [Official Video]",
      "duration": 193
    },
    {
      "id": "Gx4JEBwVlXo",
      "title": "A$AP Rocky - L$D (Explicit - Official Video)",
      "duration": 330
    },
    {
      "id": "mrZC1Jcv0dw",
      "title": "Grimes – 4ÆM",
      "duration": 192
    },
    {
      "id": "NExMQ0PLvf0",
      "title": "A$AP Ant & A$AP Rocky - The God Hour (Official Video)",
      "duration": 174
    },
    {
      "id": "h69FSgua80A",
      "title": "MF DOOM - One Beer (Official Video)",
      "duration": 142
    },
    {
      "id": "hZEPgjqOhS8",
      "title": "SLAVA MARLOW - Я не могу тебя найти (Премьера клипа 2024)",
      "duration": 179
    },
    {
      "id": "rUd2diUWDyI",
      "title": "ЛЕПРИКОНСЫ - Хали-гали, паратрупер. 1999",
      "duration": 248
    },
    {
      "id": "eif_8yA2WhA",
      "title": "beabadoobee, Laufey - A Night To Remember (Official Music Video)",
      "duration": 240
    },
    {
      "id": "2TvFtRWnskY",
      "title": "ZAMILSKA - DUEL 35",
      "duration": 355
    },
    {
      "id": "KLhp94mbOlQ",
      "title": "Guigoo - Tu Tiens a la Vie (Narkotek 20 years)",
      "duration": 286
    },
    {
      "id": "Z4RpH4fUqzg",
      "title": "Ferdous - Gravity",
      "duration": 160
    },
    {
      "id": "37eEUsd1ASA",
      "title": "DATA - Don't Sing feat. Benny Sings (official video)",
      "duration": 232
    },
    {
      "id": "CnJsQQWrmiM",
      "title": "Sneaky Driver",
      "duration": 280
    },
    {
      "id": "TNRCvG9YtYI",
      "title": "Radiohead - Weird Fishes -  by Tobias Stretch",
      "duration": 356
    },
    {
      "id": "zKc0h_7nWMc",
      "title": "Cambodian Cocaine",
      "duration": 435
    },
    {
      "id": "NStYQHlis8E",
      "title": "Клип на песню 'За тебя калым отдам'",
      "duration": 204
    },
    {
      "id": "4N-fqm2YLAU",
      "title": "Jacob Collier & AURORA - A Rock Somewhere X The Seed (Greenpeace)",
      "duration": 389
    },
    {
      "id": "6XCaJxE1gjA",
      "title": "Rio de Janeiro",
      "duration": 237
    },
    {
      "id": "YBJhzfvdyKw",
      "title": "Dr - I Keep Holding On (My Hope Will Never Die)",
      "duration": 217
    },
    {
      "id": "q-csJnz1DaU",
      "title": "quiizzzmeow, lil 17th — КРД",
      "duration": 164
    },
    {
      "id": "MWY5PmBzwlc",
      "title": "Триагрутрика - Биг Сити Лайф",
      "duration": 237
    },
    {
      "id": "ZboOkvdS5V0",
      "title": "АК-47 - Алё, Это Пакистан?",
      "duration": 209
    },
    {
      "id": "fmjJzOdJTx0",
      "title": "Criminal (feat. QП)",
      "duration": 234
    },
    {
      "id": "0mYBSayCsH0",
      "title": "Smash Mouth - I'm A Believer",
      "duration": 185
    },
    {
      "id": "yHPceM35Dgs",
      "title": "Skyrim Theme - Dubstep Remix by Stephen Walking",
      "duration": 280
    },
    {
      "id": "3bNjL0GxAeY",
      "title": "Smack Yo'",
      "duration": 307
    },
    {
      "id": "f1V0cQFyC7E",
      "title": "Roar - I Can’t Handle Change",
      "duration": 199
    },
    {
      "id": "Gn3C8I7RWyA",
      "title": "Late Verlane - Roll Like A Dummy",
      "duration": 153
    },
    {
      "id": "lwk5OUII9Vc",
      "title": "Ayo & Teo - Rolex (Official Video)",
      "duration": 242
    },
    {
      "id": "lGQI-mtzx0Q",
      "title": "Ноггано - Прикури от ствола",
      "duration": 458
    },
    {
      "id": "8BQrSMFBlpE",
      "title": "sega bodega - Only Seeing God When I Come (Official Music Video)",
      "duration": 201
    },
    {
      "id": "PhpWYVt9Eec",
      "title": "Иван Дорн - Летний дождь",
      "duration": 242
    },
    {
      "id": "eCGV26aj-mM",
      "title": "J. Cole - Wet Dreamz",
      "duration": 241
    },
    {
      "id": "0nlJuwO0GDs",
      "title": "Get Jinxed (ft. Djerv) | Official Music Video - League of Legends",
      "duration": 172
    },
    {
      "id": "Epgo8ixX6Wo",
      "title": "Massive Attack - Protection ft. Tracey Thorn",
      "duration": 393
    },
    {
      "id": "msGQOO6f3h0",
      "title": "DAN DA DAN | Otonoke (Music Video)",
      "duration": 113
    },
    {
      "id": "TkPbJIlEXow",
      "title": "Serj Tankian - Lie Lie Lie (Official Music Video) | Warner Vault",
      "duration": 215
    },
    {
      "id": "ui11CmhERRw",
      "title": "Sako Isoyan  - Hector [VIDEO]",
      "duration": 434
    },
    {
      "id": "9ynwPGQXURY",
      "title": "Equinoxx - Sonata [Art of Trip]",
      "duration": 348
    },
    {
      "id": "Mf_pvNkNJjk",
      "title": "HUGEL x Topic x Arash feat. Daecolm - I Adore You  (Music Video)",
      "duration": 229
    },
    {
      "id": "hmrU19LBRkM",
      "title": "FIELD TRIP",
      "duration": 168
    },
    {
      "id": "DBnwy46OPFU",
      "title": "Noize MC — Вселенная бесконечна? (Official Music Video)",
      "duration": 267
    },
    {
      "id": "q21ZBJUg7I4",
      "title": "Sam Austins - Seasons (Official Music Video)",
      "duration": 156
    },
    {
      "id": "4Rh0228Xx0A",
      "title": "6LACK - Ex Calling [Official Music Video]",
      "duration": 221
    },
    {
      "id": "98W9QuMq-2k",
      "title": "U2 - 'Vertigo' (Official Music Video)",
      "duration": 191
    },
    {
      "id": "llxt1iLUK6c",
      "title": "Highland - Bella Stella (1999)",
      "duration": 237
    },
    {
      "id": "lfIrp17R-hk",
      "title": "Hanni El Khatib - ALIVE (Official Video)",
      "duration": 191
    },
    {
      "id": "3gOHvDP_vCs",
      "title": "Justin Timberlake - SexyBack (Official HD Video) ft. Timbaland",
      "duration": 267
    },
    {
      "id": "-JA36857TBs",
      "title": "sega bodega & Dorian Electra - Teenage Dirtbag (Cover)",
      "duration": 205
    },
    {
      "id": "z6XkNXYv0Wo",
      "title": "Colonizer",
      "duration": 235
    },
    {
      "id": "ml1-umxP5JI",
      "title": "ULTRA VIOLET (OFFICIAL MUSIC VIDEO) - THOUXANBANFAUNI",
      "duration": 158
    },
    {
      "id": "4mtfnfQoAco",
      "title": "Mattafix - Big City Life",
      "duration": 243
    },
    {
      "id": "1G4isv_Fylg",
      "title": "Coldplay - Paradise (Official Video)",
      "duration": 261
    },
    {
      "id": "FtutLA63Cp8",
      "title": "【東方】Bad Apple!! ＰＶ【影絵】",
      "duration": 220
    },
    {
      "id": "hVW63Z_8deE",
      "title": "POLO & PAN - Dorothy (official video)",
      "duration": 271
    },
    {
      "id": "NKIyifsHerE",
      "title": "Dizzee Rascal - Bop N Keep It Dippin",
      "duration": 375
    },
    {
      "id": "Ci40ae8BlcE",
      "title": "Dizzee Rascal & Armand Van Helden - Bonkers (Video)",
      "duration": 180
    },
    {
      "id": "DWa2BNMYY68",
      "title": "Dizzee Rascal - Space (Official Video)",
      "duration": 236
    },
    {
      "id": "oW3eMZS0FCk",
      "title": "Sunlight (Torqux & Twist Remix)",
      "duration": 319
    },
    {
      "id": "f9EM8T5K6d8",
      "title": "Modestep - Another Day (Ft. Popeska) (xKore Remix) (Official Video)",
      "duration": 259
    },
    {
      "id": "Bparw9Jo3dk",
      "title": "Modestep - Sunlight (Official Video)",
      "duration": 235
    },
    {
      "id": "Z9e7K6Hx_rY",
      "title": "Rex Orange County - Sunflower",
      "duration": 259
    },
    {
      "id": "nsZtX6442_I",
      "title": "Rex Orange County - MAKING TIME (Official Video)",
      "duration": 123
    },
    {
      "id": "P6I6yr7WDeg",
      "title": "Sparks - The Number One Song In Heaven (Official Video)",
      "duration": 231
    },
    
    {
      "id": "UYIAfiVGluk",
      "title": "Imogen Heap - Hide And Seek (Official Video)",
      "duration": 266
    },
    {
      "id": "_0v07InoFiU",
      "title": "Pink Floyd - Goodbye Blue Sky",
      "duration": 128
    },
    {
      "id": "WF34N4gJAKE",
      "title": "Bonobo - Cirrus (Official Video)",
      "duration": 203
    },
    {
      "id": "WP7_DwTuOM4",
      "title": "Floating Points, Pharaoh Sanders & London Symphony Orchestra - Promises - Movement 6 (at sea)",
      "duration": 533
    },
    {
      "id": "LHowu8-x4wU",
      "title": "GAB3 X F1LTHY - I GOT BANDS (MUSIC VIDEO) (#00RAV3)",
      "duration": 101
    },
    {
      "id": "nSlpBqajC9A",
      "title": "Danzo, MC Dricka, & MC Cabelinho - Yah Yah (Versus Vol. 1) feat. Tropkillaz & Marcelo D2",
      "duration": 213
    },
    
    {
      "id": "LmZD-TU96q4",
      "title": "Kenshi Yonezu - IRIS OUT",
      "duration": 154
    },
    
    {
      "id": "0RXdd0pCJ9Q",
      "title": "DWIG - Orange Evening // Laut & Luise (LUL007)",
      "duration": 436
    },
    {
      "id": "mlQDzKBy9AY",
      "title": "Frank Ocean - Mitsubishi Sony (Extended Version + Music Video)",
      "duration": 174
    },
    {
      "id": "lCp0BmcFPQ8",
      "title": "A$AP Rocky - PUNK ROCKY (Official Video)",
      "duration": 297
    },
    {
      "id": "tt7gP_IW-1w",
      "title": "A$AP Mob - Yamborghini High (Official Video) ft. Juicy J",
      "duration": 313
    },
    {
      "id": "lZcRSy0sk5w",
      "title": "Kid Cudi - Tequila Shots (Official Visualizer)",
      "duration": 195
    },
    {
      "id": "Nf_PmmlCiso",
      "title": "DO YA THING (OFFICIAL VIDEO) GORILLAZ - FT. ANDRE 3000, JAMES MURPHY",
      "duration": 310
    },
    {
      "id": "_ovdm2yX4MA",
      "title": "Avicii - Levels",
      "duration": 199
    },
    {
      "id": "IcrbM1l_BoI",
      "title": "Avicii - Wake Me Up (Official Video)",
      "duration": 273
    },
    {
      "id": "S9Pn71d-Ej4",
      "title": "boy 2000 - phoenix (Official Music Video)",
      "duration": 153
    },
    {
      "id": "0S43IwBF0uM",
      "title": "The Chemical Brothers - Star Guitar (Official Music Video)",
      "duration": 239
    },
    {
      "id": "bcCQw4iv7uM",
      "title": "The Knife - Like A Pen",
      "duration": 218
    },
    {
      "id": "K19dwLfheLk",
      "title": "Pola & Bryson & Emily Makis - Phoneline (Official Music Video)",
      "duration": 225
    },
    {
      "id": "6bMmhKz6KXg",
      "title": "Mac Miller - Knock Knock",
      "duration": 232
    },
    {
      "id": "JuklRMZj7CA",
      "title": "Alice Phoebe Lou - Witches (official video)",
      "duration": 194
    },
    {
      "id": "b1_B-IKEufg",
      "title": "Imany - Don't Be So Shy (Filatov & Karas Remix) / Official Music Video",
      "duration": 198
    },
    {
      "id": "TJAfLE39ZZ8",
      "title": "Amy Winehouse - Back To Black",
      "duration": 241
    },
    {
      "id": "ryA6eHZNnXY",
      "title": "Take Five",
      "duration": 325
    },
    {
      "id": "SFc3UK-sX9k",
      "title": "BANE'S WORLD // DROWSY",
      "duration": 153
    },
    {
      "id": "8UVNT4wvIGY",
      "title": "Gotye - Somebody That I Used To Know (feat. Kimbra) [Official Music Video]",
      "duration": 244
    },
    {
      "id": "Yj6V_a1-EUA",
      "title": "Amber Run - I Found",
      "duration": 276
    },
    {
      "id": "5QYxuGQMCuU",
      "title": "Michael Bublé - It's A Beautiful Day (Official Music Video) [4k]",
      "duration": 228
    },
    {
      "id": "6ACl8s_tBzE",
      "title": "Calvin Harris - Blame ft. John Newman",
      "duration": 255
    },
    {
      "id": "D39ieBm5RIM",
      "title": "Tim Mcmorris - It`s a beautiful day",
      "duration": 132
    }
  ],
  "techno": [
    {
      "id": "SzVpfkTReT0",
      "title": "MEMBA - Stand Off (feat. Ehiorobo) [Monstercat Release]",
      "duration": 205
    },
    {
      "id": "k3tvau4cBbU",
      "title": "Claude VonStroke - \"Who's Afraid of Detroit?\" (10 Year Anniversary Remix) [Official Video]",
      "duration": 226
    },
    {
      "id": "8eJDTcDUQxQ",
      "title": "Skrillex - Ragga Bomb Ft. Ragga Twins (Official Music Video)",
      "duration": 268
    },
    {
      "id": "y3Ko9pP6XAY",
      "title": "Bru-C x Bou - Streetside (Music Video)",
      "duration": 220
    },
    {
      "id": "KkWcsskG4Y8",
      "title": "REMIX RUMBLE ft. Steve Aoki (Official Music Video) | Teamfight Tactics",
      "duration": 246
    },
    {
      "id": "D4UQJ_a5k0s",
      "title": "Monrroe Ft. Zara Kershaw - Out Of Time",
      "duration": 336
    },
    {
      "id": "i8Vgo5S-_NM",
      "title": "Skrillex, Fred again.. & Flowdan - Rumble [Official Music Video]",
      "duration": 150
    },
    {
      "id": "_Rmhg_GmE5c",
      "title": "Skrillex, Joker, & Sleepnet - Tears [Official Visualizer]",
      "duration": 186
    },
    {
      "id": "6XJkPtxqWM8",
      "title": "AC Slater - Bass Inside (Official Music Video)",
      "duration": 188
    },
    {
      "id": "RNuUgbUzM8U",
      "title": "DJ Fresh - Gold Dust (Official Music Video) | Ministry of Sound",
      "duration": 205
    },
    {
      "id": "iCj_B1MHlfI",
      "title": "Who's Afraid of Detroit - Claude von Stroke",
      "duration": 363
    },
    {
      "id": "D1gl46hh3sQ",
      "title": "Dizzee Rascal - Bassline Junkie (Explicit)",
      "duration": 201
    },
    {
      "id": "PcR8I-7oCnU",
      "title": "Salvatore Ganacci - Take Me To America (Official Music Video)",
      "duration": 258
    },
    {
      "id": "KqTGdXfNmA8",
      "title": "Salvatore Ganacci - Your Mother (Official Music Video)",
      "duration": 229
    },
    {
      "id": "WnHi33BRZqI",
      "title": "Daniel Avery - All I Need (Official Video)",
      "duration": 195
    },
    {
      "id": "ZJM4AQSbZDk",
      "title": "Mura Masa - Love$ick (Official Video) ft. A$AP Rocky",
      "duration": 220
    },
    {
      "id": "dfrcZsKcVxU",
      "title": "Mint Royale - Blue Song (Official Video)",
      "duration": 211
    },
    {
      "id": "JEq10L7u3SM",
      "title": "Fatboy Slim - Ya Mama (Push The Tempo) [Official 4K Video]",
      "duration": 292
    },
    {
      "id": "hQbPG2OQ4RM",
      "title": "Meduza - Upside Down",
      "duration": 175
    },
    {
      "id": "Kfh8pdnlmVk",
      "title": "Daniel Avery - Naive Response [PHLP02]",
      "duration": 324
    },
    {
      "id": "jsmm956HXIs",
      "title": "Salvatore Ganacci  - What Makes Us Wonderful (UHD 4K)",
      "duration": 279
    },
    {
      "id": "LTdL1JIXUFU",
      "title": "Salvatore Ganacci & Tommy Cash - Ass & Titties (Official Music Video)",
      "duration": 202
    },
    {
      "id": "D8K90hX4PrE",
      "title": "Daft Punk - Technologic (Official Music Video Remastered)",
      "duration": 176
    },
    {
      "id": "ApeeVFWNNTw",
      "title": "Daniel Avery - Knowing We'll Be Here (Official Video)",
      "duration": 343
    },
    {
      "id": "eS0CO-yPmO4",
      "title": "Daniel Avery - Drone Logic (Official Video)",
      "duration": 316
    },
    {
      "id": "IU_B1M6Ug7A",
      "title": "Sustance & Flowdan - Ten Ton (Official Music Video)",
      "duration": 163
    },
    {
      "id": "ICBkHaMOPXs",
      "title": "slowthai, Mura Masa - Doorman",
      "duration": 187
    }
  ],
  "rock": [
    {
      "id": "8DyziWtkfBw",
      "title": "Red Hot Chili Peppers - Can't Stop [Official Music Video]",
      "duration": 278
    },
    {
      "id": "YlUKcNNmywk",
      "title": "Red Hot Chili Peppers - Californication (Official Music Video) [HD UPGRADE]",
      "duration": 322
    },
    {
      "id": "7iNbnineUCI",
      "title": "The Offspring - The Kids Aren't Alright (Official Music Video)",
      "duration": 180
    },
    {
      "id": "hQhk_c8QojQ",
      "title": "Smells Like Teen Spirit on UKULELE??? @nirvana , Feng E",
      "duration": 257
    },
    {
      "id": "E1FNkf3MLKY",
      "title": "Red Hot Chili Peppers - Tippa My Tongue (Official Music Video)",
      "duration": 264
    },
    {
      "id": "ktvTqknDobU",
      "title": "Imagine Dragons - Radioactive",
      "duration": 262
    },
    {
      "id": "PHzOOQfhPFg",
      "title": "No Doubt - Just A Girl",
      "duration": 207
    },
    {
      "id": "TR3Vdo5etCQ",
      "title": "No Doubt - Don't Speak (Official 4K Music Video)",
      "duration": 301
    },
    {
      "id": "SSbBvKaM6sk",
      "title": "Blur - Song 2 (Official Music Video)",
      "duration": 123
    },
    {
      "id": "aDaOgu2CQtI",
      "title": "Pearl Jam - Do the Evolution (Official HD Video)",
      "duration": 239
    },
    {
      "id": "CxKWTzr-k6s",
      "title": "Pearl Jam - Even Flow (Official Video)",
      "duration": 326
    },
    {
      "id": "UThKn_TmfmM",
      "title": "Nirvana - Heart-Shaped Box (Director's Cut)",
      "duration": 283
    },
    {
      "id": "n6P0SitRwy8",
      "title": "Nirvana - Heart-Shaped Box",
      "duration": 283
    },
    {
      "id": "ru0K8uYEZWw",
      "title": "Justin Timberlake - CAN'T STOP THE FEELING! (from DreamWorks Animation's \"TROLLS\") (Official Video)",
      "duration": 286
    },
    {
      "id": "f0pdwd0miqs",
      "title": "Deftones - Sextape [Official Music Video]",
      "duration": 244
    }
  ],
  "rap": [
    {
      "id": "KOFw2UPLdPk",
      "title": "Yung Lean & Thaiboy Digital - Diamonds",
      "duration": 290
    },
    {
      "id": "VNJTDZgx540",
      "title": "Night Lovell - Off Air / Liberty Walk Showtime",
      "duration": 199
    },
    {
      "id": "EBYsx1QWF9A",
      "title": "Rick and Morty x Run The Jewels: Oh Mama | Adult Swim",
      "duration": 216
    },
    {
      "id": "QAwkGI-_adI",
      "title": "Jacob Collier – All I Need (with Mahalia & Ty Dolla $ign) – Jimmy Kimmel Live 2020",
      "duration": 228
    },
    {
      "id": "RM7lw0Ovzq0",
      "title": "JAŸ-Z - The Story of O.J.",
      "duration": 254
    },
    {
      "id": "wFfxZpsoatk",
      "title": "Miyagi & Эндшпиль - Кокон (Премьера клипа)",
      "duration": 116
    },
    {
      "id": "7VGS1biCJDE",
      "title": "Freddie Dredd - Cha Cha (Official Video)",
      "duration": 209
    },
    {
      "id": "vN12KY7eR8U",
      "title": "Miyagi & Andy Panda - YAMAKASI (Official Video)",
      "duration": 383
    },
    {
      "id": "7W85p4xZ-ak",
      "title": "Платина - На грязном (Диана)",
      "duration": 127
    },
    {
      "id": "MN4r7cvD1rM",
      "title": "Паша Техник - Нужен Xanax",
      "duration": 221
    },
    {
      "id": "ktP3Toq6U3I",
      "title": "СЕРЕГА ПИРАТ - И я кричу, остановите катку",
      "duration": 229
    },
    {
      "id": "Iuq9XK6tojs",
      "title": "ScHoolboy Q - JoHn Muir (Official Music Video)",
      "duration": 227
    },
    {
      "id": "N5Qj7ohJmrE",
      "title": "ScHoolboy Q - Dangerous (feat Kid Cudi) [Official Music Video]",
      "duration": 156
    },
    {
      "id": "pwJXDrBik4I",
      "title": "Skepta - Bullet From A Gun",
      "duration": 172
    },
    {
      "id": "ErgGAn1bXEU",
      "title": "пасош - лето",
      "duration": 181
    },
    {
      "id": "RpksHeYUT_U",
      "title": "Пасош — Когда тебе грустно",
      "duration": 163
    },
    {
      "id": "Vwf2VNBfd-w",
      "title": "SODA LUV - ГАЛОПЕРИДОЛ",
      "duration": 138
    },
    {
      "id": "KRRbtbilLcM",
      "title": "Pusha T feat Popcaan and Travis Scott - Blocka",
      "duration": 245
    },
    {
      "id": "X4MSlFq8bNI",
      "title": "Travi$ Scott - Upper Echelon (Official Video) ft. T.I., 2 Chainz",
      "duration": 415
    },
    {
      "id": "iX1a3JngmpI",
      "title": "Yung Lean - Yoshi City",
      "duration": 226
    },
    {
      "id": "hTLrY2tJkcc",
      "title": "Famous Dex - Japan (Prod. JGramm) [Official Lyric Video]",
      "duration": 148
    },
    {
      "id": "hAU5jvX6z98",
      "title": "kevin abstract - drugs",
      "duration": 521
    },
    {
      "id": "fsQhOCkczHQ",
      "title": "BUZZCUT FEAT. DANNY BROWN - BROCKHAMPTON",
      "duration": 212
    },
    {
      "id": "SYxaPe4pgKU",
      "title": "DON'T SHOOT UP THE PARTY - BROCKHAMPTON",
      "duration": 196
    },
    {
      "id": "v0E0eQ_hH7k",
      "title": "Vince Staples - ARE YOU WITH THAT? (Official Video)",
      "duration": 139
    },
    {
      "id": "GQEcxrY0CWA",
      "title": "¥$, Ye, Ty Dolla $ign - Vultures (Havoc Version) feat. Bump J & Lil Durk",
      "duration": 265
    },
    {
      "id": "WZz-X0nIsFE",
      "title": "пасош - мандельштам",
      "duration": 283
    },
    {
      "id": "A5BAN3mSpvM",
      "title": "SODA LUV - ДАЛЕКО",
      "duration": 241
    },
    {
      "id": "vkXx-UmRTyo",
      "title": "Sid Shyne - Full Moon (Official Video)",
      "duration": 125
    },
    {
      "id": "K1thvEtGM5M",
      "title": "The Jaz & Jay-Z - The originator (1990)",
      "duration": 219
    },
    {
      "id": "mb6Jc4juSF8",
      "title": "Vince Staples - Norf Norf (Explicit)",
      "duration": 184
    },
    {
      "id": "VYOjWnS4cMY",
      "title": "Childish Gambino - This Is America (Official Video)",
      "duration": 245
    },
    {
      "id": "0bivHwy42g4",
      "title": "Кишлак - Грязный кайф (Премьера клипа 2024)",
      "duration": 167
    },
    {
      "id": "Oze5HvEktP0",
      "title": "Хаски — Бесконечный магазин",
      "duration": 263
    },
    {
      "id": "DVH2BeorhSA",
      "title": "Domo Genesis - More Clouds ft. Remy Banks [Under the Influence]",
      "duration": 161
    },
    {
      "id": "aZWWlqDy8nE",
      "title": "Cерега Пират псевдокавер where is my mind",
      "duration": 61
    },
    {
      "id": "ulHWUkSdWDU",
      "title": "BROCKHAMPTON PRESENTS: \"COUNT ON ME\"",
      "duration": 214
    },
    {
      "id": "tG35R8F2j8k",
      "title": "Childish Gambino - 3005",
      "duration": 256
    },
    {
      "id": "HLX1HxJm5wM",
      "title": "Childish Gambino - Little Foot Big Foot (Official Video) ft. Young Nudy",
      "duration": 374
    },
    {
      "id": "_EyZUTDAH0U",
      "title": "Travis Scott - BUTTERFLY EFFECT (Official Video)",
      "duration": 213
    },
    {
      "id": "B9synWjqBn8",
      "title": "Travis Scott - FE!N ft. Playboi Carti",
      "duration": 210
    },
    {
      "id": "C05pMiNk4l0",
      "title": "Бонд с Кнопкой, Кишлак - существо (live с хором Florium)",
      "duration": 191
    }
  ],
  "pop": [
    {
      "id": "hGIo_yjhe_E",
      "title": "Дайте танк (!) – Я",
      "duration": 255
    },
    {
      "id": "AMT698ArSfQ",
      "title": "Las Ketchup - The Ketchup Song (Asereje) (Spanglish Version) (Official Video)",
      "duration": 211
    },
    {
      "id": "VvA60GRWZYk",
      "title": "Инфинити & D.I.P Project - Где Ты / Gde Ty",
      "duration": 216
    },
    {
      "id": "gMkFqfisOkk",
      "title": "МЫ - Остров (Official Video)",
      "duration": 162
    },
    {
      "id": "seA6hlZOWYs",
      "title": "МЫ - Полярная Звезда (Official Video)",
      "duration": 166
    },
    {
      "id": "EVBsypHzF3U",
      "title": "Lady Gaga - Telephone ft. Beyoncé (Official Music Video) ft. Beyoncé",
      "duration": 571
    },
    {
      "id": "IDixJgx8my4",
      "title": "SEREBRO - MESSED UP",
      "duration": 236
    },
    {
      "id": "UqyT8IEBkvY",
      "title": "Bruno Mars - 24K Magic (Official Music Video)",
      "duration": 227
    },
    {
      "id": "p47fEXGabaY",
      "title": "Ricky Martin - Livin' La Vida Loca (Official HD Video)",
      "duration": 223
    },
    {
      "id": "989-7xsRLR4",
      "title": "Vitas - The 7th Element",
      "duration": 250
    },
    {
      "id": "16y1AkoZkmQ",
      "title": "Boney M. - Rasputin (Sopot Festival 1979)",
      "duration": 270
    },
    {
      "id": "8Zz9jioWmOI",
      "title": "UMA2RMAN - Прасковья (Официальный клип. Май 2003)",
      "duration": 173
    },
    {
      "id": "MXXRHpVed3M",
      "title": "Vengaboys - We're Going to Ibiza!",
      "duration": 219
    },
    {
      "id": "ir6nk2zrMG0",
      "title": "Calvin Harris, Rag'n'Bone Man - Giant (Official Video)",
      "duration": 235
    },
    {
      "id": "zn0XeYg0hIs",
      "title": "Тима Белорусских - Витаминка (Премьера официального клипа)",
      "duration": 183
    },
    {
      "id": "eE9tV1WGTgE",
      "title": "Lenka - Everything At Once (Official Video)",
      "duration": 163
    },
    {
      "id": "5jHpFJnvdco",
      "title": "Sia's 90 seconds of eargasm",
      "duration": 86
    },
    {
      "id": "KKoKDjnBC6k",
      "title": "Леонид Агутин и «Отпетые мошенники» – Граница [Официальное видео]",
      "duration": 268
    },
    {
      "id": "oeEKEjHqp1M",
      "title": "[ Russian pop 2008 ] Сергей Зверев ( Sergey Zverev )  - Dolce & Gabbana MV",
      "duration": 193
    },
    {
      "id": "zrFI2gJSuwA",
      "title": "Madcon - Beggin",
      "duration": 224
    },
    {
      "id": "Wa5B22KAkEk",
      "title": "Snoop Dogg & Wiz Khalifa - Young, Wild and Free ft. Bruno Mars [Official Video]",
      "duration": 258
    },
    {
      "id": "E55WQGiVKko",
      "title": "Giant",
      "duration": 230
    }
  ]
} as Record<ClipCategory, Track[]>;

export type MusicCategory = "mix" | "electro" | "score";

export const MUSIC_ORDER: MusicCategory[] = ["mix", "electro", "score"];

export const music: Record<MusicCategory, Track[]> = {
  mix: [
    {
      id: "u9o1OYX5UOQ",
      title: "ethereal breaks 003 ‧₊˚.༄【a jungle + dnb mix】",
      duration: 2756,
    },
    {
      id: "LeMk0yiSoq4",
      title: "UKF Drum & Bass: Best of Drum & Bass 2023 Mix",
      duration: 4592,
    },
    {
      id: "7YUg6L40ly0",
      title: "FULLER HOUSE",
      duration: 1828,
    },
    {
      id: "MYSQe4uuSOA",
      title: "SHREK RAVE",
      duration: 2857,
    },
    {
      id: "Xrg8F4EI-GA",
      title: "SAKO ISOYAN - VODA",
      duration: 3666,
    },
    {
      id: "HbFeBziUHN8",
      title: "Anticon Presents Hip-Hop Music For The Advanced Listener (Promo Tape) rip",
      duration: 2186,
    },
  ],
  electro: [
    {
      id: "SoIxCAOthDc",
      title: "Pi'erre Bourne - Drunk And Nasty (Audio) ft. Sharc",
      duration: 301,
    },
    {
      id: "ej7t5ZrfJrY",
      title: "Fox Stevenson - Human In The Evening (Official Audio)",
      duration: 321,
    },
    {
      id: "W9JHMP5jNws",
      title: "Crystal Castles - Transgender (Lyrics in Description Box)",
      duration: 185,
    },
    {
      id: "Bf0A-V4_JQc",
      title: "Joezi - Amathole feat. LIzwi (Original Mix)",
      duration: 324,
    },
    {
      id: "U41bONK2V-U",
      title: "Skrillex, Noisia, josh pan & Dylan Brady - Supersonic (My Existence) [Official Audio]",
      duration: 165,
    },
    {
      id: "Pa67b28h0vY",
      title: "Travis Scott - ASTROTHUNDER (Audio)",
      duration: 145,
    },
    {
      id: "S8fFo4REHOE",
      title: "Floating Points - LesAlpx (Official Audio)",
      duration: 283,
    },
    {
      id: "-HadG2t-HB4",
      title: "Backbiter (Original Mix)",
      duration: 312,
    },
    {
      id: "BSHDWBvurCI",
      title: "Ambivalent - Last Track",
      duration: 377,
    },
  ],
  score: [
    {
      id: "-uEc8_dcYUc",
      title: "Battlefield 4 - OFFICIAL MAIN THEME (Extended)",
      duration: 235,
    },
    {
      id: "i06vEDnLlQE",
      title: "REQUIEM FOR ATTACK ON TITAN // Grissini Project Orchestra",
      duration: 1150,
    },
    {
      id: "HpMFhjtlKMQ",
      title: "With Rage - Jujutsu Kaisen Season 2 Original Soundtrack",
      duration: 142,
    },
    {
      id: "i8nxpe-9i68",
      title: "Delirious - Jujutsu Kaisen Season 2 Original Soundtrack",
      duration: 151,
    },
    {
      id: "z8m7tvNRMKQ",
      title: "Hidden Inventory - Jujutsu Kaisen Season 2 Original Soundtrack",
      duration: 90,
    },
    {
      id: "ICwo91B82xA",
      title: "LOST IN PARADISE (Jujutsu Kaisen Ending Theme Song)",
      duration: 329,
    },
    {
      id: "pLwFmryO-Yg",
      title: "Bleach OST 1 - Track 1 - On the Precipice of Defeat",
      duration: 178,
    },
  ],
};

/** Funny / sketch / essay videos, not music clips. */
export const vids: Track[] = [
  {
    id: "t-PH-koDJLA",
    title: "Basically, a Freelancer Is Not a Person No. 2 [Anthem of Proctology]",
    duration: 961,
  },
  {
    id: "tjc4tDZ22HE",
    title: "What happened to the other countries in Fallout?",
    duration: 1006,
  },
  {
    id: "A-lRdPKYeSU",
    title: "RADIOHEAD – the most complex pop music",
    duration: 2531,
  },
  {
    id: "F5WWyyYG018",
    title: "Frank Ocean - Blonde Tribute",
    duration: 561,
  },
  {
    id: "P8U22dvli4w",
    title: "PLAYGROUND- trailer",
    duration: 73,
  },
  {
    id: "JmQGy0TFvew",
    title: "EVERYONE LOVES CRABS",
    duration: 109,
  },
  {
    id: "JNkOyAfJRb8",
    title: "this delay trick is essential..",
    duration: 69,
  },
  {
    id: "TE4EEwQAfxo",
    title: "iPod shuffle",
    duration: 31,
  },
];

/** Cinema cards: IMDb metadata only (poster / rating / title). No hosted film files. */
export type Movie = {
  imdbId: string;
  title: string;
  year: number;
  rating: number;
  poster: string;
};

export const movies: Movie[] = [
  {
    imdbId: "tt1191111",
    title: "Enter the Void",
    year: 2009,
    rating: 7.2,
    poster:
      "https://m.media-amazon.com/images/M/MV5BZmUyYjM1YjUtYTVhZC00YzYwLThiYTMtZjE3ZmZmNzA2NDA4XkEyXkFqcGc@._V1_SX300.jpg",
  },
  {
    imdbId: "tt0120669",
    title: "Fear and Loathing in Las Vegas",
    year: 1998,
    rating: 7.5,
    poster:
      "https://m.media-amazon.com/images/M/MV5BNjFkNjdiZjUtNzUzNy00NWM5LWFlNDUtNTRiYmJiZWNiYjkwXkEyXkFqcGc@._V1_SX300.jpg",
  },
  {
    imdbId: "tt0117951",
    title: "Trainspotting",
    year: 1996,
    rating: 8.1,
    poster:
      "https://m.media-amazon.com/images/M/MV5BYmVkNGJkMzQtYWQwOS00OTZmLThjODQtZjNjNzllYzRiNTE0XkEyXkFqcGc@._V1_SX300.jpg",
  },
  {
    imdbId: "tt0180093",
    title: "Requiem for a Dream",
    year: 2000,
    rating: 8.3,
    poster:
      "https://m.media-amazon.com/images/M/MV5BN2ZlMjIzZjctYzA2My00ZWYyLWI4ZjctMGI2NWYyNzFiZjAwXkEyXkFqcGc@._V1_SX300.jpg",
  },
  {
    imdbId: "tt0405296",
    title: "A Scanner Darkly",
    year: 2006,
    rating: 7.0,
    poster:
      "https://m.media-amazon.com/images/M/MV5BMDliMjJiYTYtYWU0YS00OTUzLWI4MjMtYmM1YzgxNDcwOTZjXkEyXkFqcGc@._V1_SX300.jpg",
  },
  {
    imdbId: "tt0283003",
    title: "Spun",
    year: 2002,
    rating: 6.7,
    poster:
      "https://m.media-amazon.com/images/M/MV5BMTg0Mzg2NTM5OF5BMl5BanBnXkFtZTYwNjI2MjE3._V1_SX300.jpg",
  },
  {
    imdbId: "tt0110632",
    title: "Natural Born Killers",
    year: 1994,
    rating: 7.2,
    poster:
      "https://m.media-amazon.com/images/M/MV5BYjFhNDg0MzctYzQwZC00MzRmLTg1ODQtOTc1NjFlY2QzZmU5XkEyXkFqcGc@._V1_SX300.jpg",
  },
  {
    imdbId: "tt0133093",
    title: "The Matrix",
    year: 1999,
    rating: 8.7,
    poster:
      "https://m.media-amazon.com/images/M/MV5BN2NmN2VhMTQtMDNiOS00NDlhLTliMjgtODE2ZTY0ODQyNDRhXkEyXkFqcGc@._V1_SX300.jpg",
  },
  {
    imdbId: "tt0113568",
    title: "Ghost in the Shell",
    year: 1995,
    rating: 7.9,
    poster:
      "https://m.media-amazon.com/images/M/MV5BNzljMjA3MTQtMjM1OS00OGJjLWJiYzctZDRiMTk1NWI5YzQ5XkEyXkFqcGc@._V1_SX300.jpg",
  },
  {
    imdbId: "tt0094625",
    title: "Akira",
    year: 1988,
    rating: 8.0,
    poster:
      "https://m.media-amazon.com/images/M/MV5BNzlhZGRmZGEtM2ZjNC00MWRmLTk0MDctYzU1NzAzODIxYzEyXkEyXkFqcGc@._V1_SX300.jpg",
  },
  {
    imdbId: "tt0156887",
    title: "Perfect Blue",
    year: 1997,
    rating: 8.0,
    poster:
      "https://m.media-amazon.com/images/M/MV5BYjkyZjY1OWItNjYyNC00ZjlhLTgwOTAtMGNiYTFmYTNmZDI3XkEyXkFqcGc@._V1_SX300.jpg",
  },
  {
    imdbId: "tt0166924",
    title: "Mulholland Drive",
    year: 2001,
    rating: 7.9,
    poster:
      "https://m.media-amazon.com/images/M/MV5BNjliY2UwMjQtYjVlNi00NzExLTg1MDMtMjE2OTYwYjI0NTcxXkEyXkFqcGc@._V1_SX300.jpg",
  },
  {
    imdbId: "tt1441395",
    title: "Under the Skin",
    year: 2013,
    rating: 6.3,
    poster:
      "https://m.media-amazon.com/images/M/MV5BMTU1MDEwMDg4Nl5BMl5BanBnXkFtZTgwOTk3NTcxMTE@._V1_SX300.jpg",
  },
  {
    imdbId: "tt6998518",
    title: "Mandy",
    year: 2018,
    rating: 6.5,
    poster:
      "https://m.media-amazon.com/images/M/MV5BZGI1NTNhNzctOTk4OC00N2RjLTkwYTgtOGMwMWFjMzM5ZjNiXkEyXkFqcGc@._V1_SX300.jpg",
  },
  {
    imdbId: "tt8359848",
    title: "Climax",
    year: 2018,
    rating: 6.9,
    poster:
      "https://m.media-amazon.com/images/M/MV5BYWQwOTVmNGQtNGU1Ny00ODNkLTkzMmMtYzY1ZWQyMzk0Y2ZiXkEyXkFqcGc@._V1_SX300.jpg",
  },
  {
    imdbId: "tt0780504",
    title: "Drive",
    year: 2011,
    rating: 7.8,
    poster:
      "https://m.media-amazon.com/images/M/MV5BYTFmNTFlOTAtNzEyNi00MWU2LTg3MGEtYjA2NWY3MDliNjlkXkEyXkFqcGc@._V1_SX300.jpg",
  },
  {
    imdbId: "tt1856101",
    title: "Blade Runner 2049",
    year: 2017,
    rating: 8.0,
    poster:
      "https://m.media-amazon.com/images/M/MV5BNzA1Njg4NzYxOV5BMl5BanBnXkFtZTgwODk5NjU3MzI@._V1_SX300.jpg",
  },
  {
    imdbId: "tt2798920",
    title: "Annihilation",
    year: 2018,
    rating: 6.8,
    poster:
      "https://m.media-amazon.com/images/M/MV5BMTk2Mjc2NzYxNl5BMl5BanBnXkFtZTgwMTA2OTA1NDM@._V1_SX300.jpg",
  },
  {
    imdbId: "tt2101441",
    title: "Spring Breakers",
    year: 2012,
    rating: 5.3,
    poster:
      "https://m.media-amazon.com/images/M/MV5BNTk3NjMwMjYtODg3Ny00ZDU2LTgzZDAtNDJjYjlmYjJjNGQ3XkEyXkFqcGc@._V1_SX300.jpg",
  },
  {
    imdbId: "tt1602613",
    title: "Only God Forgives",
    year: 2013,
    rating: 5.7,
    poster:
      "https://m.media-amazon.com/images/M/MV5BMzE5NzcxMTk5NF5BMl5BanBnXkFtZTcwNjE2MDg2OQ@@._V1_SX300.jpg",
  },
];

export function imdbUrl(imdbId: string) {
  return `https://www.imdb.com/title/${imdbId}/`;
}

export function allMusic(): Track[] {
  return MUSIC_ORDER.flatMap((key) => music[key]);
}

export const PLAYLIST_ID = "PLJfSfj-S0M4_8xAjMbB33IxkNKBt-xrhu";

export function thumb(id: string) {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

export function watchUrl(id: string) {
  return `https://www.youtube.com/watch?v=${id}`;
}
