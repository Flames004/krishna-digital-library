/**
 * SHREE KRISHNA DIGITAL LIBRARY - BILINGUAL JAVASCRIPT ENGINE
 * Full Hindi <-> English Translation, WhatsApp Message Builder, Shift Selector, FAQ Accordion
 */

// ==========================================
// 1. BILINGUAL DICTIONARY (HINDI & ENGLISH)
// ==========================================
const translations = {
    hi: {
        // Top Announcement & Brand
        shloka: '॥ विद्या ददाति विनयं विनयाद्याति पात्रताम् ।<br class="shloka-mobile-br"> पात्रत्वाद्धनमाप्नोति धनाद्धर्मं ततः सुखम् ॥',
        admission_open_badge: "🔴 नया सत्र प्रवेश प्रारंभ | Admissions Open",
        brand_title: "श्री कृष्णा डिजिटल लाइब्रेरी",
        brand_location: "उरुवा, मेजा - प्रयागराज",
        
        // Navigation
        nav_home: "होम",
        nav_facilities: "सुविधाएँ",
        nav_exams: "परीक्षाएँ",
        nav_timings: "समय व शिफ्ट",
        nav_booking: "सीट बुकिंग",
        nav_rules: "नियम",
        nav_contact: "संपर्क व पता",
        call_now_btn: "कॉल करें",
        
        // Hero Section
        hero_tagline_top: "पढ़ो... बढ़ो... सफल बनो...",
        hero_title_highlight: "शांत माहौल,",
        hero_title_main: "बेहतर पढ़ाई",
        hero_subtext: '"आपके उज्ज्वल भविष्य के लिए समर्पित" — गांव में शहर जैसी अत्याधुनिक डिजिटल अध्ययन सुविधा। प्रतियोगी परीक्षाओं की एकाग्रता से तैयारी के लिए आपका सबसे भरोसेमंद केंद्र।',
        tag_wifi: "हाई-स्पीड Wi-Fi",
        tag_ac: "AC / कूलर की सुविधा",
        tag_power: "24x7 बिजली बैकअप",
        tag_ro: "RO शीतल पेयजल",
        tag_cctv: "CCTV सुरक्षा",
        hero_btn_book: "सीट आरक्षित करें",
        hero_btn_whatsapp: "WhatsApp पर पूछताछ करें",
        proprietor_label: "संस्थापक / संचालक:",
        proprietor_name: "प्रो. करन शुक्ला",
        badge_study_today: "Study Today",
        badge_success_tomorrow: "Success Tomorrow",
        target_goal_badge: "सपनों को दें सही दिशा",
        target_goal_sub: "100% शांति एवं एकाग्रता",

        // Ribbon
        ribbon_safe_title: "सुरक्षित एवं अनुशासित",
        ribbon_safe_desc: "CCTV निगरानी व शांत वातावरण",
        ribbon_power_title: "24x7 बिजली सुविधा",
        ribbon_power_desc: "बिना किसी रुकावट के निरंतर पढ़ाई",
        ribbon_news_title: "दैनिक समाचार पत्र",
        ribbon_news_desc: "करेंट अफेयर्स और मासिक पत्रिकाएँ",
        ribbon_loc_title: "उरुवा, मेजा में स्थित",
        ribbon_loc_desc: "श्री मंडप गेस्ट हाउस के बगल",

        // Facilities
        fac_badge: "सर्वोत्तम सुविधाएँ",
        fac_title: "हमारी आधुनिक सुविधाएँ",
        fac_subtitle: "विद्यार्थियों की हर जरूरत को ध्यान में रखकर तैयार किया गया एक आदर्श अध्ययन केंद्र",
        f1_title: "शांत एवं स्वच्छ वातावरण",
        f1_desc: "शोर-शराबे से पूरी तरह दूर, साफ-सुथरा और पिन-ड्रॉप साइलेंस वाला वातावरण ताकि आप बिना किसी भटकाव के घंटों ध्यान लगा सकें।",
        f2_title: "AC / कूलर की सुविधा",
        f2_desc: "गर्मी व उमस से राहत के लिए उच्च क्षमता वाले एयर कंडीशनर (AC) और कूलर्स की व्यवस्था, जो अध्ययन को आरामदायक बनाते हैं।",
        f3_title: "स्वस्थ पेयजल (RO Water)",
        f3_desc: "विद्यार्थियों के उत्तम स्वास्थ्य के लिए 100% शुद्ध और स्वच्छ RO प्यूरीफाइड ठंडा एवं सामान्य पीने का पानी उपलब्ध।",
        f4_title: "24x7 बिजली की सुविधा",
        f4_desc: "गांव में बिजली कटौती की चिंता खत्म! भारी क्षमता वाले इन्वर्टर व जनरेटर बैकअप से दिन-रात बिना रुकावट बिजली उपलब्ध।",
        f5_title: "Wi-Fi (High Speed)",
        f5_desc: "ऑनलाइन वीडियो लेक्चर्स, टेस्ट सीरीज, पीडीएफ डाउनलोडिंग और ई-बुक्स के लिए अनलिमिटेड अल्ट्रा हाई-स्पीड ऑप्टिकल फाइबर इंटरनेट।",
        f6_title: "CCTV कैमरा निगरानी",
        f6_desc: "छात्र-छात्राओं की पूर्ण सुरक्षा और अनुशासन के लिए 24 घंटे उच्च-रिज़ॉल्यूशन सीसीटीवी कैमरों द्वारा सतत निगरानी।",
        f7_title: "Daily Newspaper & Magazine",
        f7_desc: "दैनिक हिंदी एवं अंग्रेजी समाचार पत्र, समसामयिकी (करेंट अफेयर्स) पत्रिकाएँ और सामान्य ज्ञान की उपयोगी सामग्री।",
        f8_title: "Separate Cabin / Group Study",
        f8_desc: "आरामदायक व्यक्तिगत केबिन (पर्सनल डेस्क, चार्जिंग पॉइंट व लाइट) के साथ-साथ विचार-विमर्श के लिए अलग ग्रुप स्टडी एरिया।",

        // Exams
        exams_badge: "लक्ष्य आपका, समर्पण हमारा",
        exams_title: "सभी प्रतियोगी परीक्षाओं के लिए उत्तम स्थान",
        exams_desc: "चाहे आप केंद्र या राज्य स्तरीय सिविल सेवा, पुलिस, रेलवे, बैंकिंग या स्कूली बोर्ड की तैयारी कर रहे हों, हमारी लाइब्रेरी आपको सफलता तक पहुँचाने वाला एकाग्र वातावरण देती है।",
        exam_callout_quote: '"सफलता पाने का कोई शॉर्टकट नहीं होता, केवल निरंतर एकाग्र अध्ययन ही आपकी मंज़िल आसान बनाता है।"',

        // Timings & Shifts
        timing_badge: "सुविधानुसार स्लॉट",
        timing_title: "समय एवं शिफ्ट विवरण",
        timing_subtitle: "अपनी दिनचर्या और अध्ययन की जरूरत के अनुसार पसंदीदा शिफ्ट का चयन करें",
        s1_name: "सुबह की शिफ्ट (Morning Shift)",
        s1_hours: "6 घंटे / प्रतिदिन",
        s1_time: "प्रातः 06:00 AM से दोपहर 12:00 PM",
        sf_fresh: "ताज़ा दिमाग और शांत वातावरण",
        sf_wifi: "हाई-स्पीड Wi-Fi व पावर बैकअप",
        sf_news: "सुबह के ताज़ा समाचार पत्र",
        btn_select_shift: "यह शिफ्ट चुनें",

        s2_name: "दोपहर की शिफ्ट (Afternoon Shift)",
        s2_hours: "6 घंटे / प्रतिदिन",
        s2_time: "दोपहर 12:00 PM से शाम 06:00 PM",
        sf_ac: "पूरी तरह AC वातानुकूलित वातावरण",
        sf_desk: "व्यक्तिगत डेस्क व चार्जिंग सॉकेट",
        sf_ro: "RO शीतल स्वच्छ पेयजल",

        s3_name: "पूरा दिन (Full Day Pass)",
        s3_hours: "14-16 घंटे / असीमित",
        s3_time: "सुबह 06:00 AM से रात्रि 10:00 PM",
        ribbon_best_value: "सबसे लोकप्रिय | Best Value",
        sf_reserved: "फिक्स्ड आरक्षित व्यक्तिगत सीट",
        sf_unlimited: "असीमित हाई-स्पीड इंटरनेट",
        sf_lockers: "किताबें रखने की विशेष सुविधा",
        sf_allaccess: "सभी सुविधाओं का पूर्ण उपयोग",
        btn_select_shift_gold: "फुल डे सीट बुक करें",

        s4_name: "शाम / रात्रि शिफ्ट (Evening Shift)",
        s4_hours: "5-6 घंटे / लचीला",
        s4_time: "शाम 05:00 PM से रात्रि 10:00 PM+",
        sf_college: "कॉलेज व काम के बाद सर्वोत्तम समय",
        sf_peace: "अत्यधिक शांत व एकाग्र माहौल",
        sf_cctv: "सुरक्षित वातावरण एवं CCTV निगरानी",

        fee_banner_title: "🏷️ किफायती मासिक शुल्क व विशेष रियायत",
        fee_banner_desc: "गांव के छात्र-छात्राओं के हित को ध्यान में रखते हुए बेहद न्यूनतम एवं वाजिब शुल्क रखा गया है। विस्तृत फीस और डेमो क्लास के लिए अभी संपर्क करें।",
        btn_inquire_fee: "फीस जानकारी व सीट बुक",

        // Booking Section
        book_badge: "ऑनलाइन सीट आरक्षण",
        book_title: "लाइब्रेरी में अपनी सीट बुक करें",
        book_lead: "सीटें सीमित हैं! पहले आओ, पहले पाओ के आधार पर प्रवेश दिया जा रहा है। नीचे दिया गया फॉर्म भरें और 1-क्लिक में WhatsApp पर अपनी सीट आरक्षित कराएं।",
        perk1_title: "निःशुल्क डेमो / 1 दिन का ट्रायल",
        perk1_desc: "आकर लाइब्रेरी का वातावरण देखें और अनुभव करें।",
        perk2_title: "तुरंत कन्फर्मेशन",
        perk2_desc: "WhatsApp संदेश भेजते ही संचालक द्वारा तुरंत पुष्टि।",
        perk3_title: "उचित मार्गदर्शन",
        perk3_desc: "शांत व प्रेरक वातावरण में अध्ययन का संकल्प।",
        direct_help_text: "किसी भी सहायता या प्रश्न के लिए सीधे बात करें:",

        form_title: "प्रवेश / सीट पूछताछ फॉर्म",
        form_subtitle: "विवरण भरें और सीधे WhatsApp पर भेजें",
        form_name_label: "आपका पूरा नाम (Full Name) *",
        form_phone_label: "मोबाइल नंबर (Mobile / WhatsApp No.) *",
        form_village_label: "गांव / निवास स्थान (Village / Area) *",
        form_shift_label: "पसंदीदा शिफ्ट (Preferred Shift) *",
        form_exam_label: "तैयारी का विषय / परीक्षा *",
        opt_select_shift: "-- शिफ्ट चुनें --",
        opt_morning: "सुबह की शिफ्ट (06 AM - 12 PM)",
        opt_afternoon: "दोपहर की शिफ्ट (12 PM - 06 PM)",
        opt_fullday: "फुल डे शिफ्ट (06 AM - 10 PM)",
        opt_evening: "शाम की शिफ्ट (05 PM - 10 PM)",
        opt_select_exam: "-- परीक्षा चुनें --",
        form_submit_btn: "WhatsApp पर सीट बुक करें",
        form_disclaimer: "🔒 बटन दबाते ही यह विवरण सीधे संचालक प्रो. करन शुक्ला जी को WhatsApp पर प्रेषित हो जाएगा।",

        // Rules
        rules_badge: "अनुशासन एवं व्यवस्था",
        rules_title: "लाइब्रेरी के सामान्य नियम व निर्देश",
        rules_subtitle: "सभी विद्यार्थियों की शांति और सुचारू अध्ययन के लिए इन नियमों का पालन अनिवार्य है",
        r1_title: "पूर्ण शांति (Strict Silence)",
        r1_desc: "लाइब्रेरी हॉल के अंदर बातचीत, शोर या किसी भी प्रकार का व्यवधान पूरी तरह वर्जित है।",
        r2_title: "मोबाइल साइलेंट मोड पर रखें",
        r2_desc: "लाइब्रेरी में प्रवेश करते ही मोबाइल को साइलेंट/वाइब्रेशन पर रखें। कॉल पर बात केवल हॉल के बाहर करें।",
        r3_title: "निर्धारित सीट व समय का पालन",
        r3_desc: "आपको आवंटित सीट और चुनी गई शिफ्ट के समय का सम्मान करें ताकि अन्य विद्यार्थियों को असुविधा न हो।",
        r4_title: "स्वच्छता एवं संपदा की सुरक्षा",
        r4_desc: "डेस्क, कुर्सियों और लाइब्रेरी की संपत्ति को साफ रखें। कचरा केवल डस्टबिन में ही डालें।",

        // FAQ
        faq_badge: "जिज्ञासा समाधान",
        faq_title: "अक्सर पूछे जाने वाले प्रश्न (FAQ)",
        q1: "1. क्या लाइब्रेरी में 1 दिन का फ्री डेमो या ट्रायल उपलब्ध है?",
        a1: "जी हाँ! कोई भी नया विद्यार्थी लाइब्रेरी आकर माहौल देख सकता है और 1 दिन का ट्रायल ले सकता है ताकि वह पूरी तरह संतुष्ट होकर प्रवेश ले।",
        q2: "2. क्या छात्राओं (Girls) के लिए सुरक्षित एवं अनुकूल माहौल है?",
        a2: "बिल्कुल! लाइब्रेरी में 24 घंटे उच्च गुणवत्ता वाले CCTV कैमरों की निगरानी और कड़े अनुशासन का पालन होता है। छात्राओं के लिए पूर्णतः सुरक्षित और सहज वातावरण उपलब्ध है।",
        q3: "3. बिजली कटौती (Power Cut) के समय क्या व्यवस्था है?",
        a3: "हमारी लाइब्रेरी में 24x7 बिजली बैकअप (इन्वर्टर व जनरेटर) उपलब्ध है, जिससे लाइट, पंखे, वाई-फाई और चार्जिंग कभी बंद नहीं होती।",
        q4: "4. क्या मैं अपनी किताबें या लैपटॉप डेस्क पर छोड़ सकता हूँ?",
        a4: "फुल-डे (Full Day) आरक्षित सीट धारकों के लिए किताबें रखने की विशेष सुविधा उपलब्ध है। कीमती सामान अपने साथ रखने की सलाह दी जाती है।",
        q5: "5. प्रवेश के लिए किन दस्तावेजों की आवश्यकता होती है?",
        a5: "प्रवेश के समय एक पहचान पत्र (आधार कार्ड की फोटोकॉपी), 1 पासपोर्ट साइज फोटो और मोबाइल नंबर आवश्यक है।",

        // Contact
        contact_badge: "पहुँच व संपर्क",
        contact_title: "हमारा पता एवं संपर्क विवरण",
        contact_subtitle: "श्री कृष्णा डिजिटल लाइब्रेरी, उरुवा - मेजा, प्रयागराज",
        addr_title: "पुस्तकालय का पता (Address)",
        addr_full: "<strong>उरुवा (श्री मंडप गेस्ट हाउस के बगल)</strong>,<br>मेजा - प्रयागराज, उत्तर प्रदेश",
        btn_google_map: "Google Maps पर रास्ता देखें",
        phone_title: "सीधा फोन संपर्क (Direct Calls)",
        phone_sub: "किसी भी जानकारी या सीट कन्फर्मेशन के लिए कॉल करें:",
        wa_title: "WhatsApp सहायता (24x7)",
        wa_sub: "तुरंत संदेश भेजकर शुल्क व सीट उपलब्धता जानें:",
        btn_direct_wa: "WhatsApp पर चैट शुरू करें",

        // Footer
        footer_motto: '"पढ़ो... बढ़ो... सफल बनो..." — आपके उज्ज्वल भविष्य और परीक्षा में सफलता का विश्वसनीय साथी।',
        footer_quick_links: "त्वरित लिंक",
        footer_reach_us: "संपर्क करें",
        footer_address: "उरुवा (श्री मंडप गेस्ट हाउस के बगल), मेजा - प्रयागराज",
        footer_hours: "समय: प्रातः 06:00 AM से रात्रि 10:00 PM (सातों दिन)",

        // Mobile Sticky Bar
        mob_call: "कॉल करें",
        mob_wa: "WhatsApp",
        mob_book: "सीट बुकिंग",
        mob_map: "रास्ता देखें"
    },

    en: {
        // Top Announcement & Brand
        shloka: '॥ Vidya Dadati Vinayam Vinayadyati Patratam |<br class="shloka-mobile-br"> Patratvad Dhanam Apnoti Dhanad Dharmam Tatah Sukham ॥',
        admission_open_badge: "🔴 Admissions Open | New Batch",
        brand_title: "Shree Krishna Digital Library",
        brand_location: "Uruwa, Meja - Prayagraj",

        // Navigation
        nav_home: "Home",
        nav_facilities: "Facilities",
        nav_exams: "Exams",
        nav_timings: "Timings",
        nav_booking: "Seat Booking",
        nav_rules: "Rules",
        nav_contact: "Contact",
        call_now_btn: "Call Now",

        // Hero Section
        hero_tagline_top: "Read... Grow... Succeed...",
        hero_title_highlight: "Peaceful Ambiance,",
        hero_title_main: "Better Study",
        hero_subtext: '"Dedicated to Your Bright Future" — City-standard state-of-the-art digital library study hall in the heart of the village. The most trusted study center for focused exam preparation.',
        tag_wifi: "High-Speed Wi-Fi",
        tag_ac: "AC / Air Cooler",
        tag_power: "24x7 Power Backup",
        tag_ro: "Purified RO Water",
        tag_cctv: "CCTV Security",
        hero_btn_book: "Reserve a Seat",
        hero_btn_whatsapp: "Enquire on WhatsApp",
        proprietor_label: "Proprietor / Director:",
        proprietor_name: "Prof. Karan Shukla",
        badge_study_today: "Study Today",
        badge_success_tomorrow: "Success Tomorrow",
        target_goal_badge: "Empower Your Dreams",
        target_goal_sub: "100% Peace & Concentration",

        // Ribbon
        ribbon_safe_title: "Safe & Disciplined",
        ribbon_safe_desc: "CCTV Surveillance & Silent Zone",
        ribbon_power_title: "24x7 Power Backup",
        ribbon_power_desc: "Uninterrupted study without blackouts",
        ribbon_news_title: "Daily Newspapers",
        ribbon_news_desc: "Current affairs & monthly magazines",
        ribbon_loc_title: "Located in Uruwa, Meja",
        ribbon_loc_desc: "Beside Shree Mandap Guest House",

        // Facilities
        fac_badge: "Top Amenities",
        fac_title: "Our Modern Facilities",
        fac_subtitle: "Designed meticulously to cater to every student's learning and productivity needs",
        f1_title: "Quiet & Clean Atmosphere",
        f1_desc: "Completely away from traffic and noise, offering pin-drop silence so you can focus and study for hours without distractions.",
        f2_title: "Air Conditioned (AC) & Coolers",
        f2_desc: "High-capacity air conditioners and cooling setups ensuring a comfortable and relaxing study environment throughout all seasons.",
        f3_title: "Pure RO Drinking Water",
        f3_desc: "100% hygienic, pure, and healthy RO purified cold and ambient drinking water freely available for students.",
        f4_title: "24x7 Power Backup",
        f4_desc: "No more village electricity cuts! Heavy-duty inverter and generator backup guarantees non-stop lights, fans, Wi-Fi, and charging.",
        f5_title: "High-Speed Fiber Wi-Fi",
        f5_desc: "Ultra-fast optical fiber broadband for lag-free online lectures, mock tests, video classes, and PDF downloads.",
        f6_title: "24/7 CCTV Surveillance",
        f6_desc: "Round-the-clock high-definition CCTV camera coverage ensuring complete safety, discipline, and security for all students.",
        f7_title: "Daily Newspapers & Magazines",
        f7_desc: "Leading daily Hindi and English newspapers, current affairs periodicals, and competitive exam magazines provided daily.",
        f8_title: "Individual Cabins & Group Zone",
        f8_desc: "Ergonomic personal wooden cabins equipped with charging sockets and soft reading lights, plus dedicated discussion space.",

        // Exams
        exams_badge: "Your Goal, Our Commitment",
        exams_title: "Ideal Study Hub for All Competitive Exams",
        exams_desc: "Whether preparing for Civil Services, Police, Railways, Banking, Teaching, or School Board Exams, our library provides the peaceful ecosystem you need to excel.",
        exam_callout_quote: '"There are no shortcuts to success. Consistent and focused study is the only true pathway to achieve your dreams."',

        // Timings & Shifts
        timing_badge: "Convenient Slots",
        timing_title: "Shifts & Timing Schedule",
        timing_subtitle: "Choose the shift that perfectly matches your study routine and timetable",
        s1_name: "Morning Shift",
        s1_hours: "6 Hours / Daily",
        s1_time: "06:00 AM to 12:00 PM",
        sf_fresh: "Fresh mind and morning silence",
        sf_wifi: "High-speed Wi-Fi & power backup",
        sf_news: "Daily morning fresh newspapers",
        btn_select_shift: "Select This Shift",

        s2_name: "Afternoon Shift",
        s2_hours: "6 Hours / Daily",
        s2_time: "12:00 PM to 06:00 PM",
        sf_ac: "Full Air Conditioned comfort",
        sf_desk: "Personal desk with power sockets",
        sf_ro: "Chilled RO drinking water",

        s3_name: "Full Day Pass",
        s3_hours: "14-16 Hours / Unlimited",
        s3_time: "06:00 AM to 10:00 PM",
        ribbon_best_value: "Most Popular | Best Value",
        sf_reserved: "Fixed reserved personal desk",
        sf_unlimited: "Unlimited high-speed internet",
        sf_lockers: "Dedicated book storage space",
        sf_allaccess: "Full access to all library amenities",
        btn_select_shift_gold: "Book Full Day Seat",

        s4_name: "Evening Shift",
        s4_hours: "5-6 Hours / Flexible",
        s4_time: "05:00 PM to 10:00 PM+",
        sf_college: "Ideal for college students & working peers",
        sf_peace: "Deep night focus & zero noise",
        sf_cctv: "Safe ambiance & CCTV security",

        fee_banner_title: "🏷️ Affordable Monthly Fees & Special Concessions",
        fee_banner_desc: "Affordable fee structures tailored specifically for rural students. Contact us now to inquire about batch discounts and 1-day free trial.",
        btn_inquire_fee: "Inquire Fee & Book Seat",

        // Booking Section
        book_badge: "Online Seat Reservation",
        book_title: "Reserve Your Seat in the Library",
        book_lead: "Seats are limited! Admissions are provided on a first-come, first-served basis. Fill the simple form below to instantly reserve via WhatsApp.",
        perk1_title: "Free 1-Day Demo Trial",
        perk1_desc: "Visit and experience the peaceful ambiance firsthand.",
        perk2_title: "Instant Confirmation",
        perk2_desc: "Direct prompt confirmation from the proprietor upon WhatsApp message.",
        perk3_title: "Guaranteed Discipline",
        perk3_desc: "Focused study culture dedicated to student success.",
        direct_help_text: "For direct assistance or urgent queries, call us:",

        form_title: "Admission & Seat Enquiry Form",
        form_subtitle: "Fill details & send directly on WhatsApp",
        form_name_label: "Your Full Name *",
        form_phone_label: "Mobile / WhatsApp Number *",
        form_village_label: "Village / Area *",
        form_shift_label: "Preferred Shift *",
        form_exam_label: "Target Exam / Field *",
        opt_select_shift: "-- Select Shift --",
        opt_morning: "Morning Shift (06 AM - 12 PM)",
        opt_afternoon: "Afternoon Shift (12 PM - 06 PM)",
        opt_fullday: "Full Day Shift (06 AM - 10 PM)",
        opt_evening: "Evening Shift (05 PM - 10 PM)",
        opt_select_exam: "-- Select Exam --",
        form_submit_btn: "Book Seat via WhatsApp",
        form_disclaimer: "🔒 Tapping this button directly sends your details to Prof. Karan Shukla on WhatsApp.",

        // Rules
        rules_badge: "Discipline & Guidelines",
        rules_title: "General Library Rules & Code of Conduct",
        rules_subtitle: "Adherence to these rules ensures an ideal learning environment for everyone",
        r1_title: "Strict Silence",
        r1_desc: "Talking, whispering, or causing any disturbance inside the study hall is strictly prohibited.",
        r2_title: "Keep Phones on Silent",
        r2_desc: "Phones must be switched to silent/vibrate mode. Attending calls is permitted only outside the study hall.",
        r3_title: "Respect Assigned Seat & Time",
        r3_desc: "Please occupy only your assigned seat and stick strictly to your registered shift timings.",
        r4_title: "Cleanliness & Asset Care",
        r4_desc: "Keep your desk and surroundings neat. Dispose of waste in dustbins and handle library property with care.",

        // FAQ
        faq_badge: "Got Questions?",
        faq_title: "Frequently Asked Questions (FAQ)",
        q1: "1. Is there a free 1-day demo or trial available?",
        a1: "Yes! Any new student is welcome to visit the library and take a 1-day trial to experience our peaceful study atmosphere before enrolling.",
        q2: "2. Is the environment safe for female students?",
        a2: "Absolutely! The library maintains strict discipline and 24/7 CCTV security surveillance, providing a 100% safe, dignified, and comfortable study space for female students.",
        q3: "3. What happens during village electricity cuts?",
        a3: "Our library is equipped with continuous 24x7 inverter and generator power backup. Lights, fans, Wi-Fi, and charging sockets operate without interruption.",
        q4: "4. Can I leave my study books or laptop on my desk?",
        a4: "Full-day reserved pass holders get dedicated space to safely store books. Students are advised to keep personal valuables in their own custody.",
        q5: "5. What documents are required for admission?",
        a5: "You will need a valid ID proof (photocopy of Aadhaar card), 1 passport size photograph, and an active mobile number.",

        // Contact
        contact_badge: "Reach Us",
        contact_title: "Location & Contact Information",
        contact_subtitle: "Shree Krishna Digital Library, Uruwa - Meja, Prayagraj",
        addr_title: "Library Address",
        addr_full: "<strong>Uruwa (Beside Shree Mandap Guest House)</strong>,<br>Meja - Prayagraj, Uttar Pradesh",
        btn_google_map: "Get Directions on Google Maps",
        phone_title: "Direct Phone Numbers",
        phone_sub: "Call anytime for admission details or seat reservation:",
        wa_title: "WhatsApp Helpdesk (24x7)",
        wa_sub: "Send a quick message to check fee details and seat availability:",
        btn_direct_wa: "Start WhatsApp Chat",

        // Footer
        footer_motto: '"Read... Grow... Succeed..." — Your trusted partner for competitive exam preparation and a bright future.',
        footer_quick_links: "Quick Links",
        footer_reach_us: "Contact Us",
        footer_address: "Uruwa (Beside Shree Mandap Guest House), Meja - Prayagraj",
        footer_hours: "Timings: 06:00 AM to 10:00 PM (All 7 Days Open)",

        // Mobile Sticky Bar
        mob_call: "Call",
        mob_wa: "WhatsApp",
        mob_book: "Book Seat",
        mob_map: "Maps"
    }
};

