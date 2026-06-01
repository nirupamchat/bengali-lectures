// All Bengali lecture series by Swami Ishatmananda
const SERIES_DATA = [

  // ─── FLAGSHIP ──────────────────────────────────────────────────────────

  {
    id: "kathamrita-bengali",
    title: "শ্রীরামকৃষ্ণ কথামৃত",
    titleRoman: "Sri Ramakrishna Kathamrita",
    subtitle: "Gospel of Sri Ramakrishna in Bengali",
    category: ["biography", "scripture"],
    channel: "Chicago Vedanta",
    channelUrl: "https://www.youtube.com/@ChicagoVedanta",
    playlistUrl: "https://www.youtube.com/playlist?list=PLOEjrfhKOlHkuIjLlFC2ASKyJ8kupg_ex",
    episodes: 78,
    avgDuration: "~55 min",
    totalHours: "~72 hrs",
    status: "complete",
    featured: true,
    years: "2016–2023",
    views: "162,000+",
    description: "Swami Ishatmananda-r shikhyamulak alochona — Sri Ramakrishna Kathamrita (কথামৃত) — er upor bangla bhashay 78ti lecture. Iha 'Panchama Veda' namo khyata; ei series-e Sri Ramakrishna-r divya jibon o upadesh bangla bhashay bishad kore byakhya kora hoyeche. Channel-er sabcheye lokopriyo Bengali series — 162,000-er beshi total views niye.",
    descriptionEn: "78 Bengali-language lectures on the Kathamrita (কথামৃত) — the living record of Sri Ramakrishna's conversations, known as the 'Fifth Veda.' The flagship Bengali series on the channel with over 162,000 total views, spanning 7+ years. Swami Ishatmananda explains Sri Ramakrishna's divine life and teachings in deep, accessible Bengali.",
    topics: ["কথামৃত", "Kathamrita", "Sri Ramakrishna", "ভক্তি", "Bhakti", "Gospel"],
    sampleEpisodes: [
      "1. Sri Ramakrishna's Kathamrita | Swami Ishatmananda",
      "3. Can God be with Form and without Form at once?",
      "4. How a Householder can Realize God?",
      "55. Kathamrita (Bengali) | Swami Ishatmananda"
    ]
  },

  {
    id: "bhagavad-bengali",
    title: "ভাগবৎ কথা",
    titleRoman: "Bhagavat Katha",
    subtitle: "ভগবানের বাঙ্ময়ী মূর্তি — Srimad Bhagavatam in Bengali",
    category: ["scripture", "devotion"],
    channel: "Chicago Vedanta",
    channelUrl: "https://www.youtube.com/@ChicagoVedanta",
    playlistUrl: "https://www.youtube.com/playlist?list=PLOEjrfhKOlHkX-xWhigDD0XIP48HBW0Bh",
    episodes: 47,
    avgDuration: "~60 min",
    totalHours: "~47 hrs",
    status: "complete",
    featured: true,
    years: "2019–2022",
    views: "59,000+",
    description: "Srimad Bhagavatam-er upor bangla bhashay 47ti lecture — 'ভগবানের বাঙ্ময়ী মূর্তি' (Bhagavaner Bangmayi Murti) shirshoname. Iha Bhagavan-er jibit o sajiib rooper swaroopan. Videos-gulo Chicago Vedanta o Kathamrita Bhavan, Ramakrishna Math er shonyo tulir hoy.",
    descriptionEn: "47 Bengali-language lectures on Srimad Bhagavatam under the title 'ভগবানের বাঙ্ময়ী মূর্তি' (The Living Form of the Lord). A joint production with Kathamrita Bhavan, Ramakrishna Math. With 59,000+ views, this series explores the Bhagavatam as a path to realizing the living presence of the Divine.",
    topics: ["ভাগবৎ", "Bhagavatam", "ভক্তি", "Bhakti", "ভগবান", "Liberation"],
    sampleEpisodes: [
      "১ম পর্ব — ভগবানের বাঙ্ময়ী মূর্তি (Part 1)",
      "পর্ব-০২ — ভগবানের বাঙ্ময়ী মূর্তি (Part 2)",
      "পর্ব-০৩ — শ্রীভগবানের বাঙ্ময়ী মূর্তি (Part 3)"
    ]
  },

  {
    id: "uddhav-gita-bengali",
    title: "উদ্ধব গীতা",
    titleRoman: "Uddhav Gita",
    subtitle: "শ্রীকৃষ্ণের শেষ বাণী — Sri Krishna's Last Message",
    category: ["scripture", "devotion"],
    channel: "Chicago Vedanta",
    channelUrl: "https://www.youtube.com/@ChicagoVedanta",
    playlistUrl: "https://www.youtube.com/playlist?list=PLOEjrfhKOlHn6pADX4g_YHfwsifakqn6D",
    episodes: 43,
    avgDuration: "~60 min",
    totalHours: "~43 hrs",
    status: "complete",
    featured: true,
    years: "2019–2022",
    views: "51,000+",
    description: "Sri Krishna-r Uddhav-ke shesh upadesh — 'শ্রীকৃষ্ণের শেষ বাণী' (Sri Krishna's Last Words) — ei naam-e bangla bhashay 43ti lecture. Ei series Bhagavatam-er ekti obhayanto bishesh angsho. 51,000-er beshi views. Sadananda UTube channel-er shonyo tulir hoy.",
    descriptionEn: "43 Bengali-language lectures on the Uddhav Gita — Sri Krishna's final teachings to his beloved devotee Uddhav from the Srimad Bhagavatam. Called 'শ্রীকৃষ্ণের শেষ বাণী' (Sri Krishna's Last Message), this series presents the summit of Bhakti and Jnana. Over 51,000 views; co-produced with Sadananda UTube.",
    topics: ["উদ্ধব গীতা", "Uddhav Gita", "শ্রীকৃষ্ণ", "Sri Krishna", "Bhakti", "Srimad Bhagavatam"],
    sampleEpisodes: [
      "1. Uddhav Gita (Bengali)",
      "2. Uddhav Gita (Bengali)",
      "3. Uddhav Gita (Bengali)"
    ]
  },

  // ─── UPANISHADS ─────────────────────────────────────────────────────────

  {
    id: "upanishads-bengali",
    title: "উপনিষদ সমগ্র",
    titleRoman: "Upanishad Samagra",
    subtitle: "Complete Upanishads in Bengali — Isha, Kena, Katha, Prashna, Mundaka",
    category: ["upanishad"],
    channel: "Chicago Vedanta",
    channelUrl: "https://www.youtube.com/@ChicagoVedanta",
    playlistUrl: "https://www.youtube.com/playlist?list=PLOEjrfhKOlHlVL6WZRypWqylIxzB2Kpmj",
    episodes: 27,
    avgDuration: "~65 min",
    totalHours: "~29 hrs",
    status: "complete",
    featured: true,
    years: "2020–2022",
    views: "31,000+",
    description: "Bangla bhashay poanchti mukhyo Upanishad-er bistar alochona — Isha (পর্ব 1–7), Kena, Katha (কঠোপনিষদ), Prashna (প্রশ্নোপনিষদ, পর্ব 34–39), o Mundaka (মুণ্ডকোপনিষদ, পর্ব 40–41). Ekti master playlist — 27ti lecture niye Upanishad-er mukhyo bishoyobostu cover kora hoyeche.",
    descriptionEn: "A comprehensive Bengali-language Upanishad series covering five principal Upanishads in sequence: Isha (parts 1–7), Kena, Katha (parts 1–23), Prashna (parts 34–39), and Mundaka (parts 40–41). This master playlist consolidates the individual Upanishad series with 31,000+ total views.",
    topics: ["উপনিষদ", "Upanishad", "ঈশ", "Isha", "কেন", "Kena", "কঠ", "Katha", "প্রশ্ন", "Prashna", "মুণ্ডক", "Mundaka", "Vedanta"],
    sampleEpisodes: [
      "1. Isha Upanishad (Bengali) | Swami Ishatmananda",
      "2. Isha Upanishad (Bengali) | Swami Ishatmananda",
      "1. Prashna Upanishad (Bengali) | Swami Ishatmananda",
      "1. Katha Upanishad (Bengali) | Swami Ishatmananda"
    ]
  },

  {
    id: "katha-upanishad-bengali",
    title: "কঠোপনিষদ",
    titleRoman: "Katha Upanishad",
    subtitle: "Nachiketa o Yama-r sombad — Bengali",
    category: ["upanishad"],
    channel: "Chicago Vedanta",
    channelUrl: "https://www.youtube.com/@ChicagoVedanta",
    playlistUrl: "https://www.youtube.com/playlist?list=PLOEjrfhKOlHn7fwA5ZxsPfn2NYybHqCdK",
    episodes: 10,
    avgDuration: "~65 min",
    totalHours: "~11 hrs",
    status: "complete",
    featured: false,
    years: "2021–2022",
    views: "5,600+",
    description: "Bangla bhashay 10ti lecture-e Katha Upanishad (কঠোপনিষদ) — jei Upanishad-e Nachiketa o Mrityu-deb Yama-r bishoymoy sombad ache, Atman o Brahman-er swaroopan niye. Iha Upanishad Samagra playlist-er ekti obhayanto bishesh angsho ebong ekti dhyandhar bengali-te alochona.",
    descriptionEn: "10 focused Bengali-language lectures on the Katha Upanishad (কঠোপনিষদ) — the Upanishad featuring the celebrated dialogue between the boy Nachiketa and Yama (Death), revealing the nature of the Atman and the path to immortality. A dedicated subset of the larger Upanishad series.",
    topics: ["কঠোপনিষদ", "Katha Upanishad", "নচিকেতা", "Nachiketa", "যম", "Yama", "আত্মান", "Atman", "Immortality"],
    sampleEpisodes: [
      "কঠোপনিষদ, উপনিষদ (২৪পর্ব) - স্বামী ঈশাত্মানন্দ মহারাজ",
      "2. Katha Upanishad (Bengali) | Swami Ishatmananda",
      "3. Katha Upanishad (Bengali) | Swami Ishatmananda"
    ]
  },

  {
    id: "isha-upanishad-bengali",
    title: "ঈশোপনিষদ",
    titleRoman: "Isha Upanishad",
    subtitle: "Sarbam khalu idam Brahma — Bengali",
    category: ["upanishad"],
    channel: "Chicago Vedanta",
    channelUrl: "https://www.youtube.com/@ChicagoVedanta",
    playlistUrl: "https://www.youtube.com/playlist?list=PLOEjrfhKOlHnDaGhddwX37pWMX0m6KiGH",
    episodes: 6,
    avgDuration: "~60 min",
    totalHours: "~6 hrs",
    status: "complete",
    featured: false,
    years: "2020–2021",
    views: "80,000+ (Ep. 1)",
    description: "Bangla bhashay 6ti lecture-e Isha Upanishad — khub choto kintu atiboro gurutber Upanishad, jete bola hoyeche je biswer sarbo kichu Ishware paribyapto. Ei Upanishad-e Karma o Jnana-r shomonnoy shikhyano hoyeche. 1 nambor episode-e 80,000-er beshi views.",
    descriptionEn: "6 Bengali-language lectures on the Isha Upanishad — one of the shortest yet most profound Upanishads, teaching that the entire universe is pervaded by the Lord (Isha). The first episode has 80,000+ views, making it one of the most-watched Bengali uploads on the channel.",
    topics: ["ঈশোপনিষদ", "Isha Upanishad", "ব্রহ্ম", "Brahman", "Karma", "Jnana", "Advaita"],
    sampleEpisodes: [
      "1. Isha Upanishad (Bengali) | Swami Ishatmananda",
      "2. Isha Upanishad (Bengali) | Swami Ishatmananda",
      "6. Isha Upanishad (Bengali) | Swami Ishatmananda"
    ]
  },

  {
    id: "prashna-upanishad-bengali",
    title: "প্রশ্নোপনিষদ",
    titleRoman: "Prashna Upanishad",
    subtitle: "Chhoyta proshner Upanishad — Bengali",
    category: ["upanishad"],
    channel: "Chicago Vedanta",
    channelUrl: "https://www.youtube.com/@ChicagoVedanta",
    playlistUrl: "https://www.youtube.com/playlist?list=PLOEjrfhKOlHllgZoDfykcHyvJx0eENp2m",
    episodes: 2,
    avgDuration: "~69 min",
    totalHours: "~2.5 hrs",
    status: "complete",
    featured: false,
    years: "2021–2022",
    views: "28,000+",
    description: "Bangla bhashay Prashna Upanishad (প্রশ্নোপনিষদ) — chhoyta mukhyo proshner Upanishad, je prana, srishti, ghoom o jagaraner swaroopan, o Omkar-er bismoy bistarito kore byakhya kora hoyeche.",
    descriptionEn: "2 Bengali-language lectures on the Prashna Upanishad (প্রশ্নোপনিষদ) — the 'Upanishad of Six Questions,' dealing with Prana (life-force), creation, the states of sleep and waking, and the nature of the sacred syllable Om. Total 28,000+ views across both parts.",
    topics: ["প্রশ্নোপনিষদ", "Prashna Upanishad", "প্রাণ", "Prana", "ওম", "Om", "Creation"],
    sampleEpisodes: [
      "1. Prashna Upanishad (Bengali) | Swami Ishatmananda (~1 hr 2 min)",
      "2. Prashna Upanishad (Bengali) | Swami Ishatmananda (~1 hr 16 min)"
    ]
  },

  // ─── RAMKRISHNA WAY — BENGALI TALKS ─────────────────────────────────────

  {
    id: "ananda-ramakrishna",
    title: "আনন্দ ও শ্রীরামকৃষ্ণ",
    titleRoman: "Ananda o Sri Ramakrishna",
    subtitle: "Joy and Sri Ramakrishna — Bengali Discourse",
    category: ["biography", "devotion"],
    channel: "The Ramkrishna Way",
    channelUrl: "https://www.youtube.com/@The_Ramkrishna_Way",
    playlistUrl: "https://www.youtube.com/watch?v=Ghgh8U0FKp0",
    episodes: 1,
    avgDuration: "51 min",
    totalHours: "51 min",
    status: "complete",
    featured: false,
    years: "2022",
    views: "142,000+",
    description: "Swami Ishatmananda-r ekti sangitamoy o anupranitoboro Bengali baktrita — 'Ananda o Sri Ramakrishna' bishoy-e. Iha The Ramkrishna Way channel-e 142,000-er beshi views peyeche — channel-er sabcheye lokopriyo Bengali content-er modhye ekti.",
    descriptionEn: "A standalone Bengali devotional lecture on 'Joy (Ananda) and Sri Ramakrishna,' delivered by Swami Ishatmananda. One of the most widely viewed Bengali talks on The Ramkrishna Way channel with 142,000+ views.",
    topics: ["আনন্দ", "Ananda", "Joy", "শ্রীরামকৃষ্ণ", "Sri Ramakrishna", "Devotion"],
    sampleEpisodes: [
      "আনন্দ ও শ্রীরামকৃষ্ণ | Bengali speech | The Ramkrishna Way"
    ]
  },

  {
    id: "tapasya-maa-sarada",
    title: "তপস্যা ও মা সারদা",
    titleRoman: "Tapasya O Maa Sarada",
    subtitle: "Spiritual Austerity and Holy Mother — Bengali",
    category: ["biography", "devotion"],
    channel: "The Ramkrishna Way",
    channelUrl: "https://www.youtube.com/@The_Ramkrishna_Way",
    playlistUrl: "https://www.youtube.com/watch?v=hUhuhYgk7xY",
    episodes: 1,
    avgDuration: "60 min",
    totalHours: "60 min",
    status: "complete",
    featured: false,
    years: "2022",
    views: "203,000+",
    description: "Vivekananda Vedanta Society of Chicago-te pradatto Swami Ishatmananda-r ekti bikhyato Bengali baktrita — 'Tapasya o Maa Sarada' bishoy-e. 203,000-er beshi views niye iha The Ramkrishna Way channel-er sabcheye lokopriyo Bengali content. Spiritual sadhona o Ma Sarada Devi-r jibon niye alochona.",
    descriptionEn: "One of the most-viewed Bengali talks by Swami Ishatmananda, delivered at the Vivekananda Vedanta Society of Chicago. With 203,000+ views on The Ramkrishna Way channel, this lecture on spiritual austerity (Tapasya) and the Divine Mother Sarada Devi is among his most beloved Bengali discourses.",
    topics: ["তপস্যা", "Tapasya", "মা সারদা", "Holy Mother", "Sarada Devi", "Austerity", "Devotion"],
    sampleEpisodes: [
      "Tapasya O Maa Sarada | Chicago Vedanta Society | The Ramkrishna Way"
    ]
  },

  {
    id: "sriram-ramakrishna",
    title: "শ্রীরাম ও রামকৃষ্ণ",
    titleRoman: "Sriram o Ramakrishna",
    subtitle: "Advaita Ashram Kolkata — Bengali Lecture",
    category: ["biography", "philosophy"],
    channel: "The Ramkrishna Way",
    channelUrl: "https://www.youtube.com/@The_Ramkrishna_Way",
    playlistUrl: "https://www.youtube.com/watch?v=gHEgG9Moatg",
    episodes: 1,
    avgDuration: "69 min",
    totalHours: "69 min",
    status: "complete",
    featured: false,
    years: "2023",
    views: "646",
    description: "Kolkata-r Advaita Ashram-e pradatto Swami Ishatmananda-r Bengali baktrita — 'Sri Rama o Sri Ramakrishna-r madhye sombondho' bishoy-e. Ei lecture-e dui divya biography-r tulanamulok alochona kora hoyeche.",
    descriptionEn: "A Bengali lecture delivered at Advaita Ashram, Kolkata, exploring the spiritual connection between Sri Rama and Sri Ramakrishna. A comparative study of the two divine personalities by Swami Ishatmananda.",
    topics: ["শ্রীরাম", "Sri Rama", "রামকৃষ্ণ", "Ramakrishna", "Advaita Ashram", "Biography"],
    sampleEpisodes: [
      "শ্রীরাম ও রামকৃষ্ণ || স্বামী ঈশাত্মানন্দ || Advaita Ashram Kolkata"
    ]
  },

  {
    id: "dharma-path-bengali",
    title: "ধর্ম অনুসরণের পথে",
    titleRoman: "Dharma Anusaraner Pathe",
    subtitle: "On the Path of Dharma and Spirituality — Bengali",
    category: ["philosophy"],
    channel: "The Ramkrishna Way",
    channelUrl: "https://www.youtube.com/@The_Ramkrishna_Way",
    playlistUrl: "https://www.youtube.com/watch?v=jRJknAmNyEE",
    episodes: 1,
    avgDuration: "60 min",
    totalHours: "60 min",
    status: "complete",
    featured: false,
    years: "2023",
    views: "633",
    description: "Swami Ishatmananda-r Bengali baktrita — 'ধর্ম অনুসরণের পথে' (Dharmer Path-e Chola) bishoy-e. Aadhonik jibone dharmo acharon o adhyatmik jibon-er bishoy niye.",
    descriptionEn: "A Bengali discourse on walking the path of Dharma (righteousness and spiritual law) in modern life. Swami Ishatmananda draws from Vedantic and devotional sources to illuminate the principles of righteous living.",
    topics: ["ধর্ম", "Dharma", "আধ্যাত্মিকতা", "Spirituality", "Vedanta"],
    sampleEpisodes: [
      "ধর্ম অনুসরণের পথে || স্বামী ঈশাত্মানন্দ || The Ramkrishna Way"
    ]
  },

  {
    id: "ranganathananda-bengali",
    title: "স্বামী রঙ্গনাথানন্দকে যেরূপ দেখিয়াছি",
    titleRoman: "Swami Ranganathanandake Jerup Dekhiyachi",
    subtitle: "Reminiscences of Swami Ranganathananda — Bengali",
    category: ["biography"],
    channel: "The Ramkrishna Way",
    channelUrl: "https://www.youtube.com/@The_Ramkrishna_Way",
    playlistUrl: "https://www.youtube.com/watch?v=D1mw7_osxgg",
    episodes: 1,
    avgDuration: "34 min",
    totalHours: "34 min",
    status: "complete",
    featured: false,
    years: "2023",
    views: "1,200+",
    description: "Swami Ishatmananda-r byaktigoto smritikatha — Ramakrishna Mission-er bikhyato sannyasi Swami Ranganathananda-ke tini ki rupay dekhechilen, taar upor ekti aantoriik Bengali baktrita. The Ramkrishna Way channel-er ekmatrobare playlist-er bahire ekti standalone video.",
    descriptionEn: "A personal and intimate Bengali talk in which Swami Ishatmananda shares his reminiscences of Swami Ranganathananda — one of the most revered monks of the Ramakrishna Math and Mission. A standalone video not included in any playlist on The Ramkrishna Way channel.",
    topics: ["স্বামী রঙ্গনাথানন্দ", "Swami Ranganathananda", "Ramakrishna Mission", "Reminiscences", "Biography"],
    sampleEpisodes: [
      "স্বামী রঙ্গনাথানন্দকে যেরূপ দেখিয়াছি || স্বামী ঈশাত্মানন্দ"
    ]
  },

];

