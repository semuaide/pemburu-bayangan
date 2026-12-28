export interface BookChapter {
  title: string;
  content: string;
}

export interface GothicBook {
  id: string;
  title: string;
  author: string;
  year: number;
  genre: string;
  isbn: string;
  coverUrl: string;
  tagline: string;
  synopsis: string;
  chapters: BookChapter[];
}

export const BOOKS_STORAGE_KEY = "pemburu-bayangan-books-v1";

export const GOTHIC_BOOKS: GothicBook[] = [
  {
    id: "dracula",
    title: "Dracula",
    author: "Bram Stoker",
    year: 1897,
    genre: "Horor Gotik Klasik",
    isbn: "9780141439846",
    coverUrl: "https://covers.openlibrary.org/b/isbn/9780141439846-M.jpg",
    tagline: "Teror bangsawan abadi dari Pegunungan Karpatia hingga kabut London.",
    synopsis: "Pengacara muda Jonathan Harker melakukan perjalanan ke kastel terpencil di Transylvania untuk mengurus pembelian properti milik Count Dracula. Namun di balik keramahan sang bangsawan, tersimpan kutukan vampir kuno yang mengincar darah dan jiwa di jantung kota London.",
    chapters: [
      {
        title: "Bab 1 — Perjalanan Menuju Celah Borgo",
        content: "Jonathan Harker berangkat dari London menuju Transylvania dengan membawa berkas tanah Carfax. Sepanjang jalan di Pegunungan Karpatia, penduduk desa memberinya salib perak dan bawang putih sambil berbisik tentang malam Santo George. Ketika kereta kuda misterius menjemputnya di Celah Borgo, lolongan serigala mengepung kabut tipis di bawah cahaya bulan."
      },
      {
        title: "Bab 2 — Tawanan di Kastel Dracula",
        content: "Count Dracula menyambut Jonathan dengan sopan santun kuno, tetapi tidak pernah makan bersamanya dan tidak memantulkan bayangan di cermin. Jonathan segera menyadari seluruh pintu kastel terkunci dari luar. Saat mengintip dari jendela menara, ia melihat Dracula merayap menuruni dinding batu vertikal seperti kadal malam."
      },
      {
        title: "Bab 3 — Kapal Hantu Demeter di Whitby",
        content: "Badai dahsyat mengempaskan kapal dagang Rusia bernama Demeter ke pelabuhan Whitby tanpa awak yang hidup selain kapten yang terikat di kemudi. Seekor anjing hitam besar melompat dari dek dan lenyap ke bukit pemakaman. Di dalam palka, hanya ditemukan lima puluh peti kayu berisi tanah suci dari Transylvania."
      },
      {
        title: "Bab 4 — Kutukan Lucy Westenra",
        content: "Sahabat Mina Murray, Lucy Westenra, mulai menderita anemia misterius dengan dua luka tusuk kecil di lehernya. Dr. John Seward memanggil mentornya, Profesor Abraham Van Helsing, yang mengenali tanda-tanda kaum Nosferatu. Meski transfusi darah dan kalung bunga bawang putih dipasang, pengaruh Dracula berhasil menembus kamar Lucy."
      },
      {
        title: "Bab 5 — Persekutuan Pemburu Malam",
        content: "Setelah membebaskan jiwa Lucy dari kutukan mayat hidup, Van Helsing menyatukan Jonathan, Mina, Dr. Seward, Lord Arthur Holmwood, dan Quincey Morris. Mereka melacak peti-peti tanah Dracula di seluruh London untuk menyucikannya dengan roti sakramen. Namun Dracula membalas dengan meminum darah Mina demi menciptakan ikatan batin yang mematikan."
      },
      {
        title: "Bab 6 — Pengejaran Terakhir di Transylvania",
        content: "Memanfaatkan hipnosis Mina untuk membaca lokasi Dracula, kelompok pemburu mengejar peti sang vampir yang dibawa kembali ke kastelnya menjelang musim dingin. Tepat sebelum matahari terbenam di gerbang kastel, Jonathan menyayat tenggorokan Dracula dengan pisau kukri dan Quincey menghunjamkan belati bowie ke jantungnya hingga sang raja malam hancur menjadi debu."
      }
    ]
  },
  {
    id: "frankenstein",
    title: "Frankenstein",
    author: "Mary Shelley",
    year: 1818,
    genre: "Gotik & Fiksi Ilmiah Klasik",
    isbn: "9780141439471",
    coverUrl: "https://covers.openlibrary.org/b/isbn/9780141439471-M.jpg",
    tagline: "Ambisi menaklukkan maut yang melahirkan kesepian paling tragis.",
    synopsis: "Ilmuwan muda Victor Frankenstein berhasil menghidupkan sesosok makhluk dari potongan jasad manusia di laboratoriumnya di Ingolstadt. Ditolak oleh penciptanya sendiri karena wujudnya yang mengerikan, makhluk itu belajar tentang cinta, penolakan, dan balas dendam yang menghancurkan hidup Victor.",
    chapters: [
      {
        title: "Bab 1 — Surat dari Lautan Es Arktik",
        content: "Kapten Robert Walton yang memimpin ekspedisi menuju Kutub Utara menyelamatkan seorang pria sekarat di atas gumpalan es terapung. Pria itu adalah Victor Frankenstein, yang mengejar sosok raksasa di atas kereta luncur anjing. Di kabin kapal, Victor mulai menuturkan kisah ambisi terlarangnya sebagai peringatan bagi Walton."
      },
      {
        title: "Bab 2 — Malam Kelahiran di Ingolstadt",
        content: "Terobsesi pada rahasia kehidupan dan kematian sejak ibunya wafat, Victor menyusun tubuh manusia raksasa dari ruang bedah dan pemakaman. Pada malam November yang diguyur hujan, kilatan energi menghidupkan mata kuning pucat makhluk itu. Namun begitu melihat wajah ciptaannya bergerak, Victor lari ketakutan dan menelantarkannya."
      },
      {
        title: "Bab 3 — Tragedi di Jenewa",
        content: "Adik kecil Victor, William, ditemukan tewas tercekik di hutan dekat Jenewa, dan pelayan setia keluarga mereka, Justine Moritz, dituduh bersalah lalu dihukum mati. Victor melihat bayangan ciptaannya di tengah badai petir Pegunungan Alpen dan menyadari kengerian yang telah ia lepaskan ke dunia."
      },
      {
        title: "Bab 4 — Pengakuan Sang Makhluk di Gletser",
        content: "Di atas lautan es Montanvert, makhluk itu menemui Victor dengan bahasa yang fasih dan penuh kepedihan. Ia bercerita bagaimana ia belajar membaca dan berbicara secara diam-diam dari keluarga petani De Lacey, hanya untuk diusir dengan kekerasan saat menampakkan diri. Ia menuntut satu hal: Victor harus menciptakan pasangan perempuan yang serupa dengannya."
      },
      {
        title: "Bab 5 — Janji yang Dihancurkan",
        content: "Victor pergi ke pulau terpencil di Skotlandia untuk merakit makhluk kedua, tetapi dilanda ketakutan bahwa kedua makhluk itu akan melahirkan ras baru yang mengancam umat manusia. Di hadapan mata ciptaannya yang mengintip dari jendela, Victor menghancurkan tubuh setengah jadi itu. Sang makhluk bersumpah akan hadir pada malam pernikahan Victor."
      },
      {
        title: "Bab 6 — Pengejaran Tanpa Akhir di Kutub",
        content: "Setelah sahabatnya Henry Clerval dan istrinya Elizabeth tewas di tangan sang makhluk, Victor mendedikasikan sisa hidupnya untuk memburu ciptaannya hingga ke hamparan es Arktik. Victor wafat karena kelelahan di kapal Walton. Malam itu, sang makhluk muncul menangisi jenazah penciptanya sebelum menghilang ke kegelapan es untuk mengakhiri hidupnya sendiri."
      }
    ]
  },
  {
    id: "and-then-there-were-none",
    title: "And Then There Were None",
    author: "Agatha Christie",
    year: 1939,
    genre: "Misteri Pulau Terisolasi",
    isbn: "9780062073488",
    coverUrl: "https://covers.openlibrary.org/b/isbn/9780062073488-M.jpg",
    tagline: "Sepuluh orang asing, satu pulau terisolasi, dan sajak kematian yang menjadi nyata.",
    synopsis: "Sepuluh orang dengan latar belakang berbeda diundang ke sebuah vila mewah di Pulau Prajurit oleh tuan rumah misterius bernama U.N. Owen. Satu per satu mereka dituduh pernah menyebabkan kematian tanpa pernah dihukum, lalu dibunuh persis mengikuti bait sajak anak-anak di dinding kamar mereka.",
    chapters: [
      {
        title: "Bab 1 — Undangan ke Pulau Prajurit",
        content: "Hakim Wargrave, Vera Claythorne, Philip Lombard, Dr. Armstrong, dan enam tamu lainnya tiba di pulau karang lepas pantai Devon. Tuan rumah mereka tidak pernah muncul, dan badai laut segera memutus seluruh jalur perahu. Di atas meja ruang makan, berjajar sepuluh patung porselen kecil yang tampak tak bersalah."
      },
      {
        title: "Bab 2 — Suara Rekaman sang Hakim Bayangan",
        content: "Usai makan malam, sebuah piringan hitam berputar dari balik dinding dan membacakan dakwaan pembunuhan terhadap masing-masing dari sepuluh orang di ruangan itu. Semua tamu menyangkal atau membenarkan masa lalu mereka. Beberapa menit kemudian, Anthony Marston tersedak racun sianida di gelas wiskinya—korban pertama sesuai bait pertama sajak."
      },
      {
        title: "Bab 3 — Patung yang Terus Berkurang",
        content: "Keesokan paginya, Nyonya Rogers ditemukan tak bernyawa di tempat tidurnya akibat overdosis obat tidur, disusul Jenderal Macarthur yang tewas dipukul di tepi tebing. Setiap kali satu nyawa melayang, satu patung porselen di meja makan lenyap secara misterius. Ketakutan berubah menjadi kecurigaan bahwa pembunuhnya ada di antara mereka."
      },
      {
        title: "Bab 4 — Paranoia di Balik Pintu Terkunci",
        content: "Kepala pelayan Rogers, Emily Brent, dan Hakim Wargrave satu per satu menemui ajal dengan metode yang terus meniru sajak di dinding. Sisa tamu yang bertahan mulai menggeledah seluruh sudut pulau dan menyita revolver milik Lombard. Namun badai yang mengamuk memastikan tidak ada pertolongan yang bisa datang dari daratan."
      },
      {
        title: "Bab 5 — Tiga Orang Tersisa di Tepi Tebing",
        content: "Ketika Dr. Armstrong menghilang di malam hari dan detektif Blore tewas tertimpa jam marmer, hanya Vera Claythorne dan Philip Lombard yang tersisa. Saat melihat jasad Armstrong terdampar di pantai, Vera meyakini Lombard adalah sang pembunuh dan menembaknya dengan revolver yang berhasil ia rebut."
      },
      {
        title: "Bab 6 — Pengakuan dalam Botol",
        content: "Vera kembali ke vila dalam kondisi terguncang oleh rasa bersalah masa lalunya dan menemukan tali gantungan telah disiapkan di kamarnya. Saat polisi akhirnya mencapai pulau dan menemukan sepuluh mayat tanpa tersangka hidup, misteri baru terpecahkan lewat naskah pengakuan dalam botol yang dilempar ke laut oleh sang dalang sejati: Hakim Wargrave yang memalsukan kematiannya sendiri."
      }
    ]
  },
  {
    id: "orient-express",
    title: "Murder on the Orient Express",
    author: "Agatha Christie",
    year: 1934,
    genre: "Detektif Klasik",
    isbn: "9780062693662",
    coverUrl: "https://covers.openlibrary.org/b/isbn/9780062693662-M.jpg",
    tagline: "Dua belas tusukan di kereta salju—dan setiap penumpang punya alibi sempurna.",
    synopsis: "Ketika kereta mewah Orient Express terjebak badai salju di Balkan, pengusaha Amerika Samuel Ratchett ditemukan tewas dengan dua belas luka tusuk di kompartemen terkunci. Detektif Hercule Poirot harus mengurai jalinan kebohongan para penumpang kelas satu sebelum kereta kembali berjalan.",
    chapters: [
      {
        title: "Bab 1 — Penumpang Tak Biasa di Istanbul",
        content: "Hercule Poirot naik kereta Orient Express dari Istanbul menuju London bersama temannya, M. Bouc, direktur perusahaan kereta. Gerbong Calais secara tak lazim penuh sesak di musim dingin oleh penumpang dari berbagai kebangsaan dan kelas sosial. Di ruang makan, pengusaha kaya Samuel Ratchett memohon Poirot melindunginya dari ancaman pembunuhan, namun Poirot menolak karena nalurinya merasakan kejahatan pada diri pria itu."
      },
      {
        title: "Bab 2 — Malam Ketika Kereta Terhenti",
        content: "Tengah malam, badai salju tebal menghentikan Orient Express di pegunungan Yugoslavia. Poirot terbangun oleh rintihan dari kompartemen sebelah, bunyi bel panggilan, dan bayangan wanita berkimono merah yang melintas di lorong. Keesokan paginya, Ratchett ditemukan tewas dengan pintu terkunci dari dalam dan jendela terbuka ke arah salju tanpa jejak kaki."
      },
      {
        title: "Bab 3 — Identitas Asli sang Korban",
        content: "Dengan bantuan Dr. Constantine, Poirot menemukan sobekan surat terbakar yang mengungkap nama asli Ratchett: Cassetti, penculik dan pembunuh keji bocah kecil Daisy Armstrong bertahun-tahun lalu di Amerika. Tragedi keluarga Armstrong menghancurkan banyak nyawa tak berdosa, sementara Cassetti lolos dari hukuman berkat uang dan celah hukum."
      },
      {
        title: "Bab 4 — Petunjuk yang Saling Bertentangan",
        content: "Di lokasi kejadian ditemukan sapu tangan berinisial H, pembersih pipa, kancing seragam kondektur, serta jam saku pecah yang berhenti pukul 01.15. Luka tusuk pada tubuh Ratchett pun aneh: sebagian dalam dan kuat, sebagian dangkal, dilakukan oleh tangan kanan maupun tangan kiri. Setiap penumpang ternyata memiliki alibi yang dikuatkan oleh penumpang lain."
      },
      {
        title: "Bab 5 — Jaringan Keluarga Armstrong",
        content: "Melalui interogasi tajam terhadap Putri Dragomiroff, Kolonel Arbuthnot, Mary Debenham, Nyonya Hubbard, hingga kondektur Pierre Michel, Poirot menyingkap kebenaran mengejutkan. Tidak ada satu pun penumpang di gerbong Calais yang berada di sana secara kebetulan—semuanya memiliki ikatan langsung dengan keluarga mendiang Daisy Armstrong."
      },
      {
        title: "Bab 6 — Dua Solusi di Gerbong Makan",
        content: "Poirot mengumpulkan seluruh penumpang dan memaparkan dua kemungkinan: pertama, seorang pembunuh asing menyusup lalu melarikan diri; kedua, kedua belas penumpang bertindak sebagai juri sekaligus eksekutor keadilan, masing-masing menikam Cassetti sekali demi membalas tragedi Armstrong. M. Bouc dan Dr. Constantine sepakat menyerahkan solusi pertama kepada polisi demi rasa keadilan moral."
      }
    ]
  },
  {
    id: "baskervilles",
    title: "The Hound of the Baskervilles",
    author: "Arthur Conan Doyle",
    year: 1902,
    genre: "Detektif Gotik",
    isbn: "9780140437867",
    coverUrl: "https://covers.openlibrary.org/b/isbn/9780140437867-M.jpg",
    tagline: "Lolongan anjing iblis di rawa berkabut Dartmoor menantang logika Sherlock Holmes.",
    synopsis: "Kematian mendadak Sir Charles Baskerville di dekat rawa Dartmoor membangkitkan kembali legenda kutukan anjing iblis raksasa yang menghantui keluarganya sejak abad ke-17. Sherlock Holmes mengutus Dr. Watson melindungi pewaris baru, Sir Henry Baskerville, sementara ia menyelidiki dari balik bayangan.",
    chapters: [
      {
        title: "Bab 1 — Naskah Kutukan Tahun 1742",
        content: "Dr. James Mortimer mendatangi Baker Street 221B membawa manuskrip tua tentang Sir Hugo Baskerville yang tewas diterkam anjing raksasa bermata menyala di rawa. Kini, Sir Charles Baskerville baru saja meninggal karena gagal jantung di jalan setapak kebunnya, dan di lumpur tak jauh dari jasadnya ditemukan jejak kaki anjing berukuran sangat besar."
      },
      {
        title: "Bab 2 — Peringatan Misterius di London",
        content: "Pewaris baru, Sir Henry Baskerville, tiba dari Kanada dan langsung menerima surat kaleng dari potongan koran yang memperingatkannya menjauhi rawa. Selain itu, satu sepatu bot barunya hilang di hotel dan seorang pria berjanggut hitam tampak membuntutinya di kereta sewa. Holmes meminta Watson menemani Sir Henry ke Baskerville Hall."
      },
      {
        title: "Bab 3 — Kegelapan Baskerville Hall",
        content: "Kastel Baskerville berdiri megah namun muram di tepi Rawa Grimpen yang berbahaya, tempat seorang narapidana pelarian bernama Selden sedang bersembunyi. Malam demi malam, Watson mendengar isak tangis tersembunyi di koridor, melihat sinyal cahaya lilin dari jendela kepala pelayan Barrymore, serta mendengar lolongan panjang mengerikan dari tengah rawa."
      },
      {
        title: "Bab 4 — Tetangga Ramah di Merripit House",
        content: "Watson berkenalan dengan naturalis eksentrik Jack Stapleton dan adiknya yang cantik, Beryl, yang memperingatkan Watson agar segera membawa Sir Henry pergi. Watson menyelidiki sosok misterius yang tinggal di gubuk batu kuno di atas bukit, hingga akhirnya menyadari bahwa penghuni gubuk tersebut ternyata adalah Sherlock Holmes sendiri yang menyamar."
      },
      {
        title: "Bab 5 — Potret yang Membuka Rahasia",
        content: "Holmes menunjukkan kemiripan mencolok antara wajah Jack Stapleton dengan potret leluhur kejam Sir Hugo Baskerville di aula utama. Stapleton sejatinya adalah anggota garis keluarga Baskerville yang tersisih dan mengincar seluruh warisan, sementara Beryl sebenarnya adalah istrinya yang dipaksa berpura-pura menjadi adiknya untuk memikat Sir Henry."
      },
      {
        title: "Bab 6 — Anjing Fosfor di Tengah Kabut",
        content: "Saat Sir Henry berjalan pulang dari jamuan makan malam di Merripit House, kabut tebal menyelimuti rawa. Seekor anjing raksasa bermulut menyala akibat olesan fosfor melesat menerkamnya, namun Holmes dan Watson segera menembak mati binatang buas itu tepat waktu. Stapleton yang melarikan diri akhirnya tenggelam ditelan lumpur hisap Rawa Grimpen."
      }
    ]
  },
  {
    id: "the-shining",
    title: "The Shining",
    author: "Stephen King",
    year: 1977,
    genre: "Horor Psikologis Gotik",
    isbn: "9780307743657",
    coverUrl: "https://covers.openlibrary.org/b/isbn/9780307743657-M.jpg",
    tagline: "Hotel terpencil di puncak salju yang membangkitkan sisi tergelap pikiran manusia.",
    synopsis: "Penulis yang sedang berjuang, Jack Torrance, menerima pekerjaan sebagai penjaga musim dingin di Hotel Overlook yang terisolasi di Pegunungan Rocky bersama istri dan putranya, Danny. Kemampuan telepati 'The Shining' milik Danny membangunkan arwah jahat hotel yang perlahan merasuki kewarasan Jack.",
    chapters: [
      {
        title: "Bab 1 — Wawancara di Hotel Overlook",
        content: "Jack Torrance yang baru pulih dari kecanduan alkohol berharap keheningan musim dingin di Hotel Overlook dapat menyelamatkan pernikahan dan naskah dramanya. Manajer hotel memperingatkannya tentang tragedi penjaga sebelumnya, Delbert Grady, yang membunuh keluarganya akibat isolasi salju. Namun Jack merasa ia mampu mengatasi kesunyian tersebut."
      },
      {
        title: "Bab 2 — Bakat Danny dan Pesan Hallorann",
        content: "Putra Jack yang berusia lima tahun, Danny, memiliki kekuatan batin yang disebut Dick Hallorann—koki kepala hotel—sebagai 'The Shining'. Sebelum pergi menghadapi musim dingin, Hallorann berpesan agar Danny menjauhi Kamar 217 dan segera memanggilnya lewat pikiran jika bahaya muncul di dalam gedung tua itu."
      },
      {
        title: "Bab 3 — Salju Menutup Jalan Keluar",
        content: "Begitu badai salju pertama mengubur jalan pegunungan dan memutus saluran telepon, Hotel Overlook mulai menunjukkan taringnya. Jack menemukan kliping koran sejarah kelam hotel di ruang bawah tanah dan mulai terobsesi menuliskan sejarah gelapnya. Sementara itu, patung semak binatang di taman tampak bergeser setiap kali tidak diawasi."
      },
      {
        title: "Bab 4 — Kengerian Kamar 217 dan Pesta Hantu",
        content: "Rasa penasaran membawa Danny membuka pintu Kamar 217, tempat ia diserang sosok wanita pucat dari bak mandi. Alih-alih melindungi keluarganya, Jack justru terpikat oleh pesta dansa gaib di ruang dansa Colorado dan berbicara dengan bartender hantu bernama Lloyd yang membangkitkan amarah terpendamnya."
      },
      {
        title: "Bab 5 — Panggilan Batin ke Florida",
        content: "Wendy berhasil mengunci Jack yang mulai hilang kendali di dalam ruang penyimpanan makanan, tetapi arwah Grady membuka kuncinya dari luar. Danny memancarkan teriakan telepati yang begitu kuat hingga Dick Hallorann di Florida langsung memesan penerbangan dan menempuh badai salju dengan kendaraan salju demi menyelamatkan mereka."
      },
      {
        title: "Bab 6 — Ketel Uap yang Meledak",
        content: "Di koridor hotel yang mencekam, Jack memburu Wendy dan Danny dengan palu roque, sementara tekanan ketel uap tua di ruang bawah tanah yang lupa Jack kuras terus melonjak ke titik kritis. Saat Danny mengingatkan ayahnya akan bahaya ledakan, secercah kesadaran Jack kembali sejenak sebelum ia berlari ke ruang ketel. Hallorann membawa Wendy dan Danny keluar tepat saat Hotel Overlook meledak ditelan api."
      }
    ]
  },
  {
    id: "rebecca",
    title: "Rebecca",
    author: "Daphne du Maurier",
    year: 1938,
    genre: "Romansa Gotik & Misteri",
    isbn: "9780380730407",
    coverUrl: "https://covers.openlibrary.org/b/isbn/9780380730407-M.jpg",
    tagline: "Bayang-bayang istri pertama yang tak pernah benar-benar meninggalkan Manderley.",
    synopsis: "Seorang wanita muda pemalu menikah secara singkat dengan bangsawan kaya Maxim de Winter dan pindah ke kastel pesisir Manderley. Namun seluruh ruangan rumah megah itu masih dikuasai kenangan istri pertama Maxim yang telah tiada, Rebecca, serta kepala pengurus rumah tangga yang fanatik, Nyonya Danvers.",
    chapters: [
      {
        title: "Bab 1 — Mimpi Tentang Manderley",
        content: "Kisah dibuka dengan kalimat ikonik tentang mimpi kembali ke Manderley yang kini tinggal reruntuhan dililit semak liar. Narator yang tak pernah disebut nama depannya itu mengenang pertemuannya dengan duda karismatik Maxim de Winter di Monte Carlo, yang tiba-tiba melamarnya dan membawanya pergi dari hidup sebagai pendamping wanita kaya yang kesepian."
      },
      {
        title: "Bab 2 — Bayangan di Sayap Barat",
        content: "Setibanya di Manderley, Nyonya de Winter yang baru merasa kecil di hadapan kemegahan rumah dan inisial huruf 'R' yang masih tercetak di setiap bantal, kertas surat, dan sapu tangan. Nyonya Danvers memperlakukannya dengan dingin penuh permusuhan, sambil menjaga kamar tidur Rebecca di Sayap Barat tetap utuh seolah pemiliknya masih hidup."
      },
      {
        title: "Bab 3 — Pesta Topeng yang Menghancurkan",
        content: "Menjelang pesta dansa topeng tahunan Manderley, Nyonya Danvers dengan licik menyarankan sang narator mengenakan gaun replika potret leluhur di lorong utama. Ketika ia turun tangga dengan bangga, Maxim berubah pucat dan murka—gaun itu persis sama dengan yang dikenakan Rebecca pada pesta terakhirnya sebelum tenggelam di laut."
      },
      {
        title: "Bab 4 — Kapal Tenggelam di Teluk",
        content: "Keesokan paginya, sebuah kapal dagang kandas di karang dekat Manderley, dan para penyelam menemukan bangkai perahu layar milik Rebecca di dasar laut—lengkap dengan kerangka tubuh Rebecca di dalam kabin yang terkunci. Penemuan ini menghancurkan laporan resmi lama yang menyatakan Rebecca telah dimakamkan jauh sebelumnya."
      },
      {
        title: "Bab 5 — Pengakuan Maxim de Winter",
        content: "Di tengah ketakutan akan penyelidikan pembunuhan, Maxim akhirnya mengaku kepada istrinya bahwa pernikahannya dengan Rebecca adalah neraka penuh kebohongan dan kekejaman. Pada malam terakhir di pondok pantai, Rebecca memprovokasi Maxim hingga terjadi tembakan fatal, lalu Maxim menenggelamkan perahu itu untuk menyembunyikan kejadian tersebut."
      },
      {
        title: "Bab 6 — Api di Atas Langit Cornwall",
        content: "Penyelidikan di London mengungkap fakta tak terduga dari dokter spesialis Rebecca: Rebecca mengidap kanker stadium akhir dan sengaja memancing Maxim agar mengakhiri hidupnya. Bebas dari tuduhan pembunuhan, Maxim dan istrinya pulang ke Cornwall—hanya untuk melihat cakrawala memerah terang oleh kobaran api saat Nyonya Danvers membakar Manderley hingga rata dengan tanah."
      }
    ]
  },
  {
    id: "shadow-of-the-wind",
    title: "The Shadow of the Wind",
    author: "Carlos Ruiz Zafón",
    year: 2001,
    genre: "Misteri Gotik Barcelona",
    isbn: "9780143034902",
    coverUrl: "https://covers.openlibrary.org/b/isbn/9780143034902-M.jpg",
    tagline: "Satu buku terkutuk di labirin rahasia Barcelona yang menyeret pembacanya ke dalam bayangan.",
    synopsis: "Di Barcelona pasca-perang tahun 1945, Daniel Sempere diajak ayahnya ke Pemakaman Buku-Buku yang Dilupakan dan memilih sebuah novel langka berjudul The Shadow of the Wind karya Julián Carax. Saat Daniel mencari karya lain penulis itu, ia sadar sosok berwajah terbakar sedang membakar seluruh buku Carax dan memburu siapa saja yang menyimpannya.",
    chapters: [
      {
        title: "Bab 1 — Pemakaman Buku-Buku yang Dilupakan",
        content: "Pada pagi berkabut tahun 1945, penjual buku antik membawa putranya yang berusia sepuluh tahun, Daniel, melewati gang-gang tua Barcelona menuju gedung rahasia berbentuk labirin penuh rak menjulang. Sesuai tradisi, Daniel memilih satu buku untuk ia lindungi seumur hidup: The Shadow of the Wind karya penulis misterius Julián Carax."
      },
      {
        title: "Bab 2 — Sosok Laín Coubert di Kabut Malam",
        content: "Terpikat oleh keindahan novel itu, Daniel mencari tahu tentang Julián Carax, namun menemukan bahwa hampir semua salinan bukunya telah dibakar. Suatu malam di gang sempit, seorang pria berwajah hangus penuh luka bakar—yang menyebut dirinya Laín Coubert, nama iblis di dalam novel Carax—mengancam Daniel agar menyerahkan bukunya."
      },
      {
        title: "Bab 3 — Sahabat Baru dan Rahasia Masa Lalu",
        content: "Beranjak remaja, Daniel dibantu oleh Fermín Romero de Torres, pria eksentrik dan cerdas yang bekerja di toko buku ayahnya. Bersama-sama mereka mewawancarai saksi-saksi tua Barcelona yang mengenal Carax muda, mulai dari pembuat jam buta hingga pengasuh keluarga bangsawan Aldaya."
      },
      {
        title: "Bab 4 — Cinta Terlarang Julián dan Penélope",
        content: "Potongan sejarah perlahan tersusun: Julián Carax pernah jatuh cinta pada Penélope Aldaya di rumah mewah terkutuk di Avenida del Tibidabo. Cinta mereka dihancurkan oleh rahasia darah keluarga Aldaya serta kekejaman Inspektur Francisco Javier Fumero, polisi sadis yang menyimpan dendam sejak masa sekolah."
      },
      {
        title: "Bab 5 — Cermin Takdir Daniel dan Bea",
        content: "Daniel jatuh cinta pada Beatriz Aguilar, namun kisah mereka mulai meniru pola tragis masa lalu Julián dan Penélope. Ketika Inspektur Fumero menutup ruang gerak Fermín dan mengancam orang-orang terdekat Daniel, surat terakhir dari pengasuh Nuria Monfort membuka kebenaran mengejutkan tentang identitas asli sang pembakar buku."
      },
      {
        title: "Bab 6 — Pertarungan di Rumah Aldaya",
        content: "Di reruntuhan megah rumah Aldaya yang dingin, Daniel akhirnya bertatap muka dengan Julián Carax sendiri—sosok berwajah terbakar yang membakar karyanya sendiri karena putus asa kehilangan Penélope. Saat Fumero menyerang dengan senjata api, Julián menyelamatkan Daniel dalam duel terakhir, memutus kutukan masa lalu dan memberi awal baru bagi generasi berikutnya."
      }
    ]
  },
  {
    id: "name-of-the-rose",
    title: "The Name of the Rose",
    author: "Umberto Eco",
    year: 1980,
    genre: "Misteri Biara Abad Pertengahan",
    isbn: "9780544176560",
    coverUrl: "https://covers.openlibrary.org/b/isbn/9780544176560-M.jpg",
    tagline: "Tujuh hari pembunuhan berantai di biara Italia dengan perpustakaan labirin terlarang.",
    synopsis: "Pada tahun 1327, biarawan Fransiskan cerdas William dari Baskerville bersama muridnya, Adso dari Melk, tiba di sebuah biara Benediktin terpencil di pegunungan Italia. Di tengah perdebatan teologis yang memanas, para biarawan satu per satu tewas secara ganjil—dan seluruh petunjuk mengarah ke perpustakaan rahasia di menara labirin.",
    chapters: [
      {
        title: "Bab 1 — Kedatangan di Biara Pegunungan",
        content: "William dari Baskerville langsung memukau para biarawan lewat ketajaman deduksinya dengan menebak ciri dan nama kuda kepala biara yang hilang hanya dari jejak di salju. Namun kepala biara memintanya menyelidiki kasus yang jauh lebih gelap: kematian ilustrator naskah muda Adelmo dari Otranto di dasar tebing di bawah menara perpustakaan."
      },
      {
        title: "Bab 2 — Korban Kedua di Tong Darah",
        content: "Pada hari kedua, penerjemah bahasa Yunani Venantius ditemukan tewas dengan kepala terbenam di tong darah babi, sementara jari dan lidahnya menghitam. Di ruang skriptorium, meja Venantius berisi catatan sandi aneh dan tanda-tanda bahwa ia baru saja membaca sebuah buku rahasia yang lenyap dari mejanya."
      },
      {
        title: "Bab 3 — Menembus Labirin Perpustakaan",
        content: "Secara diam-diam di malam hari, William dan Adso menyusup ke Menara Aedificium, tempat perpustakaan terbesar di dunia Kristen disimpan dalam susunan ruangan segi delapan yang membingungkan. Dengan bantuan kompas dan pemetaan matematika, William menyadari susunan ruangan itu membentuk peta dunia dengan ruang rahasia di jantungnya bernama Finis Africae."
      },
      {
        title: "Bab 4 — Bayangan Inkuisisi Bernard Gui",
        content: "Kematian asisten pustakawan Berengar dan tabib Severinus memicu kepanikan bahwa tujuh sangkakala Kitab Wahyu sedang tergenapi. Kedatangan utusan Paus dan inkuisitor kejam Bernard Gui memperkeruh keadaan, karena Gui lebih tertarik menghukum para biarawan malang sebagai bidah ketimbang menemukan pembunuh sejati."
      },
      {
        title: "Bab 5 — Buku yang Hilang dari Aristoteles",
        content: "Setelah memecahkan kode Latin di atas gerbang cermin, William dan Adso berhasil membuka pintu rahasia Finis Africae. Di sana mereka berhadapan dengan pustakawan tua yang buta, Jorge dari Burgos, yang menjaga satu-satunya salinan buku kedua Poetics karya Aristoteles—risalah tentang komedi dan tawa yang ia anggap berbahaya bagi ketakutan religius."
      },
      {
        title: "Bab 6 — Kebakaran Menara Pengetahuan",
        content: "Terungkap bahwa Jorge mengolesi tepi halaman buku terlarang itu dengan racun mematikan sehingga setiap biarawan yang menjilat jarinya untuk membalik halaman akan tewas. Tak rela bukunya dibaca, Jorge menelan halaman-halaman beracun itu dan menjatuhkan lampu minyak Adso, memicu kebakaran dahsyat yang menghanguskan seluruh biara beserta perpustakaannya."
      }
    ]
  },
  {
    id: "gone-girl",
    title: "Gone Girl",
    author: "Gillian Flynn",
    year: 2012,
    genre: "Thriller Psikologis Modern",
    isbn: "9780307588371",
    coverUrl: "https://covers.openlibrary.org/b/isbn/9780307588371-M.jpg",
    tagline: "Pernikahan sempurna yang berubah menjadi permainan catur psikologis paling kejam.",
    synopsis: "Pada ulang tahun pernikahan kelima mereka, Amy Dunne menghilang secara misterius dari rumahnya di Missouri dengan jejak perkelahian di ruang tamu. Seluruh bukti dan media segera menuding suaminya, Nick Dunne—namun buku harian Amy menyimpan kebenaran yang jauh lebih mengerikan dari yang dibayangkan siapa pun.",
    chapters: [
      {
        title: "Bab 1 — Pagi Ulang Tahun Pernikahan Kelima",
        content: "Nick Dunne pulang dari bar miliknya dan menemukan pintu depan terbuka, meja kaca ruang tamu pecah, dan istrinya Amy lenyap tanpa jejak. Sikap Nick yang tampak kaku dan dingin di hadapan kamera media langsung memicu kecurigaan Detektif Rhonda Boney serta publik Amerika."
      },
      {
        title: "Bab 2 — Buku Harian 'Amazing Amy'",
        content: "Di sela penyelidikan polisi, catatan harian Amy sejak awal pernikahan menggambarkan transformasi menyedihkan: dari kisah cinta romantis di New York hingga ketakutan mendalam terhadap Nick yang pemarah, bangkrut, dan tidak setia setelah mereka pindah ke kota kecil Missouri."
      },
      {
        title: "Bab 3 — Perburuan Harta Karun Tahunan",
        content: "Seperti setiap ulang tahun pernikahan, Amy meninggalkan rangkaian teka-teki perburuan harta karun untuk Nick. Namun tahun ini setiap petunjuk justru menuntun Nick menemukan bukti-bukti yang memberatkannya sendiri—mulai dari utang kartu kredit rahasia hingga gudang penuh barang mewah yang dibeli atas namanya."
      },
      {
        title: "Bab 4 — Tabir Palsu yang Runtuh",
        content: "Di pertengahan cerita, kebenaran meledak: Amy masih hidup dan melarikan diri dengan identitas samaran! Seluruh buku harian, percikan darah yang dihapus setengah hati, hingga catatan kehamilan adalah jebakan brilian yang ia rancang selama setahun untuk menghukum Nick atas perselingkuhannya dengan mahasiswi muda."
      },
      {
        title: "Bab 5 — Rencana yang Berubah Arah",
        content: "Saat persembunyian Amy dirampok oleh tetangga motelnya, ia terpaksa meminta bantuan mantan kekasihnya yang obsesif dan kaya raya, Desi Collings, di rumah danau terpencil. Sementara itu, Nick bersama pengacara tajam Tanner Bolt membalikkan opini publik lewat wawancara televisi yang emosional dan penuh penyesalan."
      },
      {
        title: "Bab 6 — Pulang Berlumuran Darah",
        content: "Terpikat oleh versi baru Nick di layar televisi dan muak dikekang Desi, Amy membunuh Desi secara terencana lalu pulang ke rumah dengan skenario penculikan yang tak terbantahkan polisi. Nick mengetahui seluruh kebenaran gelap istrinya, tetapi terperangkap selamanya dalam pernikahan berbahaya demi anak yang sedang dikandung Amy."
      }
    ]
  },
  {
    id: "dorian-gray",
    title: "The Picture of Dorian Gray",
    author: "Oscar Wilde",
    year: 1890,
    genre: "Gotik Filosofis",
    isbn: "9780141439570",
    coverUrl: "https://covers.openlibrary.org/b/isbn/9780141439570-M.jpg",
    tagline: "Wajah yang tetap muda selamanya, sementara setiap dosa terukir di atas kanvas.",
    synopsis: "Pemuda tampan Dorian Gray terpesona oleh lukisan dirinya karya Basil Hallward dan mengucapkan sumpah terlarang agar lukisan itu yang menua menggantikannya. Seiring Dorian tenggelam dalam hedonisme dan kekejaman di London era Victoria, wajahnya tetap mulus bagai malaikat sementara potretnya berubah menjadi monster mengerikan.",
    chapters: [
      {
        title: "Bab 1 — Studio Lukis Basil Hallward",
        content: "Di studio yang wangi bunga mawar, pelukis Basil Hallward menyelesaikan mahakarya terbesarnya: potret pemuda rupawan bernama Dorian Gray. Sahabat Basil yang sinis, Lord Henry Wotton, meracuni pikiran Dorian dengan filsafat bahwa masa muda dan kecantikan adalah satu-satunya hal berharga di dunia, membuat Dorian rela menukar jiwanya demi awet muda."
      },
      {
        title: "Bab 2 — Tragedi Sibyl Vane",
        content: "Dorian jatuh cinta pada aktris teater muda berbakat, Sibyl Vane, dan bertunangan dengannya. Namun setelah mengenal cinta sejati, akting Sibyl di panggung justru menjadi kaku sehingga Dorian mencampakkannya dengan kejam. Keesokan harinya, Sibyl mengakhiri hidupnya, dan Dorian melihat garis senyum kejam muncul pertama kali di wajah lukisannya."
      },
      {
        title: "Bab 3 — Kamar Terkunci di Loteng",
        content: "Sadar bahwa permohonannya benar-benar terkabul, Dorian menyembunyikan lukisan itu di ruang belajar masa kecilnya di lantai atas dan menguncinya rapat-rapat. Terpengaruh buku kuning misterius pemberian Lord Henry, Dorian menjalani dua puluh tahun kehidupan penuh skandal, kemewahan, dan kehancuran moral tanpa setitik pun kerutan di wajahnya."
      },
      {
        title: "Bab 4 — Kunjungan Terakhir Sang Pelukis",
        content: "Sebelum pindah ke Paris, Basil Hallward mendatangi Dorian untuk menanyakan kebenaran desas-desus busuk yang merusak nama baik banyak orang di sekitar Dorian. Dalam ledakan emosi, Dorian membawa Basil ke loteng dan menyingkap kain penutup lukisan. Melihat kanvas yang membusuk penuh dosa itu, Basil terkejut ngeri—dan Dorian yang kalap menikam sahabatnya hingga tewas."
      },
      {
        title: "Bab 5 — Pembalasan dari Masa Lalu",
        content: "Untuk melenyapkan jasad Basil, Dorian memeras mantan temannya yang ahli kimia, Alan Campbell. Namun rasa bersalah terus menghantuinya hingga ke sarang candu di dermaga London, tempat James Vane—adik Sibyl yang telah mencarinya selama delapan belas tahun—hampir membunuhnya sebelum tertipu oleh wajah Dorian yang masih tampak seperti remaja."
      },
      {
        title: "Bab 6 — Pisau Menembus Kanvas",
        content: "Meski James Vane tewas dalam kecelakaan berburu di perkebunan Dorian, ketenangan tak pernah kembali. Bertekad menghancurkan satu-satunya bukti nuraninya yang kotor, Dorian naik ke loteng dan menusuk lukisan mengerikan itu dengan pisau yang sama yang membunuh Basil. Para pelayan mendengar jeritan maut dan menemukan jasad pria tua keriput tergeletak di lantai, di bawah potret Dorian Gray yang kembali muda dan sempurna."
      }
    ]
  },
  {
    id: "jekyll-hyde",
    title: "Strange Case of Dr Jekyll and Mr Hyde",
    author: "Robert Louis Stevenson",
    year: 1886,
    genre: "Misteri Gotik Victoria",
    isbn: "9780141439730",
    coverUrl: "https://covers.openlibrary.org/b/isbn/9780141439730-M.jpg",
    tagline: "Di dalam setiap jiwa terhormat, bersembunyi bayangan yang merindukan kebebasan.",
    synopsis: "Pengacara London Gabriel Utterson terkejut mengetahui sahabatnya yang terhormat, Dr. Henry Jekyll, mewariskan seluruh hartanya kepada pria kejam bertubuh kecil bernama Edward Hyde. Penyelidikan Utterson di lorong berkabut London menyingkap eksperimen kimia terlarang tentang dualitas sifat manusia.",
    chapters: [
      {
        title: "Bab 1 — Kisah Pintu Belakang yang Suram",
        content: "Saat berjalan santai di London, Richard Enfield menceritakan insiden mengerikan kepada sepupunya, pengacara Utterson: seorang pria bengis bernama Edward Hyde menginjak seorang gadis kecil di jalan lalu membayar ganti rugi dengan cek resmi bertanda tangan tokoh terhormat—Dr. Henry Jekyll."
      },
      {
        title: "Bab 2 — Surat Wasiat yang Meresahkan",
        content: "Utterson membuka brankas kantornya dan membaca surat wasiat Jekyll yang menyerahkan seluruh kekayaan kepada Edward Hyde jika Jekyll meninggal atau menghilang lebih dari tiga bulan. Khawatir sahabatnya diperas, Utterson menunggu di depan pintu laboratorium belakang hingga bertatap muka langsung dengan Hyde yang memancarkan aura jahat tak terjelaskan."
      },
      {
        title: "Bab 3 — Pembunuhan Sir Danvers Carew",
        content: "Setahun kemudian, seorang anggota parlemen tua yang ramah, Sir Danvers Carew, dipukuli hingga tewas di jalanan berkabut oleh Edward Hyde menggunakan tongkat kayu milik Jekyll yang patah menjadi dua. Hyde lenyap tanpa jejak, sementara Jekyll bersumpah kepada Utterson bahwa ia telah memutus seluruh hubungan dengan pria itu."
      },
      {
        title: "Bab 4 — Kematian Dr. Lanyon",
        content: "Untuk sementara waktu Jekyll kembali aktif beramal, tetapi tiba-tiba ia mengurung diri kembali di laboratorium. Sahabat bersama mereka, Dr. Hastie Lanyon, mengalami guncangan hebat setelah suatu malam menyaksikan sesuatu yang mengerikan hingga jatuh sakit dan wafat, meninggalkan amplop bersegel yang hanya boleh dibuka jika Jekyll tiada."
      },
      {
        title: "Bab 5 — Malam Terakhir di Laboratorium",
        content: "Kepala pelayan Poole memohon bantuan Utterson karena suara di balik pintu ruang kerja Jekyll terdengar asing dan penghuninya terus berteriak meminta garam kimia langka. Utterson dan Poole mendobrak pintu dengan kapak, menemukan Edward Hyde tewas meminum racun sianida dengan pakaian kebesaran milik Jekyll, serta sepucuk pengakuan lengkap di atas meja."
      },
      {
        title: "Bab 6 — Pengakuan Lengkap Henry Jekyll",
        content: "Melalui surat Lanyon dan pengakuan Jekyll, seluruh tabir terungkap: Jekyll meracik ramuan yang memisahkan sisi jahat murninya menjadi sosok Edward Hyde agar ia bisa menikmati kenikmatan gelap tanpa merusak reputasinya. Namun Hyde tumbuh semakin kuat hingga mengambil alih tubuh Jekyll tanpa ramuan, memaksa Jekyll mengakhiri hidup keduanya sebelum sisi jahat itu berkuasa selamanya."
      }
    ]
  },
  {
    id: "hill-house",
    title: "The Haunting of Hill House",
    author: "Shirley Jackson",
    year: 1959,
    genre: "Horor Rumah Berhantu",
    isbn: "9780143039983",
    coverUrl: "https://covers.openlibrary.org/b/isbn/9780143039983-M.jpg",
    tagline: "Rumah yang terlahir tidak waras—dan memilih jiwa paling kesepian untuk tinggal selamanya.",
    synopsis: "Dr. John Montague mengundang dua wanita peka batin, Eleanor Vance dan Theodora, serta pewaris rumah Luke Sanderson untuk tinggal musim panas di Hill House demi meneliti fenomena supranatural. Namun rumah bergaya gotik dengan sudut-sudut arsitektur melenceng itu mulai membidik kerapuhan batin Eleanor.",
    chapters: [
      {
        title: "Bab 1 — Undangan ke Bukit Terpencil",
        content: "Setelah sebelas tahun merawat ibunya yang sakit hingga wafat, Eleanor Vance yang kesepian nekat membawa mobil kakaknya menuju Hill House demi merasakan petualangan pertama dalam hidupnya. Begitu gerbang besi terbuka, rumah megah berjendela gelap itu langsung memberinya firasat dingin bahwa tempat itu hidup dan menatapnya."
      },
      {
        title: "Bab 2 — Arsitektur yang Salah Sudut",
        content: "Dr. Montague menjelaskan sejarah kelam Hugh Crain yang membangun Hill House dengan sudut-sudut ruangan melenceng sedikit dari garis lurus sehingga pintu selalu menutup sendiri dan penghuninya kehilangan arah. Bersama Theodora yang ceria dan Luke yang jenaka, mereka awalnya mencoba menertawakan keganjilan rumah itu."
      },
      {
        title: "Bab 3 — Ketukan di Pintu Tengah Malam",
        content: "Pada malam pertama yang dingin, suara gedoran dahsyat mengguncang pintu kamar Eleanor dan Theodora disertai hembusan udara sedingin es dari lorong gelap. Meski tak ada seorang pun di luar saat pintu dibuka, mereka menemukan titik dingin permanen di dekat ruang kanak-kanak yang tak bisa dijelaskan secara ilmiah."
      },
      {
        title: "Bab 4 — Tulisan di Dinding Koridor",
        content: "Keesokan harinya, tulisan kapur besar muncul di dinding koridor: 'TOLONG ELEANOR PULANG'. Kecurigaan dan ketegangan mulai memecah persahabatan Eleanor dan Theodora. Malam berikutnya, Eleanor terbangun menggenggam tangan lembut di kegelapan—hanya untuk sadar saat lampu menyala bahwa Theodora tidur jauh di seberang ruangan."
      },
      {
        title: "Bab 5 — Kedatangan Nyonya Montague",
        content: "Istri Dr. Montague datang bersama rekannya, Arthur, membawa papan planchette untuk memanggil arwah secara sembrono, sementara kondisi kejiwaan Eleanor kian menyatu dengan Hill House. Di perpustakaan, Eleanor memanjat tangga besi berkarat menuju menara kecil sambil merasa dirinya akhirnya memiliki tempat yang benar-benar menginginkannya."
      },
      {
        title: "Bab 6 — Pohon Besar di Jalan Masuk",
        content: "Khawatir akan keselamatan Eleanor, Dr. Montague, Theodora, dan Luke memaksanya berkemas dan menyetir pergi meninggalkan Hill House. Namun saat mobil melaju di jalan kerikil, Eleanor yang tak sanggup kembali ke kesepian dunianya mengarahkan setir langsung ke batang pohon ek raksasa—menjadikan Hill House tetap berdiri sendiri, dan siapa pun yang berjalan di sana, berjalan sendirian."
      }
    ]
  },
  {
    id: "silence-of-the-lambs",
    title: "The Silence of the Lambs",
    author: "Thomas Harris",
    year: 1988,
    genre: "Thriller Kriminal Psikologis",
    isbn: "9780312924584",
    coverUrl: "https://covers.openlibrary.org/b/isbn/9780312924584-M.jpg",
    tagline: "Untuk menangkap satu monster, seorang agen muda harus masuk ke pikiran monster lainnya.",
    synopsis: "Taruna FBI brilian Clarice Starling ditugaskan mewawancarai psikiater jenius sekaligus pembunuh kanibal, Dr. Hannibal Lecter, guna mendapatkan petunjuk tentang pembunuh berantai 'Buffalo Bill'. Setiap petunjuk yang diberikan Lecter menuntut imbalan mahal: rahasia luka masa kecil Clarice sendiri.",
    chapters: [
      {
        title: "Bab 1 — Sel Kaca di Baltimore",
        content: "Kepala Unit Ilmu Perilaku FBI Jack Crawford mengirim Clarice Starling ke Rumah Sakit Jiwa Baltimore untuk menemui Dr. Hannibal Lecter. Di balik dinding kaca tebal, Lecter langsung menelanjangi latar belakang sederhana Clarice lewat aroma parfum dan sepatu murah, namun terkesan pada kesopanan serta kecerdasannya sehingga memberinya petunjuk awal tentang gudang penyimpanan."
      },
      {
        title: "Bab 2 — Kepompong Ngengat Kepala Tengkorak",
        content: "Di gudang tua yang ditunjukkan Lecter, Clarice menemukan kepala korban misterius yang membuka kaitan dengan kasus 'Buffalo Bill', pembunuh yang menguliti para korbannya. Saat otopsi korban baru di Virginia Barat, Clarice menemukan kepompong langka ngengat Death's-head Hawkmoth di tenggorokan korban."
      },
      {
        title: "Bab 3 — Penculikan Catherine Martin",
        content: "Situasi berubah genting ketika Buffalo Bill menculik Catherine Martin, putri seorang senator Amerika Serikat. Demi menyelamatkan Catherine dalam waktu singkat, Clarice kembali menemui Lecter dan menyetujui kesepakatan 'quid pro quo': fakta tentang Bill ditukar dengan kenangan pribadi Clarice yang paling menyakitkan."
      },
      {
        title: "Bab 4 — Tangisan Anak Domba",
        content: "Setelah dipindahkan ke ruang tahanan sementara di Memphis, Lecter memaksa Clarice menceritakan trauma masa kecilnya saat terbangun mendengar jeritan anak domba yang disembelih di peternakan pamannya. Puas dengan kejujuran Clarice, Lecter menyerahkan berkas kasus berisi petunjuk terakhir: korban pertama mengenal sang pembunuh."
      },
      {
        title: "Bab 5 — Pelarian Berdarah di Memphis",
        content: "Dengan pena curian dan kecerdikan mengerikan, Dr. Hannibal Lecter berhasil melumpuhkan dua penjaga, menyamar menggunakan wajah salah satu petugas, lalu kabur dari ambulans polisi di tengah kota Memphis. Sementara FBI mengerahkan seluruh timnya ke lokasi palsu di Illinois, Clarice mengikuti petunjuk Lecter ke kota kecil Belvedere, Ohio."
      },
      {
        title: "Bab 6 — Kegelapan di Ruang Bawah Tanah",
        content: "Saat mewawancarai tetangga korban pertama, Clarice melihat ngengat langka beterbangan di dalam rumah penjahit bernama Jame Gumb—dialah Buffalo Bill. Terjebak di ruang bawah tanah yang gelap gulita sementara Gumb memakai kacamata penglihatan malam, Clarice menembak tepat ke arah bunyi pelatuk pistol Gumb, menyelamatkan Catherine, dan akhirnya mendengar kabar singkat dari Lecter yang bebas di seberang lautan."
      }
    ]
  },
  {
    id: "dragon-tattoo",
    title: "The Girl with the Dragon Tattoo",
    author: "Stieg Larsson",
    year: 2005,
    genre: "Misteri Noir Skandinavia",
    isbn: "9780307454546",
    coverUrl: "https://covers.openlibrary.org/b/isbn/9780307454546-M.jpg",
    tagline: "Empat puluh tahun hilangnya pewaris pulau bersalju dan peretas jenius yang tak kenal takut.",
    synopsis: "Jurnalis investigatif Mikael Blomkvist disewa oleh industrialis tua Henrik Vanger untuk memecahkan misteri hilangnya keponakan tercintanya, Harriet, empat puluh tahun silam di Pulau Hedeby. Bersama peretas punk antisosial namun jenius, Lisbeth Salander, Mikael menggali rahasia kelam dinasti keluarga Vanger.",
    chapters: [
      {
        title: "Bab 1 — Bunga Kering di Setiap Ulang Tahun",
        content: "Setelah kalah dalam gugatan pencemaran nama baik melawan taipan korup Hans-Erik Wennerström, Mikael Blomkvist menerima tawaran tak terduga dari Henrik Vanger. Setiap ulang tahun Henrik selama empat puluh tahun, seseorang selalu mengirimkan bunga kering berbingkai—tradisi lama Harriet sebelum ia lenyap di jembatan pulau yang tertutup kecelakaan lalu lintas."
      },
      {
        title: "Bab 2 — Sang Peretas Lisbeth Salander",
        content: "Sebelum merekrut Mikael, perusahaan keamanan Milton Security menugaskan peneliti lepas Lisbeth Salander untuk menyelidiki latar belakang Mikael. Bertubuh mungil dengan tato naga di punggung dan ingatan fotografis, Lisbeth bertahan hidup melawan sistem perwalian yang korup dan kejam dengan kecerdasan siber tanpa tanding."
      },
      {
        title: "Bab 3 — Foto Parade Tahun 1966",
        content: "Menetap di pondok bersalju Pulau Hedeby, Mikael menelaah ribuan arsip lama keluarga Vanger yang penuh permusuhan dan sejarah kelam perang. Melalui rangkaian foto parade hari anak tahun 1966, Mikael menyadari Harriet tidak sedang melihat kecelakaan jembatan, melainkan menatap seseorang di seberang jalan dengan wajah penuh ketakutan."
      },
      {
        title: "Bab 4 — Kode Ayat Alkitab",
        content: "Mikael merekrut Lisbeth sebagai asisten risetnya. Lisbeth segera memecahkan rangkaian angka misterius di buku catatan Harriet: bukan nomor telepon, melainkan referensi ayat-ayat Kitab Imamat yang terkait dengan serangkaian pembunuhan sadis wanita tak terpecahkan di seluruh Swedia selama puluhan tahun."
      },
      {
        title: "Bab 5 — Ruang Rahasia di Rumah Martin",
        content: "Saat Mikael menyusup ke rumah mewah saudara laki-laki Harriet, Martin Vanger, ia tertangkap dan dibawa ke ruang penyiksaan tersembunyi di bawah tanah. Martin dengan dingin mengaku meneruskan kejahatan mengerikan mendiang ayahnya. Tepat sebelum Mikael kehilangan nyawanya, Lisbeth menerobos masuk dengan tongkat golf dan menyelamatkannya."
      },
      {
        title: "Bab 6 — Kebenaran dari Australia",
        content: "Setelah Martin tewas dalam pelarian, Mikael dan Lisbeth melacak jejak pengiriman bunga kering hingga ke sebuah peternakan terpencil di Australia—tempat Harriet Vanger masih hidup dalam pelarian dari teror ayah dan kakaknya. Kembali ke Swedia, Lisbeth membantu Mikael meruntuhkan kerajaan bisnis Wennerström lewat bukti digital rahasia."
      }
    ]
  },
  {
    id: "wuthering-heights",
    title: "Wuthering Heights",
    author: "Emily Brontë",
    year: 1847,
    genre: "Tragedi Gotik Yorkshire",
    isbn: "9780141439556",
    coverUrl: "https://covers.openlibrary.org/b/isbn/9780141439556-M.jpg",
    tagline: "Cinta liar dan dendam lintas generasi di bukit berangin Yorkshire.",
    synopsis: "Penyewa baru Thrushcross Grange, Mr. Lockwood, terjebak badai salju di rumah batu suram Wuthering Heights dan mengalami mimpi mengerikan tentang arwah di balik jendela. Melalui penuturan pengurus rumah Nelly Dean, terungkaplah kisah cinta obsesif dan dendam abadi antara anak yatim piatu Heathcliff dan Catherine Earnshaw.",
    chapters: [
      {
        title: "Bab 1 — Ketukan di Jendela Badai Salju",
        content: "Mr. Lockwood berkunjung ke pemilik tanahnya yang dingin dan pemarah, Heathcliff, di Wuthering Heights. Terpaksa bermalam di kamar bekas Catherine, Lockwood bermimpi melihat tangan sedingin es menembus kaca jendela sambil merintih minta masuk. Mendengar nama Catherine, Heathcliff langsung membuka jendela ke arah badai salju sambil memanggil arwah kekasihnya dengan putus asa."
      },
      {
        title: "Bab 2 — Dua Jiwa Liar di Bukit Heather",
        content: "Nelly Dean mengisahkan masa lalu ketika tuan rumah Earnshaw membawa pulang bocah jalanan malang dari Liverpool bernama Heathcliff. Meski dibenci oleh kakak laki-laki Hindley, Heathcliff dan Catherine tumbuh menjadi dua jiwa liar yang tak terpisahkan di hamparan padang rumput berangin Yorkshire."
      },
      {
        title: "Bab 3 — Pengkhianatan dan Pelarian",
        content: "Setelah tuan Earnshaw meninggal, Hindley menurunkan derajat Heathcliff menjadi buruh kasar. Sementara itu, Catherine terpesona pada kemewahan keluarga Linton di Thrushcross Grange. Suatu malam, Heathcliff mendengar Catherine berkata kepada Nelly bahwa menikahinya akan merendahkan martabatnya—tanpa mendengar kalimat lanjutannya bahwa jiwa mereka sejatinya satu—lalu Heathcliff menghilang selama tiga tahun."
      },
      {
        title: "Bab 4 — Kepulangan sang Pendendam",
        content: "Heathcliff kembali sebagai pria kaya dan berwibawa, tepat ketika Catherine telah menikah dengan Edgar Linton. Dengan kecerdikan dingin, Heathcliff menguasai seluruh harta Wuthering Heights melalui utang judi Hindley dan menikahi adik Edgar, Isabella, semata-mata untuk menyiksa keluarga Linton."
      },
      {
        title: "Bab 5 — Perpisahan di Ambang Maut",
        content: "Keguncangan batin antara cintanya pada Heathcliff dan kesetiaannya pada Edgar membuat kesehatan Catherine runtuh. Tepat sebelum melahirkan putrinya, Cathy, Catherine bertemu Heathcliff untuk terakhir kalinya dalam pelukan penuh tangis dan amarah. Heathcliff bersumpah memohon arwah Catherine terus menghantuinya selama ia hidup."
      },
      {
        title: "Bab 6 — Akhir Kutukan di Bukit Berangin",
        content: "Bertahun-tahun Heathcliff menyiksa generasi kedua—Hareton dan Cathy muda—hingga ia menguasai kedua perkebunan. Namun melihat kebencian di antara mereka justru berubah menjadi cinta yang tulus, tekad dendam Heathcliff luluh ditelan kerinduan pada Catherine. Ia wafat dengan senyum tenang di kamar Catherine saat hujan turun, dan penduduk setempat sering melihat bayangan sepasang kekasih berjalan bersama di bukit."
      }
    ]
  },
  {
    id: "mexican-gothic",
    title: "Mexican Gothic",
    author: "Silvia Moreno-Garcia",
    year: 2020,
    genre: "Horor Gotik Modern",
    isbn: "9780525620785",
    coverUrl: "https://covers.openlibrary.org/b/isbn/9780525620785-M.jpg",
    tagline: "Rumah bangsawan berkabut di pegunungan Meksiko dengan rahasia spora keabadian.",
    synopsis: "Pada tahun 1950 di Kota Meksiko, sosialita cerdas Noemí Taboada menerima surat panik dari sepupunya, Catalina, yang baru menikah dan mengaku sedang diracuni di rumah keluarga suaminya, High Place. Setibanya di pegunungan berkabut El Triunfo, Noemí harus menghadapi keluarga Doyle yang penuh rahasia mematikan.",
    chapters: [
      {
        title: "Bab 1 — Surat Igauan dari High Place",
        content: "Di tengah gemerlap pesta Kota Meksiko, ayah Noemí menyerahkan sepucuk surat aneh dari sepupunya, Catalina, yang memohon diselamatkan dari rumah keluarga suaminya yang ia sebut dipenuhi bisikan dinding. Noemí berangkat sendirian naik kereta menuju kota tambang perak berkabut El Triunfo untuk memastikan keselamatan Catalina."
      },
      {
        title: "Bab 2 — Aturan Sunyi Keluarga Doyle",
        content: "High Place adalah rumah bergaya Victoria yang lembap, dingin, dan dipenuhi ukiran ular memakan ekornya sendiri. Patriark tua Howard Doyle yang lumpuh berbicara dengan obsesi mengerikan tentang kemurnian darah, sementara suaminya Catalina, Virgil, melarang Noemí berbicara keras atau mengganggu istrinya terlalu lama."
      },
      {
        title: "Bab 3 — Mimpi Buruk Berwarna Emas",
        content: "Hanya putra bungsu keluarga yang pemalu, Francis Doyle, yang bersikap ramah pada Noemí dan diam-diam membantunya mencari tabib di kota. Sementara itu, setiap malam di High Place, Noemí mulai mengalami mimpi erotis dan mengerikan tentang wanita berwajah cahaya keemasan serta dinding rumah yang bernapas dengan jamur bercahaya."
      },
      {
        title: "Bab 4 — Sejarah Gelap Tambang Perak",
        content: "Melalui catatan tabib tua Marta Duval, Noemí mengungkap tragedi pembantaian puluhan tahun lalu di High Place saat istri pertama Howard tewas secara misterius. Jamur kuno yang ditemukan di kedalaman tambang perak ternyata mampu menyimpan ingatan nenek moyang dan mengendalikan tubuh manusia yang menghirup sporanya."
      },
      {
        title: "Bab 5 — Upacara Pernikahan Darah",
        content: "Keluarga Doyle akhirnya menyingkap rencana mereka: mereka ingin menikahkan Noemí dengan Francis agar darah kuatnya menjadi inang baru bagi kesadaran abadi Howard Doyle. Saat Noemí mencoba kabur bersama Catalina, spora 'Gloom' dari seluruh ruangan rumah menjebak pikiran mereka dalam ilusi kabut mematikan."
      },
      {
        title: "Bab 6 — Membakar Akar Keabadian",
        content: "Dengan keberanian penuh, Francis memberontak melawan keluarganya sendiri dan memandu Noemí serta Catalina menuju ruang bawah tanah tempat tubuh induk jamur keabadian—jasad istri pertama Howard—bersemayam. Noemí menyulut api besar yang melahap akar jamur serta seluruh High Place, lalu melarikan diri ke fajar baru bersama Catalina dan Francis."
      }
    ]
  },
  {
    id: "the-historian",
    title: "The Historian",
    author: "Elizabeth Kostova",
    year: 2005,
    genre: "Thriller Sejarah & Vampir",
    isbn: "9780316011778",
    coverUrl: "https://covers.openlibrary.org/b/isbn/9780316011778-M.jpg",
    tagline: "Buku kosong bergambar naga yang membuka perburuan lintas benua menuju makam Vlad sang Penyula.",
    synopsis: "Seorang gadis remaja menemukan buku tua kosong berukir naga dan setumpuk surat berlabel 'Penerusku yang Terhormat' di perpustakaan ayahnya di Amsterdam. Pencarian sang ayah dan mentornya, Profesor Rossi, mengungkap bahwa legenda Vlad Dracula bukanlah mitos, melainkan sosok sejarawan abadi yang masih memburu para cendekiawan.",
    chapters: [
      {
        title: "Bab 1 — Buku Naga di Perpustakaan Ayah",
        content: "Pada tahun 1972 di Amsterdam, sang narator menemukan buku antik tanpa tulisan selain ukiran kayu seekor naga bertuliskan 'Drakulya' di halaman tengahnya. Ayahnya, Paul, dengan enggan mulai menceritakan kisah hilangnya mentor kesayangannya, Profesor Bartholomew Rossi, dua puluh tahun sebelumnya setelah menerima buku identik di meja kerjanya."
      },
      {
        title: "Bab 2 — Jejak Surat Profesor Rossi",
        content: "Melalui surat-surat tua Rossi, terungkap penyelidikannya di arsip kuno Istanbul dan biara-biara Balkan mengenai lokasi asli makam Vlad Tepes. Setiap kali Rossi mendekati kebenaran, sosok bayangan berjubah hitam muncul di perpustakaan pada malam hari dan meninggalkan jejak darah di atas meja studi."
      },
      {
        title: "Bab 3 — Persekutuan Paul dan Helen",
        content: "Dalam kilas balik tahun 1950-an, Paul muda bekerja sama dengan sejarawan brilian Helen Rossi—putri Profesor Rossi—melintasi Eropa Timur yang dingin di era Perang Dingin. Dari perpustakaan Budapest hingga arsip rahasia di Istanbul, mereka menemukan peta abad ke-15 yang disembunyikan para biarawan penjaga makam."
      },
      {
        title: "Bab 4 — Hilangnya sang Ayah di Biara",
        content: "Kembali ke tahun 1972, ayah sang narator tiba-tiba menghilang secara misterius di Prancis saat melanjutkan pencarian lama. Ditemani sejarawan muda Barley, sang narator mengikuti rangkaian petunjuk surat ayahnya menembus biara Saint-Matthieu hingga pegunungan Bulgaria demi menemukan ayahnya sebelum terlambat."
      },
      {
        title: "Bab 5 — Perpustakaan Bawah Tanah di Sveti Georgi",
        content: "Di kedalaman ruang bawah tanah sebuah biara terpencil di pegunungan Bulgaria, keluarga mereka akhirnya dipertemukan kembali dengan bahaya terbesar dalam sejarah. Vlad Dracula ternyata masih hidup—bukan sekadar monster tak berakal, melainkan kolektor buku terobsesi yang menculik para sejarawan terbaik untuk menjadi pustakawan abadinya."
      },
      {
        title: "Bab 6 — Peluru Perak di Makam Naga",
        content: "Saat Dracula bersiap mengubah mereka menjadi pengikut abadinya, Helen yang selama ini selamat muncul membawa pistol berisi peluru perak peninggalan leluhur. Pertarungan sengit di ruang makam kuno itu berakhir dengan robohnya sang pangeran kegelapan, meski bertahun-tahun kemudian buku naga lain kembali ditemukan di meja perpustakaan—mengingatkan bahwa sejarah gelap tak pernah benar-benar tidur."
      }
    ]
  },
  {
    id: "thirteenth-tale",
    title: "The Thirteenth Tale",
    author: "Diane Setterfield",
    year: 2006,
    genre: "Misteri Gotik Keluarga",
    isbn: "9780743298032",
    coverUrl: "https://covers.openlibrary.org/b/isbn/9780743298032-M.jpg",
    tagline: "Dua belas kisah yang diterbitkan, dan satu rahasia kelam tentang si kembar yang tak pernah diceritakan.",
    synopsis: "Penulis legendaris Vida Winter yang sekarat dan terkenal selalu mengarang kebohongan tentang masa lalunya akhirnya memilih penjaga toko buku antik Margaret Lea untuk menuliskan biografi sejatinya. Di rumah megah Angelfield yang dahulu terbakar, tersimpan misteri menakutkan tentang si kembar Adeline dan Emmeline.",
    chapters: [
      {
        title: "Bab 1 — Surat dari Penulis Misterius",
        content: "Margaret Lea, pecinta buku klasik yang bekerja di toko buku ayahnya, terkejut menerima surat tulisan tangan dari Vida Winter—novelis paling terkenal sekaligus paling tertutup di Inggris. Setelah menolak puluhan jurnalis, Vida yang kini sakit parah berjanji akan menceritakan kisah kebenaran hidupnya, terutama misteri 'Kisah Ketiga Belas' yang hilang dari buku pertamanya."
      },
      {
        title: "Bab 2 — Rumah Angelfield dan Si Kembar Liar",
        content: "Di rumah pedesaan Vida di Yorkshire, Margaret mulai mencatat sejarah keluarga March di rumah tua Angelfield. Lahirlah sepasang anak kembar identik berambut merah menyala: Adeline yang bengis dan penuh amarah, serta Emmeline yang lembut dan pendiam. Tanpa pengawasan ibu mereka yang labil, keduanya tumbuh liar bagai makhluk hutan."
      },
      {
        title: "Bab 3 — Pengasuh Hester dan Dokter Clifton",
        content: "Hanya pengurus rumah tangga yang keras hati dan pengasuh baru bernama Hester Barrow yang mencoba memahami ikatan aneh kedua gadis itu. Melalui catatan harian Hester yang ditemukan Margaret, terungkap bahwa Adeline dan Emmeline berkomunikasi dalam bahasa rahasia dan mulai menunjukkan perilaku berbahaya jika dipisahkan."
      },
      {
        title: "Bab 4 — Bayangan Anak Ketiga di Taman",
        content: "Saat Margaret menyelidiki reruntuhan hangus Angelfield bersama dokter setempat, Aurelius Love, ia menemukan kejanggalan kronologi yang tak cocok dengan cerita Vida. Di balik semak mawar liar dan ruang tersembunyi rumah tua itu, ternyata ada anak ketiga yang selama ini hidup sebagai 'hantu' tanpa nama di antara si kembar."
      },
      {
        title: "Bab 5 — Malam Kebakaran Angelfield",
        content: "Kebenaran tragis akhirnya tersingkap: Emmeline yang manis melahirkan bayi laki-laki, membuat Adeline dilanda kecemburuan membara. Di malam badai, api melahap seluruh rumah Angelfield. Pengasuh dan anak ketiga berhasil menyelamatkan bayi kecil itu, namun hanya satu dari si kembar yang berhasil ditarik keluar dari kobaran api."
      },
      {
        title: "Bab 6 — Identitas Sejati Vida Winter",
        content: "Margaret menyadari rahasia terbesar yang disimpan Vida sepanjang hidupnya: Vida Winter bukanlah Adeline maupun Emmeline, melainkan sang anak bayangan ketiga yang mengambil identitas penulis demi melindungi adik kembarnya yang selamat dengan jiwa terguncang. Setelah kisah ketiga belas akhirnya tuntas ditulis, Vida menutup mata dengan damai, dan Margaret menemukan ketenangan dari duka kembarnya sendiri."
      }
    ]
  },
  {
    id: "silent-patient",
    title: "The Silent Patient",
    author: "Alex Michaelides",
    year: 2019,
    genre: "Thriller Psikologis",
    isbn: "9781250301697",
    coverUrl: "https://covers.openlibrary.org/b/isbn/9781250301697-M.jpg",
    tagline: "Enam tahun kebisuan total setelah satu pembunuhan—dan sebuah lukisan berjudul Alcestis.",
    synopsis: "Pelukis terkenal Alicia Berenson menembak suaminya yang ia cintai, Gabriel, lima kali di wajah lalu membisu total selama enam tahun di rumah sakit jiwa The Grove. Psikoterapis forensik Theo Faber bertekad memecahkan kebisuan Alicia, tanpa menyadari bahwa penyelidikannya akan menyeret masa lalunya sendiri ke permukaan.",
    chapters: [
      {
        title: "Bab 1 — Potret Diri Bernama Alcestis",
        content: "Hidup Alicia Berenson dan fotografer mode Gabriel tampak sempurna hingga suatu malam polisi menemukan Gabriel terikat di kursi dengan lima luka tembak, sementara Alicia berdiri membisu dengan pisau di dekat pergelangan tangannya. Satu-satunya pernyataan Alicia sebelum bungkam selamanya adalah sebuah lukisan potret diri misterius bertajuk 'Alcestis'."
      },
      {
        title: "Bab 2 — Obsesi Theo Faber di The Grove",
        content: "Psikoterapis Theo Faber melamar bekerja di fasilitas keamanan tinggi The Grove semata-mata demi menangani Alicia yang telah dianggap mustahil disembuhkan oleh dokter lain. Di sela sesi terapi sunyi, Theo juga bergulat dengan keretakan pernikahannya sendiri setelah memergoki istrinya, Kathy, berselingkuh."
      },
      {
        title: "Bab 3 — Kunci dari Buku Harian Alicia",
        content: "Theo meyakinkan direktur rumah sakit agar memberi Alicia kanvas dan cat air, serta menyelidiki orang-orang di sekitar kehidupan lama Alicia: agen seninya Jean-Felix, sepupunya Paul, hingga tetangga pengintipnya. Dalam sesi tak terduga, Alicia menyerahkan buku harian rahasianya yang menceritakan ketakutannya akan sosok pria misterius yang mengawasinya dari luar rumah."
      },
      {
        title: "Bab 4 — Petunjuk Penguntit di Malam Pembunuhan",
        content: "Buku harian Alicia menggambarkan ketegangan psikologis menjelang malam tragedi: Gabriel meremehkan ketakutan istrinya, sementara sosok penguntit itu semakin berani mendekati jendela rumah mereka. Theo meyakini ada pihak ketiga yang menjebak Alicia atau memicu trauma masa kecilnya yang gelap."
      },
      {
        title: "Bab 5 — Dua Garis Waktu yang Bertabrakan",
        content: "Ketika Alicia akhirnya mulai berbicara singkat dan melukis adegan kebakaran rumah dengan dua sosok di dalamnya, kebenaran yang mengguncang pembaca pun meledak: kisah Theo memergoki perselingkuhan istrinya terjadi enam tahun sebelumnya, dan selingkuhan Kathy ternyata adalah Gabriel Berenson sendiri!"
      },
      {
        title: "Bab 6 — Kata Terakhir di Halaman Buku Harian",
        content: "Dialah Theo—sang penguntit bertopeng yang malam itu menyusup ke rumah Alicia, mengikat pasangan tersebut, dan memaksa Gabriel memilih nyawanya sendiri atau nyawa istrinya. Ketika Gabriel memilih dirinya sendiri, hati Alicia hancur dan ia menembak suaminya setelah Theo pergi. Kini setelah Alicia mengenali Theo dan menulis kebenaran di halaman terakhir buku hariannya yang ia sembunyikan, polisi akhirnya mengetuk pintu rumah Theo."
      }
    ]
  }
];

