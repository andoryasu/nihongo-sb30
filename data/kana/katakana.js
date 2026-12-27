window.KANA_KATAKANA = {
  script: "katakana",
  label: "Katakana (カタカナ)",
  stages: [
    {
      id: "k-vokal",
      stage: 1,
      title: "Vokal Dasar",
      chars: [
        { kana: "ア", romaji: "A", strokes: 2, note: "Guratan Katakana lebih tegas dan bersudut." },
        { kana: "イ", romaji: "I", strokes: 2, note: "Garis miring atas lalu lurus ke bawah." },
        { kana: "ウ", romaji: "U", strokes: 3, note: "Mirip bentuk atap rumah." },
        { kana: "エ", romaji: "E", strokes: 3, note: "Mirip huruf kapital 'I' lebar." },
        { kana: "オ", romaji: "O", strokes: 3, note: "Tarik horizontal dulu, vertikal, baru miring kiri." }
      ],
      words: [
        { w: "アイ", r: "ai", m: "cinta (kata serapan: eye/mata)" },
        { w: "エア", r: "ea", m: "udara (air)" },
        { w: "アオ", r: "ao", m: "biru" }
      ]
    },
    {
      id: "k-k",
      stage: 2,
      title: "Baris K",
      chars: [
        { kana: "カ", romaji: "KA", strokes: 2, note: "Mirip か tapi lebih kaku & tanpa titik." },
        { kana: "キ", romaji: "KI", strokes: 3, note: "Dua garis horizontal lalu garis miring panjang." },
        { kana: "ク", romaji: "KU", strokes: 2, note: "Garis miring pendek lalu lengkung sudut." },
        { kana: "ケ", romaji: "KE", strokes: 3, note: "Garis miring kiri, horizontal, lalu turun." },
        { kana: "コ", romaji: "KO", strokes: 2, note: "Seperti kotak terbuka di sebelah kiri." }
      ],
      words: [
        { w: "エコ", r: "eko", m: "ramah lingkungan (eco)" },
        { w: "キク", r: "kiku", m: "bunga krisan" },
        { w: "カカオ", r: "kakao", m: "kakao / cokelat" }
      ]
    },
    {
      id: "k-s",
      stage: 3,
      title: "Baris S",
      chars: [
        { kana: "サ", romaji: "SA", strokes: 3, note: "Dua garis vertikal tidak sejajar, kanan lebih panjang." },
        { kana: "シ", romaji: "SHI", strokes: 3, note: "Hati-hati beda dengan ツ! Dua titik シ mengarah ke bawah/datar." },
        { kana: "ス", romaji: "SU", strokes: 2, note: "Tarik sudut kanan atas ke bawah, lalu cabang kanan." },
        { kana: "セ", romaji: "SE", strokes: 2, note: "Mirip せ tapi lebih tajam." },
        { kana: "ソ", romaji: "SO", strokes: 2, note: "Hati-hati beda dengan ン! Garis ソ turun dari atas." }
      ],
      words: [
        { w: "アイス", r: "aisu", m: "es (ice)" },
        { w: "ケース", r: "kēsu", m: "kotak / wadah (case)" },
        { w: "サイズ", r: "saizu", m: "ukuran (size)" }
      ]
    },
    {
      id: "k-t",
      stage: 4,
      title: "Baris T",
      chars: [
        { kana: "タ", romaji: "TA", strokes: 3, note: "Seperti ク ditambah satu garis pendek di dalam." },
        { kana: "チ", romaji: "CHI", strokes: 3, note: "Dibaca 'chi' (bukan 'ti')." },
        { kana: "ツ", romaji: "TSU", strokes: 3, note: "Dua titik di atas ditulis dari kiri ke kanan (beda arah dengan シ)." },
        { kana: "テ", romaji: "TE", strokes: 3, note: "Dua garis horizontal di atas lalu miring ke bawah." },
        { kana: "ト", romaji: "TO", strokes: 2, note: "Garis lurus dulu, baru cabang miring kanan." }
      ],
      words: [
        { w: "テスト", r: "tesuto", m: "ujian (test)" },
        { w: "タッチ", r: "tacchi", m: "sentuh (touch)" },
        { w: "コート", r: "kōto", m: "mantel / lapangan (coat/court)" }
      ]
    },
    {
      id: "k-n",
      stage: 5,
      title: "Baris N",
      chars: [
        { kana: "ナ", romaji: "NA", strokes: 2, note: "Satu garis horizontal + satu garis miring." },
        { kana: "ニ", romaji: "NI", strokes: 2, note: "Dua garis horizontal, bawah lebih panjang." },
        { kana: "ヌ", romaji: "NU", strokes: 2, note: "Mirip フ ditambah garis menyilang." },
        { kana: "ネ", romaji: "NE", strokes: 4, note: "Ada titik di atas lalu bentuk seperti フ dan garis bawah." },
        { kana: "ノ", romaji: "NO", strokes: 1, note: "Satu garis miring dari kanan atas ke kiri bawah." }
      ],
      words: [
        { w: "ノート", r: "nōto", m: "buku catatan (note)" },
        { w: "テニス", r: "tenisu", m: "tenis (tennis)" },
        { w: "カヌー", r: "kanū", m: "kano (canoe)" }
      ]
    },
    {
      id: "k-h",
      stage: 6,
      title: "Baris H",
      chars: [
        { kana: "ハ", romaji: "HA", strokes: 2, note: "Dua garis miring terbuka ke luar." },
        { kana: "ヒ", romaji: "HI", strokes: 2, note: "Garis pendek dulu, lalu sudut 'L'." },
        { kana: "フ", romaji: "FU", strokes: 1, note: "Satu guratan mirip angka '7'." },
        { kana: "ヘ", romaji: "HE", strokes: 1, note: "Bentuknya hampir sama dengan Hiragana へ." },
        { kana: "ホ", romaji: "HO", strokes: 4, note: "Seperti kayu 木 dengan titik di kanan-kiri bawah." }
      ],
      words: [
        { w: "コーヒー", r: "kōhī", m: "kopi (coffee)" },
        { w: "ソファ", r: "sofa", m: "sofa" },
        { w: "ナイフ", r: "naifu", m: "pisau (knife)" }
      ]
    },
    {
      id: "k-m",
      stage: 7,
      title: "Baris M",
      chars: [
        { kana: "マ", romaji: "MA", strokes: 2, note: "Satu guratan menyudut lalu titik pendek." },
        { kana: "ミ", romaji: "MI", strokes: 3, note: "Tiga garis sejajar miring ke bawah." },
        { kana: "ム", romaji: "MU", strokes: 2, note: "Seperti segitiga terbuka dengan titik di kanan." },
        { kana: "メ", romaji: "ME", strokes: 2, note: "Garis panjang miring lalu silang pendek." },
        { kana: "モ", romaji: "MO", strokes: 3, note: "Dua garis horizontal dulu baru siku 'L'." }
      ],
      words: [
        { w: "メモ", r: "memo", m: "catatan (memo)" },
        { w: "トマト", r: "tomato", m: "tomat (tomato)" },
        { w: "スキー", r: "sukī", m: "ski" }
      ]
    },
    {
      id: "k-y",
      stage: 8,
      title: "Baris Y",
      chars: [
        { kana: "ヤ", romaji: "YA", strokes: 2, note: "Mirip や tapi lebih bersudut tajam." },
        { kana: "ユ", romaji: "YU", strokes: 2, note: "Garis siku atas lalu garis alas panjang." },
        { kana: "ヨ", romaji: "YO", strokes: 3, note: "Seperti huruf 'E' terbalik." }
      ],
      words: [
        { w: "タイヤ", r: "taiya", m: "ban (tire)" },
        { w: "ヨット", r: "yotto", m: "kapal layar (yacht)" },
        { w: "キー", r: "kī", m: "kunci / tombol (key)" }
      ]
    },
    {
      id: "k-r",
      stage: 9,
      title: "Baris R",
      chars: [
        { kana: "ラ", romaji: "RA", strokes: 2, note: "Garis datar atas lalu sudut bawah." },
        { kana: "リ", romaji: "RI", strokes: 2, note: "Mirip り tapi garisnya lebih tegas." },
        { kana: "ル", romaji: "RU", strokes: 2, note: "Dua garis terpisah ke kiri dan kanan bawah." },
        { kana: "レ", romaji: "RE", strokes: 1, note: "Satu guratan mirip tanda centang tajam." },
        { kana: "ロ", romaji: "RO", strokes: 3, note: "Berbentuk kotak rapi (mirip kanji 口)." }
      ],
      words: [
        { w: "カメラ", r: "kamera", m: "kamera (camera)" },
        { w: "ホテル", r: "hoteru", m: "hotel" },
        { w: "ルール", r: "rūru", m: "aturan (rule)" }
      ]
    },
    {
      id: "k-wn",
      stage: 10,
      title: "Baris W & N",
      chars: [
        { kana: "ワ", romaji: "WA", strokes: 2, note: "Mirip ウ tanpa titik di atas." },
        { kana: "ヲ", romaji: "WO", strokes: 3, note: "Jarang dipakai dalam kata serapan modern." },
        { kana: "ン", romaji: "N", strokes: 2, note: "Beda dengan ソ! Tarikan ン naik dari kiri bawah ke kanan atas." }
      ],
      words: [
        { w: "ワイン", r: "wain", m: "anggur (wine)" },
        { w: "ラーメン", r: "rāmen", m: "ramen" },
        { w: "エアコン", r: "eakon", m: "AC (air conditioner)" }
      ]
    },
    {
      id: "k-dakuten",
      stage: 11,
      title: "Dakuten & Handakuten",
      chars: [
        { kana: "ガ", romaji: "GA", strokes: 4, note: "カ + tenten (゛)." },
        { kana: "ギ", romaji: "GI", strokes: 5, note: "キ + tenten (゛)." },
        { kana: "グ", romaji: "GU", strokes: 4, note: "ク + tenten (゛)." },
        { kana: "ゲ", romaji: "GE", strokes: 5, note: "ケ + tenten (゛)." },
        { kana: "ゴ", romaji: "GO", strokes: 4, note: "コ + tenten (゛)." },
        { kana: "ザ", romaji: "ZA", strokes: 5, note: "サ + tenten (゛)." },
        { kana: "ジ", romaji: "JI", strokes: 5, note: "シ + tenten (゛)." },
        { kana: "ズ", romaji: "ZU", strokes: 4, note: "ス + tenten (゛)." },
        { kana: "ゼ", romaji: "ZE", strokes: 4, note: "セ + tenten (゛)." },
        { kana: "ゾ", romaji: "ZO", strokes: 4, note: "ソ + tenten (゛)." },
        { kana: "ダ", romaji: "DA", strokes: 5, note: "タ + tenten (゛)." },
        { kana: "デ", romaji: "DE", strokes: 5, note: "テ + tenten (゛)." },
        { kana: "ド", romaji: "DO", strokes: 4, note: "ト + tenten (゛)." },
        { kana: "バ", romaji: "BA", strokes: 4, note: "ハ + tenten (゛)." },
        { kana: "ビ", romaji: "BI", strokes: 4, note: "ヒ + tenten (゛)." },
        { kana: "ブ", romaji: "BU", strokes: 3, note: "フ + tenten (゛)." },
        { kana: "ベ", romaji: "BE", strokes: 3, note: "ヘ + tenten (゛)." },
        { kana: "ボ", romaji: "BO", strokes: 6, note: "ホ + tenten (゛)." },
        { kana: "パ", romaji: "PA", strokes: 3, note: "ハ + maru (゜)." },
        { kana: "ピ", romaji: "PI", strokes: 3, note: "ヒ + maru (゜)." },
        { kana: "プ", romaji: "PU", strokes: 2, note: "フ + maru (゜)." },
        { kana: "ペ", romaji: "PE", strokes: 2, note: "ヘ + maru (゜)." },
        { kana: "ポ", romaji: "PO", strokes: 5, note: "ホ + maru (゜)." }
      ],
      words: [
        { w: "バス", r: "basu", m: "bus" },
        { w: "ペン", r: "pen", m: "pulpen (pen)" },
        { w: "ゲーム", r: "gēmu", m: "permainan (game)" },
        { w: "ドア", r: "doa", m: "pintu (door)" },
        { w: "パン", r: "pan", m: "roti" }
      ]
    },
    {
      id: "k-youon",
      stage: 12,
      title: "Yōon & Tanda Panjang (ー)",
      chars: [
        { kana: "ー", romaji: "LONG", strokes: 1, note: "Tanda vokal panjang khas Katakana (contoh: コーヒー = kōhī)." },
        { kana: "キャ", romaji: "KYA", strokes: 5, note: "キ + ヤ kecil." },
        { kana: "キュ", romaji: "KYU", strokes: 5, note: "キ + ユ kecil." },
        { kana: "キョ", romaji: "KYO", strokes: 6, note: "キ + ヨ kecil." },
        { kana: "シャ", romaji: "SHA", strokes: 5, note: "シ + ヤ kecil." },
        { kana: "シュ", romaji: "SHU", strokes: 5, note: "シ + ユ kecil." },
        { kana: "ショ", romaji: "SHO", strokes: 6, note: "シ + ヨ kecil." },
        { kana: "チャ", romaji: "CHA", strokes: 5, note: "チ + ヤ kecil." },
        { kana: "チュ", romaji: "CHU", strokes: 5, note: "チ + ユ kecil." },
        { kana: "チョ", romaji: "CHO", strokes: 6, note: "チ + ヨ kecil." },
        { kana: "ジャ", romaji: "JA", strokes: 7, note: "ジ + ヤ kecil." },
        { kana: "ジュ", romaji: "JU", strokes: 7, note: "ジ + ユ kecil." },
        { kana: "ジョ", romaji: "JO", strokes: 8, note: "ジ + ヨ kecil." }
      ],
      words: [
        { w: "シャツ", r: "shatsu", m: "kemeja (shirt)" },
        { w: "ジュース", r: "jūsu", m: "jus (juice)" },
        { w: "シャワー", r: "shawā", m: "shower" },
        { w: "チョコレート", r: "chokorēto", m: "cokelat (chocolate)" },
        { w: "スケジュール", r: "sukejūru", m: "jadwal (schedule)" }
      ]
    }
  ]
};
