/**
 * Teach-Back Bilingual i18n Dictionary & Switcher
 * Persists selected language ('en' | 'bn') across pages via localStorage
 */
const TeachBackI18n = (function () {
  const STORAGE_KEY = 'teachback_lang';

  const translations = {
    en: {
      // Global Navigation & Shared
      brand: "Teach-Back",
      brand_sub: "Learn by Teaching Rihin",
      nav_home: "Home",
      nav_how: "How It Works",
      nav_curriculum: "Curriculum",
      nav_sdg: "Mission & SDG 4",
      nav_student: "Student Portal",
      nav_teacher: "Teacher Portal",
      nav_signin: "Sign In",
      nav_signout: "Sign Out",
      nav_start: "Start Teaching",
      low_data: "Low-Data",
      lang_toggle: "বাংলা",
      sdg_pill: "UN SDG 4 · Quality Education",
      footer_note: "Teach-Back · Active Learning Platform · UN SDG 4",
      footer_ai: "Rihin is a virtual classmate who makes mistakes on purpose.",

      // Landing Page
      hero_title: "Don't just ask AI for answers. Teach Rihin instead.",
      hero_sub: "Rihin is a confused virtual classmate holding hidden misconceptions. Explain concepts in English or বাংলা, watch his Understanding Meter rise, and discover what you truly know.",
      hero_cta: "Teach Rihin Now",
      hero_secondary: "Explore Topics",
      rihin_card_name: "Rihin · Classmate",
      rihin_confused: "Confused · Needs your explanation",
      rihin_aha: "Aha! Misconception resolved!",
      rihin_quote_1: "\"Wait… don't plants just eat soil through their roots like we eat rice?\"",
      rihin_quote_2: "\"Oh! So roots only drink water, and leaves actually make glucose using sunlight?\"",
      meter_label: "Rihin's Understanding",
      hero_demo_btn: "Try correcting Rihin",
      hero_demo_reset: "Reset demo",
      how_title: "How Teach-Back Works in 4 Steps",
      how_sub: "Built on the Protégé Effect: teaching someone else helps you retain up to 90% of a concept.",
      step1_t: "1. Pick a topic",
      step1_d: "Choose Photosynthesis, Quadratic Equations, or Newton's Laws aligned with NCTB curriculum.",
      step2_t: "2. Teach by voice or text",
      step2_d: "Explain clearly to Rihin. He challenges vague answers and holds realistic misconceptions.",
      step3_t: "3. Watch Rihin learn",
      step3_d: "See the live Understanding Meter climb and flip open misconceptions to Resolved.",
      step4_t: "4. Get your teaching report",
      step4_d: "Review your explanation clarity score while teachers spot class-wide gaps in real time.",
      impact_title: "Designed for Classrooms Across Bangladesh",
      impact_sub: "With 40–60 students per classroom, teachers rarely have time to hear every student explain concepts out loud. Teach-Back works on entry-level Android phones over 3G, supports Bangla voice, and generates class-wide misconception heatmaps.",
      stat_1: "Low-Data Mode (<50KB)",
      stat_2: "Bilingual Voice & Text",
      stat_3: "Free & Accessible for All",
      sdg_card_t: "Inclusive, equitable active learning",
      sdg_card_d: "Rihin is an AI classmate who can be wrong—never used for high-stakes grading, always built to cultivate critical thinking and self-confidence.",

      // Topic Picker
      picker_title: "What will you teach Rihin today?",
      picker_subtitle: "Pick an NCTB topic, choose Rihin's personality, and explain it in your own words.",
      picker_search: "Search topic or concept...",
      filter_all: "All Subjects",
      filter_science: "Science",
      filter_math: "Math",
      filter_physics: "Physics",
      filter_ict: "ICT",
      t1_name: "Photosynthesis",
      t1_grade: "Class 7–9 · General Science",
      t1_desc: "Sunlight, chlorophyll, and stomata. Rihin thinks plants eat soil directly.",
      t1_meta: "5 Concepts · 2 Key Misconceptions",
      t2_name: "Quadratic Equations",
      t2_grade: "Class 9–10 · Mathematics",
      t2_desc: "ax² + bx + c = 0, roots, factoring, and the discriminant.",
      t2_meta: "5 Concepts · 2 Misconceptions",
      t3_name: "Newton's Laws of Motion",
      t3_grade: "Class 9–11 · Physics",
      t3_desc: "Inertia, F = ma, and why action-reaction pairs act on different objects.",
      t3_meta: "5 Concepts · 3 Misconceptions",
      t4_name: "Electric Current & Resistance",
      t4_grade: "Class 8–10 · Physics",
      t4_desc: "Ohm's Law, voltage vs current, and electron flow in circuits.",
      t4_meta: "4 Concepts · 2 Misconceptions",
      pers_label: "Rihin's personality",
      p_curious: "Curious",
      p_stubborn: "Stubborn",
      p_overconfident: "Overconfident",
      p_shy: "Hesitant",
      p_curious_desc: "Asks \"Why?\" frequently and responds eagerly to relatable real-life analogies.",
      p_stubborn_desc: "Clings tightly to common misconceptions until you provide crystal-clear counter-evidence.",
      p_overconfident_desc: "Thinks he knows everything—spot his subtle blunders and challenge him gently!",
      p_shy_desc: "Second-guesses himself and needs step-by-step encouragement to connect ideas.",
      lang_mode_label: "Language mode",
      mode_en: "English",
      mode_bn: "বাংলা (Bangla)",
      mode_banglish: "Banglish (বাংলা-English)",
      consent: "Rihin is an AI classmate who may be wrong. Teach-Back is for practice and self-reflection—not high-stakes grading.",
      start_btn: "Start Teaching Rihin",

      // Session
      turn_label: "Turn",
      topic_title: "Photosynthesis",
      end_btn: "Finish Session",
      misc_title: "Rihin's Hidden Misconceptions",
      mic_label: "Speak in English or বাংলা",
      send_label: "Send explanation",
      placeholder: "Explain in your own words (e.g. roots absorb water, not solid food)...",
      rihin_name: "Rihin",
      mood_confused: "Confused",
      mood_thinking: "Thinking...",
      mood_aha: "Aha! Understood!",
      status_confused: "Explain clearly to boost his understanding.",
      status_aha: "Great explanation! Rihin overcame a misconception.",
      quick_hint_label: "Suggested guidance:",
      rihin_intro: "Hey! I'm confused about photosynthesis. Doesn't the plant just absorb food from the soil through its roots? And doesn't it happen at night?",

      // Report
      page_title: "Teaching Report",
      topic_pill: "Photosynthesis · 8 Turns",
      hero_heading: "Great teaching session!",
      hero_sub: "Rihin's understanding rose from 18% to 84%.",
      score_label: "Clarity Score",
      well_title: "Explained Well",
      w1: "Sunlight as energy source",
      w2: "Roots absorb water, not food",
      w3: "Glucose made in leaves",
      missed_title: "Concepts Missed",
      m1: "Role of stomata in CO₂ intake",
      m2: "Oxygen released as byproduct",
      misc_heading: "Rihin's Misconceptions",
      mc1: "\"Plants eat soil like food\"",
      mc2: "\"Photosynthesis happens only at night\"",
      mc3: "\"Plants don't need carbon dioxide\"",
      res: "Resolved",
      open: "Unresolved",
      next_heading: "Tips for Your Next Session",
      tip1: "Explain how microscopic leaf pores (stomata) allow CO₂ gas exchange.",
      tip2: "Give an everyday analogy for why oxygen is a byproduct vital for animals.",
      btn_dash: "Back to Dashboard",
      btn_again: "Teach Another Topic",
      print_btn: "Print / Save PDF",

      // Student Dashboard
      welcome_tag: "Student Portal",
      greeting: "Welcome back, Nusrat",
      greeting_sub: "You've helped Rihin resolve 7 misconceptions this week.",
      new_session: "Teach Rihin",
      streak_label: "Daily Streak",
      streak_val: "5 Days",
      streak_note: "Top 5% active student this month!",
      avg_label: "Avg. Teaching Clarity",
      avg_note: "Across 4 completed sessions",
      mastery_title: "Concept Mastery",
      bkt_tag: "Bayesian Knowledge Tracing",
      c1: "Light-Dependent Reactions",
      c2: "Glucose Synthesis",
      c3: "Quadratic Discriminant",
      c4: "Newton's Third Law",
      history_title: "Past Teaching Sessions",
      s1_t: "Photosynthesis · Curious Rihin",
      s1_d: "Today · 2/2 misconceptions resolved",
      s2_t: "Quadratic Equations · Stubborn Rihin",
      s2_d: "Yesterday · 1/2 resolved",
      s3_t: "Newton's Laws · Overconfident Rihin",
      s3_d: "3 days ago · 2/3 resolved",

      // Teacher Dashboard
      teacher_brand: "Teach-Back · Educator",
      class_title: "Class 8 Science · Section B",
      class_sub: "34 active students · Real-time misconception heatmap from Rihin sessions",
      anon_btn: "Anonymise Names",
      export_btn: "Export Class Report",
      join_code_lbl: "Class Join Code",
      heatmap_title: "Classroom Misconception Heatmap",
      heatmap_hint: "Click any cell to see student breakdown & teaching suggestions",
      h1_t: "Soil = Food",
      h2_t: "Night Only",
      h3_t: "CO₂ Intake",
      h4_t: "Discriminant",
      h5_t: "Mass & Gravity",
      h6_t: "3rd Law Pairs",
      students_title: "Student Progress Roster",
      st1_meta: "4 sessions · 7 resolved",
      st2_meta: "2 sessions · 3 resolved",
      st3_meta: "5 sessions · 9 resolved",
      st_view_report: "View Report",

      // Auth
      auth_title_signin: "Sign in to Teach-Back",
      auth_title_signup: "Create your free account",
      auth_sub: "Continue teaching Rihin or check your class dashboard.",
      role_student: "Student",
      role_teacher: "Teacher",
      email_label: "Email",
      pass_label: "Password",
      name_label: "Full Name",
      school_label: "School or College Name",
      submit_btn_signin: "Sign In",
      submit_btn_signup: "Create Account",
      switch_to_signup: "New to Teach-Back? Create a free student/teacher account",
      switch_to_signin: "Already have an account? Sign in here",

      // About & SDG 4 Page
      sdg_title: "Transforming Education in Bangladesh Through Teaching AI",
      sdg_subtitle: "How Teach-Back shifts students from passive rote memorization to active deep mastery, advancing UN Sustainable Development Goal 4.",
      sdg_target_41: "Target 4.1: Quality Primary & Secondary Education",
      sdg_target_41_desc: "Ensures all girls and boys complete free, equitable, and quality primary and secondary education leading to relevant and effective learning outcomes.",
      sdg_target_45: "Target 4.5: Eliminate Disparities & Ensure Equal Access",
      sdg_target_45_desc: "Eliminates gender and socioeconomic disparities in education by running on entry-level 3G mobile phones with zero data fees.",
      sdg_target_4c: "Target 4.c: Substantially Increase Qualified Teachers",
      sdg_target_4c_desc: "Empowers overburdened teachers with automated diagnostic misconception heatmaps so they can address root difficulties immediately."
    },

    bn: {
      // Global Navigation & Shared
      brand: "টিচ-ব্যাক",
      brand_sub: "রিহিনকে শিখিয়ে নিজে শেখো",
      nav_home: "হোম",
      nav_how: "কীভাবে কাজ করে",
      nav_curriculum: "পাঠ্যসূচি",
      nav_sdg: "উদ্দেশ্য ও SDG 4",
      nav_student: "শিক্ষার্থী পোর্টাল",
      nav_teacher: "শিক্ষক পোর্টাল",
      nav_signin: "সাইন ইন",
      nav_signout: "সাইন আউট",
      nav_start: "শেখানো শুরু করো",
      low_data: "লো-ডেটা মোড",
      lang_toggle: "EN",
      sdg_pill: "জাতিসংঘ SDG 4 · মানসম্মত শিক্ষা",
      footer_note: "টিচ-ব্যাক · সক্রিয় শিখন প্ল্যাটফর্ম · জাতিসংঘ SDG 4",
      footer_ai: "রিহিন একটি কাল্পনিক এআই সহপাঠী যা ইচ্ছাকৃতভাবে ভুল ধারণা পোষণ করে।",

      // Landing Page
      hero_title: "AI-এর কাছে তৈরি উত্তর নয়, এবার রিহিনকে শেখাও।",
      hero_sub: "রিহিন তোমার একজন বিভ্রান্ত ভার্চুয়াল সহপাঠী, যার কিছু ভুল ধারণা আছে। ইংরেজি বা বাংলায় বুঝিয়ে বলো, তার বোঝার মিটার বাড়তে দেখো, আর নিজের ধারণা যাচাই করো।",
      hero_cta: "এখনই রিহিনকে শেখাও",
      hero_secondary: "বিষয়গুলো দেখো",
      rihin_card_name: "রিহিন · সহপাঠী",
      rihin_confused: "বিভ্রান্ত · তোমার ব্যাখ্যা দরকার",
      rihin_aha: "আহা! ভুল ধারণা দূর হয়েছে!",
      rihin_quote_1: "\"আচ্ছা… গাছ কি শিকড় দিয়ে মাটি খেয়ে বেঁচে থাকে, যেমন আমরা ভাত খাই?\"",
      rihin_quote_2: "\"ওহ! তার মানে শিকড় শুধু পানি নেয়, আর পাতা সূর্যের আলো দিয়ে গ্লুকোজ বানায়?\"",
      meter_label: "রিহিনের বোঝার মাত্রা",
      hero_demo_btn: "রিহিনকে ঠিক করে দাও",
      hero_demo_reset: "আবার দেখো",
      how_title: "৪টি সহজ ধাপে টিচ-ব্যাক",
      how_sub: "প্রোটিজি ইফেক্টের ওপর তৈরি: অন্যকে শেখালে শিক্ষার্থীরা ৯০% পর্যন্ত বিষয়বস্তু মনে রাখতে পারে।",
      step1_t: "১. বিষয় বেছে নাও",
      step1_d: "জাতীয় শিক্ষাক্রমের আলোকে সালোকসংশ্লেষণ, দ্বিঘাত সমীকরণ বা নিউটনের সূত্র বেছে নাও।",
      step2_t: "২. কথায় বা লিখে শেখাও",
      step2_d: "রিহিনকে সহজভাবে বুঝিয়ে বলো। অস্পষ্ট উত্তরে সে পাল্টা প্রশ্ন করবে।",
      step3_t: "৩. রিহিনের শেখা দেখো",
      step3_d: "বোঝার মিটার বাড়তে দেখো এবং রিহিনের ভুল ধারণাগুলো সমাধান করো।",
      step4_t: "৪. টিচিং রিপোর্ট পাও",
      step4_d: "তোমার শেখানোর স্কোর দেখো, আর শিক্ষকরা ক্লাসের দুর্বল জায়গাগুলো এক পলকে বুঝতে পারেন।",
      impact_title: "বাংলাদেশের শ্রেণিকক্ষের জন্য তৈরি",
      impact_sub: "৪০–৬০ জনের ক্লাসে সব শিক্ষার্থীর ব্যাখ্যা একা শিক্ষকের পক্ষে শোনা কঠিন। টিচ-ব্যাক কম দামের স্মার্টফোন ও 3G নেটওয়ার্কে চলে, বাংলা ভয়েস সমর্থন করে এবং শিক্ষকদের রিয়েল-টাইম হিটম্যাপ দেয়।",
      stat_1: "লো-ডেটা মোড (<৫০KB)",
      stat_2: "দ্বিভাষিক ভয়েস ও টেক্সট",
      stat_3: "সবার জন্য উন্মুক্ত ও ফ্রি",
      sdg_card_t: "সবার জন্য সক্রিয় ও সমতার শিক্ষা",
      sdg_card_d: "রিহিন একটি কাল্পনিক এআই সহপাঠী যে ভুল করতে পারে—এটি পরীক্ষার কঠোর নম্বরের জন্য নয়, বরং গভীর আত্মবিশ্বাস তৈরির জন্য।",

      // Topic Picker
      picker_title: "আজ রিহিনকে কী শেখাবে?",
      picker_subtitle: "পাঠ্যসূচির একটি বিষয় বেছে নাও, রিহিনের স্বভাব পছন্দ করো এবং তোমার নিজের ভাষায় বোঝাও।",
      picker_search: "বিষয় বা ধারণা খুঁজুন...",
      filter_all: "সকল বিষয়",
      filter_science: "বিজ্ঞান",
      filter_math: "গণিত",
      filter_physics: "পদার্থবিজ্ঞান",
      filter_ict: "আইসিটি",
      t1_name: "সালোকসংশ্লেষণ",
      t1_grade: "৭ম–৯ম শ্রেণি · সাধারণ বিজ্ঞান",
      t1_desc: "সূর্যের আলো, ক্লোরোফিল এবং পত্ররন্ধ্র। রিহিন মনে করে গাছ মাটি সরাসরি খায়।",
      t1_meta: "৫টি ধারণা · ২টি প্রধান ভুল ধারণা",
      t2_name: "দ্বিঘাত সমীকরণ",
      t2_grade: "৯ম–১০ম শ্রেণি · সাধারণ গণিত",
      t2_desc: "ax² + bx + c = 0, মূল, উৎপাদক এবং নিশ্চায়কের ভূমিকা।",
      t2_meta: "৫টি ধারণা · ২টি ভুল ধারণা",
      t3_name: "নিউটনের গতিসূত্র",
      t3_grade: "৯ম–১১শ শ্রেণি · পদার্থবিজ্ঞান",
      t3_desc: "জড়তা, F = ma এবং ক্রিয়া-প্রতিক্রিয়া বল কেন আলাদা বস্তুতে ঘটে।",
      t3_meta: "৫টি ধারণা · ৩টি ভুল ধারণা",
      t4_name: "তড়িৎ প্রবাহ ও রোধ",
      t4_grade: "৮ম–১০ম শ্রেণি · পদার্থবিজ্ঞান",
      t4_desc: "ওহমের সূত্র, বিভব পার্থক্য বনাম প্রবাহ এবং ইলেকট্রন সঞ্চালন।",
      t4_meta: "৪টি ধারণা · ২টি ভুল ধারণা",
      pers_label: "রিহিনের স্বভাব ও আচরণ",
      p_curious: "কৌতূহলী",
      p_stubborn: "একগুঁয়ে",
      p_overconfident: "অতি-আত্মবিশ্বাসী",
      p_shy: "দ্বিধান্বিত",
      p_curious_desc: "ঘন ঘন \"কেন?\" প্রশ্ন করে এবং বাস্তব জীবনের মজার উপমা পছন্দ করে।",
      p_stubborn_desc: "স্পষ্ট প্রমাণ ও যুক্তি না পাওয়া পর্যন্ত ভুল ধারণা সহজে ছাড়তে চায় না।",
      p_overconfident_desc: "মনে করে সে নিজেই সব জানে—তার লুকানো ভুলগুলো ধরিয়ে দাও!",
      p_shy_desc: "নিজের উত্তরে দ্বিধায় ভোগে, তাকে ধাপে ধাপে বুঝিয়ে উৎসাহ দিতে হবে।",
      lang_mode_label: "ভাষার মাধ্যম",
      mode_en: "English",
      mode_bn: "বাংলা",
      mode_banglish: "বাংলিশ (মিশ্রণ)",
      consent: "রিহিন একটি এআই সহপাঠী যা ভুল করতে পারে। টিচ-ব্যাক আত্ম-মূল্যায়ন ও চর্চার জন্য—পরীক্ষার নম্বর দেওয়ার জন্য নয়।",
      start_btn: "রিহিনকে শেখানো শুরু করো",

      // Session
      turn_label: "ধাপ",
      topic_title: "সালোকসংশ্লেষণ",
      end_btn: "সেশন সমাপ্ত করো",
      misc_title: "রিহিনের লুকানো ভুল ধারণা",
      mic_label: "বাংলা বা ইংরেজিতে বলো",
      send_label: "ব্যাখ্যা পাঠাও",
      placeholder: "নিজের ভাষায় বুঝিয়ে বলো (যেমন: শিকড় পানি নেয়, কঠিন খাবার নয়)...",
      rihin_name: "রিহিন",
      mood_confused: "বিভ্রান্ত",
      mood_thinking: "ভাবছে...",
      mood_aha: "আহা! বুঝতে পেরেছি!",
      status_confused: "সহজ ভাষায় বুঝিয়ে তার বোঝার মাত্রা বাড়াও।",
      status_aha: "চমৎকার ব্যাখ্যা! রিহিনের একটি ভুল ধারণা দূর হয়েছে।",
      quick_hint_label: "সহায়িকা ইঙ্গিত:",
      rihin_intro: "আরে! আমি সালোকসংশ্লেষণ নিয়ে ভীষণ বিভ্রান্ত। গাছ কি শিকড় দিয়ে মাটি থেকে সরাসরি খাবার খায় না? আর এটা কি শুধু রাতে হয়?",

      // Report
      page_title: "টিচিং রিপোর্ট",
      topic_pill: "সালোকসংশ্লেষণ · ৮ ধাপ",
      hero_heading: "দারুণ শিক্ষাদান সম্পন্ন!",
      hero_sub: "রিহিনের বোঝার মাত্রা ১৮% থেকে ৮৪%-এ উঠেছে।",
      score_label: "স্পষ্টতা স্কোর",
      well_title: "যে অংশগুলো চমৎকার ছিল",
      w1: "শক্তির উৎস হিসেবে সূর্যের আলো",
      w2: "শিকড় পানি নেয়, খাবার নয়",
      w3: "পাতায় গ্লুকোজ তৈরি হয়",
      missed_title: "যে ধারণাগুলো বাকি ছিল",
      m1: "CO₂ গ্রহণে পত্ররন্ধ্রের ভূমিকা",
      m2: "উপজাত হিসেবে অক্সিজেন ত্যাগ",
      misc_heading: "রিহিনের ভুল ধারণা",
      mc1: "\"গাছ মাটি খেয়ে বাঁচে\"",
      mc2: "\"সালোকসংশ্লেষণ শুধু রাতে হয়\"",
      mc3: "\"গাছের কার্বন ডাই-অক্সাইড দরকার নেই\"",
      res: "সমাধান হয়েছে",
      open: "বাকি আছে",
      next_heading: "পরবর্তী সেশনের জন্য পরামর্শ",
      tip1: "পাতার ক্ষুদ্র ছিদ্র (পত্ররন্ধ্র) কীভাবে বায়ুমণ্ডলের গ্যাস নেয় তা বোঝাও।",
      tip2: "উপজাত হিসেবে নির্গত অক্সিজেন কেন প্রাণীর জন্য জরুরি তা উল্লেখ করো।",
      btn_dash: "ড্যাশবোর্ডে ফিরে যাও",
      btn_again: "নতুন বিষয় শেখাও",
      print_btn: "রিপোর্ট প্রিন্ট / সংরক্ষণ",

      // Student Dashboard
      welcome_tag: "শিক্ষার্থী পোর্টাল",
      greeting: "স্বাগতম, নুসরাত",
      greeting_sub: "এই সপ্তাহে তুমি রিহিনের ৭টি ভুল ধারণা দূর করেছ।",
      new_session: "রিহিনকে শেখাও",
      streak_label: "ধারাবাহিকতা",
      streak_val: "৫ দিন",
      streak_note: "এই মাসের সেরা ৫% সক্রিয় শিক্ষার্থীর মধ্যে তুমি আছ!",
      avg_label: "গড় ব্যাখ্যা মান",
      avg_note: "৪টি সফল সেশনের ভিত্তিতে",
      mastery_title: "ধারণা দক্ষতা",
      bkt_tag: "বেইজিয়ান নলেজ ট্রেসিং",
      c1: "আলোক-নির্ভর পর্যায়",
      c2: "গ্লুকোজ সংশ্লেষণ",
      c3: "দ্বিঘাত সমীকরণের নিশ্চায়ক",
      c4: "নিউটনের তৃতীয় সূত্র",
      history_title: "পূর্ববর্তী সেশনসমূহ",
      s1_t: "সালোকসংশ্লেষণ · কৌতূহলী রিহিন",
      s1_d: "আজ · ২/২টি ভুল ধারণা সমাধান",
      s2_t: "দ্বিঘাত সমীকরণ · একগুঁয়ে রিহিন",
      s2_d: "গতকাল · ১/২টি সমাধান",
      s3_t: "নিউটনের সূত্র · অতি-আত্মবিশ্বাসী রিহিন",
      s3_d: "৩ দিন আগে · ২/৩টি সমাধান",

      // Teacher Dashboard
      teacher_brand: "টিচ-ব্যাক · শিক্ষক পোর্টাল",
      class_title: "৮ম শ্রেণি বিজ্ঞান · শাখা খ",
      class_sub: "৩৪ জন শিক্ষার্থী · রিহিন সেশন থেকে সরাসরি ভুল ধারণার হিটম্যাপ",
      anon_btn: "নাম গোপন রাখুন",
      export_btn: "ক্লাস রিপোর্ট এক্সপোর্ট",
      join_code_lbl: "ক্লাস জয়েন কোড",
      heatmap_title: "ক্লাসের ভুল ধারণার হিটম্যাপ",
      heatmap_hint: "শিক্ষার্থীদের তালিকা ও শিক্ষণ পরামর্শ দেখতে সেলে ক্লিক করুন",
      h1_t: "মাটি = খাবার",
      h2_t: "শুধু রাতে",
      h3_t: "CO₂ গ্রহণ",
      h4_t: "নিশ্চায়ক",
      h5_t: "ভর ও অভিকর্ষ",
      h6_t: "৩য় সূত্র জোড়া",
      students_title: "শিক্ষার্থীদের তালিকা ও অগ্রগতি",
      st1_meta: "৪টি সেশন · ৭টি সমাধান",
      st2_meta: "২টি সেশন · ৩টি সমাধান",
      st3_meta: "৫টি সেশন · ৯টি সমাধান",
      st_view_report: "রিপোর্ট দেখুন",

      // Auth
      auth_title_signin: "টিচ-ব্যাকে সাইন ইন করুন",
      auth_title_signup: "বিনামূল্যে অ্যাকাউন্ট তৈরি করুন",
      auth_sub: "রিহিনকে শেখানো চালিয়ে যান অথবা ক্লাসের অগ্রগতি পর্যবেক্ষণ করুন।",
      role_student: "শিক্ষার্থী",
      role_teacher: "শিক্ষক",
      email_label: "ইমেইল",
      pass_label: "পাসওয়ার্ড",
      name_label: "পুরো নাম",
      school_label: "বিদ্যালয় বা কলেজের নাম",
      submit_btn_signin: "সাইন ইন",
      submit_btn_signup: "অ্যাকাউন্ট খুলুন",
      switch_to_signup: "নতুন ব্যবহারকারী? বিনামূল্যে অ্যাকাউন্ট তৈরি করুন",
      switch_to_signin: "ইতিমধ্যে অ্যাকাউন্ট আছে? সাইন ইন করুন",

      // About & SDG 4 Page
      sdg_title: "AI-কে শেখানোর মাধ্যমে বাংলাদেশের শিক্ষায় বিপ্লব",
      sdg_subtitle: "কীভাবে টিচ-ব্যাক মুখস্থ বিদ্যার সংস্কৃতি ভেঙে টেকসই উন্নয়ন লক্ষ্যমাত্রা (SDG 4) অর্জনে সাহায্য করছে।",
      sdg_target_41: "লক্ষ্যমাত্রা ৪.১: মানসম্মত প্রাথমিক ও মাধ্যমিক শিক্ষা",
      sdg_target_41_desc: "সকল ছেলে ও মেয়েদের জন্য অবৈতনিক, সমতাভিত্তিক ও মানসম্পন্ন শিক্ষা নিশ্চিতকরণ যাতে কার্যকর শিখন ফলাফল অর্জিত হয়।",
      sdg_target_45: "লক্ষ্যমাত্রা ৪.৫: বৈষম্য দূরীকরণ ও সমসুযোগ সৃষ্টি",
      sdg_target_45_desc: "কম খরচের 3G স্মার্টফোনে লো-ডেটা মোডে চালিয়ে গ্রামীণ ও সুবিধাবঞ্চিত শিক্ষার্থীদের জন্য সমান শিক্ষার সুযোগ দেয়।",
      sdg_target_4c: "লক্ষ্যমাত্রা ৪.গ: যোগ্য শিক্ষকের সংখ্যা উল্লেখযোগ্য বৃদ্ধি",
      sdg_target_4c_desc: "অতিরিক্ত দায়িত্বগ্রস্ত শিক্ষকদের ভুল ধারণার ডায়াগনস্টিক হিটম্যাপ দিয়ে ক্লাসের প্রকৃত সংকট চিহ্নিত করতে সহায়তা করে।"
    }
  };

  let currentLang = localStorage.getItem(STORAGE_KEY) || 'en';

  function getLang() {
    return currentLang;
  }

  function setLang(lang) {
    if (lang !== 'en' && lang !== 'bn') return;
    currentLang = lang;
    localStorage.setItem(STORAGE_KEY, lang);
    applyTranslations();
    document.dispatchEvent(new CustomEvent('teachback:langchange', { detail: { lang } }));
  }

  function toggleLang() {
    setLang(currentLang === 'en' ? 'bn' : 'en');
  }

  function t(key) {
    const dict = translations[currentLang] || translations.en;
    return dict[key] || translations.en[key] || key;
  }

  function applyTranslations() {
    const dict = translations[currentLang] || translations.en;
    document.documentElement.lang = currentLang;

    // Update all elements with data-i18n
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    // Update all elements with data-i18n-placeholder
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) {
        el.placeholder = dict[key];
      }
    });

    // Update language toggle button label if present
    const langLabel = document.getElementById('langLabel');
    if (langLabel) {
      langLabel.textContent = currentLang === 'en' ? 'বাংলা' : 'EN';
    }
  }

  // Auto apply on DOMContentLoaded
  document.addEventListener('DOMContentLoaded', () => {
    applyTranslations();
    const langBtn = document.getElementById('langBtn');
    if (langBtn) {
      langBtn.addEventListener('click', toggleLang);
    }
  });

  return {
    getLang,
    setLang,
    toggleLang,
    t,
    applyTranslations,
    translations
  };
})();

globalThis.TeachBackI18n = TeachBackI18n;