// ==========================================
// 2. STATE MANAGEMENT & DOM INITIALIZATION
// ==========================================
let currentLang = localStorage.getItem('skdl_lang') || 'hi';

document.addEventListener('DOMContentLoaded', () => {
    // Set initial language
    applyLanguage(currentLang);

    // Language Toggle Event
    const langToggleBtn = document.getElementById('langToggleBtn');
    if (langToggleBtn) {
        langToggleBtn.addEventListener('click', toggleLanguage);
    }

    // Mobile Hamburger Menu
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            navMenu.classList.toggle('mobile-open');
        });

        // Close menu when clicking nav links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('mobile-open');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                navMenu.classList.remove('mobile-open');
            }
        });
    }

    // Shift Quick Select Buttons
    const shiftBtns = document.querySelectorAll('.select-shift-btn');
    const shiftSelect = document.getElementById('shiftSelect');
    shiftBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const chosenShift = btn.getAttribute('data-shift');
            if (shiftSelect && chosenShift) {
                // Find matching option
                for (let i = 0; i < shiftSelect.options.length; i++) {
                    if (shiftSelect.options[i].value === chosenShift) {
                        shiftSelect.selectedIndex = i;
                        break;
                    }
                }
            }
            // Smooth scroll to booking form
            const bookingSection = document.getElementById('booking');
            if (bookingSection) {
                bookingSection.scrollIntoView({ behavior: 'smooth' });
                // Highlight form
                const formCard = document.querySelector('.form-card');
                if (formCard) {
                    formCard.style.boxShadow = '0 0 25px rgba(245, 158, 11, 0.6)';
                    setTimeout(() => {
                        formCard.style.boxShadow = '';
                    }, 1500);
                }
            }
        });
    });

    // Seat Booking Form to WhatsApp Submission
    const seatBookingForm = document.getElementById('seatBookingForm');
    if (seatBookingForm) {
        seatBookingForm.addEventListener('submit', handleFormSubmit);
    }

    // FAQ Accordion Toggle
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const item = question.parentElement;
            const answer = item.querySelector('.faq-answer');
            const isActive = item.classList.contains('active');

            // Close all other open accordion items
            document.querySelectorAll('.faq-item.active').forEach(openItem => {
                if (openItem !== item) {
                    openItem.classList.remove('active');
                    const otherAnswer = openItem.querySelector('.faq-answer');
                    if (otherAnswer) otherAnswer.style.maxHeight = null;
                }
            });

            // Toggle current item
            if (isActive) {
                item.classList.remove('active');
                answer.style.maxHeight = null;
            } else {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });

    // Active Navigation Highlighting on Scroll
    window.addEventListener('scroll', updateActiveNav);
});

