window.DATA_BAB = {
  bab: 4,
  judul: 'Waktu, Hari & Aktivitas',
  subjudul: 'Gaya JFT-Basic A2 · Minna no Nihongo I',
  storageKey: 'jft_bab4_state_v1',
  soal: [
    {
      s: 'Bagian 1: Dialog Situasi Harian',
      t: 'Menanyakan jam sekarang',
      i: 'Anda sedang berada di lobi kantor dan seseorang bertanya pukul berapa sekarang. Anda menjawab sekarang pukul 10.15 pagi.',
      j: 'A: すみません。今（いま） （ ） ですか。\nB: 午前（ごぜん） 10時（じゅうじ） 15分（じゅうごふん） です。',
      o: ['何曜日（なんようび）', '何番（なんばん）', '何時（なんじ）', '何階（なんがい）'],
      k: 2,
      e: [
        'Salah: 何曜日（なんようび） menanyakan hari, bukan jam.',
        'Salah: 何番（なんばん） menanyakan nomor (misalnya nomor telepon).',
        'Benar: 何時（なんじ） digunakan untuk menanyakan pukul berapa sesuai jawaban 午前10時15分.',
        'Salah: 何階（なんがい） menanyakan lantai berapa (materi Bab 3).'
      ]
    },
    {
      s: 'Bagian 1: Dialog Situasi Harian',
      t: 'Cara baca jam 4 dan 10 menit',
      i: 'Rekan kerja Anda bertanya pukul berapa sekarang. Jam dinding di kantor menunjukkan pukul 16.10 (pukul 4 lewat 10 menit sore). Pilih cara baca waktu yang paling tepat.',
      j: 'A: すみません。今（いま） 何時（なんじ） ですか。\nB: 午後（ごご） （ ） です。',
      o: ['よじ じゅっぷん', 'よんじ じゅっぷん', 'よじ じゅうふん', 'しじ じゅっぷん'],
      k: 0,
      e: [
        'Benar: Pukul 4 dibaca よじ dan 10 menit dibaca じゅっぷん (sesuai aturan bunyi khusus ～じ/～ふん Bab 4).',
        'Salah: Pukul 4 tidak dibaca よんじ.',
        'Salah: 10 menit tidak dibaca じゅうふん.',
        'Salah: Pukul 4 tidak dibaca しじ.'
      ]
    },
    {
      s: 'Bagian 1: Dialog Situasi Harian',
      t: 'Kalimat tanya-jawab lampau negatif',
      i: 'Teman Anda bertanya apakah kemarin Anda belajar bahasa Jepang. Anda menjawab bahwa kemarin Anda tidak belajar.',
      j: 'A: 昨日（きのう） 勉強（べんきょう） しましたか。\nB: いいえ、（ ）。',
      o: ['勉強（べんきょう） しません', '勉強（べんきょう） しませんでした', '勉強（べんきょう） しました', '勉強（べんきょう） します'],
      k: 1,
      e: [
        'Salah: Bentuk non-lampau negatif (～ません), tidak sesuai dengan keterangan waktu 昨日（きのう）.',
        'Benar: Jawaban negatif untuk pertanyaan lampau 勉強しましたか adalah いいえ、勉強しませんでした。',
        'Salah: Bentuk positif lampau, bertentangan dengan いいえ.',
        'Salah: Bentuk positif non-lampau, tidak sesuai dengan いいえ dan 昨日.'
      ]
    },
    {
      s: 'Bagian 1: Dialog Situasi Harian',
      t: 'Menanyakan hari libur',
      i: 'Anda ingin mengetahui hari libur kantor pos. Petugas menjawab bahwa kantor pos tutup pada hari Sabtu dan Minggu.',
      j: 'A: すみません。郵便局（ゆうびんきょく） の 休（やす）み は （ ） ですか。\nB: 土曜日（どようび） と 日曜日（にちようび） です。',
      o: ['何時（なんじ）', '何番（なんばん）', '何階（なんがい）', '何曜日（なんようび）'],
      k: 3,
      e: [
        'Salah: 何時（なんじ） menanyakan jam.',
        'Salah: 何番（なんばん） menanyakan nomor.',
        'Salah: 何階（なんがい） menanyakan lantai.',
        'Benar: 何曜日（なんようび） menanyakan hari, sesuai jawaban 土曜日と日曜日です.'
      ]
    },
    {
      s: 'Bagian 1: Dialog Situasi Harian',
      t: 'Ungkapan simpati Bab 4',
      i: 'Rekan kerja Anda bercerita bahwa setiap hari ia bekerja sampai pukul 10 malam. Anda menanggapi dengan rasa simpati yang alami.',
      j: 'A: 毎日（まいにち） 夜（よる） 10時（じゅうじ） まで 働（はたら）きます。\nB: （ ）。',
      o: ['いらっしゃいませ', 'いいえ、違（ちが）います', '大変（たいへん） ですね', 'こちらこそ どうぞ よろしく お願（ねが）いします'],
      k: 2,
      e: [
        'Salah: いらっしゃいませ adalah ucapan selamat datang untuk pelanggan di toko (Bab 3).',
        'Salah: いいえ、違います adalah penyangkalan untuk kalimat benda (Bab 2).',
        'Benar: 大変（たいへん） ですね adalah ungkapan simpati ("O, berat ya") mendengar lawan bicara bekerja sampai jam 10 malam setiap hari.',
        'Salah: こちらこそ... adalah balasan saat perkenalan diri (Bab 2).'
      ]
    },
    {
      s: 'Bagian 1: Dialog Situasi Harian',
      t: 'Menanyakan nomor telepon',
      i: 'Anda menelepon layanan informasi untuk menanyakan nomor telepon Perpustakaan Midori. Petugas menyebutkan nomornya.',
      j: 'A: すみません。みどり図書館（としょかん） の 電話番号（でんわばんごう） は （ ） ですか。\nB: 03-3418-2950 です。',
      o: ['何番（なんばん）', 'いくら', '何歳（なんさい）', '何時（なんじ）'],
      k: 0,
      e: [
        'Benar: 何番（なんばん） digunakan untuk menanyakan nomor telepon.',
        'Salah: いくら menanyakan harga (Bab 3).',
        'Salah: 何歳（なんさい） menanyakan umur (Bab 1).',
        'Salah: 何時（なんじ） menanyakan jam (Bab 4).'
      ]
    },
    {
      s: 'Bagian 1: Dialog Situasi Harian',
      t: 'Menjawab jam bangun tadi pagi',
      i: 'Rekan Anda bertanya pukul berapa Anda bangun tadi pagi. Anda menjawab bahwa Anda bangun pada pukul 06.30.',
      j: 'A: 今朝（けさ） 何時（なんじ） に 起（お）きましたか。\nB: （ ）。',
      o: ['6時半（ろくじはん） に 起（お）きます', '6時半（ろくじはん） に 起（お）きません', '6時半（ろくじはん） に 寝（ね）ました', '6時半（ろくじはん） に 起（お）きました'],
      k: 3,
      e: [
        'Salah: Menggunakan bentuk non-lampau 起きます untuk kejadian tadi pagi (今朝).',
        'Salah: Bentuk non-lampau negatif, tidak sesuai dengan pertanyaan.',
        'Salah: 寝（ね）ました berarti tidur, berbeda dengan kata kerja yang ditanyakan yaitu 起きます (bangun).',
        'Benar: Menggunakan kata kerja dan bentuk lampau yang tepat: 6時半に起きました.'
      ]
    },
    {
      s: 'Bagian 1: Dialog Situasi Harian',
      t: 'Menanyakan waktu di tempat lawan bicara',
      i: 'Anda sedang menelepon teman yang tinggal di London. Setelah menyebutkan waktu di Jakarta saat ini, Anda bertanya pukul berapa di tempat teman Anda sekarang.',
      j: 'A: 今（いま） ジャカルタ は 午前（ごぜん） 9時（くじ） です。（ ）。\nB: 午前（ごぜん） 2時（にじ） です。',
      o: ['こちらは 何曜日（なんようび） ですか', 'そちらは 今（いま） 何時（なんじ） ですか', 'そちらは いくら ですか', 'あちらは 何階（なんがい） ですか'],
      k: 1,
      e: [
        'Salah: こちら merujuk ke tempat pembicara sendiri dan 何曜日 menanyakan hari.',
        'Benar: そちら merujuk ke tempat lawan bicara (London) dan menanyakan jam saat ini dengan 今何時ですか。',
        'Salah: いくら menanyakan harga, tidak nyambung dengan konteks waktu.',
        'Salah: あちら jauh dari kedua pihak dan 何階 menanyakan lantai.'
      ]
    },
    {
      s: 'Bagian 2: Bunpō & Kotoba Kontekstual',
      t: 'Partikel penanda waktu spesifik (に)',
      i: 'Anda memberi tahu rekan bahwa setiap pagi Anda bangun pada pukul 7 tepat.',
      j: '毎朝（まいあさ） 7時（しちじ） （ ） 起（お）きます。',
      o: ['は', 'に', 'の', 'と'],
      k: 1,
      e: [
        'Salah: は adalah penanda topik, bukan penanda titik waktu dilakukannya aksi.',
        'Benar: Setelah waktu spesifik berangka (7時), wajib memakai partikel に sebelum kata kerja.',
        'Salah: の adalah partikel penghubung antar kata benda.',
        'Salah: と menghubungkan dua kata benda setara ("dan").'
      ]
    },
    {
      s: 'Bagian 2: Bunpō & Kotoba Kontekstual',
      t: 'Partikel から sebagai titik awal',
      i: 'Anda membaca papan jam buka gedung kesenian dan menjelaskan bahwa tempat tersebut buka mulai pukul 10 sampai pukul 5.',
      j: '美術館（びじゅつかん） は 10時（じゅうじ） （ ） 5時（ごじ） まで です。',
      o: ['から', 'まで', 'に', 'と'],
      k: 0,
      e: [
        'Benar: Pasangan dari まで (sampai) untuk menyatakan "dari jam 10 sampai jam 5" adalah から.',
        'Salah: まで sudah digunakan di belakang 5時.',
        'Salah: に tidak dipasangkan dengan まで untuk menyatakan rentang waktu.',
        'Salah: と hanya menyambung kata benda ("dan"), bukan menyatakan rentang.'
      ]
    },
    {
      s: 'Bagian 2: Bunpō & Kotoba Kontekstual',
      t: 'Partikel と penghubung kata benda',
      i: 'Anda memberi tahu teman bahwa hari libur bank adalah hari Sabtu dan Minggu.',
      j: '銀行（ぎんこう） の 休（やす）み は 土曜日（どようび） （ ） 日曜日（にちようび） です。',
      o: ['に', 'か', 'も', 'と'],
      k: 3,
      e: [
        'Salah: に adalah partikel penanda waktu dilakukannya kata kerja, tidak tepat untuk menyambung dua hari libur.',
        'Salah: か berarti "atau" / penanda kalimat tanya.',
        'Salah: も berarti "juga".',
        'Benar: と menyambung dua kata benda secara setara (土曜日と日曜日 = hari Sabtu dan hari Minggu).'
      ]
    },
    {
      s: 'Bagian 2: Bunpō & Kotoba Kontekstual',
      t: 'Waktu relatif dan durasi tanpa partikel に',
      i: 'Anda menjelaskan kepada rekan Anda bahwa kemarin Anda belajar selama 2 jam (perhatikan aturan pemakaian partikel に pada waktu relatif dan durasi).',
      j: '（ ）。',
      o: ['昨日（きのう） に 2時間（にじかん） に 勉強（べんきょう）しました', '昨日（きのう） 2時間（にじかん） に 勉強（べんきょう）しました', '昨日（きのう） 2時間（にじかん） 勉強（べんきょう）しました', '昨日（きのう） に 2時間（にじかん） 勉強（べんきょう）しました'],
      k: 2,
      e: [
        'Salah: Baik 昨日 maupun durasi 2時間 tidak boleh diberi partikel に.',
        'Salah: Durasi 2時間 tidak memakai partikel に.',
        'Benar: Kata waktu relatif (昨日) dan keterangan durasi (2時間) sama-sama tidak dibubuhi partikel に.',
        'Salah: Kata waktu relatif 昨日 tidak memakai partikel に.'
      ]
    },
    {
      s: 'Bagian 2: Bunpō & Kotoba Kontekstual',
      t: 'Kosakata gedung kesenian',
      i: 'Anda sedang berdiri di depan gedung kesenian bersama seorang teman dan menyebutkan nama tempat tersebut.',
      j: 'ここは （ ） です。',
      o: ['美術館（びじゅつかん）', '図書館（としょかん）', '郵便局（ゆうびんきょく）', '銀行（ぎんこう）'],
      k: 0,
      e: [
        'Benar: 美術館（びじゅつかん） berarti gedung kesenian/museum seni.',
        'Salah: 図書館（としょかん） berarti perpustakaan.',
        'Salah: 郵便局（ゆうびんきょく） berarti kantor pos.',
        'Salah: 銀行（ぎんこう） berarti bank.'
      ]
    },
    {
      s: 'Bagian 2: Bunpō & Kotoba Kontekstual',
      t: 'Kosakata selesai/berakhir',
      i: 'Anda menjelaskan kepada rekan baru bahwa waktu istirahat siang berakhir pada pukul 1.',
      j: '昼休（ひるやす）み は 1時（いちじ） に （ ）。',
      o: ['起（お）きます', '寝（ね）ます', '働（はたら）きます', '終（お）わります'],
      k: 3,
      e: [
        'Salah: 起きます berarti bangun.',
        'Salah: 寝ます berarti tidur.',
        'Salah: 働きます berarti bekerja.',
        'Benar: 終わります（おわります） berarti selesai/berakhir, cocok untuk 昼休みは1時に終わります.'
      ]
    },
    {
      s: 'Bagian 3: Pemahaman Teks Praktis Pendek / Dokkai Mini',
      t: 'Dokkai: Jam buka Bank Sakura',
      i: 'Bacalah papan informasi bank berikut:',
      j: '--- さくら銀行（ぎんこう） ---\n月曜日（げつようび）〜金曜日（きんようび）: 午前（ごぜん） 9時（くじ）〜午後（ごご） 3時（さんじ）\n休（やす）み: 土曜日（どようび）、日曜日（にちようび）\n電話番号（でんわばんごう）: 03-3451-8820',
      a: 'Berdasarkan papan informasi bank di atas, kapankah Bank Sakura buka?',
      o: ['Hari Senin sampai Sabtu, pukul 09.00–15.00', 'Hari Senin sampai Jumat, pukul 09.00–15.00', 'Hari Senin sampai Jumat, pukul 10.00–16.00', 'Hari Sabtu dan Minggu, pukul 09.00–15.00'],
      k: 1,
      e: [
        'Salah: Tertulis hari Sabtu libur (休み: 土曜日、日曜日).',
        'Benar: Sesuai teks: 月曜日〜金曜日: 午前9時〜午後3時 (Senin–Jumat, 09.00–15.00).',
        'Salah: Jam buka yang tertulis adalah 09.00–15.00, bukan 10.00–16.00.',
        'Salah: Sabtu dan Minggu adalah hari libur.'
      ]
    },
    {
      s: 'Bagian 3: Pemahaman Teks Praktis Pendek / Dokkai Mini',
      t: 'Dokkai: Jam tidur Sdr. Tanaka',
      i: 'Bacalah jadwal harian Sdr. Tanaka berikut:',
      j: '--- 田中（たなか）さん の 毎日（まいにち） ---\n起（お）きます: 朝（あさ） 6時半（ろくじはん）\n働（はたら）きます: 午前（ごぜん） 9時（くじ）〜午後（ごご） 5時（ごじ）\n昼休（ひるやす）み: 昼（ひる） 12時（じゅうにじ）〜午後（ごご） 1時（いちじ）\n寝（ね）ます: 夜（よる） 11時半（じゅういちじはん）',
      a: 'Berdasarkan jadwal di atas, pukul berapakah Sdr. Tanaka tidur?',
      o: ['Pukul 06.30 pagi', 'Pukul 12.00 siang', 'Pukul 11.30 malam', 'Pukul 05.00 sore'],
      k: 2,
      e: [
        'Salah: 06.30 pagi adalah jam bangun (起きます).',
        'Salah: 12.00 siang adalah awal istirahat siang (昼休み).',
        'Benar: Tertulis 寝ます: 夜11時半 (pukul 11.30 malam).',
        'Salah: 05.00 sore adalah jam selesai bekerja.'
      ]
    },
    {
      s: 'Bagian 3: Pemahaman Teks Praktis Pendek / Dokkai Mini',
      t: 'Dokkai: Info Perpustakaan Midori',
      i: 'Bacalah percakapan singkat berikut:',
      j: 'グプタ: すみません。みどり図書館（としょかん） の 電話番号（でんわばんごう） は 何番（なんばん） ですか。\n受付（うけつけ）: 03-4120-5638 です。\nグプタ: 何時（なんじ） から 何時（なんじ） まで ですか。\n受付（うけつけ）: 午前（ごぜん） 10時（じゅうじ） から 午後（ごご） 6時（ろくじ） まで です。',
      a: 'Berdasarkan percakapan di atas, informasi manakah yang sesuai mengenai Perpustakaan Midori?',
      o: ['Nomor teleponnya 03-4120-5638 dan buka pukul 10.00–18.00', 'Nomor teleponnya 03-4120-5683 dan buka pukul 10.00–18.00', 'Nomor teleponnya 03-4120-5638 dan buka pukul 09.00–18.00', 'Nomor teleponnya 03-4210-5638 dan buka pukul 10.00–17.00'],
      k: 0,
      e: [
        'Benar: Sesuai teks: nomor telepon 03-4120-5638 dan buka 午前10時〜午後6時 (10.00–18.00).',
        'Salah: Dua digit terakhir nomor telepon tertukar (5683).',
        'Salah: Jam buka tertulis mulai 10.00, bukan 09.00.',
        'Salah: Nomor telepon (4210) dan jam tutup (17.00) tidak sesuai teks.'
      ]
    },
    {
      s: 'Bagian 3: Pemahaman Teks Praktis Pendek / Dokkai Mini',
      t: 'Dokkai: Hari libur Museum Seni Aoi',
      i: 'Bacalah catatan singkat dari Sdr. Lee berikut:',
      j: '佐藤（さとう）さん\n今日（きょう） は 水曜日（すいようび） です。\nあおい美術館（びじゅつかん） の 休（やす）み は 月曜日（げつようび） と 火曜日（かようび） です。\n明日（あした） は 午前（ごぜん） 9時半（くじはん） から 午後（ごご） 4時半（よじはん） まで です。\nイー',
      a: 'Berdasarkan catatan dari Sdr. Lee di atas, pernyataan manakah yang sesuai mengenai Museum Seni Aoi?',
      o: ['Libur pada hari Rabu dan Kamis', 'Libur pada hari Selasa dan Rabu', 'Libur pada hari Senin dan Selasa', 'Besok buka pukul 09.00–16.00'],
      k: 2,
      e: [
        'Salah: Hari ini Rabu, dan bukan hari libur museum.',
        'Salah: Tertulis libur Senin dan Selasa, bukan Selasa dan Rabu.',
        'Benar: Sesuai teks: あおい美術館の休みは月曜日と火曜日です。',
        'Salah: Besok buka pukul 09.30–16.30 (9時半〜4時半), bukan 09.00–16.00.'
      ]
    },
    {
      s: 'Bagian 3: Pemahaman Teks Praktis Pendek / Dokkai Mini',
      t: 'Dokkai: Papan info Toserba Fuji',
      i: 'Bacalah papan informasi toserba berikut:',
      j: '--- ふじデパート ---\n1階（いっかい）: 靴（くつ）、かばん、時計（とけい）\n2階（にかい）: ネクタイ、ワイン\n時間（じかん）: 午前（ごぜん） 10時半（じゅうじはん）〜午後（ごご） 8時（はちじ）\n休（やす）み: 木曜日（もくようび）',
      a: 'Berdasarkan papan informasi Toserba Fuji di atas, pernyataan manakah yang sesuai?',
      o: ['Buka setiap hari pukul 10.30–20.00', 'Tutup pada hari Kamis, dan sepatu dijual di lantai 1', 'Buka pukul 10.00–20.00, dan dasi dijual di lantai 1', 'Tutup pada hari Rabu, dan jam tangan dijual di lantai 2'],
      k: 1,
      e: [
        'Salah: Toserba tutup setiap hari Kamis (休み: 木曜日).',
        'Benar: Sesuai teks: 1階: 靴、かばん、時計 dan 休み: 木曜日.',
        'Salah: Jam buka tertulis 10.30 (10時半) dan dasi (ネクタイ) dijual di lantai 2.',
        'Salah: Hari libur adalah Kamis (bukan Rabu) dan jam tangan (時計) di lantai 1.'
      ]
    },
    {
      s: 'Bagian 3: Pemahaman Teks Praktis Pendek / Dokkai Mini',
      t: 'Dokkai: Kegiatan belajar Karina',
      i: 'Bacalah percakapan singkat berikut:',
      j: 'ミラー: カリナさん、昨日（きのう） 勉強（べんきょう） しましたか。\nカリナ: いいえ、勉強（べんきょう） しませんでした。昨日（きのう） は 休（やす）み でした。\nミラー: そうですか。今日（きょう） は？\nカリナ: 今日（きょう） は 午後（ごご） 7時（しちじ） から 9時（くじ） まで 勉強（べんきょう） します。',
      a: 'Berdasarkan percakapan di atas, informasi apakah yang sesuai mengenai Karina?',
      o: ['Kemarin ia belajar dari pukul 19.00 sampai 21.00', 'Kemarin ia libur, dan hari ini juga libur', 'Hari ini ia belajar selama 3 jam mulai pukul 19.00', 'Kemarin ia tidak belajar, dan hari ini ia belajar pukul 19.00–21.00'],
      k: 3,
      e: [
        'Salah: Kemarin Karina tidak belajar (いいえ、勉強しませんでした).',
        'Salah: Kemarin memang libur, tetapi hari ini ia belajar.',
        'Salah: Dari pukul 19.00 sampai 21.00 adalah 2 jam, bukan 3 jam.',
        'Benar: Sesuai teks: kemarin tidak belajar, dan hari ini belajar 午後7時から9時まで (19.00–21.00).'
      ]
    }
  ]
};
