(function ($) {
    "use strict";

    // Counter Up
    if ($.fn.counterUp) {
        $('.counter').counterUp({
            time: 1800
        });
    }

    // Banner Three Carousel
    $('.banner-three-carousel .owl-carousel').owlCarousel({
        loop: true,
        nav: true,
        center: true,
        autoplay: true,
        autoplayTimeout: 6500,
        autoplayHoverPause: true,
        dots: false,
        navContainer: '.owl-nav-three',
        stagePadding: 0,
        responsive: {
            0: { items: 1 }
        }
    });

    // Services Three (Xypex Product Portfolio) Carousel
    $('.service-three-cards-container .owl-carousel').owlCarousel({
        loop: true,
        margin: 32,
        nav: true,
        center: false,
        autoplay: true,
        autoplayTimeout: 5500,
        autoplayHoverPause: true,
        dots: false,
        responsive: {
            0: { items: 1 },
            768: { items: 2 },
            1200: { items: 3 }
        }
    });

    // Testimonial / Engineering Highlights Carousel
    $('.testimonial-one-slider-wrapper .owl-carousel').owlCarousel({
        loop: true,
        nav: true,
        center: true,
        autoplay: true,
        autoplayTimeout: 6000,
        autoplayHoverPause: true,
        dots: false,
        responsive: {
            0: { items: 1 }
        }
    });

    // Title Stroke Carousel
    $('.title-carousel .owl-carousel').owlCarousel({
        loop: true,
        margin: 20,
        autoplay: true,
        slideTransition: 'linear',
        autoplaySpeed: 7000,
        autoplayHoverPause: false,
        dots: false,
        responsive: {
            0: { items: 1 },
            578: { items: 1 }
        }
    });

    // Heritage Timeline Carousel
    $('.team-one-card-carousel .owl-carousel').owlCarousel({
        items: 4,
        responsive: {
            0: { items: 1 },
            768: { items: 2 },
            992: { items: 3 },
            1200: { items: 4 }
        },
        loop: true,
        margin: 28,
        autoplay: true,
        autoplayTimeout: 5500,
        autoplayHoverPause: true,
        stagePadding: 8,
        dots: false
    });

    // Technical Insights Carousel
    $('.blogs-two-cards-container .owl-carousel').owlCarousel({
        loop: true,
        margin: 24,
        nav: true,
        center: false,
        autoplay: true,
        autoplayTimeout: 5500,
        autoplayHoverPause: true,
        dots: false,
        responsive: {
            0: { items: 1 },
            576: { items: 2 },
            1200: { items: 3 }
        }
    });

    // Initialize AOS
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 750,
            once: true,
            offset: 60
        });
    }

    // Offcanvas Accordion & Auto-Close on Anchor Click
    $(function () {
        var Accordion = function (el, multiple) {
            this.el = el || {};
            this.multiple = multiple || false;
            var dropdownlink = this.el.find('.dropdownlink');
            dropdownlink.on('click', { el: this.el, multiple: this.multiple }, this.dropdown);
        };

        Accordion.prototype.dropdown = function (e) {
            var $el = e.data.el,
                $this = $(this),
                $next = $this.next();
            if ($next.length && $next.hasClass('submenuItems')) {
                $next.slideToggle();
                $this.parent().toggleClass('open');
                if (!e.data.multiple) {
                    $el.find('.submenuItems').not($next).slideUp().parent().removeClass('open');
                }
            }
        };

        new Accordion($('.accordion-menu'), false);

        $('#offcanvasRight a[href^="#"]').on('click', function () {
            var offcanvasEl = document.getElementById('offcanvasRight');
            if (offcanvasEl && typeof bootstrap !== 'undefined') {
                var instance = bootstrap.Offcanvas.getInstance(offcanvasEl);
                if (instance) {
                    instance.hide();
                }
            }
        });
    });

    // Preloader fade out (compatible with jQuery 3.6+)
    function hidePreloader() {
        var $preloader = $('#preloader');
        if ($preloader.length && !$preloader.data('hidden')) {
            $preloader.data('hidden', true);
            // Stop intercepting clicks immediately while fading out
            $preloader.css('pointer-events', 'none').attr('aria-hidden', 'true');
            $('#preloader-inner').fadeOut(300);
            $preloader.delay(200).fadeOut(450, function () {
                $preloader.addClass('is-hidden').hide();
            });
        }
    }
    $(window).on('load', hidePreloader);
    setTimeout(hidePreloader, 1200);

    // =========================================================================
    // Bilingual EN / KM (Khmer) Switcher — Authentic Company Profile Copy
    // =========================================================================
    var translations = {
        en: {
            nav_home: "Home",
            nav_about: "About Us",
            nav_products: "Products",
            nav_services: "Services",
            nav_projects: "Projects",
            nav_contact: "Contact Us",
            hero_s1_sub: "Xypex Authorized Reseller<br>Cambodia",
            hero_s1_h1: "<span>Permanent</span> <br>Waterproofing",
            hero_s1_tagline: "គុណភាព យូរអង្វែង ដោយទំនុកចិត្ត",
            hero_s1_p: "Official Xypex distributor in Cambodia specializing in world-standard crystalline concrete waterproofing solutions — Lasting Quality, With Trust.",
            hero_s1_cta: "View Projects",
            hero_s2_sub: "Crystalline Technology<br>Since 1969",
            hero_s2_h1: "<span>Built To</span> <br>Stay Solid.",
            hero_s2_p: "56 years of global leadership across 100+ countries. Xypex forms insoluble crystals deep inside concrete pores to permanently block water and protect rebar.",
            hero_s2_cta: "Explore Products",
            purp_1_title: "<small class=\"brand-text\">01/</small> Permanent Waterproofing",
            purp_1_desc: "Crystalline technology penetrates deep into concrete, permanently sealing pores and micro-cracks even under extreme hydrostatic water pressure.",
            purp_2_title: "<small class=\"brand-text\">02/</small> Extended Concrete Lifespan",
            purp_2_desc: "Protects reinforcing steel from corrosion caused by water, CO₂, and chlorides — keeping concrete structures strong and durable for decades.",
            purp_3_title: "<small class=\"brand-text\">03/</small> Major Cost Savings",
            purp_3_desc: "Significantly reduces costly future repairs and structural rehabilitation caused by water leakage across commercial and industrial builds.",
            about_title: "What Is SR Innovation Solution?",
            about_p1: "SR INNOVATION SOLUTION CO., LTD. delivers high-grade concrete waterproofing solutions and supplies genuine Xypex crystalline products for every type of construction structure across Cambodia.",
            about_p2: "We specialize in Crystalline Waterproofing Technology, practical on-site leak repair services, and hands-on engineering support built on quality products, tailored solutions, and lasting structural durability.",
            about_stat1: "Years Global Heritage",
            about_stat2: "Countries Worldwide",
            about_cta: "Explore Products",
            about_badge_label: "Official Distributor",
            about_badge_title: "Xypex Authorized Reseller — Cambodia",
            count_1: "Years Global Experience",
            count_2: "Countries Using Xypex",
            count_3: "Official Cambodia Launch",
            count_4: "m³ Largest Tank Capacity",
            prod_heading: "Key Xypex Product <br>Portfolio",
            prod_1_desc: "Added directly into the concrete mix at batching for high-performance crystalline waterproofing; engineered for normal or slightly delayed set.",
            prod_2_desc: "Portland cement, fine silica sand, and active chemicals applied as a slurry coating to existing above- or below-grade concrete for deep catalytic crystallization.",
            prod_3_desc: "Rapid-setting hydraulic cement compound engineered to stop active flowing water in seconds and seal cracks, tie holes, and concrete defects.",
            prod_4_desc: "Thick repair mortar formulated for patching and resurfacing deteriorated concrete with superior bond strength, low shrinkage, and chemical resistance.",
            read_more: "Read More",
            proj_heading: "Proven Track Record <br>Across Cambodia",
            proj_view: "View Project",
            proj_1_cat: "Industrial & Water Plant",
            proj_1_title: "Ganzberg — New Bottle Line & Water Plant",
            proj_1_meta: "Concrete Treated: 2,500 m³ • Tank Capacity: 30,000 m³",
            proj_2_cat: "Commercial & Hospitality",
            proj_2_title: "Vattanac Underground Parking, Mall & KVL Hotel",
            proj_2_meta: "Phnom Penh, Cambodia • Deep Basement Waterproofing",
            proj_3_cat: "Integrated Resort & Foundation",
            proj_3_title: "NagaWorld 3 — Phnom Penh",
            proj_3_meta: "Large-Scale Substructure Crystalline Protection",
            proj_4_cat: "Marine Infrastructure",
            proj_4_title: "Preah Sihanoukville Port Repair",
            proj_4_meta: "Harsh Marine Environment Concrete Rehabilitation",
            proj_5_cat: "Underground Structure",
            proj_5_title: "Payab Parking Project",
            proj_5_meta: "Full Basement Slab & Retaining Wall Waterproofing",
            proj_6_cat: "Healthcare Facility",
            proj_6_title: "CYS Pediatric & Maternity Project",
            proj_6_meta: "Permanent Leak Prevention & Joint Sealing",
            test_1_quote: "Concrete naturally develops microscopic pores and cracks allowing H₂O, CO₂, and Chlorides (Cl) to reach reinforcing steel — causing leaks, weakened concrete, rebar corrosion, and high repair costs.",
            test_1_sub: "The Core Challenge",
            test_1_author: "Why Integral Crystalline Protection Matters",
            test_2_quote: "Present in over 100 countries and recognized as an international standard since 1969, Xypex Chemical Corporation brings 56 years of proven global crystalline waterproofing performance.",
            test_2_sub: "Global Leader in Crystalline Technology",
            test_2_author: "Xypex Chemical Corporation — Canada",
            test_3_quote: "From 30,000 m³ industrial water tanks to Phnom Penh's landmark underground complexes and marine port rehabilitation, SR Innovation Solution delivers nationwide technical consultation and support.",
            test_3_sub: "Official Cambodia Partner Since 2023",
            test_3_author: "SR Innovation Solution Co., Ltd.",
            tech_sub: "Crystalline Technology Mechanism",
            tech_heading: "How Xypex Protects Concrete From Within",
            tech_s1_title: "<span class=\"brand-text\"> 01 </span>Cement Hydration By-Products",
            tech_s1_desc: "During concrete curing, cement hydration naturally produces calcium hydroxide Ca(OH)₂ and other soluble chemical by-products inside capillary pores.",
            tech_s2_title: "<span class=\"brand-text\"> 02 </span>Catalytic Chemical Reaction",
            tech_s2_desc: "Xypex active proprietary chemicals penetrate with moisture and react catalytically with Ca(OH)₂ and cement hydration compounds.",
            tech_s3_title: "<span class=\"brand-text\"> 03 </span>Insoluble Crystal Formation",
            tech_s3_desc: "Non-soluble crystalline formations grow deep inside concrete pores and micro-cracks, permanently blocking water pathways from the inside out.",
            sem_caption: "Scanning Electron Microscope (SEM) image showing insoluble Xypex crystals sealing concrete pores.",
            team_heading: "56 Years of Global Heritage — Official in Cambodia",
            team_desc: "Founded in Canada in 1969 and trusted across more than 100 countries worldwide, Xypex established its official Cambodia presence in 2023 through SR Innovation Solution Co., Ltd. — providing consultation and technical support for projects nationwide.",
            ms_1_title: "Xypex Founded in Canada",
            ms_1_desc: "Xypex Chemical Corporation established in Canada, pioneering Crystalline Waterproofing Technology.",
            ms_2_title: "Xypex Germany Launched",
            ms_2_desc: "Xypex Germany founded to expand crystalline waterproofing across the European market.",
            ms_3_title: "First Entry Into Cambodia",
            ms_3_desc: "Xypex first entered the Cambodian construction market via its Thailand representative office.",
            ms_4_title: "Official Xypex Cambodia",
            ms_4_desc: "Official Xypex Cambodia presence established by SR Innovation Solution Co., Ltd.",
            showcase_title: "Complete Building Protection Cross-Section",
            showcase_sub: "Cooling Tower Basins • Green Roofs • Swimming Pools • Elevator Pits • Foundation Walls & Floors • Storm Water Retention",
            blog_heading: "Engineering & Application <br>Insights",
            blog_1_title: "The Core Challenge: H₂O, CO₂ & Chloride Attack",
            blog_1_desc: "How water and chemical ingress through concrete micro-cracks triggers steel rebar corrosion and expensive structural damage.",
            blog_2_title: "Whole-Building Waterproofing Coverage",
            blog_2_desc: "Protecting critical zones from green roofs and cooling tower basins down to pools, elevator pits, and deep foundations.",
            blog_3_title: "SEM Proof: Inside Xypex-Treated Concrete",
            blog_3_desc: "Scanning electron microscopy reveals dense, non-soluble dendritic crystals permanently locking out hydrostatic pressure.",
            blog_4_title: "Herrington International School Roofing",
            blog_4_desc: "Permanent integral rooftop waterproofing delivered using Xypex Admix C-1000NF for long-term educational facility protection.",
            cta_sub: "Partner With Us",
            cta_heading: "Build Stronger, Waterproof Concrete Structures Together!",
            cta_btn: "Contact Our Engineers",
            footer_desc: "SR Innovation Solution Co., Ltd. — Official Xypex Authorized Reseller in Cambodia. Providing world-standard crystalline concrete waterproofing products, consultation, and on-site technical support nationwide.",
            footer_nav_title: "Quick Links",
            footer_contact_title: "Contact Info",
            footer_addr: "Phnom Penh, Cambodia — Nationwide Technical Support",
            footer_copy: "©2026 SR Innovation Solution Co., Ltd. All Rights Reserved."
        },
        km: {
            nav_home: "ទំព័រដើម",
            nav_about: "អំពីក្រុមហ៊ុន",
            nav_products: "ផលិតផល",
            nav_services: "សេវាកម្ម",
            nav_projects: "គម្រោងជាក់ស្តែង",
            nav_contact: "ទំនាក់ទំនង",
            hero_s1_sub: "អ្នកចែកចាយ Xypex ជាផ្លូវការ<br>ប្រទេសកម្ពុជា",
            hero_s1_h1: "<span>គុណភាព យូរអង្វែង</span> <br>ដោយទំនុកចិត្ត",
            hero_s1_tagline: "SR INNOVATION SOLUTION CO., LTD. • XYPEX AUTHORIZED RESELLER",
            hero_s1_p: "អ្នកចែកចាយ Xypex ជាផ្លូវការ ផ្តោតលើដំណោះស្រាយជម្រាបទឹកបេតុងប្រកបដោយស្តង់ដារពិភពលោក។",
            hero_s1_cta: "មើលគម្រោងជាក់ស្តែង",
            hero_s2_sub: "បច្ចេកវិទ្យា Crystalline<br>តាំងពីឆ្នាំ ១៩៦៩",
            hero_s2_h1: "<span>ការពារទឹកជ្រាប</span> <br>ជាអចិន្ត្រៃយ៍",
            hero_s2_p: "បទពិសោធន៍ ៥៦ ឆ្នាំ មានវត្តមានក្នុងជាង ១០០ ប្រទេស ជាអ្នកដឹកនាំពិភពលោកផ្នែក Crystalline Technology តាំងពីឆ្នាំ ១៩៦៩។",
            hero_s2_cta: "មើលផលិតផល",
            purp_1_title: "<small class=\"brand-text\">01/</small> ការពារទឹកជ្រាបជាអចិន្ត្រៃយ៍",
            purp_1_desc: "បច្ចេកវិទ្យាគ្រីស្តាល់ជ្រាបចូលជ្រៅក្នុងបេតុង បិទរន្ធតូចៗ និងស្នាមប្រេះរហូតដល់ជាអចិន្ត្រៃយ៍ ទោះសម្ពាធទឹកខ្លាំង។",
            purp_2_title: "<small class=\"brand-text\">02/</small> បង្កើនអាយុកាលបេតុង",
            purp_2_desc: "ការពារសរសៃដែកមិនឱ្យច្រេះ និងជួយឱ្យរចនាសម្ព័ន្ធសំណង់មានភាពរឹងមាំយូរអង្វែង។",
            purp_3_title: "<small class=\"brand-text\">03/</small> សន្សំថវិកាយ៉ាងច្រើន",
            purp_3_desc: "កាត់បន្ថយការចំណាយខ្ពស់លើការជួសជុលសំណង់ដែលខូចខាតដោយសារបញ្ហាទឹកជ្រាបនាពេលអនាគត។",
            about_title: "តើ SR Innovation Solution ជាអ្វី?",
            about_p1: "SR INNOVATION SOLUTION CO., LTD. ផ្តល់ដំណោះស្រាយ និងផ្គត់ផ្គង់ផលិតផលជម្រាបទឹកកម្រិតខ្ពស់សម្រាប់គ្រប់សំណង់។",
            about_p2: "បច្ចេកវិទ្យាទំនើប ផ្តោតលើ Waterproofing Crystalline និងសេវាជួសជុលបញ្ហាទឹកជ្រាបជាក់ស្តែង ជាមួយគុណតម្លៃស្នូល៖ ផលិតផលគុណភាព ដំណោះស្រាយសមស្រប និងការគាំទ្របច្ចេកទេស ដើម្បីបង្កើនអាយុកាលនៃសំណង់។",
            about_stat1: "ឆ្នាំនៃបទពិសោធន៍សកល",
            about_stat2: "ប្រទេសទទួលស្គាល់",
            about_cta: "មើលផលិតផល",
            about_badge_label: "អ្នកចែកចាយជាផ្លូវការ",
            about_badge_title: "អេសអ អ៊ិននើវេសិន សឹលូសិន ឯ.ក",
            count_1: "ឆ្នាំនៃបទពិសោធន៍សកល",
            count_2: "ប្រទេសប្រើប្រាស់ស្តង់ដារ",
            count_3: "វត្តមានផ្លូវការនៅកម្ពុជា",
            count_4: "m³ ចំណុះអាងទឹកគម្រោងធំ",
            prod_heading: "ផលិតផលសំខាន់ៗ <br>របស់ Xypex",
            prod_1_desc: "ប្រើប្រាស់សម្រាប់លាយបន្ថែមចូលទៅក្នុងបេតុងដើម្បីការពារជ្រាបទឹកយ៉ាងមានប្រសិទ្ធភាពខ្ពស់ដោយផ្អែកលើបច្ចេកវិទ្យាគ្រីស្តាល់ (Normal or slightly delayed set)។",
            prod_2_desc: "ផ្សំឡើងពីស៊ីម៉ង់ត៍ Portland ខ្សាច់ល្អិត និងសារធាតុគីមីសកម្ម លាបលើផ្ទៃបេតុងដែលមានស្រាប់ (លើដី និងក្រោមដី) ដើម្បីបង្កើតប្រតិកម្មកាតាលីក។",
            prod_3_desc: "ស៊ីម៉ង់ត៍អ៊ីដ្រូលីក (Hydraulic cement) ដែលរឹងរហ័ស បញ្ឈប់លំហូរទឹកក្នុងរយៈពេលត្រឹមប៉ុន្មានវិនាទី សម្រាប់បិទស្នាមប្រេះ និងរន្ធដែកចងពុម្ព។",
            prod_4_desc: "ម្សៅសិលាជួសជុលប្រភេទក្រាស់ (Thick repair mortar) ផ្តល់កម្លាំងតោងស្អិតខ្ពស់ កាត់បន្ថយការរួញ ធន់នឹងសារធាតុគីមី និងកម្លាំងមាំខ្លាំង។",
            read_more: "មើលលម្អិត",
            proj_heading: "ស្នាដៃគាំទ្រគម្រោងធំៗ <br>នៅកម្ពុជា",
            proj_view: "មើលគម្រោង",
            proj_1_cat: "គម្រោងឧស្សាហកម្ម និងអាងទឹក",
            proj_1_title: "Ganzberg — New Bottle Line & Water Plant",
            proj_1_meta: "បរិមាណបេតុង៖ 2,500 m³ • ចំណុះអាងទឹក៖ 30,000 m³",
            proj_2_cat: "ពាណិជ្ជកម្ម និងសណ្ឋាគារ",
            proj_2_title: "Vattanac Underground Parking, Mall & KVL Hotel",
            proj_2_meta: "ភ្នំពេញ ប្រទេសកម្ពុជា • ការពារជ្រាបទឹកជាន់ក្រោមដី",
            proj_3_cat: "អគារពហុបំណង និងគ្រឹះជ្រៅ",
            proj_3_title: "NagaWorld 3 — ភ្នំពេញ",
            proj_3_meta: "ការពារជ្រាបទឹកគ្រឹះ និងរចនាសម្ព័ន្ធក្រោមដី",
            proj_4_cat: "ហេដ្ឋារចនាសម្ព័ន្ធកំពង់ផែ",
            proj_4_title: "គម្រោងជួសជុលកំពង់ផែព្រះសីហនុ",
            proj_4_meta: "ជួសជុល និងការពារបេតុងក្នុងបរិស្ថានទឹកសមុទ្រ",
            proj_5_cat: "ចំណតរថយន្តក្រោមដី",
            proj_5_title: "គម្រោង Payab Parking",
            proj_5_meta: "ការពារទឹកជ្រាបផ្ទៃបាត និងជញ្ជាំងបេតុង",
            proj_6_cat: "មន្ទីរពេទ្យ និងសុខាភិបាល",
            proj_6_title: "គម្រោង CYS Pediatric & Maternity",
            proj_6_meta: "ដំណោះស្រាយការពារទឹកជ្រាប និងជួសជុលស្នាមប្រេះ",
            test_1_quote: "បេតុងតាមធម្មជាតិតែងតែកើតមានរន្ធតូចៗ និងស្នាមប្រេះ ដែលអនុញ្ញាតឱ្យ H₂O (ទឹក), CO₂ (កាបូន) និង Cl (ក្លរ៉ាត) ជ្រាបចូលទៅកាន់ដែកសរសៃ បង្កឱ្យលេចធ្លាយ ច្រេះដែក និងចំណាយជួសជុលខ្ពស់។",
            test_1_sub: "បញ្ហាជ្រាបទឹកក្នុងបេតុង",
            test_1_author: "មូលហេតុនៃការខូចខាត និងច្រេះដែកសរសៃ",
            test_2_quote: "៥៦ ឆ្នាំនៃបទពិសោធន៍សកល ដែលត្រូវបានបញ្ជាក់ច្បាស់លាស់ និងជាង ១០០ ប្រទេសបានទទួលស្គាល់ និងប្រើប្រាស់ជាស្តង់ដារអន្តរជាតិ តាំងពីឆ្នាំ ១៩៦៩។",
            test_2_sub: "អ្នកដឹកនាំពិភពលោកផ្នែក Crystalline Technology",
            test_2_author: "Xypex Chemical Corporation — ប្រទេសកាណាដា",
            test_3_quote: "SR Innovation Solution ផ្តល់ការប្រឹក្សា និងគាំទ្របច្ចេកទេសគ្រប់គម្រោងសំណង់ទូទាំងប្រទេសកម្ពុជា ដើម្បីធានាគុណភាព យូរអង្វែង ដោយទំនុកចិត្ត។",
            test_3_sub: "អ្នកចែកចាយផ្លូវការនៅកម្ពុជា តាំងពីឆ្នាំ ២០២៣",
            test_3_author: "SR Innovation Solution Co., Ltd.",
            tech_sub: "ប្រតិកម្ម Crystalline",
            tech_heading: "របៀបដែល Xypex ដំណើរការក្នុងបេតុង",
            tech_s1_title: "<span class=\"brand-text\"> 01 </span>ជំហានទី ១",
            tech_s1_desc: "ការផ្សំស៊ីម៉ង់ត៍បង្កើត Ca(OH)₂ និងសារធាតុគីមីផ្សេងទៀតនៅក្នុងរន្ធបេតុង។",
            tech_s2_title: "<span class=\"brand-text\"> 02 </span>ជំហានទី ២",
            tech_s2_desc: "សារធាតុគីមី Xypex ជួបសំណើម និងប្រតិកម្មជាមួយ Ca(OH)₂។",
            tech_s3_title: "<span class=\"brand-text\"> 03 </span>ជំហានទី ៣",
            tech_s3_desc: "បង្កើតគ្រីស្តាល់មិនរលាយក្នុងរន្ធបេតុង បិទផ្លូវទឹកពីខាងក្នុងជាអចិន្ត្រៃយ៍។",
            sem_caption: "រូបភាព SEM បង្ហាញគ្រីស្តាល់មិនរលាយក្នុងរន្ធបេតុង។",
            team_heading: "Xypex៖ បទពិសោធន៍ ៥៦ ឆ្នាំ តាំងពីឆ្នាំ ១៩៦៩",
            team_desc: "មានវត្តមានក្នុងជាង ១០០ ប្រទេស ជាអ្នកដឹកនាំពិភពលោកផ្នែក Crystalline Technology ហើយបានបង្កើតវត្តមានផ្លូវការ Xypex កម្ពុជា ដោយ SR Innovation Solution ក្នុងឆ្នាំ ២០២៣។",
            ms_1_title: "បង្កើតឡើងនៅប្រទេសកាណាដា",
            ms_1_desc: "Xypex Chemical Corporation ត្រូវបានបង្កើតនៅកាណាដា។",
            ms_2_title: "ពង្រីកទីផ្សារអឺរ៉ុប",
            ms_2_desc: "Xypex អាល្លឺម៉ង់ ត្រូវបានបង្កើតឡើងពង្រីកទីផ្សារអឺរ៉ុប។",
            ms_3_title: "ចូលទីផ្សារកម្ពុជាដំបូង",
            ms_3_desc: "ចូលទីផ្សារកម្ពុជាដំបូងតាមរយៈការិយាល័យតំណាងនៅថៃ។",
            ms_4_title: "វត្តមានផ្លូវការនៅកម្ពុជា",
            ms_4_desc: "បង្កើតវត្តមានផ្លូវការ Xypex កម្ពុជា ដោយ SR Innovation Solution។",
            showcase_title: "ដំណោះស្រាយការពារទឹកជ្រាបគ្រប់ផ្នែកនៃអគារ",
            showcase_sub: "ដំបូលបៃតង • អាងទឹក • អាងហែលទឹក • ជណ្តើរយន្ត • ជញ្ជាំង និងគ្រឹះក្រោមដី • អាងស្តុកទឹកភ្លៀង",
            blog_heading: "បញ្ហាជ្រាបទឹក និង <br>ការអនុវត្តបច្ចេកទេស",
            blog_1_title: "បញ្ហាជ្រាបទឹកក្នុងបេតុង (H₂O, CO₂, Cl)",
            blog_1_desc: "ការជ្រាបទឹក និងសារធាតុគីមីតាមស្នាមប្រេះទៅកាន់ដែកសរសៃ បណ្តាលឱ្យច្រេះដែក និងចំណាយជួសជុលខ្ពស់។",
            blog_2_title: "គោលបំណងសំខាន់ ៣ និងផ្នែកអនុវត្តក្នុងអគារ",
            blog_2_desc: "ការពារតំបន់សំខាន់ៗទាំងអស់ ចាប់ពីដំបូល អាងហែលទឹក ជណ្តើរយន្ត រហូតដល់គ្រឹះក្រោមដី។",
            blog_3_title: "ភស្តុតាង SEM៖ គ្រីស្តាល់មិនរលាយក្នុងបេតុង",
            blog_3_desc: "រូបភាពមីក្រូទស្សន៍អេឡិចត្រុងបង្ហាញគ្រីស្តាល់ដុះពេញរន្ធបេតុង ទប់ស្កាត់ទឹកជ្រាបជាអចិន្ត្រៃយ៍។",
            blog_4_title: "ដំបូលសាលាអន្តរជាតិ Herrington",
            blog_4_desc: "ដំណោះស្រាយជាអចិន្ត្រៃយ៍ដោយប្រើ Xypex Admix C-1000NF សម្រាប់ផ្ទៃដំបូលបេតុងសាលាអន្តរជាតិ។",
            cta_sub: "សហការជាមួយយើង",
            cta_heading: "ផ្តល់ការប្រឹក្សា និងគាំទ្របច្ចេកទេសគ្រប់គម្រោងសំណង់!",
            cta_btn: "ទំនាក់ទំនងយើង",
            footer_desc: "SR Innovation Solution Co., Ltd. — អ្នកចែកចាយ Xypex ជាផ្លូវការ ផ្តល់ការប្រឹក្សា និងគាំទ្របច្ចេកទេសគ្រប់គម្រោងសំណង់ទូទាំងប្រទេសកម្ពុជា។",
            footer_nav_title: "តំណភ្ជាប់រហ័ស",
            footer_contact_title: "ព័ត៌មានទំនាក់ទំនង",
            footer_addr: "រាជធានីភ្នំពេញ ប្រទេសកម្ពុជា — គាំទ្រគម្រោងទូទាំងប្រទេស",
            footer_copy: "©2026 SR Innovation Solution Co., Ltd. All Rights Reserved."
        }
    };

    function setLanguage(lang) {
        var dict = translations[lang] || translations.en;
        document.documentElement.setAttribute('lang', lang);
        $('[data-i18n]').each(function () {
            var key = $(this).attr('data-i18n');
            if (dict[key] !== undefined) {
                $(this).html(dict[key]);
            }
        });
        $('.lang-btn').removeClass('active');
        $('.lang-btn[data-lang="' + lang + '"]').addClass('active');
        try { localStorage.setItem('sr_inno_lang', lang); } catch (e) {}
    }

    $(document).on('click', '.lang-btn', function () {
        setLanguage($(this).data('lang'));
    });

    // Prevent Bootstrap 5 aria-hidden focus warning on modal close
    $(document).on('hide.bs.modal', '.modal', function () {
        if (document.activeElement && this.contains(document.activeElement)) {
            document.activeElement.blur();
        }
    });

    // Restore saved language if any
    try {
        var saved = localStorage.getItem('sr_inno_lang');
        if (saved === 'km' || saved === 'en') {
            setLanguage(saved);
        }
    } catch (e) {}

})(jQuery);