// ==========================================
// 3. LANGUAGE SWITCHING ENGINE
// ==========================================
function toggleLanguage() {
    currentLang = currentLang === 'hi' ? 'en' : 'hi';
    localStorage.setItem('skdl_lang', currentLang);
    applyLanguage(currentLang);
    
    showToast(currentLang === 'hi' ? 'भाषा हिंदी में बदली गई 🇮🇳' : 'Language switched to English 🇬🇧');
}

function applyLanguage(lang) {
    document.documentElement.lang = lang;
    document.documentElement.setAttribute('data-lang', lang);

    const langData = translations[lang];
    if (!langData) return;

    // Update all elements with data-i18n
    const translatableElements = document.querySelectorAll('[data-i18n]');
    translatableElements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (langData[key]) {
            // If the translation contains HTML formatting like <strong> or <br>
            if (langData[key].includes('<') && langData[key].includes('>')) {
                el.innerHTML = langData[key];
            } else {
                el.textContent = langData[key];
            }
        }
    });

    // Update Language Toggle Button text
    const langCurrentText = document.getElementById('langCurrentText');
    if (langCurrentText) {
        langCurrentText.textContent = lang === 'hi' ? 'English' : 'हिंदी';
    }

    // Update Form Placeholders
    const studentName = document.getElementById('studentName');
    const studentPhone = document.getElementById('studentPhone');
    const studentVillage = document.getElementById('studentVillage');

    if (studentName) studentName.placeholder = lang === 'hi' ? 'उदा. अमन कुमार' : 'e.g. Aman Kumar';
    if (studentPhone) studentPhone.placeholder = lang === 'hi' ? '10 अंकों का मोबाइल नंबर' : '10-digit mobile number';
    if (studentVillage) studentVillage.placeholder = lang === 'hi' ? 'उदा. उरुवा / मेजा / कोहड़ार' : 'e.g. Uruwa / Meja / Kohdar';
}