// ─── PRANARAM Bangla Channel ─────────────────────────────────────────────
SERIES_DATA.push(
  {
    id: "pranaram-bengali",
    title: "প্রণারাম সংকলন",
    titleRoman: "Pranaram Collection",
    subtitle: "Bengali Talks — Various Venues across Bengal",
    category: ["biography", "devotion", "philosophy"],
    channel: "PRANARAM Bangla",
    channelUrl: "https://www.youtube.com/channel/UCHwlamcG6Hej3wFcZVyBUrw",
    playlistUrl: "https://www.youtube.com/playlist?list=PLz0DZh5YWdjWjmN0dpgc8vXZe7qPqOl0m",
    episodes: 72,
    avgDuration: "~55 min",
    totalHours: "~66 hrs",
    status: "ongoing",
    featured: true,
    years: "2020–present",
    views: "N/A",
    description: "PRANARAM Bangla channel-e Swami Ishatmananda-r 72ti Bengali baktrita — Barasat Ramakrishna Math, Nabadwip, Saradeswari Ashram saha banglar bibhinna kendra theke sangriihita. Live stream, shorts o purno baktrita — ei playlist-e sabcheye beshi bengali content pawa jabe.",
    descriptionEn: "The largest single Bengali playlist — 72 lectures recorded at diverse venues across Bengal including Barasat Ramakrishna Math, Nabadwip, Saradeswari Ashram, and others. Covers live streams, short clips, and full discourses on Vedanta, devotion, and the teachings of Sri Ramakrishna. The PRANARAM Bangla channel acts as a major archive for Swami Ishatmananda's Bengali outreach.",
    topics: ["Bengali talks", "Ramakrishna Math", "Nabadwip", "Saradeswari Ashram", "Vedanta", "Devotion"],
    sampleEpisodes: [
      "Swami Ishatmananda — Bengali lecture at Barasat Ramakrishna Math",
      "Swami Ishatmananda — Nabadwip discourse",
      "Swami Ishatmananda — Saradeswari Ashram talk"
    ]
  }
);

