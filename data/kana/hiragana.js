window.KANA_HIRAGANA = {
  script: "hiragana",
  label: "Hiragana (ひらがな)",
  stages: [
    {
      id: "h-vokal",
      stage: 1,
      title: "Vokal Dasar",
      chars: [
        { kana: "あ", romaji: "A", strokes: 3, note: "Bunyi 'a' terbuka seperti 'apa'." },
        { kana: "い", romaji: "I", strokes: 2, note: "Bunyi 'i' pendek seperti 'ini'." },
        { kana: "う", romaji: "U", strokes: 2, note: "Bunyi 'u' bibir rileks (tidak terlalu monyong)." },
        { kana: "え", romaji: "E", strokes: 2, note: "Bunyi 'e' jelas seperti 'ekor'." },
        { kana: "お", romaji: "O", strokes: 3, note: "Bunyi 'o' bulat seperti 'obat'." }
      ],
      words: [
        { w: "あお", r: "ao", m: "biru" },
        { w: "いえ", r: "ie", m: "rumah" },
        { w: "うえ", r: "ue", m: "atas" },
        { w: "あう", r: "au", m: "bertemu" }
      ]
    },
    {
      id: "h-k",
      stage: 2,
      title: "Baris K",
      chars: [
        { kana: "か", romaji: "KA", strokes: 3, note: "Perhatikan urutan guratan dari kiri ke kanan." },
        { kana: "き", romaji: "KI", strokes: 4, note: "Dua garis horizontal, miring, lalu lengkung bawah." },
        { kana: "く", romaji: "KU", strokes: 1, note: "Satu guratan berbentuk sudut '<'." },
        { kana: "け", romaji: "KE", strokes: 3, note: "Garis vertikal kiri dulu, baru kanan." },
        { kana: "こ", romaji: "KO", strokes: 2, note: "Dua garis horizontal atas dan bawah." }
      ],
      words: [
        { w: "かお", r: "kao", m: "wajah" },
        { w: "ここ", r: "koko", m: "di sini" },
        { w: "えき", r: "eki", m: "stasiun" },
        { w: "あき", r: "aki", m: "musim gugur" },
        { w: "いけ", r: "ike", m: "kolam" }
      ]
    },
    {
      id: "h-s",
      stage: 3,
      title: "Baris S",
      chars: [
        { kana: "さ", romaji: "SA", strokes: 3, note: "Mirip き tapi hanya punya 1 garis horizontal." },
        { kana: "し", romaji: "SHI", strokes: 1, note: "Dibaca 'shi' (bukan 'si')." },
        { kana: "す", romaji: "SU", strokes: 2, note: "Ada simpul kecil di tengah sebelum turun." },
        { kana: "せ", romaji: "SE", strokes: 3, note: "Garis horizontal dulu, kanan, lalu kiri." },
        { kana: "そ", romaji: "SO", strokes: 1, note: "Satu guratan mengalir dari atas ke bawah." }
      ],
      words: [
        { w: "すし", r: "sushi", m: "sushi" },
        { w: "かさ", r: "kasa", m: "payung" },
        { w: "あさ", r: "asa", m: "pagi" },
        { w: "そこ", r: "soko", m: "di situ" },
        { w: "おかし", r: "okashi", m: "camilan" }
      ]
    },
    {
      id: "h-t",
      stage: 4,
      title: "Baris T",
      chars: [
        { kana: "た", romaji: "TA", strokes: 4, note: "Sebelah kiri + (plus), kanan mirip こ." },
        { kana: "ち", romaji: "CHI", strokes: 2, note: "Dibaca 'chi' (bukan 'ti')." },
        { kana: "つ", romaji: "TSU", strokes: 1, note: "Dibaca 'tsu' (bukan 'tu')." },
        { kana: "て", romaji: "TE", strokes: 1, note: "Satu guratan melengkung ke bawah." },
        { kana: "と", romaji: "TO", strokes: 2, note: "Garis pendek dulu, lalu lengkung seperti 'C'." }
      ],
      words: [
        { w: "くつ", r: "kutsu", m: "sepatu" },
        { w: "くち", r: "kuchi", m: "mulut" },
        { w: "て", r: "te", m: "tangan" },
        { w: "あした", r: "ashita", m: "besok" },
        { w: "つき", r: "tsuki", m: "bulan" }
      ]
    },
    {
      id: "h-n",
      stage: 5,
      title: "Baris N",
      chars: [
        { kana: "な", romaji: "NA", strokes: 4, note: "Buat simpul lengkung searah jarum jam." },
        { kana: "に", romaji: "NI", strokes: 3, note: "Garis kiri vertikal, kanan mirip こ." },
        { kana: "ぬ", romaji: "NU", strokes: 2, note: "Ada simpul kecil di ujung bawah." },
        { kana: "ね", romaji: "NE", strokes: 2, note: "Mirip ぬ tapi dimulai garis vertikal kiri." },
        { kana: "の", romaji: "NO", strokes: 1, note: "Satu guratan melingkar." }
      ],
      words: [
        { w: "ねこ", r: "neko", m: "kucing" },
        { w: "いぬ", r: "inu", m: "anjing" },
        { w: "なつ", r: "natsu", m: "musim panas" },
        { w: "にく", r: "niku", m: "daging" },
        { w: "かね", r: "kane", m: "uang" }
      ]
    },
    {
      id: "h-h",
      stage: 6,
      title: "Baris H",
      chars: [
        { kana: "は", romaji: "HA", strokes: 3, note: "Sebagai partikel dibaca 'wa'." },
        { kana: "ひ", romaji: "HI", strokes: 1, note: "Satu guratan seperti senyum lebar." },
        { kana: "ふ", romaji: "FU", strokes: 4, note: "Dibaca 'fu' dengan tiupan lembut." },
        { kana: "へ", romaji: "HE", strokes: 1, note: "Sebagai partikel dibaca 'e'." },
        { kana: "ほ", romaji: "HO", strokes: 4, note: "Mirip は tapi punya 2 garis horizontal di kanan." }
      ],
      words: [
        { w: "はな", r: "hana", m: "bunga / hidung" },
        { w: "ひと", r: "hito", m: "orang" },
        { w: "ふね", r: "fune", m: "kapal" },
        { w: "ほし", r: "hoshi", m: "bintang" },
        { w: "はし", r: "hashi", m: "sumpit / jembatan" }
      ]
    },
    {
      id: "h-m",
      stage: 7,
      title: "Baris M",
      chars: [
        { kana: "ま", romaji: "MA", strokes: 3, note: "Dua garis horizontal dulu, baru vertikal bersimpul." },
        { kana: "み", romaji: "MI", strokes: 2, note: "Mirip angka '21' yang disambung." },
        { kana: "む", romaji: "MU", strokes: 3, note: "Ada titik kecil di sebelah kanan atas." },
        { kana: "め", romaji: "ME", strokes: 2, note: "Mirip ぬ tanpa simpul di ujung." },
        { kana: "も", romaji: "MO", strokes: 3, note: "Garis lengkung vertikal dulu, baru 2 garis horizontal." }
      ],
      words: [
        { w: "あめ", r: "ame", m: "hujan / permen" },
        { w: "うみ", r: "umi", m: "laut" },
        { w: "みみ", r: "mimi", m: "telinga" },
        { w: "め", r: "me", m: "mata" },
        { w: "もも", r: "momo", m: "buah persik" }
      ]
    },
    {
      id: "h-y",
      stage: 8,
      title: "Baris Y",
      chars: [
        { kana: "や", romaji: "YA", strokes: 3, note: "Hanya 3 huruf di baris Y: ya, yu, yo." },
        { kana: "ゆ", romaji: "YU", strokes: 2, note: "Lengkung seperti ikan lalu garis vertikal." },
        { kana: "よ", romaji: "YO", strokes: 2, note: "Garis pendek kanan dulu, lalu vertikal bersimpul." }
      ],
      words: [
        { w: "やま", r: "yama", m: "gunung" },
        { w: "ゆき", r: "yuki", m: "salju" },
        { w: "ゆめ", r: "yume", m: "mimpi" },
        { w: "やすみ", r: "yasumi", m: "istirahat / libur" }
      ]
    },
    {
      id: "h-r",
      stage: 9,
      title: "Baris R",
      chars: [
        { kana: "ら", romaji: "RA", strokes: 2, note: "Titik atas lalu lengkung bawah." },
        { kana: "り", romaji: "RI", strokes: 2, note: "Dua garis vertikal, kanan lebih panjang." },
        { kana: "る", romaji: "RU", strokes: 1, note: "Ujung bawah membentuk simpul (beda dengan ろ)." },
        { kana: "れ", romaji: "RE", strokes: 2, note: "Garis kiri lurus lalu kanan naik-turun." },
        { kana: "ろ", romaji: "RO", strokes: 1, note: "Ujung bawah terbuka tanpa simpul." }
      ],
      words: [
        { w: "そら", r: "sora", m: "langit" },
        { w: "よる", r: "yoru", m: "malam" },
        { w: "とり", r: "tori", m: "burung" },
        { w: "くろ", r: "kuro", m: "hitam" },
        { w: "しろ", r: "shiro", m: "putih" }
      ]
    },
    {
      id: "h-wn",
      stage: 10,
      title: "Baris W & N",
      chars: [
        { kana: "わ", romaji: "WA", strokes: 2, note: "Mirip れ tapi ujung kanan melengkung ke dalam." },
        { kana: "を", romaji: "WO", strokes: 3, note: "Dipakai sebagai partikel objek, sering dibaca 'o'." },
        { kana: "ん", romaji: "N", strokes: 1, note: "Satu-satunya huruf konsonan mati di akhir suku kata." }
      ],
      words: [
        { w: "かわ", r: "kawa", m: "sungai" },
        { w: "にほん", r: "nihon", m: "Jepang" },
        { w: "ほん", r: "hon", m: "buku" },
        { w: "せんせい", r: "sensei", m: "guru" }
      ]
    },
    {
      id: "h-dakuten",
      stage: 11,
      title: "Dakuten (Tenten ゛)",
      chars: [
        { kana: "が", romaji: "GA", strokes: 5, note: "か + tenten (゛)." },
        { kana: "ぎ", romaji: "GI", strokes: 6, note: "き + tenten (゛)." },
        { kana: "ぐ", romaji: "GU", strokes: 3, note: "く + tenten (゛)." },
        { kana: "げ", romaji: "GE", strokes: 5, note: "け + tenten (゛)." },
        { kana: "ご", romaji: "GO", strokes: 4, note: "こ + tenten (゛)." },
        { kana: "ざ", romaji: "ZA", strokes: 5, note: "さ + tenten (゛)." },
        { kana: "じ", romaji: "JI", strokes: 3, note: "し + tenten (゛), dibaca 'ji'." },
        { kana: "ず", romaji: "ZU", strokes: 4, note: "す + tenten (゛)." },
        { kana: "ぜ", romaji: "ZE", strokes: 5, note: "せ + tenten (゛)." },
        { kana: "ぞ", romaji: "ZO", strokes: 3, note: "そ + tenten (゛)." },
        { kana: "だ", romaji: "DA", strokes: 6, note: "た + tenten (゛)." },
        { kana: "ぢ", romaji: "JI", strokes: 4, note: "ち + tenten (゛), jarang dipakai." },
        { kana: "づ", romaji: "ZU", strokes: 3, note: "つ + tenten (゛), jarang dipakai." },
        { kana: "で", romaji: "DE", strokes: 3, note: "て + tenten (゛)." },
        { kana: "ど", romaji: "DO", strokes: 4, note: "と + tenten (゛)." },
        { kana: "ば", romaji: "BA", strokes: 5, note: "は + tenten (゛)." },
        { kana: "び", romaji: "BI", strokes: 3, note: "ひ + tenten (゛)." },
        { kana: "ぶ", romaji: "BU", strokes: 6, note: "ふ + tenten (゛)." },
        { kana: "べ", romaji: "BE", strokes: 3, note: "へ + tenten (゛)." },
        { kana: "ぼ", romaji: "BO", strokes: 6, note: "ほ + tenten (゛)." }
      ],
      words: [
        { w: "がくせい", r: "gakusei", m: "pelajar" },
        { w: "みず", r: "mizu", m: "air" },
        { w: "かぜ", r: "kaze", m: "angin" },
        { w: "でんわ", r: "denwa", m: "telepon" },
        { w: "かばん", r: "kaban", m: "tas" }
      ]
    },
    {
      id: "h-handakuten",
      stage: 12,
      title: "Handakuten (Maru ゜)",
      chars: [
        { kana: "ぱ", romaji: "PA", strokes: 4, note: "は + maru (゜)." },
        { kana: "ぴ", romaji: "PI", strokes: 2, note: "ひ + maru (゜)." },
        { kana: "ぷ", romaji: "PU", strokes: 5, note: "ふ + maru (゜)." },
        { kana: "ぺ", romaji: "PE", strokes: 2, note: "へ + maru (゜)." },
        { kana: "ぽ", romaji: "PO", strokes: 5, note: "ほ + maru (゜)." }
      ],
      words: [
        { w: "さんぽ", r: "sanpo", m: "jalan-jalan" },
        { w: "えんぴつ", r: "enpitsu", m: "pensil" },
        { w: "てんぷら", r: "tenpura", m: "tempura" },
        { w: "ぱん", r: "pan", m: "roti (biasanya katakana)" }
      ]
    },
    {
      id: "h-youon",
      stage: 13,
      title: "Yōon (Bunyi Gabung)",
      chars: [
        { kana: "きゃ", romaji: "KYA", strokes: 7, note: "き + や kecil." },
        { kana: "きゅ", romaji: "KYU", strokes: 6, note: "き + ゆ kecil." },
        { kana: "きょ", romaji: "KYO", strokes: 6, note: "き + よ kecil." },
        { kana: "しゃ", romaji: "SHA", strokes: 4, note: "し + や kecil." },
        { kana: "しゅ", romaji: "SHU", strokes: 3, note: "し + ゆ kecil." },
        { kana: "しょ", romaji: "SHO", strokes: 3, note: "し + よ kecil." },
        { kana: "ちゃ", romaji: "CHA", strokes: 5, note: "ち + や kecil." },
        { kana: "ちゅ", romaji: "CHU", strokes: 4, note: "ち + ゆ kecil." },
        { kana: "ちょ", romaji: "CHO", strokes: 4, note: "ち + よ kecil." },
        { kana: "にゃ", romaji: "NYA", strokes: 6, note: "に + や kecil." },
        { kana: "にゅ", romaji: "NYU", strokes: 5, note: "に + ゆ kecil." },
        { kana: "にょ", romaji: "NYO", strokes: 5, note: "に + よ kecil." },
        { kana: "ひゃ", romaji: "HYA", strokes: 4, note: "ひ + や kecil." },
        { kana: "ひゅ", romaji: "HYU", strokes: 3, note: "ひ + ゆ kecil." },
        { kana: "ひょ", romaji: "HYO", strokes: 3, note: "ひ + よ kecil." },
        { kana: "みゃ", romaji: "MYA", strokes: 5, note: "み + や kecil." },
        { kana: "みゅ", romaji: "MYU", strokes: 4, note: "み + ゆ kecil." },
        { kana: "みょ", romaji: "MYO", strokes: 4, note: "み + よ kecil." },
        { kana: "りゃ", romaji: "RYA", strokes: 5, note: "り + や kecil." },
        { kana: "りゅ", romaji: "RYU", strokes: 4, note: "り + ゆ kecil." },
        { kana: "りょ", romaji: "RYO", strokes: 4, note: "り + よ kecil." },
        { kana: "じゃ", romaji: "JA", strokes: 6, note: "じ + や kecil." },
        { kana: "じゅ", romaji: "JU", strokes: 5, note: "じ + ゆ kecil." },
        { kana: "じょ", romaji: "JO", strokes: 5, note: "じ + よ kecil." }
      ],
      words: [
        { w: "おちゃ", r: "ocha", m: "teh Jepang" },
        { w: "きょう", r: "kyō", m: "hari ini" },
        { w: "しゃしん", r: "shashin", m: "foto" },
        { w: "りょこう", r: "ryokō", m: "wisata / perjalanan" },
        { w: "しゅみ", r: "shumi", m: "hobi" }
      ]
    },
    {
      id: "h-sokuon",
      stage: 14,
      title: "Pola Khusus (っ Kecil & Vokal Panjang)",
      chars: [
        { kana: "っ", romaji: "DOUBLE", strokes: 1, note: "Menahan 1 ketukan konsonan berikutnya (contoh: きって = kitte)." },
        { kana: "う", romaji: "OU / UU", strokes: 2, note: "Sering memperpanjang bunyi 'o' atau 'u' (contoh: がっこう = gakkō)." },
        { kana: "い", romaji: "EI / II", strokes: 2, note: "Sering memperpanjang bunyi 'e' atau 'i' (contoh: せんせい = sensei)." }
      ],
      words: [
        { w: "がっこう", r: "gakkō", m: "sekolah" },
        { w: "きって", r: "kitte", m: "prangko" },
        { w: "ざっし", r: "zasshi", m: "majalah" },
        { w: "きっぷ", r: "kippu", m: "tiket" },
        { w: "にっき", r: "nikki", m: "buku harian" }
      ]
    }
  ]
};