// ==========================================
// 4. WHATSAPP ENQUIRY GENERATOR
// ==========================================
function handleFormSubmit(e) {
    e.preventDefault();

    const name = document.getElementById('studentName').value.trim();
    const phone = document.getElementById('studentPhone').value.trim();
    const village = document.getElementById('studentVillage').value.trim();
    const shift = document.getElementById('shiftSelect').value;
    const exam = document.getElementById('examTarget').value;

    if (!name || !phone || !village || !shift || !exam) {
        showToast(currentLang === 'hi' ? 'कृपया सभी आवश्यक फ़ील्ड भरें।' : 'Please fill all required fields.');
        return;
    }

    // Construct structured WhatsApp message
    let messageText = '';
    if (currentLang === 'hi') {
        messageText = `*📚 श्री कृष्णा डिजिटल लाइब्रेरी (उरुवा, मेजा) - सीट आरक्षण अनुरोध*\n\n` +
                      `👤 *विद्यार्थी का नाम:* ${name}\n` +
                      `📞 *मोबाइल नंबर:* ${phone}\n` +
                      `🏡 *गांव / पता:* ${village}\n` +
                      `⏰ *पसंदीदा शिफ्ट:* ${shift}\n` +
                      `🎯 *परीक्षा / लक्ष्य:* ${exam}\n\n` +
                      `_कृपया सीट उपलब्धता एवं शुल्क की जानकारी प्रदान करें।_`;
    } else {
        messageText = `*📚 Shree Krishna Digital Library (Uruwa, Meja) - Seat Reservation Enquiry*\n\n` +
                      `👤 *Student Name:* ${name}\n` +
                      `📞 *Contact Number:* ${phone}\n` +
                      `🏡 *Village / Area:* ${village}\n` +
                      `⏰ *Preferred Shift:* ${shift}\n` +
                      `🎯 *Target Exam:* ${exam}\n\n` +
                      `_Please confirm seat availability and fee details._`;
    }

    const whatsappUrl = `https://wa.me/919598915625?text=${encodeURIComponent(messageText)}`;

    showToast(currentLang === 'hi' ? 'WhatsApp खोला जा रहा है...' : 'Opening WhatsApp...');

    // Open WhatsApp in a new tab / mobile app
    window.open(whatsappUrl, '_blank');
}

// ==========================================
// 5. TOAST NOTIFICATION UTILITY
// ==========================================
function showToast(message) {
    const toast = document.getElementById('toastNotification');
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3500);
}

// ==========================================
// 6. SCROLL NAVIGATION HIGHLIGHTING
// ==========================================
function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 120;
        const sectionId = current.getAttribute('id');
        const navLink = document.querySelector(`.nav-menu a[href*="${sectionId}"]`);

        if (navLink) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLink.classList.add('active');
            } else {
                navLink.classList.remove('active');
            }
        }
    });
}