export interface BookVaultState {
  unlockedIds: string[];
  lastRewardId: string | null;
}

export function loadBookVault(): BookVaultState {
  try {
    const raw = localStorage.getItem(BOOKS_STORAGE_KEY);
    if (!raw) return { unlockedIds: [], lastRewardId: null };
    const parsed = JSON.parse(raw) as Partial<BookVaultState>;
    const validIds = new Set(GOTHIC_BOOKS.map((b) => b.id));
    const unlockedIds = Array.isArray(parsed.unlockedIds)
      ? parsed.unlockedIds.filter((id): id is string => typeof id === "string" && validIds.has(id))
      : [];
    return {
      unlockedIds: Array.from(new Set(unlockedIds)),
      lastRewardId: typeof parsed.lastRewardId === "string" && validIds.has(parsed.lastRewardId) ? parsed.lastRewardId : null,
    };
  } catch {
    return { unlockedIds: [], lastRewardId: null };
  }
}

export function saveBookVault(state: BookVaultState): void {
  try {
    localStorage.setItem(BOOKS_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

export function unlockNextBook(): { book: GothicBook; isNew: boolean; state: BookVaultState } {
  const state = loadBookVault();
  const locked = GOTHIC_BOOKS.filter((b) => !state.unlockedIds.includes(b.id));
  if (locked.length > 0) {
    const picked = locked[Math.floor(Math.random() * locked.length)];
    const next: BookVaultState = {
      unlockedIds: [...state.unlockedIds, picked.id],
      lastRewardId: picked.id,
    };
    saveBookVault(next);
    return { book: picked, isNew: true, state: next };
  }
  const picked = GOTHIC_BOOKS[Math.floor(Math.random() * GOTHIC_BOOKS.length)];
  const next: BookVaultState = { ...state, lastRewardId: picked.id };
  saveBookVault(next);
  return { book: picked, isNew: false, state: next };
}
