export interface TracedOutfit {
  cast: string;
  cx: number;
  chinY: number;
  neckHW: number;
  shY: number;
  shHW: number;
  wristL: [number, number];
  wristR: [number, number];
  cuffY: number;
  isSkirt: boolean;
  hemY: number;
  crotchY: number;
  shoeBot: number;
  shoeCxL: number;
  shoeCxR: number;
  shoeHW: number;
  hasMidriff: boolean;
  topHex: string;
  topShade: string;
  topHi: string;
  sleeveHex: string;
  sleeveShade: string;
  sleeveHi: string;
  botHex: string;
  botShade: string;
  botHi: string;
  shoeHex: string;
  shoeShade: string;
  shoeHi: string;
  legYs: number[];
  legOL: number[];
  legOR: number[];
  legIL: (number | null)[];
  legIR: (number | null)[];
  slPtsL: [number, number][];
  slPtsR: [number, number][];
}

export const TRACED_OUTFITS: Record<string, TracedOutfit> = {
  "momo-pink-tee": {
    "cast": "momo",
    "cx": 148.4,
    "chinY": 216,
    "neckHW": 12.0,
    "shY": 228,
    "shHW": 52.5,
    "wristL": [
      63.0,
      420
    ],
    "wristR": [
      234.0,
      420
    ],
    "cuffY": 373,
    "isSkirt": true,
    "hemY": 476,
    "crotchY": 480,
    "shoeBot": 714,
    "shoeCxL": 118.4,
    "shoeCxR": 178.4,
    "shoeHW": 20.0,
    "hasMidriff": false,
    "topHex": "#D9919D",
    "topShade": "#DA8F9D",
    "topHi": "#DA929E",
    "sleeveHex": "#D9919D",
    "sleeveShade": "#C47A8C",
    "sleeveHi": "#DC939E",
    "botHex": "#6A8DAB",
    "botShade": "#698CA8",
    "botHi": "#6C8DAC",
    "shoeHex": "#D2BEC8",
    "shoeShade": "#846A75",
    "shoeHi": "#FFFAFF",
    "legYs": [
      364,
      380,
      396,
      412,
      428,
      444,
      460,
      476
    ],
    "legOL": [
      90.4,
      91.2,
      90.5,
      88.6,
      86.8,
      85.2,
      83.5,
      82
    ],
    "legOR": [
      206.4,
      204.7,
      205.7,
      207.3,
      209.0,
      211.0,
      212.8,
      214
    ],
    "legIL": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "legIR": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "slPtsL": [
      [
        44,
        284
      ],
      [
        40,
        298
      ],
      [
        52,
        312
      ],
      [
        55,
        326
      ],
      [
        52,
        340
      ],
      [
        43,
        354
      ],
      [
        57,
        368
      ]
    ],
    "slPtsR": [
      [
        252,
        284
      ],
      [
        254,
        298
      ],
      [
        250,
        312
      ],
      [
        248,
        326
      ],
      [
        251,
        340
      ],
      [
        261,
        354
      ],
      [
        250,
        368
      ]
    ]
  },
  "momo-strawberry": {
    "cast": "momo",
    "cx": 148.6,
    "chinY": 216,
    "neckHW": 11.5,
    "shY": 228,
    "shHW": 46.5,
    "wristL": [
      67.0,
      420
    ],
    "wristR": [
      232.5,
      420
    ],
    "cuffY": 418,
    "isSkirt": false,
    "hemY": 674,
    "crotchY": 464,
    "shoeBot": 714,
    "shoeCxL": 118.6,
    "shoeCxR": 178.6,
    "shoeHW": 20.0,
    "hasMidriff": true,
    "topHex": "#FDABC0",
    "topShade": "#A5788B",
    "topHi": "#FFBDCF",
    "sleeveHex": "#F7B2BF",
    "sleeveShade": "#F7ACBF",
    "sleeveHi": "#F9B5C2",
    "botHex": "#6B8EAC",
    "botShade": "#6A8DAB",
    "botHi": "#6B90AB",
    "shoeHex": "#D7C5D0",
    "shoeShade": "#8D7782",
    "shoeHi": "#FFF7FF",
    "legYs": [
      364,
      380,
      396,
      412,
      428,
      444,
      460,
      476,
      492,
      508,
      524,
      540,
      556,
      572,
      588,
      604,
      620,
      636,
      652,
      668
    ],
    "legOL": [
      90.6,
      90.6,
      90.9,
      91.2,
      90.0,
      88.0,
      86.2,
      85.2,
      84.5,
      83.0,
      81.2,
      79.8,
      78.0,
      76.2,
      74.8,
      73.5,
      71.8,
      70.2,
      70.8,
      71
    ],
    "legOR": [
      206.6,
      206.6,
      207.2,
      208.9,
      210.9,
      212.3,
      213.7,
      215.5,
      216.8,
      217.5,
      219.0,
      221.0,
      223.0,
      224.8,
      226.2,
      228.0,
      230.2,
      231.5,
      230.5,
      229
    ],
    "legIL": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      149,
      148,
      149,
      148,
      148,
      147,
      145,
      146,
      146,
      146,
      147,
      148,
      147
    ],
    "legIR": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      151,
      152,
      153,
      153,
      155,
      154,
      155,
      157,
      156,
      157,
      154,
      153,
      155
    ],
    "slPtsL": [
      [
        44,
        284
      ],
      [
        40,
        298
      ],
      [
        50,
        312
      ],
      [
        54,
        326
      ],
      [
        51,
        340
      ],
      [
        44,
        354
      ],
      [
        52,
        368
      ],
      [
        47,
        382
      ],
      [
        50,
        396
      ],
      [
        51,
        410
      ]
    ],
    "slPtsR": [
      [
        251,
        284
      ],
      [
        253,
        298
      ],
      [
        249,
        312
      ],
      [
        247,
        326
      ],
      [
        250,
        340
      ],
      [
        261,
        354
      ],
      [
        248,
        368
      ],
      [
        252,
        382
      ],
      [
        249,
        396
      ],
      [
        248,
        410
      ]
    ]
  },
  "momo-purple-pj": {
    "cast": "momo",
    "cx": 149.5,
    "chinY": 216,
    "neckHW": 11.5,
    "shY": 228,
    "shHW": 56.0,
    "wristL": [
      62.5,
      424
    ],
    "wristR": [
      235.0,
      424
    ],
    "cuffY": 417,
    "isSkirt": true,
    "hemY": 484,
    "crotchY": 488,
    "shoeBot": 714,
    "shoeCxL": 103.0,
    "shoeCxR": 195.0,
    "shoeHW": 28.0,
    "hasMidriff": false,
    "topHex": "#A77196",
    "topShade": "#955A86",
    "topHi": "#EFAE9E",
    "sleeveHex": "#AC6F98",
    "sleeveShade": "#955684",
    "sleeveHi": "#C68CB4",
    "botHex": "#A46B92",
    "botShade": "#965786",
    "botHi": "#C685B0",
    "shoeHex": "#B36E9A",
    "shoeShade": "#955782",
    "shoeHi": "#B4719A",
    "legYs": [
      364,
      380,
      396,
      412,
      428,
      444,
      460,
      476
    ],
    "legOL": [
      91.5,
      91.5,
      90.0,
      87.0,
      85.5,
      85.4,
      84.9,
      84
    ],
    "legOR": [
      207.5,
      207.5,
      209.0,
      211.9,
      213.2,
      213.8,
      214.6,
      215
    ],
    "legIL": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "legIR": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "slPtsL": [
      [
        45,
        284
      ],
      [
        41,
        298
      ],
      [
        51,
        312
      ],
      [
        57,
        326
      ],
      [
        52,
        340
      ],
      [
        45,
        354
      ],
      [
        54,
        368
      ],
      [
        51,
        382
      ],
      [
        47,
        396
      ],
      [
        43,
        410
      ]
    ],
    "slPtsR": [
      [
        251,
        284
      ],
      [
        253,
        298
      ],
      [
        252,
        312
      ],
      [
        249,
        326
      ],
      [
        251,
        340
      ],
      [
        263,
        354
      ],
      [
        251,
        368
      ],
      [
        249,
        382
      ],
      [
        253,
        396
      ],
      [
        256,
        410
      ]
    ]
  },
  "momo-cream-skirt": {
    "cast": "momo",
    "cx": 148.4,
    "chinY": 216,
    "neckHW": 11.5,
    "shY": 228,
    "shHW": 52.5,
    "wristL": [
      64.0,
      420
    ],
    "wristR": [
      243.0,
      420
    ],
    "cuffY": 421,
    "isSkirt": true,
    "hemY": 500,
    "crotchY": 504,
    "shoeBot": 714,
    "shoeCxL": 118.4,
    "shoeCxR": 178.4,
    "shoeHW": 20.0,
    "hasMidriff": true,
    "topHex": "#F3E4CF",
    "topShade": "#F2E3CE",
    "topHi": "#F5E4D0",
    "sleeveHex": "#F2E4CF",
    "sleeveShade": "#DAC4AF",
    "sleeveHi": "#F4E5CE",
    "botHex": "#F2E1CB",
    "botShade": "#CDAD99",
    "botHi": "#F9E8DA",
    "shoeHex": "#E5D6D9",
    "shoeShade": "#89737A",
    "shoeHi": "#FEFDFE",
    "legYs": [
      364,
      380,
      396,
      412,
      428,
      444,
      460,
      476,
      492
    ],
    "legOL": [
      90.4,
      90.4,
      88.9,
      85.9,
      84.4,
      82.1,
      78.1,
      81.2,
      94
    ],
    "legOR": [
      206.4,
      206.4,
      207.9,
      210.9,
      212.4,
      215.6,
      220.8,
      218.0,
      205
    ],
    "legIL": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "legIR": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "slPtsL": [
      [
        44,
        284
      ],
      [
        39,
        298
      ],
      [
        50,
        312
      ],
      [
        54,
        326
      ],
      [
        52,
        340
      ],
      [
        44,
        354
      ],
      [
        47,
        368
      ],
      [
        50,
        382
      ],
      [
        46,
        396
      ],
      [
        47,
        410
      ]
    ],
    "slPtsR": [
      [
        253,
        284
      ],
      [
        255,
        298
      ],
      [
        251,
        312
      ],
      [
        249,
        326
      ],
      [
        250,
        340
      ],
      [
        263,
        354
      ],
      [
        251,
        368
      ],
      [
        254,
        382
      ],
      [
        252,
        396
      ],
      [
        251,
        410
      ]
    ]
  },
  "momo-pink-wrap": {
    "cast": "momo",
    "cx": 149.4,
    "chinY": 216,
    "neckHW": 12.5,
    "shY": 228,
    "shHW": 53.0,
    "wristL": [
      60.5,
      428
    ],
    "wristR": [
      236.5,
      428
    ],
    "cuffY": 400,
    "isSkirt": false,
    "hemY": 674,
    "crotchY": 440,
    "shoeBot": 714,
    "shoeCxL": 119.4,
    "shoeCxR": 179.4,
    "shoeHW": 20.0,
    "hasMidriff": true,
    "topHex": "#FABBC9",
    "topShade": "#FCB898",
    "topHi": "#FCBECB",
    "sleeveHex": "#FABCC9",
    "sleeveShade": "#EDA0B0",
    "sleeveHi": "#FFBFC9",
    "botHex": "#FBB999",
    "botShade": "#E28C7B",
    "botHi": "#E5DCD9",
    "shoeHex": "#FAAFC6",
    "shoeShade": "#7C646C",
    "shoeHi": "#FFF7FC",
    "legYs": [
      364,
      380,
      396,
      412,
      428,
      444,
      460,
      476,
      492,
      508,
      524,
      540,
      556,
      572,
      588,
      604,
      620,
      636,
      652,
      668
    ],
    "legOL": [
      91.4,
      91.4,
      90.1,
      87.2,
      85.6,
      83.6,
      79.6,
      81.0,
      89.0,
      95.2,
      98.2,
      99.5,
      98.8,
      97.8,
      97.8,
      98.8,
      100.8,
      103.5,
      105.0,
      103
    ],
    "legOR": [
      207.4,
      207.4,
      208.6,
      211.2,
      213.0,
      214.6,
      217.6,
      216.0,
      207.5,
      201.2,
      199.2,
      198.5,
      199.2,
      200.5,
      200.2,
      198.5,
      196.2,
      193.5,
      192.8,
      196
    ],
    "legIL": [
      null,
      null,
      null,
      null,
      null,
      143,
      90,
      89,
      null,
      143,
      142,
      141,
      137,
      137,
      136,
      134,
      134,
      133,
      133,
      135
    ],
    "legIR": [
      null,
      null,
      null,
      null,
      null,
      208,
      208,
      209,
      null,
      154,
      156,
      157,
      159,
      161,
      163,
      163,
      165,
      166,
      165,
      164
    ],
    "slPtsL": [
      [
        46,
        284
      ],
      [
        40,
        298
      ],
      [
        51,
        312
      ],
      [
        56,
        326
      ],
      [
        54,
        340
      ],
      [
        46,
        354
      ],
      [
        55,
        368
      ],
      [
        61,
        382
      ],
      [
        59,
        396
      ]
    ],
    "slPtsR": [
      [
        251,
        284
      ],
      [
        255,
        298
      ],
      [
        251,
        312
      ],
      [
        249,
        326
      ],
      [
        250,
        340
      ],
      [
        262,
        354
      ],
      [
        250,
        368
      ],
      [
        237,
        382
      ],
      [
        240,
        396
      ]
    ]
  },
  "momo-lilac-midi": {
    "cast": "momo",
    "cx": 149.3,
    "chinY": 216,
    "neckHW": 12.0,
    "shY": 228,
    "shHW": 53.5,
    "wristL": [
      61.5,
      420
    ],
    "wristR": [
      235.5,
      420
    ],
    "cuffY": 416,
    "isSkirt": true,
    "hemY": 596,
    "crotchY": 600,
    "shoeBot": 714,
    "shoeCxL": 162.5,
    "shoeCxR": 183.0,
    "shoeHW": 14.0,
    "hasMidriff": false,
    "topHex": "#FBFAF6",
    "topShade": "#FCF9F5",
    "topHi": "#FAFBF6",
    "sleeveHex": "#FCF9F5",
    "sleeveShade": "#DBCCCC",
    "sleeveHi": "#FBFBF8",
    "botHex": "#B88EA9",
    "botShade": "#A07390",
    "botHi": "#BA8FAD",
    "shoeHex": "#E0CCCD",
    "shoeShade": "#886B74",
    "shoeHi": "#FFF6F4",
    "legYs": [
      364,
      380,
      396,
      412,
      428,
      444,
      460,
      476,
      492,
      508,
      524,
      540,
      556,
      572,
      588
    ],
    "legOL": [
      91.3,
      91.3,
      89.8,
      86.8,
      85.3,
      82.5,
      76.3,
      71.8,
      69.5,
      67.0,
      63.5,
      59.8,
      57.0,
      63.2,
      85
    ],
    "legOR": [
      207.3,
      205.1,
      207.7,
      211.8,
      213.3,
      216.2,
      222.1,
      226.0,
      228.8,
      232.0,
      235.2,
      239.0,
      242.0,
      236.5,
      217
    ],
    "legIL": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "legIR": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "slPtsL": [
      [
        45,
        284
      ],
      [
        41,
        298
      ],
      [
        52,
        312
      ],
      [
        55,
        326
      ],
      [
        52,
        340
      ],
      [
        44,
        354
      ],
      [
        61,
        368
      ],
      [
        58,
        382
      ],
      [
        55,
        396
      ],
      [
        52,
        410
      ]
    ],
    "slPtsR": [
      [
        251,
        284
      ],
      [
        255,
        298
      ],
      [
        252,
        312
      ],
      [
        249,
        326
      ],
      [
        251,
        340
      ],
      [
        262,
        354
      ],
      [
        250,
        368
      ],
      [
        239,
        382
      ],
      [
        243,
        396
      ],
      [
        246,
        410
      ]
    ]
  },
  "momo-cable-brown": {
    "cast": "momo",
    "cx": 148.7,
    "chinY": 216,
    "neckHW": 12.0,
    "shY": 228,
    "shHW": 53.5,
    "wristL": [
      63.0,
      420
    ],
    "wristR": [
      232.5,
      420
    ],
    "cuffY": 316,
    "isSkirt": true,
    "hemY": 604,
    "crotchY": 608,
    "shoeBot": 715,
    "shoeCxL": 114.0,
    "shoeCxR": 178.0,
    "shoeHW": 22.0,
    "hasMidriff": true,
    "topHex": "#F1E4CC",
    "topShade": "#E5C9B8",
    "topHi": "#F7E6CA",
    "sleeveHex": "#E7D6BC",
    "sleeveShade": "#D7B496",
    "sleeveHi": "#F6E4CC",
    "botHex": "#966C57",
    "botShade": "#805445",
    "botHi": "#9A6E57",
    "shoeHex": "#EEDECF",
    "shoeShade": "#976952",
    "shoeHi": "#F9E4D6",
    "legYs": [
      364,
      380,
      396,
      412,
      428,
      444,
      460,
      476,
      492,
      508,
      524,
      540,
      556,
      572,
      588,
      604
    ],
    "legOL": [
      90.7,
      90.7,
      89.8,
      87.3,
      85.3,
      82.3,
      76.9,
      73.0,
      70.8,
      68.0,
      65.0,
      62.5,
      60.2,
      62.0,
      75.0,
      97
    ],
    "legOR": [
      206.7,
      206.7,
      207.3,
      209.4,
      211.8,
      214.5,
      218.9,
      223.0,
      226.2,
      229.5,
      231.8,
      233.8,
      236.8,
      235.0,
      221.0,
      198
    ],
    "legIL": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "legIR": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "slPtsL": [
      [
        45,
        284
      ],
      [
        40,
        298
      ],
      [
        51,
        312
      ]
    ],
    "slPtsR": [
      [
        252,
        284
      ],
      [
        254,
        298
      ],
      [
        250,
        312
      ]
    ]
  },
  "momo-black-olive": {
    "cast": "momo",
    "cx": 148.8,
    "chinY": 216,
    "neckHW": 12.0,
    "shY": 228,
    "shHW": 38.0,
    "wristL": [
      61.0,
      420
    ],
    "wristR": [
      236.0,
      420
    ],
    "cuffY": 418,
    "isSkirt": false,
    "hemY": 674,
    "crotchY": 472,
    "shoeBot": 715,
    "shoeCxL": 107.0,
    "shoeCxR": 187.5,
    "shoeHW": 14.0,
    "hasMidriff": false,
    "topHex": "#313131",
    "topShade": "#303030",
    "topHi": "#323130",
    "sleeveHex": "#313131",
    "sleeveShade": "#282425",
    "sleeveHi": "#323232",
    "botHex": "#787856",
    "botShade": "#787658",
    "botHi": "#797857",
    "shoeHex": "#E9E2D0",
    "shoeShade": "#A39A8A",
    "shoeHi": "#EDE6D4",
    "legYs": [
      364,
      380,
      396,
      412,
      428,
      444,
      460,
      476,
      492,
      508,
      524,
      540,
      556,
      572,
      588,
      604,
      620,
      636,
      652,
      668
    ],
    "legOL": [
      90.8,
      92.4,
      90.2,
      86.4,
      84.8,
      84.1,
      82.7,
      81.8,
      81.2,
      81.0,
      80.5,
      79.5,
      79.0,
      78.5,
      77.0,
      75.2,
      73.5,
      72.5,
      73.2,
      74
    ],
    "legOR": [
      206.8,
      203.7,
      206.0,
      210.2,
      212.4,
      213.9,
      215.7,
      216.0,
      215.5,
      216.0,
      217.0,
      218.0,
      219.0,
      220.0,
      221.0,
      222.2,
      224.2,
      225.8,
      225.2,
      224
    ],
    "legIL": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      147,
      148,
      147,
      147,
      146,
      145,
      145,
      145,
      144,
      145,
      146,
      147,
      146
    ],
    "legIR": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      149,
      150,
      149,
      151,
      151,
      152,
      152,
      153,
      153,
      152,
      151,
      151,
      153
    ],
    "slPtsL": [
      [
        44,
        284
      ],
      [
        40,
        298
      ],
      [
        50,
        312
      ],
      [
        55,
        326
      ],
      [
        52,
        340
      ],
      [
        45,
        354
      ],
      [
        60,
        368
      ],
      [
        59,
        382
      ],
      [
        56,
        396
      ],
      [
        52,
        410
      ]
    ],
    "slPtsR": [
      [
        252,
        284
      ],
      [
        253,
        298
      ],
      [
        250,
        312
      ],
      [
        248,
        326
      ],
      [
        252,
        340
      ],
      [
        261,
        354
      ],
      [
        250,
        368
      ],
      [
        240,
        382
      ],
      [
        243,
        396
      ],
      [
        246,
        410
      ]
    ]
  },
  "momo-ringer": {
    "cast": "momo",
    "cx": 149.2,
    "chinY": 220,
    "neckHW": 12.5,
    "shY": 232,
    "shHW": 54.5,
    "wristL": [
      60.5,
      428
    ],
    "wristR": [
      238.5,
      428
    ],
    "cuffY": 392,
    "isSkirt": false,
    "hemY": 674,
    "crotchY": 464,
    "shoeBot": 715,
    "shoeCxL": 93.0,
    "shoeCxR": 207.0,
    "shoeHW": 14.0,
    "hasMidriff": false,
    "topHex": "#FFFAF7",
    "topShade": "#FEF9F6",
    "topHi": "#FFFAF7",
    "sleeveHex": "#FDF9F6",
    "sleeveShade": "#EA9981",
    "sleeveHi": "#FEFAF7",
    "botHex": "#6B8DA9",
    "botShade": "#688BA9",
    "botHi": "#7696B1",
    "shoeHex": "#F8B8BF",
    "shoeShade": "#AA6F83",
    "shoeHi": "#FEFBFB",
    "legYs": [
      364,
      380,
      396,
      412,
      428,
      444,
      460,
      476,
      492,
      508,
      524,
      540,
      556,
      572,
      588,
      604,
      620,
      636,
      652,
      668
    ],
    "legOL": [
      91.2,
      91.9,
      91.8,
      89.2,
      86.8,
      85.8,
      85.8,
      86.5,
      87.8,
      89.2,
      90.8,
      92.0,
      92.2,
      91.2,
      90.2,
      90.2,
      91.2,
      92.2,
      93.0,
      95
    ],
    "legOR": [
      207.2,
      206.6,
      206.8,
      209.5,
      212.3,
      213.3,
      213.6,
      212.8,
      211.2,
      209.5,
      207.5,
      206.5,
      207.2,
      208.5,
      208.8,
      208.2,
      208.0,
      207.8,
      206.2,
      203
    ],
    "legIL": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      148,
      147,
      146,
      144,
      142,
      142,
      140,
      140,
      140,
      138,
      139,
      139,
      136
    ],
    "legIR": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      152,
      152,
      155,
      155,
      156,
      158,
      158,
      159,
      161,
      161,
      162,
      162,
      164
    ],
    "slPtsL": [
      [
        42,
        288
      ],
      [
        38,
        302
      ],
      [
        47,
        316
      ],
      [
        53,
        330
      ],
      [
        52,
        344
      ],
      [
        44,
        358
      ],
      [
        46,
        372
      ],
      [
        58,
        386
      ]
    ],
    "slPtsR": [
      [
        254,
        288
      ],
      [
        257,
        302
      ],
      [
        255,
        316
      ],
      [
        250,
        330
      ],
      [
        251,
        344
      ],
      [
        265,
        358
      ],
      [
        257,
        372
      ],
      [
        241,
        386
      ]
    ]
  },
  "momo-gingham-shorts": {
    "cast": "momo",
    "cx": 149.1,
    "chinY": 220,
    "neckHW": 12.0,
    "shY": 232,
    "shHW": 56.0,
    "wristL": [
      62.0,
      428
    ],
    "wristR": [
      237.5,
      428
    ],
    "cuffY": 426,
    "isSkirt": false,
    "hemY": 674,
    "crotchY": 456,
    "shoeBot": 714,
    "shoeCxL": 130.5,
    "shoeCxR": 168.5,
    "shoeHW": 14.0,
    "hasMidriff": false,
    "topHex": "#FCBA9A",
    "topShade": "#EB98B1",
    "topHi": "#FEFAF7",
    "sleeveHex": "#F8BECC",
    "sleeveShade": "#F2A2B6",
    "sleeveHi": "#FBD4DC",
    "botHex": "#99B7C8",
    "botShade": "#628AA3",
    "botHi": "#FBB997",
    "shoeHex": "#E3A9A4",
    "shoeShade": "#816674",
    "shoeHi": "#FEF9FA",
    "legYs": [
      364,
      380,
      396,
      412,
      428,
      444,
      460,
      476,
      492,
      508,
      524,
      540,
      556,
      572,
      588,
      604,
      620,
      636,
      652,
      668
    ],
    "legOL": [
      91.1,
      97.1,
      92.6,
      86.6,
      85.1,
      84.1,
      84.0,
      87.8,
      91.8,
      94.0,
      96.0,
      97.2,
      97.0,
      96.0,
      95.5,
      96.5,
      98.8,
      101.2,
      101.8,
      98
    ],
    "legOR": [
      207.1,
      207.1,
      208.6,
      211.6,
      213.1,
      214.8,
      216.0,
      212.2,
      207.5,
      205.0,
      202.8,
      201.2,
      202.0,
      203.8,
      204.0,
      202.5,
      200.5,
      198.2,
      196.5,
      196
    ],
    "legIL": [
      null,
      null,
      null,
      null,
      null,
      null,
      148,
      143,
      143,
      142,
      140,
      139,
      137,
      136,
      135,
      133,
      131,
      131,
      129,
      133
    ],
    "legIR": [
      null,
      null,
      null,
      null,
      null,
      null,
      151,
      154,
      157,
      157,
      160,
      160,
      163,
      164,
      165,
      167,
      167,
      169,
      169,
      167
    ],
    "slPtsL": [
      [
        42,
        288
      ],
      [
        38,
        302
      ],
      [
        45,
        316
      ],
      [
        53,
        330
      ],
      [
        51,
        344
      ],
      [
        44,
        358
      ],
      [
        47,
        372
      ],
      [
        47,
        386
      ],
      [
        46,
        400
      ],
      [
        48,
        414
      ]
    ],
    "slPtsR": [
      [
        253,
        288
      ],
      [
        257,
        302
      ],
      [
        255,
        316
      ],
      [
        251,
        330
      ],
      [
        251,
        344
      ],
      [
        266,
        358
      ],
      [
        257,
        372
      ],
      [
        251,
        386
      ],
      [
        251,
        400
      ],
      [
        250,
        414
      ]
    ]
  },
  "momo-pink-stripe-pj": {
    "cast": "momo",
    "cx": 148.9,
    "chinY": 220,
    "neckHW": 12.5,
    "shY": 232,
    "shHW": 56.0,
    "wristL": [
      59.5,
      432
    ],
    "wristR": [
      239.0,
      432
    ],
    "cuffY": 424,
    "isSkirt": true,
    "hemY": 484,
    "crotchY": 488,
    "shoeBot": 713,
    "shoeCxL": 102.5,
    "shoeCxR": 195.0,
    "shoeHW": 28.0,
    "hasMidriff": false,
    "topHex": "#FEBC9B",
    "topShade": "#DEA8B1",
    "topHi": "#F9CDD7",
    "sleeveHex": "#F5B9C6",
    "sleeveShade": "#F3B4BF",
    "sleeveHi": "#F7D7DE",
    "botHex": "#F2B7C3",
    "botShade": "#EFAEBC",
    "botHi": "#F7D3DA",
    "shoeHex": "#F7C8D0",
    "shoeShade": "#E295A1",
    "shoeHi": "#F9CBD2",
    "legYs": [
      364,
      380,
      396,
      412,
      428,
      444,
      460,
      476
    ],
    "legOL": [
      90.9,
      90.9,
      89.4,
      86.4,
      84.9,
      84.2,
      82.7,
      82
    ],
    "legOR": [
      206.9,
      206.9,
      208.4,
      211.4,
      212.9,
      213.4,
      214.5,
      215
    ],
    "legIL": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "legIR": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "slPtsL": [
      [
        40,
        288
      ],
      [
        37,
        302
      ],
      [
        45,
        316
      ],
      [
        52,
        330
      ],
      [
        50,
        344
      ],
      [
        43,
        358
      ],
      [
        46,
        372
      ],
      [
        49,
        386
      ],
      [
        46,
        400
      ],
      [
        40,
        414
      ]
    ],
    "slPtsR": [
      [
        254,
        288
      ],
      [
        256,
        302
      ],
      [
        255,
        316
      ],
      [
        251,
        330
      ],
      [
        251,
        344
      ],
      [
        265,
        358
      ],
      [
        256,
        372
      ],
      [
        249,
        386
      ],
      [
        252,
        400
      ],
      [
        257,
        414
      ]
    ]
  },
  "momo-brown-plaid": {
    "cast": "momo",
    "cx": 148.8,
    "chinY": 220,
    "neckHW": 12.5,
    "shY": 232,
    "shHW": 54.0,
    "wristL": [
      62.5,
      424
    ],
    "wristR": [
      237.0,
      424
    ],
    "cuffY": 387,
    "isSkirt": false,
    "hemY": 674,
    "crotchY": 472,
    "shoeBot": 715,
    "shoeCxL": 97.0,
    "shoeCxR": 208.5,
    "shoeHW": 14.0,
    "hasMidriff": true,
    "topHex": "#F3E6D6",
    "topShade": "#EAD8C4",
    "topHi": "#F6E8D7",
    "sleeveHex": "#F3DFCC",
    "sleeveShade": "#D8BFA2",
    "sleeveHi": "#F4E9DA",
    "botHex": "#996B50",
    "botShade": "#74503D",
    "botHi": "#B78968",
    "shoeHex": "#F0E2DF",
    "shoeShade": "#836D75",
    "shoeHi": "#F8ECDE",
    "legYs": [
      364,
      380,
      396,
      412,
      428,
      444,
      460,
      476,
      492,
      508,
      524,
      540,
      556,
      572,
      588,
      604,
      620,
      636,
      652,
      668
    ],
    "legOL": [
      90.8,
      91.6,
      92.0,
      89.5,
      86.8,
      85.8,
      85.8,
      86.8,
      87.8,
      88.2,
      89.2,
      90.5,
      90.5,
      89.2,
      88.0,
      87.0,
      86.0,
      85.0,
      84.8,
      86
    ],
    "legOR": [
      206.8,
      206.4,
      206.4,
      208.9,
      211.9,
      213.1,
      213.7,
      213.8,
      213.0,
      211.8,
      210.5,
      210.0,
      210.2,
      210.8,
      211.2,
      212.0,
      213.0,
      214.0,
      214.5,
      214
    ],
    "legIL": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      148,
      148,
      147,
      145,
      145,
      143,
      144,
      143,
      144,
      143,
      144,
      145,
      143
    ],
    "legIR": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      151,
      152,
      152,
      154,
      156,
      155,
      157,
      157,
      157,
      156,
      155,
      155,
      156
    ],
    "slPtsL": [
      [
        41,
        288
      ],
      [
        38,
        302
      ],
      [
        45,
        316
      ],
      [
        53,
        330
      ],
      [
        51,
        344
      ],
      [
        43,
        358
      ],
      [
        46,
        372
      ],
      [
        58,
        386
      ]
    ],
    "slPtsR": [
      [
        254,
        288
      ],
      [
        257,
        302
      ],
      [
        255,
        316
      ],
      [
        250,
        330
      ],
      [
        252,
        344
      ],
      [
        265,
        358
      ],
      [
        257,
        372
      ],
      [
        240,
        386
      ]
    ]
  },
  "momo-brown-cargo": {
    "cast": "momo",
    "cx": 148.9,
    "chinY": 220,
    "neckHW": 12.0,
    "shY": 232,
    "shHW": 52.5,
    "wristL": [
      62.5,
      424
    ],
    "wristR": [
      235.0,
      424
    ],
    "cuffY": 412,
    "isSkirt": true,
    "hemY": 492,
    "crotchY": 496,
    "shoeBot": 714,
    "shoeCxL": 118.9,
    "shoeCxR": 178.9,
    "shoeHW": 20.0,
    "hasMidriff": true,
    "topHex": "#9D6C54",
    "topShade": "#8B5D4F",
    "topHi": "#F7BA9A",
    "sleeveHex": "#9C6B54",
    "sleeveShade": "#9A6A53",
    "sleeveHi": "#9E6D58",
    "botHex": "#C6AD8C",
    "botShade": "#9A6C50",
    "botHi": "#CBAF90",
    "shoeHex": "#BCB0B1",
    "shoeShade": "#7E666B",
    "shoeHi": "#FFF8F9",
    "legYs": [
      364,
      380,
      396,
      412,
      428,
      444,
      460,
      476,
      492
    ],
    "legOL": [
      90.9,
      90.9,
      89.4,
      86.7,
      85.4,
      84.5,
      82.7,
      81.0,
      78
    ],
    "legOR": [
      206.9,
      206.9,
      208.4,
      211.2,
      212.4,
      213.4,
      215.0,
      216.2,
      219
    ],
    "legIL": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "legIR": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "slPtsL": [
      [
        41,
        288
      ],
      [
        37,
        302
      ],
      [
        43,
        316
      ],
      [
        52,
        330
      ],
      [
        50,
        344
      ],
      [
        42,
        358
      ],
      [
        44,
        372
      ],
      [
        45,
        386
      ],
      [
        45,
        400
      ],
      [
        48,
        414
      ]
    ],
    "slPtsR": [
      [
        254,
        288
      ],
      [
        257,
        302
      ],
      [
        254,
        316
      ],
      [
        252,
        330
      ],
      [
        252,
        344
      ],
      [
        266,
        358
      ],
      [
        258,
        372
      ],
      [
        252,
        386
      ],
      [
        252,
        400
      ],
      [
        250,
        414
      ]
    ]
  },
  "momo-pink-cardigan-dress": {
    "cast": "momo",
    "cx": 149.1,
    "chinY": 220,
    "neckHW": 12.5,
    "shY": 232,
    "shHW": 51.5,
    "wristL": [
      62.5,
      428
    ],
    "wristR": [
      237.0,
      428
    ],
    "cuffY": 428,
    "isSkirt": false,
    "hemY": 674,
    "crotchY": 440,
    "shoeBot": 713,
    "shoeCxL": 111.5,
    "shoeCxR": 188.0,
    "shoeHW": 21.5,
    "hasMidriff": false,
    "topHex": "#FBBA9D",
    "topShade": "#C4B1B2",
    "topHi": "#FBC7CD",
    "sleeveHex": "#F8C3C7",
    "sleeveShade": "#E1A5AD",
    "sleeveHi": "#FDCACE",
    "botHex": "#E2D6D0",
    "botShade": "#DDCFC6",
    "botHi": "#EDE1DB",
    "shoeHex": "#E6B9BD",
    "shoeShade": "#C38B8F",
    "shoeHi": "#EEBEC2",
    "legYs": [
      364,
      380,
      396,
      412,
      428,
      444,
      460,
      476,
      492,
      508,
      524,
      540,
      556,
      572,
      588,
      604,
      620,
      636,
      652,
      668
    ],
    "legOL": [
      91.1,
      91.1,
      90.3,
      88.1,
      85.8,
      117.6,
      147.8,
      147.2,
      152.8,
      118.0,
      77.8,
      79.0,
      80.0,
      76.0,
      75.2,
      83.8,
      96.2,
      102.2,
      103.2,
      103
    ],
    "legOR": [
      207.1,
      207.1,
      208.3,
      211.1,
      212.8,
      215.1,
      219.5,
      223.5,
      221.5,
      214.5,
      213.0,
      217.0,
      220.8,
      224.8,
      225.5,
      216.2,
      203.5,
      197.5,
      196.0,
      196
    ],
    "legIL": [
      null,
      null,
      null,
      null,
      null,
      86,
      null,
      81,
      null,
      97,
      131,
      130,
      130,
      129,
      128,
      127,
      159,
      134,
      131,
      132
    ],
    "legIR": [
      null,
      null,
      null,
      null,
      null,
      211,
      null,
      218,
      null,
      204,
      175,
      175,
      176,
      176,
      177,
      178,
      143,
      167,
      168,
      168
    ],
    "slPtsL": [
      [
        42,
        288
      ],
      [
        37,
        302
      ],
      [
        44,
        316
      ],
      [
        53,
        330
      ],
      [
        51,
        344
      ],
      [
        43,
        358
      ],
      [
        46,
        372
      ],
      [
        47,
        386
      ],
      [
        48,
        400
      ],
      [
        49,
        414
      ]
    ],
    "slPtsR": [
      [
        254,
        288
      ],
      [
        257,
        302
      ],
      [
        255,
        316
      ],
      [
        253,
        330
      ],
      [
        252,
        344
      ],
      [
        266,
        358
      ],
      [
        258,
        372
      ],
      [
        251,
        386
      ],
      [
        251,
        400
      ],
      [
        250,
        414
      ]
    ]
  },
  "momo-black-joggers": {
    "cast": "momo",
    "cx": 149.2,
    "chinY": 220,
    "neckHW": 12.5,
    "shY": 232,
    "shHW": 64.0,
    "wristL": [
      61.5,
      424
    ],
    "wristR": [
      238.0,
      424
    ],
    "cuffY": 340,
    "isSkirt": true,
    "hemY": 492,
    "crotchY": 496,
    "shoeBot": 714,
    "shoeCxL": 119.2,
    "shoeCxR": 179.2,
    "shoeHW": 20.0,
    "hasMidriff": false,
    "topHex": "#313433",
    "topShade": "#323232",
    "topHi": "#333333",
    "sleeveHex": "#D49890",
    "sleeveShade": "#B67F78",
    "sleeveHi": "#E79B83",
    "botHex": "#B1B1B1",
    "botShade": "#B1AFB0",
    "botHi": "#B2B2B2",
    "shoeHex": "#E6D6D7",
    "shoeShade": "#776B6D",
    "shoeHi": "#FEFAFD",
    "legYs": [
      364,
      380,
      396,
      412,
      428,
      444,
      460,
      476,
      492
    ],
    "legOL": [
      91.2,
      91.2,
      90.2,
      87.6,
      85.6,
      84.2,
      82.0,
      81.0,
      81
    ],
    "legOR": [
      207.2,
      207.2,
      208.4,
      211.1,
      212.9,
      214.1,
      216.1,
      217.2,
      218
    ],
    "legIL": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "legIR": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "slPtsL": [
      [
        41,
        288
      ],
      [
        37,
        302
      ],
      [
        43,
        316
      ],
      [
        52,
        330
      ]
    ],
    "slPtsR": [
      [
        255,
        288
      ],
      [
        258,
        302
      ],
      [
        255,
        316
      ],
      [
        253,
        330
      ]
    ]
  },
  "momo-gray-flare": {
    "cast": "momo",
    "cx": 148.5,
    "chinY": 220,
    "neckHW": 12.5,
    "shY": 232,
    "shHW": 56.0,
    "wristL": [
      59.5,
      428
    ],
    "wristR": [
      237.0,
      428
    ],
    "cuffY": 393,
    "isSkirt": false,
    "hemY": 674,
    "crotchY": 464,
    "shoeBot": 713,
    "shoeCxL": 118.5,
    "shoeCxR": 178.5,
    "shoeHW": 20.0,
    "hasMidriff": false,
    "topHex": "#ABACAC",
    "topShade": "#ABABAB",
    "topHi": "#ACACAC",
    "sleeveHex": "#ACACAC",
    "sleeveShade": "#A7A6A7",
    "sleeveHi": "#ADADAD",
    "botHex": "#ADADAD",
    "botShade": "#ACACAC",
    "botHi": "#ADADAD",
    "shoeHex": "#A99490",
    "shoeShade": "#7B6B6E",
    "shoeHi": "#EAE8E4",
    "legYs": [
      364,
      380,
      396,
      412,
      428,
      444,
      460,
      476,
      492,
      508,
      524,
      540,
      556,
      572,
      588,
      604,
      620,
      636,
      652,
      668
    ],
    "legOL": [
      90.5,
      90.5,
      89.1,
      86.2,
      84.6,
      84.9,
      86.1,
      87.8,
      89.2,
      91.0,
      92.8,
      94.0,
      94.2,
      92.8,
      90.0,
      87.2,
      85.2,
      83.8,
      81.8,
      79
    ],
    "legOR": [
      206.5,
      206.5,
      208.0,
      211.0,
      212.5,
      212.4,
      211.9,
      210.5,
      208.2,
      206.0,
      204.5,
      204.2,
      204.8,
      206.0,
      208.5,
      210.8,
      212.5,
      214.8,
      217.0,
      219
    ],
    "legIL": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      148,
      145,
      142,
      142,
      141,
      140,
      141,
      140,
      141,
      142,
      143,
      143,
      147
    ],
    "legIR": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      152,
      153,
      154,
      155,
      157,
      158,
      159,
      159,
      158,
      157,
      155,
      155,
      154
    ],
    "slPtsL": [
      [
        41,
        288
      ],
      [
        36,
        302
      ],
      [
        43,
        316
      ],
      [
        52,
        330
      ],
      [
        49,
        344
      ],
      [
        41,
        358
      ],
      [
        41,
        372
      ],
      [
        58,
        386
      ]
    ],
    "slPtsR": [
      [
        254,
        288
      ],
      [
        256,
        302
      ],
      [
        254,
        316
      ],
      [
        250,
        330
      ],
      [
        253,
        344
      ],
      [
        266,
        358
      ],
      [
        256,
        372
      ],
      [
        241,
        386
      ]
    ]
  },
  "tori-coral-pj": {
    "cast": "tori",
    "cx": 157.3,
    "chinY": 217,
    "neckHW": 11.5,
    "shY": 229,
    "shHW": 53.5,
    "wristL": [
      77.0,
      425
    ],
    "wristR": [
      233.0,
      405
    ],
    "cuffY": 358,
    "isSkirt": true,
    "hemY": 500,
    "crotchY": 504,
    "shoeBot": 719,
    "shoeCxL": 113.0,
    "shoeCxR": 202.5,
    "shoeHW": 27.0,
    "hasMidriff": true,
    "topHex": "#FD8973",
    "topShade": "#D56F6A",
    "topHi": "#F9B9AB",
    "sleeveHex": "#FB8876",
    "sleeveShade": "#E87369",
    "sleeveHi": "#FD897C",
    "botHex": "#FD8779",
    "botShade": "#FB8577",
    "botHi": "#F98A7C",
    "shoeHex": "#EB8888",
    "shoeShade": "#B66164",
    "shoeHi": "#FA907E",
    "legYs": [
      364,
      380,
      396,
      412,
      428,
      444,
      460,
      476,
      492
    ],
    "legOL": [
      99.3,
      99.5,
      99.1,
      98.0,
      97.5,
      97.2,
      97.0,
      97.0,
      97
    ],
    "legOR": [
      215.3,
      215.3,
      216.0,
      217.3,
      218.2,
      218.8,
      219.0,
      219.0,
      219
    ],
    "legIL": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "legIR": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "slPtsL": [
      [
        85,
        285
      ],
      [
        80,
        299
      ],
      [
        74,
        313
      ],
      [
        85,
        327
      ],
      [
        83,
        341
      ],
      [
        80,
        355
      ]
    ],
    "slPtsR": [
      [
        230,
        285
      ],
      [
        235,
        299
      ],
      [
        241,
        313
      ],
      [
        230,
        327
      ],
      [
        232,
        341
      ],
      [
        236,
        355
      ]
    ]
  },
  "tori-teal-jeans": {
    "cast": "tori",
    "cx": 160.9,
    "chinY": 217,
    "neckHW": 11.5,
    "shY": 234,
    "shHW": 59.0,
    "wristL": [
      81.0,
      422
    ],
    "wristR": [
      240.0,
      426
    ],
    "cuffY": 379,
    "isSkirt": false,
    "hemY": 674,
    "crotchY": 456,
    "shoeBot": 719,
    "shoeCxL": 130.9,
    "shoeCxR": 190.9,
    "shoeHW": 20.0,
    "hasMidriff": false,
    "topHex": "#50CCCA",
    "topShade": "#4FCBC9",
    "topHi": "#50CDC9",
    "sleeveHex": "#4DCBC6",
    "sleeveShade": "#3CAFAE",
    "sleeveHi": "#4ECDCA",
    "botHex": "#5C81A5",
    "botShade": "#557BA0",
    "botHi": "#6A8EB0",
    "shoeHex": "#9FB5D1",
    "shoeShade": "#666E76",
    "shoeHi": "#E4E5F0",
    "legYs": [
      364,
      380,
      396,
      412,
      428,
      444,
      460,
      476,
      492,
      508,
      524,
      540,
      556,
      572,
      588,
      604,
      620,
      636,
      652,
      668
    ],
    "legOL": [
      102.9,
      109.0,
      107.5,
      103.2,
      100.5,
      99.5,
      100.0,
      100.8,
      101.5,
      103.2,
      105.5,
      106.8,
      106.8,
      106.2,
      106.2,
      107.2,
      107.8,
      109.2,
      113.0,
      114
    ],
    "legOR": [
      218.9,
      213.7,
      215.2,
      219.0,
      221.5,
      222.8,
      222.8,
      221.8,
      220.0,
      218.2,
      217.0,
      216.0,
      215.8,
      216.5,
      216.8,
      215.8,
      215.0,
      213.2,
      209.8,
      209
    ],
    "legIL": [
      null,
      null,
      null,
      null,
      null,
      null,
      160,
      159,
      158,
      156,
      155,
      154,
      153,
      151,
      150,
      149,
      148,
      150,
      141,
      142
    ],
    "legIR": [
      null,
      null,
      null,
      null,
      null,
      null,
      163,
      164,
      165,
      166,
      168,
      169,
      170,
      172,
      172,
      173,
      174,
      173,
      182,
      181
    ],
    "slPtsL": [
      [
        87,
        290
      ],
      [
        81,
        304
      ],
      [
        91,
        318
      ],
      [
        89,
        332
      ],
      [
        87,
        346
      ],
      [
        83,
        360
      ],
      [
        80,
        374
      ]
    ],
    "slPtsR": [
      [
        236,
        290
      ],
      [
        241,
        304
      ],
      [
        232,
        318
      ],
      [
        234,
        332
      ],
      [
        236,
        346
      ],
      [
        240,
        360
      ],
      [
        243,
        374
      ]
    ]
  },
  "tori-red-plaid": {
    "cast": "tori",
    "cx": 155.1,
    "chinY": 217,
    "neckHW": 11.5,
    "shY": 233,
    "shHW": 36.0,
    "wristL": [
      74.0,
      425
    ],
    "wristR": [
      236.0,
      425
    ],
    "cuffY": 388,
    "isSkirt": true,
    "hemY": 516,
    "crotchY": 520,
    "shoeBot": 718,
    "shoeCxL": 120.0,
    "shoeCxR": 190.5,
    "shoeHW": 21.0,
    "hasMidriff": false,
    "topHex": "#FFFDFE",
    "topShade": "#E3D0D2",
    "topHi": "#FFFFFF",
    "sleeveHex": "#FDFCFC",
    "sleeveShade": "#D8CACF",
    "sleeveHi": "#FEFEFE",
    "botHex": "#BC2F39",
    "botShade": "#982228",
    "botHi": "#DD4F57",
    "shoeHex": "#854B50",
    "shoeShade": "#782935",
    "shoeHi": "#CA3A47",
    "legYs": [
      364,
      380,
      396,
      412,
      428,
      444,
      460,
      476,
      492,
      508
    ],
    "legOL": [
      97.1,
      103.5,
      101.5,
      96.0,
      92.3,
      89.1,
      84.3,
      79.8,
      82.8,
      99
    ],
    "legOR": [
      213.1,
      207.0,
      209.0,
      214.5,
      218.0,
      221.1,
      226.0,
      231.0,
      228.2,
      212
    ],
    "legIL": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "legIR": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "slPtsL": [
      [
        77,
        289
      ],
      [
        79,
        303
      ],
      [
        81,
        317
      ],
      [
        83,
        331
      ],
      [
        81,
        345
      ],
      [
        77,
        359
      ],
      [
        74,
        373
      ],
      [
        71,
        387
      ]
    ],
    "slPtsR": [
      [
        228,
        289
      ],
      [
        231,
        303
      ],
      [
        229,
        317
      ],
      [
        227,
        331
      ],
      [
        229,
        345
      ],
      [
        234,
        359
      ],
      [
        237,
        373
      ],
      [
        239,
        387
      ]
    ]
  },
  "tori-blue-star": {
    "cast": "tori",
    "cx": 150.3,
    "chinY": 217,
    "neckHW": 11.5,
    "shY": 234,
    "shHW": 59.0,
    "wristL": [
      70.0,
      426
    ],
    "wristR": [
      231.0,
      426
    ],
    "cuffY": 382,
    "isSkirt": true,
    "hemY": 476,
    "crotchY": 480,
    "shoeBot": 718,
    "shoeCxL": 115.0,
    "shoeCxR": 186.5,
    "shoeHW": 21.0,
    "hasMidriff": false,
    "topHex": "#4568C6",
    "topShade": "#4765C0",
    "topHi": "#F7D263",
    "sleeveHex": "#4367C4",
    "sleeveShade": "#3A51A5",
    "sleeveHi": "#4669C5",
    "botHex": "#393939",
    "botShade": "#383838",
    "botHi": "#3A3A3A",
    "shoeHex": "#3C3839",
    "shoeShade": "#221C20",
    "shoeHi": "#443F42",
    "legYs": [
      364,
      380,
      396,
      412,
      428,
      444,
      460,
      476
    ],
    "legOL": [
      92.3,
      97.6,
      97.2,
      93.5,
      90.5,
      89.0,
      87.8,
      86
    ],
    "legOR": [
      208.3,
      203.8,
      204.8,
      208.0,
      210.8,
      212.8,
      214.0,
      215
    ],
    "legIL": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "legIR": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "slPtsL": [
      [
        76,
        290
      ],
      [
        72,
        304
      ],
      [
        80,
        318
      ],
      [
        79,
        332
      ],
      [
        76,
        346
      ],
      [
        72,
        360
      ],
      [
        70,
        374
      ]
    ],
    "slPtsR": [
      [
        225,
        290
      ],
      [
        230,
        304
      ],
      [
        221,
        318
      ],
      [
        222,
        332
      ],
      [
        225,
        346
      ],
      [
        229,
        360
      ],
      [
        231,
        374
      ]
    ]
  },
  "tori-orange-denim": {
    "cast": "tori",
    "cx": 143.7,
    "chinY": 216,
    "neckHW": 11.5,
    "shY": 233,
    "shHW": 59.5,
    "wristL": [
      63.0,
      425
    ],
    "wristR": [
      222.5,
      417
    ],
    "cuffY": 382,
    "isSkirt": true,
    "hemY": 500,
    "crotchY": 504,
    "shoeBot": 719,
    "shoeCxL": 105.0,
    "shoeCxR": 183.5,
    "shoeHW": 14.0,
    "hasMidriff": true,
    "topHex": "#FB7B2F",
    "topShade": "#F87B2F",
    "topHi": "#FB7C2F",
    "sleeveHex": "#FB792B",
    "sleeveShade": "#CF5C3A",
    "sleeveHi": "#FA7C30",
    "botHex": "#5D83A7",
    "botShade": "#587EA2",
    "botHi": "#6C90AF",
    "shoeHex": "#F5DDE0",
    "shoeShade": "#AF7D56",
    "shoeHi": "#FBE6EB",
    "legYs": [
      364,
      380,
      396,
      412,
      428,
      444,
      460,
      476,
      492
    ],
    "legOL": [
      85.7,
      92.4,
      90.5,
      85.5,
      82.2,
      80.2,
      79.2,
      79.5,
      81
    ],
    "legOR": [
      201.7,
      195.9,
      197.5,
      202.0,
      205.2,
      207.2,
      208.5,
      208.8,
      208
    ],
    "legIL": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "legIR": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "slPtsL": [
      [
        69,
        289
      ],
      [
        63,
        303
      ],
      [
        73,
        317
      ],
      [
        72,
        331
      ],
      [
        70,
        345
      ],
      [
        66,
        359
      ],
      [
        63,
        373
      ]
    ],
    "slPtsR": [
      [
        218,
        289
      ],
      [
        224,
        303
      ],
      [
        214,
        317
      ],
      [
        216,
        331
      ],
      [
        218,
        345
      ],
      [
        221,
        359
      ],
      [
        225,
        373
      ]
    ]
  },
  "tori-yellow-dress": {
    "cast": "tori",
    "cx": 138.1,
    "chinY": 217,
    "neckHW": 11.5,
    "shY": 233,
    "shHW": 56.5,
    "wristL": [
      59.0,
      425
    ],
    "wristR": [
      219.5,
      425
    ],
    "cuffY": 378,
    "isSkirt": true,
    "hemY": 524,
    "crotchY": 528,
    "shoeBot": 719,
    "shoeCxL": 112.5,
    "shoeCxR": 165.5,
    "shoeHW": 14.0,
    "hasMidriff": false,
    "topHex": "#FCC54A",
    "topShade": "#E39D60",
    "topHi": "#FDBD9A",
    "sleeveHex": "#F9C545",
    "sleeveShade": "#CE8F6B",
    "sleeveHi": "#FCC84C",
    "botHex": "#FDC44D",
    "botShade": "#E5A847",
    "botHi": "#FDC74D",
    "shoeHex": "#F0DAE4",
    "shoeShade": "#9C7B7F",
    "shoeHi": "#FCE4EA",
    "legYs": [
      364,
      380,
      396,
      412,
      428,
      444,
      460,
      476,
      492,
      508,
      524
    ],
    "legOL": [
      80.1,
      88.0,
      86.5,
      81.0,
      76.8,
      71.5,
      65.0,
      60.5,
      61.8,
      72.5,
      88
    ],
    "legOR": [
      196.1,
      190.3,
      192.5,
      197.8,
      201.1,
      205.6,
      212.5,
      217.5,
      216.2,
      205.2,
      189
    ],
    "legIL": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "legIR": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "slPtsL": [
      [
        58,
        289
      ],
      [
        64,
        303
      ],
      [
        62,
        317
      ],
      [
        57,
        331
      ],
      [
        65,
        345
      ],
      [
        61,
        359
      ],
      [
        58,
        373
      ]
    ],
    "slPtsR": [
      [
        220,
        289
      ],
      [
        214,
        303
      ],
      [
        216,
        317
      ],
      [
        221,
        331
      ],
      [
        213,
        345
      ],
      [
        217,
        359
      ],
      [
        220,
        373
      ]
    ]
  },
  "tori-mint-dress": {
    "cast": "tori",
    "cx": 141.9,
    "chinY": 217,
    "neckHW": 11.5,
    "shY": 234,
    "shHW": 57.0,
    "wristL": [
      70.0,
      394
    ],
    "wristR": [
      222.5,
      426
    ],
    "cuffY": 368,
    "isSkirt": true,
    "hemY": 532,
    "crotchY": 536,
    "shoeBot": 718,
    "shoeCxL": 106.0,
    "shoeCxR": 178.0,
    "shoeHW": 21.0,
    "hasMidriff": false,
    "topHex": "#FFBC9F",
    "topShade": "#D4B0A1",
    "topHi": "#ABE3CA",
    "sleeveHex": "#FCBBA0",
    "sleeveShade": "#9FC3B6",
    "sleeveHi": "#A9E2C7",
    "botHex": "#A7E1C8",
    "botShade": "#A0D5BE",
    "botHi": "#AAE2C9",
    "shoeHex": "#A4E0C9",
    "shoeShade": "#828F8D",
    "shoeHi": "#A9E6CD",
    "legYs": [
      364,
      380,
      396,
      412,
      428,
      444,
      460,
      476,
      492,
      508,
      524
    ],
    "legOL": [
      83.9,
      88.0,
      86.0,
      81.5,
      78.7,
      76.2,
      72.0,
      68.0,
      64.2,
      68.5,
      91
    ],
    "legOR": [
      199.9,
      196.5,
      198.2,
      202.5,
      205.2,
      207.9,
      212.7,
      217.0,
      220.5,
      216.0,
      194
    ],
    "legIL": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "legIR": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "slPtsL": [
      [
        75,
        290
      ],
      [
        74,
        304
      ],
      [
        72,
        318
      ],
      [
        71,
        332
      ],
      [
        68,
        346
      ],
      [
        64,
        360
      ]
    ],
    "slPtsR": [
      [
        209,
        290
      ],
      [
        211,
        304
      ],
      [
        212,
        318
      ],
      [
        214,
        332
      ],
      [
        216,
        346
      ],
      [
        220,
        360
      ]
    ]
  },
  "cole-sage": {
    "cast": "msCole",
    "cx": 148.8,
    "chinY": 214,
    "neckHW": 12.0,
    "shY": 226,
    "shHW": 57.0,
    "wristL": [
      65.0,
      422
    ],
    "wristR": [
      237.0,
      426
    ],
    "cuffY": 387,
    "isSkirt": true,
    "hemY": 476,
    "crotchY": 480,
    "shoeBot": 714,
    "shoeCxL": 118.5,
    "shoeCxR": 184.0,
    "shoeHW": 21.5,
    "hasMidriff": false,
    "topHex": "#90A888",
    "topShade": "#7B816F",
    "topHi": "#A9B099",
    "sleeveHex": "#90A888",
    "sleeveShade": "#8E9D84",
    "sleeveHi": "#94A88A",
    "botHex": "#F0DFC5",
    "botShade": "#EFDEC4",
    "botHi": "#F1E0C6",
    "shoeHex": "#F0DEC3",
    "shoeShade": "#CFB49E",
    "shoeHi": "#F1E1C6",
    "legYs": [
      364,
      380,
      396,
      412,
      428,
      444,
      460,
      476
    ],
    "legOL": [
      90.8,
      90.8,
      89.3,
      86.4,
      84.8,
      85.8,
      87.0,
      85
    ],
    "legOR": [
      206.8,
      206.8,
      208.3,
      211.3,
      212.8,
      214.4,
      216.9,
      217
    ],
    "legIL": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "legIR": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "slPtsL": [
      [
        77,
        282
      ],
      [
        74,
        296
      ],
      [
        71,
        310
      ],
      [
        67,
        324
      ],
      [
        63,
        338
      ],
      [
        58,
        352
      ],
      [
        58,
        366
      ],
      [
        61,
        380
      ]
    ],
    "slPtsR": [
      [
        223,
        282
      ],
      [
        227,
        296
      ],
      [
        230,
        310
      ],
      [
        234,
        324
      ],
      [
        238,
        338
      ],
      [
        243,
        352
      ],
      [
        243,
        366
      ],
      [
        243,
        380
      ]
    ]
  },
  "cole-plum": {
    "cast": "msCole",
    "cx": 149.2,
    "chinY": 213,
    "neckHW": 21.0,
    "shY": 225,
    "shHW": 55.0,
    "wristL": [
      66.5,
      417
    ],
    "wristR": [
      234.0,
      417
    ],
    "cuffY": 417,
    "isSkirt": true,
    "hemY": 540,
    "crotchY": 544,
    "shoeBot": 714,
    "shoeCxL": 119.0,
    "shoeCxR": 183.5,
    "shoeHW": 21.0,
    "hasMidriff": false,
    "topHex": "#C7864E",
    "topShade": "#844E69",
    "topHi": "#E4A554",
    "sleeveHex": "#834B64",
    "sleeveShade": "#764058",
    "sleeveHi": "#8A4E6A",
    "botHex": "#844965",
    "botShade": "#824763",
    "botHi": "#844C65",
    "shoeHex": "#794258",
    "shoeShade": "#703E54",
    "shoeHi": "#905F5E",
    "legYs": [
      364,
      380,
      396,
      412,
      428,
      444,
      460,
      476,
      492,
      508,
      524,
      540
    ],
    "legOL": [
      91.2,
      91.2,
      89.7,
      86.7,
      85.2,
      83.7,
      80.8,
      80.2,
      82.5,
      85.8,
      91.2,
      101
    ],
    "legOR": [
      207.2,
      207.2,
      208.7,
      211.7,
      213.2,
      215.1,
      219.1,
      220.5,
      218.2,
      214.8,
      209.8,
      201
    ],
    "legIL": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "legIR": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "slPtsL": [
      [
        77,
        281
      ],
      [
        76,
        295
      ],
      [
        72,
        309
      ],
      [
        70,
        323
      ],
      [
        66,
        337
      ],
      [
        63,
        351
      ],
      [
        57,
        365
      ],
      [
        53,
        379
      ],
      [
        54,
        393
      ],
      [
        54,
        407
      ]
    ],
    "slPtsR": [
      [
        223,
        281
      ],
      [
        226,
        295
      ],
      [
        228,
        309
      ],
      [
        231,
        323
      ],
      [
        235,
        337
      ],
      [
        239,
        351
      ],
      [
        243,
        365
      ],
      [
        247,
        379
      ],
      [
        245,
        393
      ],
      [
        248,
        407
      ]
    ]
  },
  "cole-olive": {
    "cast": "msCole",
    "cx": 149.8,
    "chinY": 213,
    "neckHW": 13.0,
    "shY": 225,
    "shHW": 56.5,
    "wristL": [
      65.5,
      417
    ],
    "wristR": [
      235.5,
      417
    ],
    "cuffY": 411,
    "isSkirt": true,
    "hemY": 628,
    "crotchY": 632,
    "shoeBot": 713,
    "shoeCxL": 119.0,
    "shoeCxR": 184.5,
    "shoeHW": 20.0,
    "hasMidriff": true,
    "topHex": "#908451",
    "topShade": "#837E4D",
    "topHi": "#8F874F",
    "sleeveHex": "#8B864C",
    "sleeveShade": "#8A7E4E",
    "sleeveHi": "#8E894C",
    "botHex": "#B26642",
    "botShade": "#B16541",
    "botHi": "#B26642",
    "shoeHex": "#B4623C",
    "shoeShade": "#974F3E",
    "shoeHi": "#BD7859",
    "legYs": [
      364,
      380,
      396,
      412,
      428,
      444,
      460,
      476,
      492,
      508,
      524,
      540,
      556,
      572,
      588,
      604,
      620
    ],
    "legOL": [
      91.8,
      93.9,
      91.7,
      87.9,
      86.1,
      84.8,
      83.2,
      83.2,
      84.8,
      85.2,
      84.5,
      83.8,
      83.0,
      81.8,
      80.5,
      86.0,
      104
    ],
    "legOR": [
      207.8,
      205.9,
      208.4,
      212.3,
      213.8,
      215.4,
      218.2,
      219.2,
      218.5,
      217.0,
      216.0,
      217.0,
      218.5,
      219.5,
      221.0,
      217.0,
      201
    ],
    "legIL": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "legIR": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "slPtsL": [
      [
        77,
        281
      ],
      [
        76,
        295
      ],
      [
        74,
        309
      ],
      [
        72,
        323
      ],
      [
        70,
        337
      ],
      [
        65,
        351
      ],
      [
        62,
        365
      ],
      [
        59,
        379
      ],
      [
        57,
        393
      ],
      [
        55,
        407
      ]
    ],
    "slPtsR": [
      [
        224,
        281
      ],
      [
        225,
        295
      ],
      [
        227,
        309
      ],
      [
        229,
        323
      ],
      [
        231,
        337
      ],
      [
        236,
        351
      ],
      [
        238,
        365
      ],
      [
        242,
        379
      ],
      [
        243,
        393
      ],
      [
        247,
        407
      ]
    ]
  },
  "cole-mustard": {
    "cast": "msCole",
    "cx": 149.6,
    "chinY": 214,
    "neckHW": 12.0,
    "shY": 226,
    "shHW": 54.0,
    "wristL": [
      66.0,
      418
    ],
    "wristR": [
      233.5,
      418
    ],
    "cuffY": 406,
    "isSkirt": true,
    "hemY": 636,
    "crotchY": 640,
    "shoeBot": 714,
    "shoeCxL": 118.5,
    "shoeCxR": 184.5,
    "shoeHW": 21.5,
    "hasMidriff": true,
    "topHex": "#F8E9D7",
    "topShade": "#89947D",
    "topHi": "#F9ECDB",
    "sleeveHex": "#E0A041",
    "sleeveShade": "#D4993B",
    "sleeveHi": "#E1A348",
    "botHex": "#C85F49",
    "botShade": "#C4604B",
    "botHi": "#C7614A",
    "shoeHex": "#768959",
    "shoeShade": "#6A6C56",
    "shoeHi": "#99A386",
    "legYs": [
      364,
      380,
      396,
      412,
      428,
      444,
      460,
      476,
      492,
      508,
      524,
      540,
      556,
      572,
      588,
      604,
      620,
      636
    ],
    "legOL": [
      91.6,
      91.6,
      90.1,
      87.1,
      85.6,
      84.2,
      81.2,
      78.5,
      76.0,
      73.2,
      71.0,
      68.8,
      66.5,
      65.0,
      63.2,
      62.0,
      71.2,
      97
    ],
    "legOR": [
      207.6,
      207.6,
      209.1,
      212.1,
      213.6,
      215.2,
      219.2,
      222.8,
      225.0,
      226.8,
      228.8,
      231.5,
      234.0,
      235.8,
      237.8,
      239.5,
      231.0,
      205
    ],
    "legIL": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "legIR": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "slPtsL": [
      [
        78,
        282
      ],
      [
        75,
        296
      ],
      [
        72,
        310
      ],
      [
        68,
        324
      ],
      [
        65,
        338
      ],
      [
        61,
        352
      ],
      [
        56,
        366
      ],
      [
        54,
        380
      ],
      [
        53,
        394
      ],
      [
        54,
        408
      ]
    ],
    "slPtsR": [
      [
        223,
        282
      ],
      [
        225,
        296
      ],
      [
        228,
        310
      ],
      [
        231,
        324
      ],
      [
        234,
        338
      ],
      [
        239,
        352
      ],
      [
        243,
        366
      ],
      [
        246,
        380
      ],
      [
        247,
        394
      ],
      [
        246,
        408
      ]
    ]
  },
  "mom-gray-sweater": {
    "cast": "mom",
    "cx": 148.8,
    "chinY": 214,
    "neckHW": 11.5,
    "shY": 226,
    "shHW": 64.0,
    "wristL": [
      66.0,
      418
    ],
    "wristR": [
      234.5,
      422
    ],
    "cuffY": 414,
    "isSkirt": false,
    "hemY": 674,
    "crotchY": 472,
    "shoeBot": 715,
    "shoeCxL": 102.5,
    "shoeCxR": 183.0,
    "shoeHW": 28.0,
    "hasMidriff": false,
    "topHex": "#BDBDBF",
    "topShade": "#B6B6B6",
    "topHi": "#C3C3C5",
    "sleeveHex": "#BABABA",
    "sleeveShade": "#A5A4A9",
    "sleeveHi": "#C1C1C3",
    "botHex": "#A9A7AC",
    "botShade": "#51505B",
    "botHi": "#C1C1C3",
    "shoeHex": "#CDCCD2",
    "shoeShade": "#BAABB6",
    "shoeHi": "#D1CED5",
    "legYs": [
      364,
      380,
      396,
      412,
      428,
      444,
      460,
      476,
      492,
      508,
      524,
      540,
      556,
      572,
      588,
      604,
      620,
      636,
      652,
      668
    ],
    "legOL": [
      90.8,
      90.8,
      90.6,
      89.7,
      88.2,
      87.2,
      87.2,
      88.2,
      89.8,
      91.2,
      93.0,
      94.5,
      95.0,
      95.5,
      96.8,
      97.8,
      98.2,
      99.0,
      101.0,
      105
    ],
    "legOR": [
      206.8,
      206.8,
      208.1,
      210.7,
      212.2,
      212.7,
      212.4,
      211.2,
      209.8,
      208.5,
      207.5,
      206.5,
      206.0,
      205.5,
      204.2,
      203.0,
      202.0,
      201.0,
      199.8,
      198
    ],
    "legIL": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      149,
      147,
      147,
      147,
      146,
      145,
      144,
      144,
      143,
      141,
      142,
      140,
      134
    ],
    "legIR": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      153,
      153,
      153,
      154,
      154,
      156,
      156,
      157,
      158,
      160,
      159,
      161,
      166
    ],
    "slPtsL": [
      [
        79,
        282
      ],
      [
        76,
        296
      ],
      [
        72,
        310
      ],
      [
        70,
        324
      ],
      [
        65,
        338
      ],
      [
        61,
        352
      ],
      [
        57,
        366
      ],
      [
        54,
        380
      ],
      [
        56,
        394
      ],
      [
        55,
        408
      ]
    ],
    "slPtsR": [
      [
        221,
        282
      ],
      [
        225,
        296
      ],
      [
        227,
        310
      ],
      [
        230,
        324
      ],
      [
        234,
        338
      ],
      [
        239,
        352
      ],
      [
        242,
        366
      ],
      [
        246,
        380
      ],
      [
        245,
        394
      ],
      [
        246,
        408
      ]
    ]
  },
  "mom-cream-cardigan": {
    "cast": "mom",
    "cx": 148.9,
    "chinY": 214,
    "neckHW": 11.5,
    "shY": 226,
    "shHW": 51.0,
    "wristL": [
      65.5,
      418
    ],
    "wristR": [
      234.5,
      418
    ],
    "cuffY": 412,
    "isSkirt": false,
    "hemY": 674,
    "crotchY": 464,
    "shoeBot": 715,
    "shoeCxL": 95.5,
    "shoeCxR": 176.5,
    "shoeHW": 25.5,
    "hasMidriff": true,
    "topHex": "#F6AF98",
    "topShade": "#DB9B89",
    "topHi": "#F8B19E",
    "sleeveHex": "#F5E6CC",
    "sleeveShade": "#D9CAB3",
    "sleeveHi": "#F6E8D3",
    "botHex": "#64829E",
    "botShade": "#516F8B",
    "botHi": "#F2E6D5",
    "shoeHex": "#CFCCD3",
    "shoeShade": "#D0C3CD",
    "shoeHi": "#D1CFD6",
    "legYs": [
      364,
      380,
      396,
      412,
      428,
      444,
      460,
      476,
      492,
      508,
      524,
      540,
      556,
      572,
      588,
      604,
      620,
      636,
      652,
      668
    ],
    "legOL": [
      90.9,
      90.9,
      89.4,
      86.4,
      85.2,
      86.0,
      87.0,
      88.2,
      90.2,
      92.8,
      95.0,
      96.2,
      96.2,
      96.2,
      96.5,
      97.0,
      98.8,
      100.5,
      101.8,
      104
    ],
    "legOR": [
      206.9,
      206.9,
      208.4,
      211.4,
      212.9,
      212.9,
      212.7,
      211.8,
      210.0,
      207.5,
      205.0,
      204.0,
      204.2,
      204.8,
      204.5,
      203.2,
      201.8,
      200.0,
      197.8,
      195
    ],
    "legIL": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      149,
      146,
      145,
      145,
      145,
      143,
      142,
      141,
      141,
      139,
      140,
      140,
      135
    ],
    "legIR": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      152,
      153,
      154,
      154,
      156,
      157,
      159,
      158,
      159,
      159,
      161,
      161,
      167
    ],
    "slPtsL": [
      [
        80,
        282
      ],
      [
        78,
        296
      ],
      [
        76,
        310
      ],
      [
        73,
        324
      ],
      [
        68,
        338
      ],
      [
        65,
        352
      ],
      [
        63,
        366
      ],
      [
        58,
        380
      ],
      [
        57,
        394
      ],
      [
        55,
        408
      ]
    ],
    "slPtsR": [
      [
        219,
        282
      ],
      [
        221,
        296
      ],
      [
        223,
        310
      ],
      [
        226,
        324
      ],
      [
        231,
        338
      ],
      [
        233,
        352
      ],
      [
        236,
        366
      ],
      [
        241,
        380
      ],
      [
        241,
        394
      ],
      [
        243,
        408
      ]
    ]
  },
  "mom-rose-blouse": {
    "cast": "mom",
    "cx": 148.7,
    "chinY": 214,
    "neckHW": 11.5,
    "shY": 226,
    "shHW": 64.0,
    "wristL": [
      67.5,
      414
    ],
    "wristR": [
      236.0,
      426
    ],
    "cuffY": 408,
    "isSkirt": false,
    "hemY": 674,
    "crotchY": 464,
    "shoeBot": 715,
    "shoeCxL": 118.7,
    "shoeCxR": 178.7,
    "shoeHW": 20.0,
    "hasMidriff": false,
    "topHex": "#D98E93",
    "topShade": "#CE848A",
    "topHi": "#DE979B",
    "sleeveHex": "#DA8D93",
    "sleeveShade": "#D08590",
    "sleeveHi": "#DA9296",
    "botHex": "#D28F98",
    "botShade": "#D08B91",
    "botHi": "#DA9399",
    "shoeHex": "#CFCCD5",
    "shoeShade": "#C8C2C9",
    "shoeHi": "#D2D1D7",
    "legYs": [
      364,
      380,
      396,
      412,
      428,
      444,
      460,
      476,
      492,
      508,
      524,
      540,
      556,
      572,
      588,
      604,
      620,
      636,
      652,
      668
    ],
    "legOL": [
      90.7,
      90.7,
      90.0,
      88.4,
      87.0,
      86.5,
      87.0,
      88.2,
      90.2,
      92.5,
      94.0,
      95.2,
      96.5,
      96.8,
      96.5,
      96.8,
      97.5,
      99.2,
      101.8,
      104
    ],
    "legOR": [
      206.7,
      206.7,
      208.0,
      210.7,
      212.2,
      212.3,
      212.2,
      211.2,
      209.8,
      208.5,
      206.8,
      205.0,
      204.8,
      204.8,
      203.8,
      202.2,
      201.0,
      200.2,
      199.0,
      196
    ],
    "legIL": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      150,
      148,
      147,
      146,
      144,
      145,
      145,
      142,
      144,
      142,
      140,
      141,
      135
    ],
    "legIR": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      152,
      152,
      153,
      154,
      154,
      156,
      157,
      157,
      158,
      159,
      158,
      160,
      167
    ],
    "slPtsL": [
      [
        80,
        282
      ],
      [
        78,
        296
      ],
      [
        74,
        310
      ],
      [
        71,
        324
      ],
      [
        68,
        338
      ],
      [
        63,
        352
      ],
      [
        57,
        366
      ],
      [
        53,
        380
      ],
      [
        57,
        394
      ],
      [
        58,
        408
      ]
    ],
    "slPtsR": [
      [
        219,
        282
      ],
      [
        222,
        296
      ],
      [
        224,
        310
      ],
      [
        228,
        324
      ],
      [
        232,
        338
      ],
      [
        235,
        352
      ],
      [
        240,
        366
      ],
      [
        245,
        380
      ],
      [
        243,
        394
      ],
      [
        242,
        408
      ]
    ]
  },
  "mom-work-shirt": {
    "cast": "mom",
    "cx": 148.8,
    "chinY": 214,
    "neckHW": 11.5,
    "shY": 226,
    "shHW": 64.0,
    "wristL": [
      66.5,
      414
    ],
    "wristR": [
      236.5,
      426
    ],
    "cuffY": 388,
    "isSkirt": false,
    "hemY": 674,
    "crotchY": 456,
    "shoeBot": 715,
    "shoeCxL": 118.8,
    "shoeCxR": 178.8,
    "shoeHW": 20.0,
    "hasMidriff": false,
    "topHex": "#51A4A8",
    "topShade": "#508F96",
    "topHi": "#8099A5",
    "sleeveHex": "#51A4A9",
    "sleeveShade": "#509DA3",
    "sleeveHi": "#50A9AB",
    "botHex": "#5F5E63",
    "botShade": "#5E5D62",
    "botHi": "#5F5F64",
    "shoeHex": "#CDCAD1",
    "shoeShade": "#BFB1BB",
    "shoeHi": "#D6CED6",
    "legYs": [
      364,
      380,
      396,
      412,
      428,
      444,
      460,
      476,
      492,
      508,
      524,
      540,
      556,
      572,
      588,
      604,
      620,
      636,
      652,
      668
    ],
    "legOL": [
      90.8,
      90.8,
      90.8,
      90.5,
      89.0,
      87.8,
      87.8,
      88.2,
      89.2,
      90.5,
      91.5,
      92.2,
      92.8,
      93.2,
      93.8,
      94.2,
      94.2,
      94.2,
      96.5,
      102
    ],
    "legOR": [
      206.8,
      206.8,
      207.9,
      210.4,
      212.2,
      212.2,
      212.0,
      212.0,
      211.8,
      210.8,
      209.8,
      209.2,
      208.8,
      208.2,
      207.8,
      207.8,
      207.5,
      206.8,
      205.0,
      200
    ],
    "legIL": [
      null,
      null,
      null,
      null,
      null,
      null,
      149,
      149,
      149,
      149,
      147,
      145,
      147,
      145,
      143,
      145,
      143,
      142,
      142,
      135
    ],
    "legIR": [
      null,
      null,
      null,
      null,
      null,
      null,
      151,
      151,
      154,
      155,
      153,
      154,
      156,
      157,
      156,
      158,
      160,
      159,
      160,
      168
    ],
    "slPtsL": [
      [
        78,
        282
      ],
      [
        73,
        296
      ],
      [
        74,
        310
      ],
      [
        76,
        324
      ],
      [
        75,
        338
      ],
      [
        71,
        352
      ],
      [
        68,
        366
      ],
      [
        64,
        380
      ]
    ],
    "slPtsR": [
      [
        221,
        282
      ],
      [
        227,
        296
      ],
      [
        225,
        310
      ],
      [
        222,
        324
      ],
      [
        226,
        338
      ],
      [
        230,
        352
      ],
      [
        233,
        366
      ],
      [
        236,
        380
      ]
    ]
  },
  "dad-mustard": {
    "cast": "dad",
    "cx": 149.8,
    "chinY": 224,
    "neckHW": 21.0,
    "shY": 238,
    "shHW": 64.0,
    "wristL": [
      46.0,
      426
    ],
    "wristR": [
      253.5,
      426
    ],
    "cuffY": 335,
    "isSkirt": true,
    "hemY": 476,
    "crotchY": 480,
    "shoeBot": 715,
    "shoeCxL": 119.8,
    "shoeCxR": 179.8,
    "shoeHW": 20.0,
    "hasMidriff": false,
    "topHex": "#E1AA4F",
    "topShade": "#E1AA4D",
    "topHi": "#E1AA4F",
    "sleeveHex": "#E1AA4F",
    "sleeveShade": "#E1A94F",
    "sleeveHi": "#E1AA4F",
    "botHex": "#D2A141",
    "botShade": "#4D6D86",
    "botHi": "#E1AA4F",
    "shoeHex": "#CDCBCB",
    "shoeShade": "#8C6E64",
    "shoeHi": "#CDCDCC",
    "legYs": [
      364,
      380,
      396,
      412,
      428,
      444,
      460,
      476
    ],
    "legOL": [
      91.8,
      91.8,
      90.3,
      87.3,
      85.8,
      83.6,
      79.2,
      77
    ],
    "legOR": [
      207.8,
      207.8,
      209.3,
      212.3,
      213.8,
      215.6,
      219.4,
      222
    ],
    "legIL": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "legIR": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "slPtsL": [
      [
        54,
        280
      ],
      [
        49,
        294
      ],
      [
        43,
        308
      ],
      [
        41,
        322
      ],
      [
        43,
        336
      ]
    ],
    "slPtsR": [
      [
        245,
        280
      ],
      [
        251,
        294
      ],
      [
        257,
        308
      ],
      [
        258,
        322
      ],
      [
        257,
        336
      ]
    ]
  },
  "dad-green-hoodie": {
    "cast": "dad",
    "cx": 149.4,
    "chinY": 224,
    "neckHW": 21.0,
    "shY": 236,
    "shHW": 64.0,
    "wristL": [
      46.0,
      424
    ],
    "wristR": [
      254.0,
      424
    ],
    "cuffY": 424,
    "isSkirt": true,
    "hemY": 484,
    "crotchY": 488,
    "shoeBot": 716,
    "shoeCxL": 119.4,
    "shoeCxR": 179.4,
    "shoeHW": 20.0,
    "hasMidriff": false,
    "topHex": "#416251",
    "topShade": "#416050",
    "topHi": "#486354",
    "sleeveHex": "#436152",
    "sleeveShade": "#406251",
    "sleeveHi": "#426352",
    "botHex": "#436152",
    "botShade": "#435E50",
    "botHi": "#426453",
    "shoeHex": "#D5C9C5",
    "shoeShade": "#C9C1BF",
    "shoeHi": "#CBCFCB",
    "legYs": [
      364,
      380,
      396,
      412,
      428,
      444,
      460,
      476
    ],
    "legOL": [
      91.4,
      91.4,
      89.9,
      86.9,
      85.4,
      83.1,
      78.6,
      77
    ],
    "legOR": [
      207.4,
      207.4,
      208.9,
      211.9,
      213.4,
      215.8,
      220.6,
      223
    ],
    "legIL": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "legIR": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "slPtsL": [
      [
        55,
        278
      ],
      [
        50,
        292
      ],
      [
        45,
        306
      ],
      [
        41,
        320
      ],
      [
        37,
        334
      ],
      [
        33,
        348
      ],
      [
        30,
        362
      ],
      [
        28,
        376
      ],
      [
        25,
        390
      ],
      [
        26,
        404
      ]
    ],
    "slPtsR": [
      [
        244,
        278
      ],
      [
        250,
        292
      ],
      [
        254,
        306
      ],
      [
        258,
        320
      ],
      [
        263,
        334
      ],
      [
        267,
        348
      ],
      [
        269,
        362
      ],
      [
        272,
        376
      ],
      [
        274,
        390
      ],
      [
        274,
        404
      ]
    ]
  },
  "dad-navy-henley": {
    "cast": "dad",
    "cx": 150.1,
    "chinY": 225,
    "neckHW": 21.0,
    "shY": 239,
    "shHW": 64.0,
    "wristL": [
      47.0,
      423
    ],
    "wristR": [
      252.5,
      423
    ],
    "cuffY": 336,
    "isSkirt": true,
    "hemY": 476,
    "crotchY": 480,
    "shoeBot": 715,
    "shoeCxL": 120.1,
    "shoeCxR": 180.1,
    "shoeHW": 20.0,
    "hasMidriff": false,
    "topHex": "#3B4A64",
    "topShade": "#404660",
    "topHi": "#424963",
    "sleeveHex": "#37455F",
    "sleeveShade": "#37455F",
    "sleeveHi": "#384660",
    "botHex": "#B69C79",
    "botShade": "#A1816A",
    "botHi": "#B79D7A",
    "shoeHex": "#CDCCCD",
    "shoeShade": "#9D8277",
    "shoeHi": "#CECECE",
    "legYs": [
      364,
      380,
      396,
      412,
      428,
      444,
      460,
      476
    ],
    "legOL": [
      92.1,
      92.1,
      90.6,
      87.6,
      86.1,
      83.8,
      79.3,
      77
    ],
    "legOR": [
      208.1,
      208.1,
      209.6,
      212.6,
      214.1,
      216.3,
      220.8,
      223
    ],
    "legIL": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "legIR": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "slPtsL": [
      [
        55,
        281
      ],
      [
        50,
        295
      ],
      [
        46,
        309
      ],
      [
        42,
        323
      ],
      [
        38,
        337
      ]
    ],
    "slPtsR": [
      [
        245,
        281
      ],
      [
        250,
        295
      ],
      [
        254,
        309
      ],
      [
        259,
        323
      ],
      [
        262,
        337
      ]
    ]
  },
  "dad-flannel": {
    "cast": "dad",
    "cx": 149.9,
    "chinY": 224,
    "neckHW": 21.0,
    "shY": 236,
    "shHW": 64.0,
    "wristL": [
      47.5,
      424
    ],
    "wristR": [
      253.0,
      424
    ],
    "cuffY": 426,
    "isSkirt": false,
    "hemY": 674,
    "crotchY": 472,
    "shoeBot": 715,
    "shoeCxL": 119.9,
    "shoeCxR": 179.9,
    "shoeHW": 20.0,
    "hasMidriff": false,
    "topHex": "#C7C7C2",
    "topShade": "#A39999",
    "topHi": "#CAC7C2",
    "sleeveHex": "#A23947",
    "sleeveShade": "#7C353A",
    "sleeveHi": "#CA474F",
    "botHex": "#3A4C64",
    "botShade": "#394B63",
    "botHi": "#AA484F",
    "shoeHex": "#CDCDCD",
    "shoeShade": "#8A727B",
    "shoeHi": "#CECECF",
    "legYs": [
      364,
      380,
      396,
      412,
      428,
      444,
      460,
      476,
      492,
      508,
      524,
      540,
      556,
      572,
      588,
      604,
      620,
      636,
      652,
      668
    ],
    "legOL": [
      91.9,
      91.9,
      90.4,
      87.4,
      85.9,
      83.7,
      79.2,
      77.2,
      77.8,
      78.5,
      79.2,
      79.5,
      79.5,
      79.2,
      79.5,
      80.2,
      79.8,
      78.2,
      76.5,
      74
    ],
    "legOR": [
      207.9,
      207.9,
      209.4,
      212.4,
      213.9,
      216.2,
      220.7,
      223.0,
      223.0,
      222.5,
      222.0,
      222.0,
      221.8,
      221.5,
      221.0,
      220.5,
      221.2,
      222.8,
      224.5,
      227
    ],
    "legIL": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      149,
      147,
      145,
      143,
      142,
      142,
      141,
      140,
      139,
      136,
      139,
      135,
      131
    ],
    "legIR": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      152,
      154,
      155,
      158,
      159,
      159,
      160,
      161,
      162,
      165,
      162,
      165,
      170
    ],
    "slPtsL": [
      [
        58,
        278
      ],
      [
        53,
        292
      ],
      [
        48,
        306
      ],
      [
        42,
        320
      ],
      [
        39,
        334
      ],
      [
        35,
        348
      ],
      [
        32,
        362
      ],
      [
        30,
        376
      ],
      [
        26,
        390
      ],
      [
        29,
        404
      ]
    ],
    "slPtsR": [
      [
        243,
        278
      ],
      [
        248,
        292
      ],
      [
        253,
        306
      ],
      [
        258,
        320
      ],
      [
        262,
        334
      ],
      [
        265,
        348
      ],
      [
        268,
        362
      ],
      [
        271,
        376
      ],
      [
        273,
        390
      ],
      [
        272,
        404
      ]
    ]
  },
  "grant-default": {
    "cast": "mrGrant",
    "cx": 148.6,
    "chinY": 213,
    "neckHW": 11.5,
    "shY": 225,
    "shHW": 36.0,
    "wristL": [
      66.5,
      417
    ],
    "wristR": [
      233.5,
      417
    ],
    "cuffY": 413,
    "isSkirt": false,
    "hemY": 674,
    "crotchY": 464,
    "shoeBot": 713,
    "shoeCxL": 114.0,
    "shoeCxR": 188.5,
    "shoeHW": 22.0,
    "hasMidriff": false,
    "topHex": "#3E4A69",
    "topShade": "#3B4A6A",
    "topHi": "#813F58",
    "sleeveHex": "#3D4B6E",
    "sleeveShade": "#3C4A6B",
    "sleeveHi": "#BCD2E6",
    "botHex": "#C3B08F",
    "botShade": "#C5AE8C",
    "botHi": "#C4B08F",
    "shoeHex": "#80503A",
    "shoeShade": "#784F42",
    "shoeHi": "#87553E",
    "legYs": [
      364,
      380,
      396,
      412,
      428,
      444,
      460,
      476,
      492,
      508,
      524,
      540,
      556,
      572,
      588,
      604,
      620,
      636,
      652,
      668
    ],
    "legOL": [
      90.6,
      91.7,
      93.4,
      93.2,
      91.8,
      90.5,
      90.0,
      90.2,
      91.0,
      91.5,
      91.5,
      91.8,
      92.0,
      92.0,
      92.0,
      92.2,
      93.0,
      93.2,
      94.0,
      98
    ],
    "legOR": [
      206.6,
      206.2,
      206.2,
      207.5,
      208.8,
      209.2,
      209.8,
      209.8,
      209.5,
      209.8,
      209.8,
      209.5,
      209.5,
      209.0,
      208.5,
      208.5,
      208.2,
      208.0,
      207.5,
      206
    ],
    "legIL": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      148,
      148,
      147,
      145,
      145,
      145,
      144,
      142,
      141,
      141,
      142,
      138
    ],
    "legIR": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      153,
      154,
      154,
      155,
      156,
      158,
      158,
      158,
      159,
      160,
      160,
      164
    ],
    "slPtsL": [
      [
        84,
        281
      ],
      [
        76,
        295
      ],
      [
        72,
        309
      ],
      [
        70,
        323
      ],
      [
        66,
        337
      ],
      [
        63,
        351
      ],
      [
        59,
        365
      ],
      [
        57,
        379
      ],
      [
        61,
        393
      ],
      [
        55,
        407
      ]
    ],
    "slPtsR": [
      [
        221,
        281
      ],
      [
        224,
        295
      ],
      [
        227,
        309
      ],
      [
        229,
        323
      ],
      [
        234,
        337
      ],
      [
        236,
        351
      ],
      [
        240,
        365
      ],
      [
        244,
        379
      ],
      [
        244,
        393
      ],
      [
        240,
        407
      ]
    ]
  },
  "officer-default": {
    "cast": "officer",
    "cx": 148.0,
    "chinY": 214,
    "neckHW": 11.5,
    "shY": 226,
    "shHW": 57.5,
    "wristL": [
      66.0,
      418
    ],
    "wristR": [
      233.0,
      418
    ],
    "cuffY": 377,
    "isSkirt": true,
    "hemY": 476,
    "crotchY": 480,
    "shoeBot": 714,
    "shoeCxL": 104.0,
    "shoeCxR": 193.5,
    "shoeHW": 28.0,
    "hasMidriff": false,
    "topHex": "#DBA27F",
    "topShade": "#908B94",
    "topHi": "#E4B08E",
    "sleeveHex": "#2B354E",
    "sleeveShade": "#1D283D",
    "sleeveHi": "#2C3650",
    "botHex": "#2B354E",
    "botShade": "#2A344D",
    "botHi": "#2B354E",
    "shoeHex": "#888688",
    "shoeShade": "#4C4C4E",
    "shoeHi": "#F0EEF3",
    "legYs": [
      364,
      380,
      396,
      412,
      428,
      444,
      460,
      476
    ],
    "legOL": [
      90.0,
      90.0,
      89.5,
      88.0,
      86.0,
      84.8,
      84.8,
      85
    ],
    "legOR": [
      206.0,
      206.0,
      206.8,
      209.0,
      211.2,
      212.5,
      213.2,
      213
    ],
    "legIL": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "legIR": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "slPtsL": [
      [
        76,
        282
      ],
      [
        70,
        296
      ],
      [
        66,
        310
      ],
      [
        73,
        324
      ],
      [
        71,
        338
      ],
      [
        67,
        352
      ],
      [
        64,
        366
      ],
      [
        62,
        380
      ]
    ],
    "slPtsR": [
      [
        222,
        282
      ],
      [
        228,
        296
      ],
      [
        234,
        310
      ],
      [
        224,
        324
      ],
      [
        228,
        338
      ],
      [
        231,
        352
      ],
      [
        234,
        366
      ],
      [
        236,
        380
      ]
    ]
  },
  "laura-default": {
    "cast": "realLaura",
    "cx": 148.6,
    "chinY": 215,
    "neckHW": 11.5,
    "shY": 230,
    "shHW": 54.0,
    "wristL": [
      67.5,
      418
    ],
    "wristR": [
      233.0,
      418
    ],
    "cuffY": 414,
    "isSkirt": true,
    "hemY": 476,
    "crotchY": 480,
    "shoeBot": 714,
    "shoeCxL": 117.5,
    "shoeCxR": 183.0,
    "shoeHW": 19.5,
    "hasMidriff": false,
    "topHex": "#FAF9F5",
    "topShade": "#C2A4CA",
    "topHi": "#FBFAF6",
    "sleeveHex": "#C3A5CB",
    "sleeveShade": "#C3A0C7",
    "sleeveHi": "#C4A6CC",
    "botHex": "#8C8B90",
    "botShade": "#96739B",
    "botHi": "#BD9BBE",
    "shoeHex": "#F7CAAC",
    "shoeShade": "#6C5D66",
    "shoeHi": "#F8CDB4",
    "legYs": [
      364,
      380,
      396,
      412,
      428,
      444,
      460,
      476
    ],
    "legOL": [
      90.6,
      90.6,
      89.4,
      87.9,
      87.8,
      87.5,
      87.5,
      89
    ],
    "legOR": [
      206.6,
      206.6,
      208.1,
      210.9,
      212.2,
      212.0,
      212.2,
      213
    ],
    "legIL": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "legIR": [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ],
    "slPtsL": [
      [
        77,
        286
      ],
      [
        74,
        300
      ],
      [
        71,
        314
      ],
      [
        75,
        328
      ],
      [
        64,
        342
      ],
      [
        66,
        356
      ],
      [
        55,
        370
      ],
      [
        52,
        384
      ],
      [
        55,
        398
      ],
      [
        55,
        412
      ]
    ],
    "slPtsR": [
      [
        222,
        286
      ],
      [
        225,
        300
      ],
      [
        228,
        314
      ],
      [
        231,
        328
      ],
      [
        236,
        342
      ],
      [
        240,
        356
      ],
      [
        245,
        370
      ],
      [
        247,
        384
      ],
      [
        243,
        398
      ],
      [
        246,
        412
      ]
    ]
  }
};
