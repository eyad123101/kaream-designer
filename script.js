/**
 * KAREAM DESIGNER - PORTFOLIO INTERACTIVE LOGIC
 * High-performance, vanilla JavaScript for seamless cross-device experience
 */

document.addEventListener('DOMContentLoaded', () => {
  const KAREAM_PHONE = '+20 10 96580144';
  const KAREAM_WA_NUM = '201096580144';

  // --------------------------------------------------------------------------
  // 1. Data Store for Real Projects (Lightbox Details)
  // --------------------------------------------------------------------------
  const projectDatabase = {
    p1: {
      category: 'تصميم منتجات وتطريز ثلاثي الأبعاد (Product & 3D Embroidery)',
      category_en: 'Product Design & 3D Embroidery',
      title: 'مجموعة كاب KIMO Amendment الفاخرة',
      title_en: 'KIMO Amendment Premium Cap Collection',
      desc: 'تصميم كاب حصري متكامل يشمل التطريز عالي الكثافة لنسر العلامة التجارية (3D High-Density Embroidery)، فتحات التهوية الدقيقة بالليزر (Laser Cut Ventilation)، بطاقة الهوية الجلدية الفاخرة، وحزام الإغلاق المعدني القابل للتعديل.',
      desc_en: 'Exclusive product design featuring 3D high-density eagle embroidery, laser-cut breathable ventilation, vintage premium leather branding label, and a custom adjustable metal closure strap.',
      client: 'براند KIMO Amendment للأزياء (مصر)',
      client_en: 'KIMO Amendment Apparel (Egypt)',
      duration: '3 أيام عمل (3 Business Days)',
      tools: 'Adobe Photoshop, Illustrator, 3D Mockup Studio',
      colors: ['#4a3728', '#2b1d14', '#dfd5c6', '#111111'],
      image: 'images/project-kimo-cap.jpg'
    },
    p2: {
      category: 'سوشيال ميديا ودمج بصري (Social Ads & Manipulation)',
      category_en: 'Social Media & Food Manipulation',
      title: 'بوستر إعلاني لحملة Delicious Burger 40% Off',
      title_en: 'Delicious Burger 40% Off Campaign Poster',
      desc: 'تصميم إعلاني ترويجي مبتكر بأسلوب الشرائح المتقطعة (Sliced Frame Layout) مع معالجة رقمية سينمائية للإضاءة وألوان الطعام لجذب المشاهد في الثواني الأولى ومضاعفة طلبات التوصيل.',
      desc_en: 'Creative sliced-frame advertisement poster with cinematic food photo manipulation, high-contrast appetizing lighting, and bold promotional badges to boost order conversion.',
      client: 'سلسلة مطاعم Delicious Burger (السعودية)',
      client_en: 'Delicious Burger Restaurant Chain (KSA)',
      duration: 'يومين عمل (2 Business Days)',
      tools: 'Adobe Photoshop, Camera Raw',
      colors: ['#e50914', '#f59e0b', '#161616', '#22c55e'],
      image: 'images/project-burger-ad.jpg'
    },
    p3: {
      category: 'تصميم أزياء رياضية ومطبوعات (Sports Kit & Apparel)',
      category_en: 'Sports Kit & Vintage Apparel',
      title: 'طقم النادي الأهلي التاريخي 1907 (Al Ahly SC)',
      title_en: 'Al Ahly SC 1907 Heritage Kit Concept',
      desc: 'تصميم قميص رياضي كلاسيكي مستوحى من تاريخ وتأسيس النادي الأهلي عام 1907، بدمج نسيج الفحم الدخاني مع اللون الأحمر الملكي وشعار النسر الكلاسيكي ونجوم البطولات الذهبية.',
      desc_en: 'Vintage football kit concept honoring Al Ahly SC 1907 founding heritage, combining deep smoke textures, royal red fabric, classic crest, and gold championship stars.',
      client: 'مفهوم رياضي جماهيري (Al Ahly Heritage)',
      client_en: 'Sports Apparel Concept (Al Ahly Heritage)',
      duration: '3 أيام عمل (3 Business Days)',
      tools: 'Adobe Photoshop, Illustrator, 3D Jersey Studio',
      colors: ['#b91c1c', '#18181b', '#f59e0b', '#ffffff'],
      image: 'images/project-alahly-kit.jpg'
    },
    p4: {
      category: 'تصميم أطقم أندية رياضية (Football Jersey Design)',
      category_en: 'Professional Football Jersey Design',
      title: 'طقم نادي ZED FC x Adidas الرسمي',
      title_en: 'ZED FC x Adidas Official Match Jersey',
      desc: 'تصميم قميص مباراة فاخر باللون الأسود المات الملكي، يتضمن خطوط أديداس البيضاء الكلاسيكية، وتدرجات الأخضر النيون لشعار النادي ZED FC 2009 ورعاة النادي الرسميين (بنك الإمارات دبي الوطني و OGA).',
      desc_en: 'Premium matte black football kit featuring adidas iconic stripes, vivid neon green ZED FC badge detailing, and seamless sponsor typography integration.',
      client: 'نادي ZED FC الرياضي (مصر)',
      client_en: 'ZED FC Sports Club (Egypt)',
      duration: '3 أيام عمل (3 Business Days)',
      tools: 'Adobe Photoshop, Illustrator, 3D Apparel Mockup',
      colors: ['#09090b', '#22c55e', '#ffffff', '#27272a'],
      image: 'images/project-zed-kit.png'
    },
    p5: {
      category: 'هوية بصرية وشعار (Brand Identity & Logo)',
      category_en: 'Brand Identity & Tech Logo',
      title: 'هوية شركة Apex Falcon للحلول الرقمية',
      title_en: 'Apex Falcon Digital Solutions Branding',
      desc: 'بناء هوية بصرية كاملة، دليل إرشادات الهوية (Brand Guidelines)، وكروت العمل والمطبوعات لشركة حلول سحابية وبرمجيات.',
      desc_en: 'Complete visual identity system including primary/secondary logos, patterns, stationery, business cards, and brand guidelines for a digital enterprise.',
      client: 'شركة Apex Falcon التقنية (السعودية)',
      client_en: 'Apex Falcon Tech Co. (KSA)',
      duration: '4 أيام عمل (4 Business Days)',
      tools: 'Adobe Illustrator, Photoshop',
      colors: ['#FF007F', '#7928CA', '#00f2fe', '#111827'],
      svgArt: `
        <svg viewBox="0 0 300 240" width="100%" height="100%">
          <rect width="100%" height="100%" rx="16" fill="#1e1035"/>
          <circle cx="150" cy="120" r="70" fill="none" stroke="#ff007f" stroke-width="4" stroke-dasharray="10 6"/>
          <polygon points="150,65 200,165 100,165" fill="url(#m_g1)" opacity="0.9"/>
          <circle cx="150" cy="135" r="16" fill="#00f2fe"/>
          <defs>
            <linearGradient id="m_g1" x1="0" y1="0" x2="1" y2="1">
              <stop stop-color="#ff007f"/>
              <stop offset="1" stop-color="#00f2fe"/>
            </linearGradient>
          </defs>
        </svg>
      `
    },
    p6: {
      category: 'هوية بصرية وشعار (Brand Identity & Logo)',
      category_en: 'Brand Identity & Minimalist Logo',
      title: 'شعار وهوية أكاديمية Horizon التعليمية',
      title_en: 'Horizon Academy Brand System',
      desc: 'تصميم شعار مينيمالي ذكي يجمع بين رمز الأفق والحرف الأول، مع تطبيق الهوية على المنصات التعليمية والمطبوعات والأوشحة التقديرية.',
      desc_en: 'Minimalist logo mark and vibrant branding system for a modern educational academy, adapted for web, app, and certification badges.',
      client: 'أكاديمية هورايزون التعليمية (عمان)',
      client_en: 'Horizon Academy (Oman)',
      duration: '3 أيام عمل (3 Business Days)',
      tools: 'Adobe Illustrator, Photoshop',
      colors: ['#092c3e', '#0284c7', '#38bdf8', '#ffffff'],
      svgArt: `
        <svg viewBox="0 0 300 240" width="100%" height="100%">
          <rect width="100%" height="100%" rx="16" fill="#061c28"/>
          <path d="M90 170L150 60L210 170L150 140Z" fill="#0284c7" stroke="#38bdf8" stroke-width="4"/>
          <circle cx="150" cy="100" r="14" fill="#ffffff"/>
        </svg>
      `
    }
  };

  // --------------------------------------------------------------------------
  // 2. Bilingual Dictionaries (AR / EN)
  // --------------------------------------------------------------------------
  const translations = {
    ar: {
      nav_home: 'الرئيسية',
      nav_about: 'عن كريم',
      nav_skills: 'المهارات والبرامج',
      nav_portfolio: 'معرض الأعمال',
      nav_services: 'الخدمات',
      nav_calc: 'حاسبة التكلفة',
      nav_reviews: 'آراء العملاء',
      nav_contact: 'تواصل معي',
      cta_hire: 'تواصل واتساب',
      hero_status: 'متاح لقبول مشاريع وتصاميم جديدة لعام 2025 - 2026',
      hero_greeting: 'مرحباً، أنا',
      hero_tagline: 'أحول أفكارك إلى تحف بصرية مبتكرة تأسر جمهورك',
      hero_bio_short: 'مصمم جرافيك وبصريات إبداعي، متخصص في بناء الهويات التجارية الفاخرة، تصاميم السوشيال ميديا الإعلانية عالية التأثير، تصميم الأزياء الرياضية والملابس، والمؤثرات البصرية ثلاثية الأبعاد التي تبرز علامتك التجارية بقوة.',
      hero_btn_portfolio: 'استكشف معرض الأعمال',
      hero_btn_whatsapp: 'محادثة واتساب مباشرة (+20 10 96580144)',
      hero_btn_calc: 'حاسبة الأسعار التفاعلية',
      stat_projects: 'مشروع وتصميم منجز',
      stat_clients: 'عميل سعيد وموثوق',
      stat_experience: 'سنوات من الاحترافية',
      stat_quality: 'التزام بالجودة والمواعيد',
      badge_visual: 'هويات فريدة',
      badge_delivery: 'تسليم فائق السرعة',
      badge_rating: 'تقييم 5 نجوم',
      about_badge: 'من هو كريم؟',
      about_title: 'المصمم الجرافيكي <span class="gradient-text">كريم ديزاينر</span>',
      about_subtitle: 'شغف لا متناهٍ في تحويل الأفكار المعقدة إلى تصاميم بصرية بسيطة، مؤثرة ولا تُنسى.',
      about_philosophy_title: 'فلسفة التصميم الإبداعي',
      about_philosophy_desc: 'التصميم بالنسبة لي ليس مجرد ألوان وخطوط، بل هو فن حل المشكلات وبناء روابط عاطفية قوية بين علامتك التجارية وعملائك. أحرص دائماً على تقديم حلول بصرية فريدة مخصصة لكل عميل.',
      about_strategy_title: 'تصاميم قائمة على التحويل (ROI)',
      about_strategy_desc: 'أصمم إعلانات وسوشيال ميديا وتغليف منتجات تركز على جذب انتباه العميل في أول 3 ثوانٍ ورفع معدلات المبيعات من خلال علم سيكولوجيا الألوان وتوزيع العناصر البصرية الدقيقة.',
      about_complete_title: 'تسليم ملفات كاملة ومفتوحة',
      about_complete_desc: 'ستحصل على جميع صيغ العمل بجودة طباعة فائقة (CMYK) وجودة ويب رقمية (RGB) مع الملفات المصدرية المفتوحة (AI, PSD, PDF, SVG, EPS) لضمان تحكمك الكامل بهويتك.',
      skills_badge: 'ترسانة البرامج والمهارات',
      skills_title: 'البرامج والتقنيات التي <span class="gradient-text">أتقنها باحتراف</span>',
      skills_subtitle: 'استخدام أحدث الأدوات العالمية في صناعة المحتوى البصري والغرافيكس.',
      portfolio_badge: 'الأعمال والابتكارات',
      portfolio_title: 'معرض <span class="gradient-text">الأعمال الإبداعية</span>',
      portfolio_subtitle: 'تصفح نخبة من التصاميم الحقيقية المصممة بعناية فائقة لعملائي في مختلف المجالات.',
      filter_all: 'الكل',
      filter_packaging: 'تغليف ومنتجات',
      filter_social: 'سوشيال ميديا وإعلانات',
      filter_apparel: 'أزياء وملابس رياضية',
      filter_branding: 'الهويات واللوجوهات',
      services_badge: 'ماذا أقدم لك؟',
      services_title: 'خدمات التصميم <span class="gradient-text">الاحترافية والشاملة</span>',
      services_subtitle: 'حلول بصرية متكاملة مصممة خصيصاً لتناسب أهدافك وتفوق توقعاتك.',
      srv_apparel_title: 'تصميم الأزياء والملابس الرياضية (Apparel)',
      srv_apparel_desc: 'تصميم أطقم أندية كرة القدم، التيشيرتات الحصرية، الكابات، والملابس الشبابية مع باترونات جاهزة للطباعة وموك اب ثلاثي الأبعاد واقعي.',
      srv_branding_title: 'تصميم الهويات البصرية والشعارات',
      srv_branding_desc: 'ابتكار شعارات فريدة لا تُنسى، واختيار ألوان وخطوط تعكس روح علامتك التجارية مع تسليم ملف الدليل الإرشادي (Brand Guideline).',
      srv_social_title: 'تصاميم السوشيال ميديا والإعلانات',
      srv_social_desc: 'بوستات إبداعية وكاروسيل وستوريات متناسقة للمطاعم والشركات تجذب المتابعين وترفع معدل المبيعات على انستغرام وفيسبوك وتيك توك.',
      srv_uiux_title: 'تصميم واجهات المواقع والتطبيقات UI/UX',
      srv_uiux_desc: 'واجهات مستخدم عصرية وسهلة الاستخدام عبر Figma تراعي راحة المستخدم وتزيد التفاعل والتحويل داخل متجرك أو تطبيقك.',
      srv_pack_title: 'تصميم التغليف والعلب والمنتجات',
      srv_pack_desc: 'تصاميم جاهزة للمطابع باحترافية، تغليف المنتجات، علب العطور، الأكياس، الملصقات (Stickers)، وموك اب 3D واقعي قبل الطباعة.',
      srv_motion_title: 'الموشن جرافيك وتحريك الشعارات',
      srv_motion_desc: 'تحريك احترافي للشعارات وفيديوهات دعائية متحركة تشرح فكرة مشروعك وتجذب الأنظار بأسلوب سينمائي مبتكر.',
      srv_order_now: 'اطلب هذه الخدمة',
      calc_badge: 'حساب التكلفة الفوري',
      calc_title: 'حاسبة تكلفة <span class="gradient-text">التصميم التفاعلية</span>',
      calc_subtitle: 'حدد متطلبات مشروعك بدقة واعرف التكلفة التقديرية فوراً ثم أرسلها مباشرة إلى كريم عبر واتساب!',
      calc_header_h3: 'فصّل طلبك واحصل على تسعير فوري',
      calc_header_p: 'يمكنك اختيار خدمة واحدة أو عدة خدمات معاً مع تحديد مدة التسليم المناسبة لك.',
      calc_speed: 'سرعة التسليم المطلوبة:',
      calc_total_text: 'التكلفة التقديرية الإجمالية:',
      calc_send_btn: 'إرسال تفاصيل هذا الطلب لكريم عبر واتساب (+20 10 96580144)',
      reviews_badge: 'ثقة العملاء',
      reviews_title: 'ماذا يقول <span class="gradient-text">العملاء والشركاء؟</span>',
      reviews_subtitle: 'أكثر من 150 عميلاً راضياً في السعودية، مصر، الإمارات، والوطن العربي.',
      faq_badge: 'إجابات استفساراتك',
      faq_title: 'الأسئلة <span class="gradient-text">الشائعة</span>',
      faq_subtitle: 'كل ما ترغب في معرفته قبل بدء العمل مع كريم ديزاينر.',
      faq_q1: 'كم تستغرق مدة تنفيذ مشروع التصميم؟',
      faq_a1: 'تتراوح مدة تصميم الشعارات والبوستات وتصاميم الملابس بين 2 إلى 4 أيام عمل، بينما تستغرق الهويات البصرية الكاملة من 5 إلى 8 أيام. كما توجد خدمة تسليم سريع وطارئ خلال 24-48 ساعة حسب الطلب.',
      faq_q2: 'هل أحصل على الملفات المصدرية والمفتوحة للطباعة؟',
      faq_a2: 'نعم بالتأكيد! يتم تسليمك حزمة ملفات كاملة تشمل الصيغ المفتوحة للبرامج (Adobe Illustrator .AI, Photoshop .PSD, Figma)، بالإضافة إلى صيغ الطباعة عالية الجودة (Vector PDF, EPS) وصيغ الويب الرقمية (PNG بخلفية شفافة، JPG، WebP).',
      faq_q3: 'ماذا عن التعديلات إذا أردت تغيير شيء في التصميم؟',
      faq_a3: 'رضاك التام هو أولويتي! نوفر جولات تعديل مجانية لضمان وصول التصميم إلى الصورة الدقيقة التي تتطلع إليها قبل التسليم النهائي.',
      faq_q4: 'ما هي طرق الدفع المتاحة؟',
      faq_a4: 'ندعم مختلف وسائل الدفع المريحة داخل وخارج الوطن العربي: فودافون كاش و InstaPay والتحويل البنكي (داخل مصر)، STC Pay والراجحي (داخل السعودية)، PayPal، وبطاقات فيزا وماستركارد والعملات الرقمية USDT.',
      contact_badge: 'جاهز للتميز؟',
      contact_title: 'تواصل واطلب <span class="gradient-text">تصميمك الآن</span>',
      contact_subtitle: 'أرسل رسالتك وسأرد عليك خلال دقائق لبدء تحويل رؤيتك إلى واقع مبهر.',
      contact_info_title: 'معلومات التواصل المباشر',
      contact_info_desc: 'تستطيع التواصل معي مباشرة عبر واتساب على الرقم التالي أو إرسال تفاصيل مشروعك عبر النموذج:',
      contact_social_title: 'تابع حساباتي ومعارضي الرسمية:',
      form_name: 'الاسم الكريم *',
      form_phone: 'رقم الهاتف / واتساب *',
      form_service: 'نوع التصميم المطلوب *',
      form_budget: 'الميزانية التقريبية',
      form_details: 'تفاصيل وفكرة المشروع *',
      form_submit_btn: 'إرسال الطلب والمتابعة عبر واتساب',
      footer_tagline: 'ابتكار بصري لا حدود له. تصاميم جرافيك وأزياء وهوية بصرية ترتقي بعلامتك التجارية إلى القمة.',
      footer_quick_links: 'روابط سريعة',
      footer_services: 'خدمات التصميم',
      footer_connect: 'تواصل مباشر'
    },
    en: {
      nav_home: 'Home',
      nav_about: 'About',
      nav_skills: 'Skills & Tools',
      nav_portfolio: 'Portfolio',
      nav_services: 'Services',
      nav_calc: 'Cost Calculator',
      nav_reviews: 'Reviews',
      nav_contact: 'Contact',
      cta_hire: 'WhatsApp Chat',
      hero_status: 'Available for New Projects 2025 - 2026',
      hero_greeting: "Hello, I'm",
      hero_tagline: 'Transforming Ideas Into Visual Masterpieces That Captivate Audiences',
      hero_bio_short: 'Creative Graphic Designer & Visual Artist specializing in luxury branding, sports apparel & jersey design, high-converting social media creatives, and 3D visuals that elevate your business.',
      hero_btn_portfolio: 'Explore Portfolio',
      hero_btn_whatsapp: 'Direct WhatsApp (+20 10 96580144)',
      hero_btn_calc: 'Interactive Calculator',
      stat_projects: 'Completed Projects',
      stat_clients: 'Satisfied Clients',
      stat_experience: 'Years of Experience',
      stat_quality: 'On-Time Quality Guarantee',
      badge_visual: 'Unique Identity',
      badge_delivery: 'Fast Turnaround',
      badge_rating: '5-Star Rated',
      about_badge: 'About Kaream',
      about_title: 'Graphic Designer <span class="gradient-text">Kaream Designer</span>',
      about_subtitle: 'Endless passion for turning complex concepts into simple, stunning, and memorable visuals.',
      about_philosophy_title: 'Design Philosophy',
      about_philosophy_desc: 'Design is not just colors and vectors; it is creative problem solving that connects your brand with your audience emotionally.',
      about_strategy_title: 'Conversion-Driven (ROI)',
      about_strategy_desc: 'Crafting ad visuals and apparel engineered to capture attention and boost conversions through color psychology and visual hierarchy.',
      about_complete_title: 'Full Source Files Delivery',
      about_complete_desc: 'Receive all industry-standard formats (AI, PSD, PDF, Figma, SVG, EPS) with CMYK print-ready and RGB digital assets.',
      skills_badge: 'Tech & Tool Arsenal',
      skills_title: 'Tools & Technologies <span class="gradient-text">I Master</span>',
      skills_subtitle: 'Using cutting-edge software to create world-class digital, apparel, and print artwork.',
      portfolio_badge: 'Recent Creations',
      portfolio_title: 'Creative <span class="gradient-text">Portfolio Showcase</span>',
      portfolio_subtitle: 'Explore real branding, apparel, packaging, and social media advertising projects.',
      filter_all: 'All',
      filter_packaging: 'Packaging & Products',
      filter_social: 'Social & Ads',
      filter_apparel: 'Apparel & Sports Kits',
      filter_branding: 'Brand & Logos',
      services_badge: 'What I Offer',
      services_title: 'Comprehensive <span class="gradient-text">Design Services</span>',
      services_subtitle: 'End-to-end visual solutions tailored to exceed your expectations.',
      srv_apparel_title: 'Apparel & Football Kit Design',
      srv_apparel_desc: 'Custom football kits, streetwear t-shirts, premium caps, with manufacturing-ready patterns and 3D mockups.',
      srv_branding_title: 'Brand Identity & Logo Design',
      srv_branding_desc: 'Memorable brand marks, typography guidelines, stationery, and comprehensive brand books.',
      srv_social_title: 'Social Media & Advertising',
      srv_social_desc: 'High-performing carousels, post templates, and stories designed to convert followers into buyers.',
      srv_uiux_title: 'UI/UX Web & Mobile App Design',
      srv_uiux_desc: 'Modern, user-centric interfaces crafted in Figma with complete design systems and interactive prototypes.',
      srv_pack_title: 'Packaging & Product Design',
      srv_pack_desc: 'Print-ready packaging, custom boxes, labels, and 3D realistic product renders.',
      srv_motion_title: 'Motion Graphics & Logo Animation',
      srv_motion_desc: 'Sleek logo animation stings, promotional video clips, and dynamic social media motion assets.',
      srv_order_now: 'Order This Service',
      calc_badge: 'Instant Estimation',
      calc_title: 'Interactive <span class="gradient-text">Price Calculator</span>',
      calc_subtitle: 'Customize your exact requirements, get an instant estimate, and send it to Kaream via WhatsApp!',
      calc_header_h3: 'Tailor Your Project & Get Instant Quote',
      calc_header_p: 'Select one or more services and choose your required delivery turnaround.',
      calc_speed: 'Delivery Turnaround:',
      calc_total_text: 'Estimated Total Cost:',
      calc_send_btn: 'Send Order Details to Kaream on WhatsApp (+20 10 96580144)',
      reviews_badge: 'Client Testimonials',
      reviews_title: 'What Clients & <span class="gradient-text">Partners Say</span>',
      reviews_subtitle: 'Over 150 satisfied clients across Saudi Arabia, Egypt, UAE, and internationally.',
      faq_badge: 'Got Questions?',
      faq_title: 'Frequently Asked <span class="gradient-text">Questions</span>',
      faq_subtitle: 'Everything you need to know before starting your project with Kaream Designer.',
      faq_q1: 'How long does a design or apparel project take?',
      faq_a1: 'Standard logos, social posts, and apparel designs take 2-4 business days, while full brand identities take 5-8 business days. Expedited 24-48h delivery is also available.',
      faq_q2: 'Do I get the editable source files for manufacturing/printing?',
      faq_a2: 'Yes! You receive complete packages with editable vector files (.AI, .PSD, Figma), print-ready vector PDFs, and manufacturing-ready color separations.',
      faq_q3: 'What about revisions if I need changes?',
      faq_a3: 'Your satisfaction is top priority. All projects include free rounds of revisions to ensure the design meets your vision 100%.',
      faq_q4: 'What payment methods are supported?',
      faq_a4: 'We support InstaPay / Vodafone Cash / Bank Transfer (Egypt), STC Pay & Rajhi (KSA), PayPal, Credit Cards, and USDT crypto.',
      contact_badge: 'Ready to Stand Out?',
      contact_title: 'Get In Touch & <span class="gradient-text">Order Today</span>',
      contact_subtitle: 'Send your project brief and I will reply promptly to bring your vision to life.',
      contact_info_title: 'Direct Contact Info',
      contact_info_desc: 'Reach out directly via WhatsApp (+20 10 96580144) or fill the inquiry form:',
      contact_social_title: 'Follow My Official Channels:',
      form_name: 'Your Name *',
      form_phone: 'Phone / WhatsApp *',
      form_service: 'Design Service Needed *',
      form_budget: 'Estimated Budget',
      form_details: 'Project Details & Brief *',
      form_submit_btn: 'Submit & Continue on WhatsApp',
      footer_tagline: 'Limitless visual creativity. Crafting digital, apparel, and brand assets that elevate your business globally.',
      footer_quick_links: 'Quick Links',
      footer_services: 'Services',
      footer_connect: 'Direct Connect'
    }
  };

  // --------------------------------------------------------------------------
  // 3. Theme Toggle & Persistence
  // --------------------------------------------------------------------------
  const themeToggle = document.getElementById('themeToggle');
  const htmlRoot = document.documentElement;

  const savedTheme = localStorage.getItem('kd_theme') || 'dark';
  htmlRoot.setAttribute('data-theme', savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = htmlRoot.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      htmlRoot.setAttribute('data-theme', newTheme);
      localStorage.setItem('kd_theme', newTheme);
    });
  }

  // --------------------------------------------------------------------------
  // 4. Language Switcher (AR / EN)
  // --------------------------------------------------------------------------
  const langToggle = document.getElementById('langToggle');
  let currentLang = localStorage.getItem('kd_lang') || 'ar';

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('kd_lang', lang);
    htmlRoot.setAttribute('lang', lang);
    htmlRoot.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

    if (langToggle) {
      langToggle.querySelector('.lang-text').textContent = lang === 'ar' ? 'EN' : 'عربي';
    }

    const dict = translations[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.innerHTML = dict[key];
      }
    });
  }

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      const newLang = currentLang === 'ar' ? 'en' : 'ar';
      applyLanguage(newLang);
    });
  }

  // Initialize Language
  applyLanguage(currentLang);

  // --------------------------------------------------------------------------
  // 5. Mobile Hamburger Navigation Drawer
  // --------------------------------------------------------------------------
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      mobileMenuBtn.classList.toggle('active');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        mobileMenuBtn.classList.remove('active');
      });
    });

    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !mobileMenuBtn.contains(e.target) && navMenu.classList.contains('open')) {
        navMenu.classList.remove('open');
        mobileMenuBtn.classList.remove('active');
      }
    });
  }

  // --------------------------------------------------------------------------
  // 6. Sticky Navbar & Active Navigation Observer
  // --------------------------------------------------------------------------
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    let scrollY = window.pageYOffset;
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      const targetNav = document.querySelector(`.nav-link[href*="${sectionId}"]`);

      if (targetNav) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          targetNav.classList.add('active');
        } else {
          targetNav.classList.remove('active');
        }
      }
    });
  });

  // --------------------------------------------------------------------------
  // 7. Interactive Portfolio Filtering
  // --------------------------------------------------------------------------
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      portfolioItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        if (filterValue === 'all' || filterValue === itemCategory) {
          item.classList.remove('hide');
          item.style.animation = 'fadeInUp 0.4s ease forwards';
        } else {
          item.classList.add('hide');
        }
      });
    });
  });

  // --------------------------------------------------------------------------
  // 8. Project Details Lightbox Modal
  // --------------------------------------------------------------------------
  const projectModal = document.getElementById('projectModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalDescription = document.getElementById('modalDescription');
  const modalClient = document.getElementById('modalClient');
  const modalDuration = document.getElementById('modalDuration');
  const modalTools = document.getElementById('modalTools');
  const modalPreviewBox = document.getElementById('modalPreviewBox');
  const modalPalette = document.getElementById('modalPalette');
  const modalOrderSimilarBtn = document.getElementById('modalOrderSimilarBtn');

  portfolioItems.forEach(item => {
    item.addEventListener('click', () => {
      const projectId = item.getAttribute('data-id');
      const projectData = projectDatabase[projectId];

      if (projectData && projectModal) {
        const isEn = currentLang === 'en';
        modalCategory.textContent = isEn ? projectData.category_en : projectData.category;
        modalTitle.textContent = isEn ? projectData.title_en : projectData.title;
        modalDescription.textContent = isEn ? projectData.desc_en : projectData.desc;
        modalClient.textContent = isEn ? projectData.client_en : projectData.client;
        modalDuration.textContent = projectData.duration;
        modalTools.textContent = projectData.tools;

        if (projectData.image) {
          modalPreviewBox.innerHTML = `<img src="${projectData.image}" alt="${projectData.title}" class="modal-real-img">`;
        } else if (projectData.svgArt) {
          modalPreviewBox.innerHTML = projectData.svgArt;
        }

        // Populate Palette
        modalPalette.innerHTML = '';
        projectData.colors.forEach(col => {
          const swatch = document.createElement('span');
          swatch.className = 'swatch';
          swatch.style.backgroundColor = col;
          swatch.title = col;
          modalPalette.appendChild(swatch);
        });

        // WhatsApp Direct Link for this Project
        const msg = encodeURIComponent(`مرحباً كابتن كريم، لقد أعجبني مشروع "${projectData.title}" وأرغب في طلب تصميم مماثل له.`);
        modalOrderSimilarBtn.href = `https://wa.me/${KAREAM_WA_NUM}?text=${msg}`;

        projectModal.showModal();
      }
    });
  });

  if (closeModalBtn && projectModal) {
    closeModalBtn.addEventListener('click', () => {
      projectModal.close();
    });

    projectModal.addEventListener('click', (e) => {
      const rect = projectModal.getBoundingClientRect();
      const isInDialog = (rect.top <= e.clientY && e.clientY <= rect.top + rect.height
        && rect.left <= e.clientX && e.clientX <= rect.left + rect.width);
      if (!isInDialog) {
        projectModal.close();
      }
    });
  }

  // --------------------------------------------------------------------------
  // 9. Interactive Price Calculator & WhatsApp Dispatch
  // --------------------------------------------------------------------------
  const calcCheckboxes = document.querySelectorAll('input[name="calc_srv"]');
  const calcSpeedRadios = document.querySelectorAll('input[name="delivery_speed"]');
  const calcTotalAmount = document.getElementById('calcTotalAmount');
  const sendCalcToWhatsapp = document.getElementById('sendCalcToWhatsapp');

  function calculateCustomCost() {
    let baseSum = 0;
    let selectedServices = [];

    calcCheckboxes.forEach(cb => {
      if (cb.checked) {
        baseSum += parseFloat(cb.value);
        selectedServices.push(cb.getAttribute('data-name'));
      }
    });

    let speedMultiplier = 1;
    let speedLabel = 'عادي (4-7 أيام)';
    calcSpeedRadios.forEach(radio => {
      if (radio.checked) {
        speedMultiplier = parseFloat(radio.value);
        speedLabel = radio.getAttribute('data-speed');
      }
    });

    const total = Math.round(baseSum * speedMultiplier);
    if (calcTotalAmount) {
      calcTotalAmount.textContent = total;
    }

    return { total, selectedServices, speedLabel };
  }

  calcCheckboxes.forEach(cb => cb.addEventListener('change', calculateCustomCost));
  calcSpeedRadios.forEach(radio => radio.addEventListener('change', calculateCustomCost));

  if (sendCalcToWhatsapp) {
    sendCalcToWhatsapp.addEventListener('click', () => {
      const { total, selectedServices, speedLabel } = calculateCustomCost();
      if (selectedServices.length === 0) {
        alert(currentLang === 'en' ? 'Please select at least one design service!' : 'يرجى اختيار خدمة تصميم واحدة على الأقل من الحاسبة!');
        return;
      }

      const servicesText = selectedServices.map((s, idx) => `${idx + 1}. ${s}`).join('%0A');
      const waText = `*طلب تسعيرة وتصميم مخصص من موقع كريم ديزاينر:*%0A%0A` +
        `*الخدمات المطلوبة:*%0A${servicesText}%0A%0A` +
        `*سرعة التسليم:* ${speedLabel}%0A` +
        `*التكلفة التقديرية:* $${total}%0A%0A` +
        `أرغب في بدء العمل والتنسيق معك حول التفاصيل.`;

      window.open(`https://wa.me/${KAREAM_WA_NUM}?text=${waText}`, '_blank');
    });
  }

  // --------------------------------------------------------------------------
  // 10. Contact Form Submission & WhatsApp Forwarding
  // --------------------------------------------------------------------------
  const projectContactForm = document.getElementById('projectContactForm');
  const formStatusMessage = document.getElementById('formStatusMessage');

  if (projectContactForm) {
    projectContactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('clientName').value.trim();
      const phone = document.getElementById('clientPhone').value.trim();
      const service = document.getElementById('serviceType').value;
      const budget = document.getElementById('budgetRange').value;
      const details = document.getElementById('projectDetails').value.trim();

      const waMsg = `*طلب مشروع تصميم جديد عبر الموقع الرسمي لكريم ديزاينر:*%0A%0A` +
        `👤 *الاسم:* ${name}%0A` +
        `📱 *الهاتف/واتساب:* ${phone}%0A` +
        `🎨 *نوع الخدمة:* ${service}%0A` +
        `💰 *الميزانية:* ${budget}%0A` +
        `📝 *فكرة وتفاصيل المشروع:*%0A${details}%0A%0A` +
        `يرجى التواصل معي في أقرب وقت.`;

      if (formStatusMessage) {
        formStatusMessage.className = 'form-status-msg success';
        formStatusMessage.textContent = currentLang === 'en' 
          ? `✓ Thank you! Redirecting to WhatsApp (${KAREAM_PHONE}) to send your project details directly...` 
          : `✓ شكراً لك! جارٍ تحويلك إلى واتساب كريم (${KAREAM_PHONE}) لإرسال تفاصيل مشروعك مباشرة...`;
        formStatusMessage.style.display = 'block';
      }

      setTimeout(() => {
        window.open(`https://wa.me/${KAREAM_WA_NUM}?text=${waMsg}`, '_blank');
      }, 1000);
    });
  }

  // --------------------------------------------------------------------------
  // 11. FAQ Accordion Interaction
  // --------------------------------------------------------------------------
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    questionBtn.addEventListener('click', () => {
      const isOpen = item.classList.contains('active');
      faqItems.forEach(i => i.classList.remove('active'));
      if (!isOpen) {
        item.classList.add('active');
      }
    });
  });

  // --------------------------------------------------------------------------
  // 12. Scroll-to-Top Button
  // --------------------------------------------------------------------------
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    });

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // --------------------------------------------------------------------------
  // 13. Dynamic Year in Footer
  // --------------------------------------------------------------------------
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});
