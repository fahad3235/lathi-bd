// Lathi BD — content data (all facts web-verified 2026-12-02; see README Sources).
// Sources: Wikipedia "Lathi khela", UNESCO Dhaka "Traditional Games of
// Bangladesh" (2017), heritagehub.gov.bd, The Daily Star "Roots and rules",
// inside-bangladesh.com, heritage.info.bd, historified.in.

const DATA = {
  // ---- Timeline: 7 verified milestones ----
  timeline: [
    {
      id: 'roots', year: 'c. 1700s',
      en: { title: 'Born in rural Bengal', text: 'Villagers carried bamboo sticks to defend themselves from bandits and wild animals. The stick became a martial art — part of rural Bengali life for at least three centuries.' },
      bn: { title: 'গ্রামবাংলায় জন্ম', text: 'গ্রামের মানুষ ডাকাত ও বন্য জন্তুর হাত থেকে বাঁচতে বাঁশের লাঠি বহন করত। সেই লাঠিই হয়ে উঠল মার্শাল আর্ট — অন্তত তিন শতাব্দী ধরে গ্রামবাংলার জীবনের অংশ।' },
    },
    {
      id: 'zamindar', year: '1700s–1800s',
      en: { title: 'The age of the lathials', text: 'Rich farmers and zamindars (feudal lords) hired groups of lathials — stick fighters — for protection and as a symbol of power. Duels settled disputes over land and possessions.' },
      bn: { title: 'লাঠিয়ালদের যুগ', text: 'ধনী কৃষক ও জমিদাররা সুরক্ষা ও ক্ষমতার প্রতীক হিসেবে লাঠিয়াল দল রাখতেন। জমি ও সম্পত্তির বিরোধ মীমাংসা হতো লাঠির লড়াইয়ে।' },
    },
    {
      id: 'mela', year: '1800s',
      en: { title: 'Hindu Mela showcases the art', text: 'At the 19th-century Hindu Mela in Calcutta, competitions for indigenous physical sports — wrestling and lathi khela — were organised, giving the art a public stage.' },
      bn: { title: 'হিন্দু মেলায় প্রদর্শনী', text: 'ঊনবিংশ শতাব্দীতে কলকাতার হিন্দু মেলায় কুস্তি ও লাঠি খেলাসহ দেশীয় শারীরিক ক্রীড়ার প্রতিযোগিতা আয়োজিত হয় — শিল্পটি পায় জনসমক্ষে মঞ্চ।' },
    },
    {
      id: 'bratachari', year: '1932',
      en: { title: 'Bratachari revival', text: 'Civil servant Gurusaday Dutta started the Bratachari movement to preserve Bengal\u2019s folk arts — and brought lathi khela back into education and public life.' },
      bn: { title: 'ব্রতচারী পুনরুজ্জীবন', text: 'সরকারি কর্মকর্তা গুরুসদয় দত্ত ১৯৩২ সালে ব্রতচারী আন্দোলন শুরু করেন বাংলার লোকশিল্প রক্ষায় — লাঠি খেলা ফিরে আসে শিক্ষা ও জনজীবনে।' },
    },
    {
      id: 'kushtia', year: 'until 1989',
      en: { title: 'National convention at Kushtia', text: 'An annual nationwide lathi khela convention was held in Kushtia, with troupes from all over Bangladesh. As practitioners dwindled, it is now held once every three years.' },
      bn: { title: 'কুষ্টিয়ায় জাতীয় সম্মেলন', text: '১৯৮৯ সাল পর্যন্ত কুষ্টিয়ায় প্রতি বছর জাতীয় লাঠি খেলা সম্মেলন হতো — সারা দেশের দল অংশ নিত। চর্চাকারী কমে যাওয়ায় এখন তিন বছর পর পর হয়।' },
    },
    {
      id: 'festival2016', year: 'Jan 2016',
      en: { title: '500 lathials at Kushtia', text: 'Bangladesh Lathiyal Bahini organised a two-day festival at Kushtia Government College — 500 lathials from 25 teams, from Narail, Jhenaidah, Pabna, Natore, Meherpur, Chuadanga and Jashore.' },
      bn: { title: 'কুষ্টিয়ায় ৫০০ লাঠিয়াল', text: 'বাংলাদেশ লাঠিয়াল বাহিনী কুষ্টিয়া সরকারি কলেজে দুই দিনের উৎসব করে — নড়াইল, ঝিনাইদহ, পাবনা, নাটোর, মেহেরপুর, চুয়াডাঙ্গা ও যশোরসহ ২৫ দলের ৫০০ লাঠিয়াল।' },
    },
    {
      id: 'unesco', year: '2017',
      en: { title: 'Documented by UNESCO Dhaka', text: 'UNESCO Dhaka published "Traditional Games of Bangladesh", documenting lathi khela in depth (pages 48–57) — a record of its history, rules, techniques and community role.' },
      bn: { title: 'ইউনেস্কো ঢাকার নথিভুক্তি', text: 'ইউনেস্কো ঢাকা "Traditional Games of Bangladesh" প্রকাশ করে — লাঠি খেলার ইতিহাস, নিয়ম, কৌশল ও সামাজিক ভূমিকা নথিভুক্ত হয় (পৃষ্ঠা ৪৮–৫৭)।' },
    },
  ],

  // ---- Glossary ----
  glossary: [
    { term: 'Lathi', bn: 'লাঠি', en: 'The bamboo stick itself — 6 to 8 feet long, made of male bamboo, sometimes bound with iron rings.', bnb: 'বাঁশের লাঠি — ৬ থেকে ৮ ফুট লম্বা, পুরুষ বাঁশের তৈরি, মাঝে মাঝে লোহার রিং বাঁধা থাকে।' },
    { term: 'Lathial', bn: 'লাঠিয়াল', en: 'A practitioner of lathi khela; historically, a hired stick-fighter and guard.', bnb: 'লাঠি খেলার চর্চাকারী; ঐতিহাসিকভাবে ভাড়াটে লাঠি-যোদ্ধা ও প্রহরী।' },
    { term: 'Bari', bn: 'বাড়ি', en: 'A shorter stick, wielded like a baton or bludgeon.', bnb: 'ছোট লাঠি — লাঠির মতো করে চালানো হয়।' },
    { term: 'Ustad', bn: 'ওস্তাদ', en: 'Teacher or master — lathi skills are traditionally passed from ustad to student.', bnb: 'শিক্ষক বা গুরু — লাঠির বিদ্যা ঐতিহ্যগতভাবে ওস্তাদের কাছ থেকে শিষ্যের কাছে যায়।' },
    { term: 'Lathi Khela', bn: 'লাঠি খেলা', en: 'Literally "stick game" — lathi (stick) + khela (game/sport).', bnb: 'আক্ষরিক অর্থ "লাঠির খেলা" — লাঠি + খেলা।' },
    { term: 'Chamdi', bn: 'চামদি', en: 'A similar stick sport played during Eid in North Bengal.', bnb: 'উত্তরবঙ্গে ঈদের সময় খেলা একই ধরনের লাঠির খেলা।' },
  ],

  // ---- Moves: 6 documented forms + 6 foundational drills ----
  moves: [
    { id: 'baoi-jhak', cat: 'performance', diff: 3,
      en: { name: 'Baoi Jhak', desc: 'Group stick-fighting display — a troupe performs coordinated attacks and blocks in formation, to drum beats.', tip: 'Watch the rhythm first: the group moves as one body, not as solo fighters.' },
      bn: { name: 'বাওই ঝাঁক', desc: 'দলগত লাঠি-লড়াইয়ের প্রদর্শনী — ঢোলের তালে সারিবদ্ধভাবে সমন্বিত আক্রমণ ও প্রতিরোধ।', tip: 'আগে ছন্দটি দেখুন: দলটি একক যোদ্ধা নয়, এক দেহের মতো চলে।' } },
    { id: 'nori-bari', cat: 'performance', diff: 2,
      en: { name: 'Nori Bari', desc: 'Mock stick-fight, once fought with stick and shield. Two lathials spar in choreographed sequences — striking and deflecting in a rhythm like dance.', tip: 'Every movement has a purpose: strikes are pulled, blocks are real, timing is everything.' },
      bn: { name: 'নরি বাড়ি', desc: 'ছদ্ম লাঠি-লড়াই — একসময় লাঠি ও ঢাল নিয়ে খেলা হতো। দুই লাঠিয়াল ছন্দোবদ্ধ ধারায় আঘাত ও প্রতিরোধ করেন — যেন নাচ।', tip: 'প্রতিটি নড়াচড়ার উদ্দেশ্য আছে: আঘাত টানা হয়, প্রতিরোধ সত্যিকারের, সময়জ্ঞানই সব।' } },
    { id: 'dao-khela', cat: 'performance', diff: 3,
      en: { name: 'Dao Khela', desc: 'Mock combat with dao (machete-like blades) — a preserved weapon form, performed as a controlled demonstration, never a real fight.', tip: 'Performance only: blunt practice blades, agreed sequences, and a clear floor.' },
      bn: { name: 'দাও খেলা', desc: 'দা (কাস্তের মতো অস্ত্র) দিয়ে ছদ্ম লড়াই — সংরক্ষিত অস্ত্র-রূপ, নিয়ন্ত্রিত প্রদর্শনী হিসেবে করা হয়, আসল লড়াই নয়।', tip: 'শুধু প্রদর্শনী: ভোঁতা অনুশীলনী অস্ত্র, নির্ধারিত ধারা, পরিষ্কার মাঠ।' } },
    { id: 'fala-khela', cat: 'performance', diff: 3,
      en: { name: 'Fala Khela', desc: 'Mock fight with sharp weapons, performed by lathial troupes as part of festival displays alongside dao khela and chhuri dance.', tip: 'Part of the festival set — always choreographed, always with distance agreed in advance.' },
      bn: { name: 'ফালা খেলা', desc: 'ধারালো অস্ত্রের ছদ্ম লড়াই — উৎসবের প্রদর্শনীতে দাও খেলা ও ছুরি নাচের পাশাপাশি পরিবেশিত হয়।', tip: 'উৎসবের সেটের অংশ — সবসময় ছন্দোবদ্ধ, দূরত্ব আগেই নির্ধারিত।' } },
    { id: 'chhuri-dance', cat: 'performance', diff: 2,
      en: { name: 'Chhuri Dance', desc: 'Rhythmic blade dance — lathials move with small blades to music, blending footwork, spins and display flourishes.', tip: 'Feet first: the dance is won or lost on footwork, not on the blade.' },
      bn: { name: 'ছুরি নাচ', desc: 'ছন্দোবদ্ধ ছুরির নাচ — লাঠিয়ালরা সঙ্গীতের তালে ছোট ছুরি নিয়ে পায়ের কাজ, ঘূর্ণন ও প্রদর্শনী করেন।', tip: 'আগে পা: এই নাচে জয়-পরাজয় ছুরিতে নয়, পায়ের কাজে।' } },
    { id: 'fara-khela', cat: 'performance', diff: 3,
      en: { name: 'Fara Khela', desc: 'Mock sword-fighting, preserved today as a demonstration form — lathials learn it alongside dao khela as part of the full weapon set.', tip: 'Learn the footwork from nori bari first; the blade only follows the feet.' },
      bn: { name: 'ফারা খেলা', desc: 'ছদ্ম তলোয়ার-লড়াই — আজ প্রদর্শনী-রূপে সংরক্ষিত; লাঠিয়ালরা দাও খেলার পাশাপাশি এটি শেখেন।', tip: 'আগে নরি বাড়ির পায়ের কাজ শিখুন; তলোয়ার শুধু পায়ের অনুসরণ করে।' } },
    { id: 'guard-stance', cat: 'footwork', diff: 1,
      en: { name: 'Guard Stance', desc: 'Foundational drill: feet shoulder-width, knees soft, lathi held across the body. Practitioners traditionally fight upright, with the centre of energy at the chest.', tip: 'Stay upright and relaxed — tension in the shoulders slows the block.' },
      bn: { name: 'প্রতিরোধ ভঙ্গি', desc: 'মৌলিক অনুশীলন: পা কাঁধ-প্রস্থে, হাঁটু নরম, লাঠি শরীরের আড়াআড়ি ধরা। ঐতিহ্যগতভাবে লাঠিয়ালরা সোজা হয়ে, বুককে কেন্দ্র করে লড়েন।', tip: 'সোজা ও স্বচ্ছন্দ থাকুন — কাঁধের টান প্রতিরোধকে ধীর করে।' } },
    { id: 'overhead-strike', cat: 'strike', diff: 1,
      en: { name: 'Overhead Strike', desc: 'Foundational drill: raise the lathi with both hands and bring it down in a controlled arc. Hold one end to strike with the other, keeping the grip firm through the swing.', tip: 'Power comes from the hips and the step, not from the arms alone.' },
      bn: { name: 'উপর থেকে আঘাত', desc: 'মৌলিক অনুশীলন: দুই হাতে লাঠি তুলে নিয়ন্ত্রিত চাপে নামানো। এক প্রান্ত ধরে অন্য প্রান্ত দিয়ে আঘাত, দোলের সময় মুঠো শক্ত রাখা।', tip: 'শক্তি আসে কোমর ও পদক্ষেপ থেকে, শুধু হাত থেকে নয়।' } },
    { id: 'side-strike', cat: 'strike', diff: 2,
      en: { name: 'Side Strike', desc: 'Foundational drill: a horizontal sweep across the body, pivoting on the back foot. The lathi moves in a wide circle — the grip sits near the middle for control.', tip: 'Pivot first, swing second — the turn gives the strike its reach.' },
      bn: { name: 'পাশ থেকে আঘাত', desc: 'মৌলিক অনুশীলন: পেছনের পায়ে ঘুরে শরীরের আড়াআড়ি অনুভূমিক আঘাত। লাঠি বড় বৃত্তে ঘোরে — নিয়ন্ত্রণের জন্য মুঠো মাঝখানের কাছে থাকে।', tip: 'আগে ঘুরুন, তারপর আঘাত — ঘূর্ণনই আঘাতে পৌঁছ দেয়।' } },
    { id: 'block-parry', cat: 'defence', diff: 2,
      en: { name: 'Block & Parry', desc: 'Foundational drill: meet an incoming strike with the middle of your lathi, held across the body, then deflect it aside. The lathi is moved in circles, grip in the middle, to defend.', tip: 'Block with the strong middle of the stick, never with the tip — and step offline as you parry.' },
      bn: { name: 'প্রতিরোধ ও ঠেকানো', desc: 'মৌলিক অনুশীলন: আসা আঘাতকে নিজের লাঠির মাঝখান দিয়ে শরীরের আড়াআড়ি ধরে ঠেকিয়ে পাশে সরিয়ে দেওয়া। প্রতিরোধে লাঠি বৃত্তাকারে ঘোরে, মুঠো মাঝখানে থাকে।', tip: 'লাঠির শক্ত মাঝখান দিয়ে ঠেকান, ডগা দিয়ে নয় — আর ঠেকানোর সময় পাশে সরে যান।' } },
    { id: 'spin-twirl', cat: 'footwork', diff: 3,
      en: { name: 'Spin & Twirl', desc: 'Foundational drill: spin the lathi in fast circles around the body, grip in the middle, to deflect blows from any side. A lathial\u2019s skill is proven by spinning the stick with extreme agility.', tip: 'Start slow with a light practice stick — speed without control is just noise.' },
      bn: { name: 'ঘূর্ণন', desc: 'মৌলিক অনুশীলন: লাঠি শরীরের চারপাশে দ্রুত বৃত্তাকারে ঘোরানো, মুঠো মাঝখানে, যেকোনো দিকের আঘাত ঠেকাতে। লাঠিয়ালের দক্ষতার প্রমাণ চরম চটপটে ঘূর্ণনে।', tip: 'হালকা অনুশীলনী লাঠি দিয়ে ধীরে শুরু করুন — নিয়ন্ত্রণ ছাড়া গতি শুধু শব্দ।' } },
    { id: 'step-drill', cat: 'footwork', diff: 1,
      en: { name: 'Step Drill', desc: 'Foundational drill: advance, retreat and sidestep in rhythm while keeping the guard. Footwork matters as much as the hands — feet and hands must move in coordination.', tip: 'Practise the steps without the stick first, then add the lathi once the feet are sure.' },
      bn: { name: 'পদক্ষেপ অনুশীলন', desc: 'মৌলিক অনুশীলন: প্রতিরোধ ভঙ্গি ধরে ছন্দে এগোনো, পেছানো ও পাশে সরা। পায়ের কাজ হাতের মতোই গুরুত্বপূর্ণ — পা ও হাতের সমন্বয় চাই।', tip: 'আগে লাঠি ছাড়া পদক্ষেপ অনুশীলন করুন, পা নিশ্চিত হলে লাঠি যোগ করুন।' } },
  ],

  // ---- Safety & etiquette ----
  safety: [
    { en: 'Train with a partner and an ustad (teacher) — never practise strikes alone against a person.', bn: 'সঙ্গী ও ওস্তাদের (শিক্ষক) সঙ্গে অনুশীলন করুন — কারও বিরুদ্ধে একা আঘাতের অনুশীলন করবেন না।' },
    { en: 'Use a light practice stick and agreed, pulled strikes for mock fights — full-force hits injure.', bn: 'ছদ্ম লড়াইয়ে হালকা অনুশীলনী লাঠি ও সম্মত, টানা আঘাত ব্যবহার করুন — পূর্ণ শক্তির আঘাতে আঘাত লাগে।' },
    { en: 'Clear the floor: no stones, no bystanders inside the swing circle, and a spotter for spins.', bn: 'মাঠ পরিষ্কার রাখুন: দোলের বৃত্তে পাথর বা দর্শক নয়, ঘূর্ণনের সময় একজন পর্যবেক্ষক রাখুন।' },
    { en: 'Protect eyes, head and hands — a bamboo tip to the face can blind. Stop at once if anyone is hurt.', bn: 'চোখ, মাথা ও হাত সুরক্ষিত রাখুন — মুখে বাঁশের ডগা লাগলে চোখ নষ্ট হতে পারে। কেউ আহত হলে সঙ্গে সঙ্গে থামুন।' },
    { en: 'Respect the ustad and the troupe: the art is passed down, not invented on the spot.', bn: 'ওস্তাদ ও দলকে সম্মান করুন: এই বিদ্যা উত্তরাধিকারসূত্রে আসে, ঘটনাস্থলে উদ্ভাবিত হয় না।' },
    { en: 'Lathi khela is heritage and sport — never use it to threaten, settle scores or show off.', bn: 'লাঠি খেলা ঐতিহ্য ও ক্রীড়া — ভয় দেখাতে, প্রতিশোধ নিতে বা দেখানোর জন্য এটি ব্যবহার করবেন না।' },
  ],

  // ---- Quiz: 10 verified questions ----
  quiz: [
    { q: { en: 'What does the Bengali word "lathi" mean?', bn: 'বাংলা "লাঠি" শব্দের অর্থ কী?' },
      options: { en: ['Stick', 'Sword', 'Shield', 'Drum'], bn: ['লাঠি', 'তলোয়ার', 'ঢাল', 'ঢোল'] },
      answer: 0, fact: { en: 'Lathi means stick; khela means game — "stick game".', bn: 'লাঠি মানে লাঠি; খেলা মানে খেলা — "লাঠির খেলা"।' } },
    { q: { en: 'What is a practitioner of lathi khela called?', bn: 'লাঠি খেলার চর্চাকারীকে কী বলা হয়?' },
      options: { en: ['Lathial', 'Kushtia', 'Bratachari', 'Zamindar'], bn: ['লাঠিয়াল', 'কুষ্টিয়া', 'ব্রতচারী', 'জমিদার'] },
      answer: 0, fact: { en: 'A practitioner is known as a lathial.', bn: 'চর্চাকারী লাঠিয়াল নামে পরিচিত।' } },
    { q: { en: 'How long is a typical lathi?', bn: 'একটি সাধারণ লাঠি কত লম্বা হয়?' },
      options: { en: ['6 to 8 feet', '2 to 3 feet', '10 to 12 feet', '4 to 5 feet'], bn: ['৬ থেকে ৮ ফুট', '২ থেকে ৩ ফুট', '১০ থেকে ১২ ফুট', '৪ থেকে ৫ ফুট'] },
      answer: 0, fact: { en: 'A typical lathi measures 6 to 8 feet (2 to 2.4 m), made of male bamboo.', bn: 'সাধারণ লাঠি ৬ থেকে ৮ ফুট (২ থেকে ২.৪ মিটার) লম্বা, পুরুষ বাঁশের তৈরি।' } },
    { q: { en: 'What is a lathi usually made of?', bn: 'লাঠি সাধারণত কী দিয়ে তৈরি?' },
      options: { en: ['Male bamboo', 'Iron pipe', 'Teak wood', 'Plastic'], bn: ['পুরুষ বাঁশ', 'লোহার পাইপ', 'সেগুন কাঠ', 'প্লাস্টিক'] },
      answer: 0, fact: { en: 'Male bamboo, sometimes bound at intervals with iron rings.', bn: 'পুরুষ বাঁশ, মাঝে মাঝে লোহার রিং বাঁধা থাকে।' } },
    { q: { en: 'Where was the annual national lathi khela convention held until 1989?', bn: '১৯৮৯ সাল পর্যন্ত বার্ষিক জাতীয় লাঠি খেলা সম্মেলন কোথায় হতো?' },
      options: { en: ['Kushtia', 'Sylhet', 'Chattogram', 'Rajshahi'], bn: ['কুষ্টিয়া', 'সিলেট', 'চট্টগ্রাম', 'রাজশাহী'] },
      answer: 0, fact: { en: 'Kushtia hosted the annual convention; it is now held once every three years.', bn: 'কুষ্টিয়ায় বার্ষিক সম্মেলন হতো; এখন তিন বছর পর পর হয়।' } },
    { q: { en: 'Who revived lathi khela through the Bratachari movement in 1932?', bn: '১৯৩২ সালে ব্রতচারী আন্দোলনের মাধ্যমে লাঠি খেলাকে কে পুনরুজ্জীবিত করেন?' },
      options: { en: ['Gurusaday Dutta', 'Kazi Nazrul Islam', 'Rabindranath Tagore', 'Sher-e-Bangla'], bn: ['গুরুসদয় দত্ত', 'কাজী নজরুল ইসলাম', 'রবীন্দ্রনাথ ঠাকুর', 'শেরে বাংলা'] },
      answer: 0, fact: { en: 'Gurusaday Dutta started the Bratachari movement in 1932 to preserve Bengal\u2019s folk arts.', bn: 'গুরুসদয় দত্ত ১৯৩২ সালে ব্রতচারী আন্দোলন শুরু করেন বাংলার লোকশিল্প রক্ষায়।' } },
    { q: { en: 'What is Baoi Jhak?', bn: 'বাওই ঝাঁক কী?' },
      options: { en: ['A group stick-fight display', 'A solo sword dance', 'A bamboo flute', 'A wrestling hold'], bn: ['দলগত লাঠি-লড়াইয়ের প্রদর্শনী', 'একক তলোয়ার নাচ', 'বাঁশের বাঁশি', 'কুস্তির প্যাঁচ'] },
      answer: 0, fact: { en: 'Baoi Jhak is a group fight performed by a lathial troupe.', bn: 'বাওই ঝাঁক লাঠিয়াল দলের দলগত লড়াই।' } },
    { q: { en: 'What is Nori Bari?', bn: 'নরি বাড়ি কী?' },
      options: { en: ['A mock stick-fight', 'A harvest festival', 'A type of drum', 'A bamboo raft'], bn: ['ছদ্ম লাঠি-লড়াই', 'ফসল কাটার উৎসব', 'এক ধরনের ঢোল', 'বাঁশের ভেলা'] },
      answer: 0, fact: { en: 'Nori Bari is a mock fight with sticks, once fought with stick and shield.', bn: 'নরি বাড়ি লাঠি দিয়ে ছদ্ম লড়াই — একসময় লাঠি ও ঢাল নিয়ে খেলা হতো।' } },
    { q: { en: 'How many lathials took part in the January 2016 Kushtia festival?', bn: '২০১৬ সালের জানুয়ারিতে কুষ্টিয়া উৎসবে কতজন লাঠিয়াল অংশ নিয়েছিলেন?' },
      options: { en: ['500', '50', '150', '1000'], bn: ['৫০০', '৫০', '১৫০', '১০০০'] },
      answer: 0, fact: { en: '500 lathials from 25 teams took part at Kushtia Government College.', bn: 'কুষ্টিয়া সরকারি কলেজে ২৫ দলের ৫০০ লাঠিয়াল অংশ নিয়েছিলেন।' } },
    { q: { en: 'The proverb "jiski lathi uski bhains" means…', bn: '"জিসকি লাঠি উসকি ভঁইস" প্রবাদটির অর্থ…' },
      options: { en: ['Whoever holds the stick owns the buffalo', 'The stick is mightier than the sword', 'Practice makes the lathial', 'A long stick wins every fight'], bn: ['যার হাতে লাঠি, মহিষ তার', 'লাঠি তলোয়ারের চেয়ে শক্তিশালী', 'অভ্যাসেই লাঠিয়াল', 'লম্বা লাঠিই প্রতিটি লড়াই জেতে'] },
      answer: 0, fact: { en: 'The proverb links the lathi to power — whoever holds the stick owns the buffalo.', bn: 'প্রবাদটি লাঠিকে ক্ষমতার সঙ্গে যুক্ত করে — যার হাতে লাঠি, মহিষ তার।' } },
  ],

  // Districts where troupes took part in the 2016 Kushtia festival
  districts: ['Kushtia', 'Narail', 'Jhenaidah', 'Pabna', 'Natore', 'Meherpur', 'Chuadanga', 'Jashore'],
};