// ─── Sadananda UTube Channel ─────────────────────────────────────────────
SERIES_DATA.push(
  {
    id: "sadananda-4-pillars",
    title: "ধর্মের চার স্তম্ভ",
    titleRoman: "Four Pillars of Religion",
    subtitle: "Sadananda UTube — Kathamrita Sangha Kolkata",
    category: ["philosophy", "scripture"],
    channel: "Sadananda UTube",
    channelUrl: "https://www.youtube.com/c/SadanandaUTube",
    playlistUrl: "https://www.youtube.com/playlist?list=PLMcUv81sbV9uWZ5DRfbO-nUuc83A0cBDb",
    episodes: 12,
    avgDuration: "~60 min",
    totalHours: "~12 hrs",
    status: "complete",
    featured: false,
    years: "2021–2022",
    views: "N/A",
    description: "Sadananda UTube channel-e Kathamrita Sangha, Tallyganj, Kolkata-r aayojan-e Swami Ishatmananda-r 12ti bangla baktrita — 'ধর্মের চার স্তম্ভ' (Dharmer Char Stambha) bishoy-e. Dharmer moularjogyo niti o Vedantic jibon-er upor alochona.",
    descriptionEn: "12 Bengali lectures on the 'Four Pillars of Religion' (Dharmer Char Stambha), arranged by Kathamrita Sangha, Tallyganj, Kolkata and hosted on Sadananda UTube channel (128K subscribers). Explores the foundational principles of Dharma from a Vedantic perspective.",
    topics: ["ধর্ম", "Dharma", "Religion", "Vedanta", "Kathamrita Sangha", "Philosophy"],
    sampleEpisodes: [
      "ধর্মের চার স্তম্ভ — পর্ব ১ | স্বামী ঈশাত্মানন্দ",
      "ধর্মের চার স্তম্ভ — পর্ব ২",
      "ধর্মের চার স্তম্ভ — পর্ব ৩"
    ]
  },
  {
    id: "sadananda-general",
    title: "স্বামী ঈশাত্মানন্দ বক্তৃতা",
    titleRoman: "Swami Ishatmananda Lectures",
    subtitle: "Sadananda UTube — General Bengali Discourses",
    category: ["biography", "devotion"],
    channel: "Sadananda UTube",
    channelUrl: "https://www.youtube.com/c/SadanandaUTube",
    playlistUrl: "https://www.youtube.com/playlist?list=PLMcUv81sbV9suF3F8lS4If7igxJzH0qKZ",
    episodes: 16,
    avgDuration: "~60 min",
    totalHours: "~16 hrs",
    status: "complete",
    featured: false,
    years: "2020–2022",
    views: "N/A",
    description: "Sadananda UTube channel-e Swami Ishatmananda-r 16ti bangla baktrita-r ekti sadharon sangrah — Vedanta, Sri Ramakrishna o aadhunik jibone adhyatmikata bishoy-e bibhinna baktrita.",
    descriptionEn: "A general collection of 16 Bengali discourses by Swami Ishatmananda hosted on Sadananda UTube (128K subscribers), covering Vedanta, the teachings of Sri Ramakrishna, and spirituality in modern life. Arranged by Kathamrita Sangha, Tallyganj, Kolkata.",
    topics: ["Bengali lectures", "Vedanta", "Sri Ramakrishna", "Kathamrita Sangha", "Spirituality"],
    sampleEpisodes: [
      "স্বামী ঈশাত্মানন্দ বক্তৃতা — Sadananda UTube",
      "Bengali discourse on Sri Ramakrishna",
      "Vedanta talk in Bengali"
    ]
  },
  {
    id: "sadananda-taki-retreat",
    title: "টাকি সোনার বাংলা আধ্যাত্মিক শিবির",
    titleRoman: "Taki Sonar Bangla Spiritual Retreat",
    subtitle: "Sadananda UTube — Retreat Lectures",
    category: ["philosophy", "devotion"],
    channel: "Sadananda UTube",
    channelUrl: "https://www.youtube.com/c/SadanandaUTube",
    playlistUrl: "https://www.youtube.com/playlist?list=PLMcUv81sbV9thChGiMeYClGItheVynJi0",
    episodes: 3,
    avgDuration: "~65 min",
    totalHours: "~3.5 hrs",
    status: "complete",
    featured: false,
    years: "2021",
    views: "N/A",
    description: "Taki, West Bengal-e ayojito 'Sonar Bangla' aadhaymik shibirere Swami Ishatmananda-r 3ti bangla baktrita. Sadananda UTube channel-e upload kora hoyeche.",
    descriptionEn: "3 Bengali lecture recordings from the 'Sonar Bangla' spiritual retreat held at Taki, West Bengal. Hosted on Sadananda UTube. A retreat format allowing for extended, in-depth Bengali discourses in a residential setting.",
    topics: ["Retreat", "Taki", "Sonar Bangla", "Spiritual camp", "West Bengal", "Vedanta"],
    sampleEpisodes: [
      "Taki Sonar Bangla Retreat — Part 1 | Swami Ishatmananda",
      "Taki Sonar Bangla Retreat — Part 2",
      "Taki Sonar Bangla Retreat — Part 3"
    ]
  }
);
