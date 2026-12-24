"use strict";

(async function () {

    const root = window.portfolioRoot || "./";
    const app = document.getElementById("app");

    if (!app) return;

    const LINKS = {
        assll: "https://assll.framer.website",
        aalam: "https://www.figma.com/proto/bcoXnvWUX5lIhTzd9ibR1V/HCI_design-System_project?node-id=85-208&p=f&t=ldCmBREEda75KyYg-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=783%3A7119"
    };

    const projectID =
        document.body.dataset.project ||
        new URLSearchParams(location.search).get("project") ||
        "";

    function loadCSS(file) {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = root + file;
        document.head.appendChild(link);
    }

    function loadScript(file) {
        return new Promise((resolve, reject) => {
            const script = document.createElement("script");

            script.src = root + file;
            script.onload = resolve;
            script.onerror = reject;

            document.body.appendChild(script);
        });
    }

    loadCSS("style.css");
    loadCSS("style-v3.css");

    function text(en, ar) {
        return document.documentElement.lang === "ar" ? ar : en;
    }

    function updateContent(data) {

        const originalDashboard = data.assets.dashboard;

        Object.assign(data.assets, {
            assllDesktop:
                root + "assets/assll-desktop.webp",

            assllInterpreter:
                root + "assets/assll-interpreter.webp",

            assllMobileLibrary:
                root + "assets/assll-mobile-library.webp",

            assllMobileInterpreter:
                root + "assets/assll-mobile-interpreter.webp",

            aalamWidgetWide:
                root + "assets/aalam-widget-wide.webp",

            aalamWidgetSquare:
                root + "assets/aalam-widget-square.webp",

            dashboard:
                root + "assets/heart-attack.webp",

            graduates:
                root + "assets/graduates.webp",

            kauCertificate:
                root + "assets/kau-certificate.webp"
        });

        const dashboardPath = data.assets.dashboard;

        // Retain the original dashboard if the new image is missing.
        document.addEventListener("error", function (event) {
            const image = event.target;

            if (
                image instanceof HTMLImageElement &&
                image.getAttribute("src") === dashboardPath &&
                originalDashboard
            ) {
                data.assets.dashboard = originalDashboard;
                image.src = originalDashboard;
            }
        }, true);

        /* ==========================================
           ENGLISH — PERSONAL INFORMATION
        ========================================== */

        const en = data.en;

        Object.assign(en, {

            role:
                "HCI Graduate & UI/UX Designer",

            intro:
                "I design intuitive and accessible digital experiences, transform data into meaningful insights, and explore emerging technologies. A Human-Computer Interaction graduate from Umm Al-Qura University.",

            aboutP1:
                "I am a Human-Computer Interaction (HCI) graduate from Umm Al-Qura University, Department of Software Engineering. My interests include UI/UX design, user research, digital accessibility, data analytics and user-centered digital solutions.",

            aboutP2:
                "I combine design, research, data analysis and technical skills to solve problems and make digital experiences more meaningful. My practical experience includes academic design projects, usability testing and professional training in data management and analysis.",

            degree:
                "Human-Computer Interaction (HCI)",

            track:
                "Department of Software Engineering",

            contactCopy:
                "Open to professional opportunities in UI/UX design, human-computer interaction, data analytics and technology.",

            footer:
                "HCI Graduate · UI/UX Designer"
        });

        /* ==========================================
           ARABIC — PERSONAL INFORMATION
        ========================================== */

        const ar = data.ar;

        Object.assign(ar, {

            role:
                "خريج تفاعل الإنسان مع الحاسب ومصمم تجربة وواجهة المستخدم",

            intro:
                "أصمم تجارب رقمية سهلة الاستخدام ومتاحة للجميع، وأحوّل البيانات إلى رؤى ذات قيمة. خريج تخصص تفاعل الإنسان مع الحاسب (HCI) من جامعة أم القرى، ومهتم بالتقنيات الحديثة.",

            aboutP1:
                "أنا خريج تخصص تفاعل الإنسان مع الحاسب (HCI) من جامعة أم القرى، قسم هندسة البرمجيات. أهتم بتصميم تجربة وواجهة المستخدم، وأبحاث المستخدم، وإمكانية الوصول الرقمي، وتحليل البيانات، وتطوير الحلول الرقمية المتمحورة حول الإنسان.",

            aboutP2:
                "أجمع بين التصميم والبحث وتحليل البيانات والمهارات التقنية لتقديم حلول رقمية ذات قيمة. اكتسبت خبرة عملية من المشاريع الأكاديمية واختبارات قابلية الاستخدام والتدريب المهني في إدارة وتحليل البيانات.",

            degree:
                "تخصص تفاعل الإنسان مع الحاسب (HCI)",

            track:
                "قسم هندسة البرمجيات",

            contactCopy:
                "متاح للفرص المهنية في تصميم تجربة وواجهة المستخدم، وتفاعل الإنسان مع الحاسب، وتحليل البيانات والمجالات التقنية.",

            footer:
                "خريج تفاعل الإنسان مع الحاسب · مصمم UX/UI"
        });

        /* ==========================================
           EXPERIENCE
        ========================================== */

        en.experience[0].role =
            "Data Management & Analysis Trainee";

        ar.experience[0].role =
            "متدرب إدارة وتحليل البيانات";

        en.experience[1].role =
            "Data Management & Analysis";

        en.experience[1].bullets = [
            "Managed and entered pilgrims' data using Microsoft Excel.",
            "Organized operational datasets and verified the accuracy of records.",
            "Reviewed and summarized data to support daily seasonal operations.",
            "Supported data management processes during the Hajj season."
        ];

        ar.experience[1].role =
            "إدارة وتحليل البيانات";

        ar.experience[1].bullets = [
            "إدارة وإدخال بيانات الحجاج باستخدام Microsoft Excel.",
            "تنظيم البيانات التشغيلية والتحقق من دقة السجلات وجودتها.",
            "مراجعة البيانات وتلخيصها لدعم العمليات التشغيلية اليومية.",
            "المساهمة في عمليات إدارة البيانات خلال موسم الحج."
        ];

        /* ==========================================
           ASSLL — ENGLISH
        ========================================== */

        const assllEN =
            en.projects.find(p => p.id === "assll");

        Object.assign(assllEN, {

            summary:
                "An award-winning accessibility solution that integrates animated Saudi Sign Language into digital services to promote digital inclusion and independent access for Deaf and Hard of Hearing communities.",

            role:
                "UI/UX Designer, User Researcher & Usability Testing Contributor",

            context:
                "Umm Al-Qura University · Human-Computer Interaction (HCI) · Graduation Project",

            tags: [
                "UI/UX",
                "HCI",
                "Accessibility",
                "User Research",
                "Usability Testing",
                "Data Analysis",
                "SVG"
            ],

            tools: [
                "Figma",
                "Framer",
                "Spline",
                "Notion",
                "Google Suite",
                "Tobii Labs",
                "SVG"
            ],

            stats: [
                {
                    value: "1st Place",
                    label: "Enjaz Graduation Projects Exhibition 2026"
                },
                {
                    value: "4/5",
                    label: "Average user satisfaction based on usability testing conducted at the Digital Government Authority's specialized labs"
                }
            ],

            sections: [

                {
                    title: "Project overview",

                    text:
                        "The Animated Saudi Sign Language Library (ASSLL) is an accessibility-focused framework designed to help developers and organizations integrate animated Saudi Sign Language into websites and digital services. The project combines reusable sign assets with an interactive interpretation experience."
                },

                {
                    title: "The challenge",

                    text:
                        "Deaf and Hard of Hearing users may encounter accessibility barriers when interacting with text-heavy digital services. Linguistic differences between written Arabic and Saudi Sign Language can make digital information difficult to understand."
                },

                {
                    title: "The proposed solution",

                    text:
                        "ASSLL provides a reusable library of lightweight animated SVG signs, an embedded interpretation system, and a dedicated interpretation interface. The solution is designed to improve accessibility without requiring a complete redesign of existing digital services."
                },

                {
                    title: "User research & design process",

                    bullets: [
                        "Conducted user research and competitive analysis.",
                        "Contributed to identifying accessibility challenges and user needs.",
                        "Designed user personas, user journeys and user flows.",
                        "Developed wireframes and high-fidelity interfaces in Figma.",
                        "Built responsive interactive prototypes using Framer.",
                        "Contributed to the creation and integration of 3D elements using Spline."
                    ]
                },

                {
                    title: "My responsibilities",

                    bullets: [
                        "Designed user experiences and interfaces with an accessibility-first approach.",
                        "Contributed to developing and evaluating interactive prototypes.",
                        "Participated in defining system requirements and system diagrams.",
                        "Contributed to research documentation and project reports.",
                        "Collaborated with the project team throughout the research, design, development and evaluation stages.",
                        "Participated in usability testing and helped identify opportunities to improve the experience."
                    ]
                },

                {
                    title: "Research data & analysis",

                    bullets: [
                        "Contributed to organizing user feedback and observations collected during usability tests.",
                        "Participated in reviewing behavioral data and identifying usability patterns.",
                        "Helped interpret testing results and translate research findings into design improvements.",
                        "Contributed to documenting findings and communicating recommendations to the team."
                    ]
                },

                {
                    title: "Usability testing & evaluation",

                    text:
                        "Usability testing was conducted at the Digital Government Authority's specialized labs. User feedback and behavioral observations helped evaluate the accessibility, clarity and usability of the interpretation experience. The testing resulted in an average user satisfaction score of 4 out of 5 and informed improvements to the project."
                },

                {
                    title: "Recognition & achievement",

                    text:
                        "Awarded first place at the Enjaz Graduation Projects Exhibition 2026 in the Human-Computer Interaction program at Umm Al-Qura University."
                }
            ],

            gallery: [
                {
                    asset: "assllDesktop",
                    caption: "Desktop interpretation experience — design concept"
                },
                {
                    asset: "assllInterpreter",
                    caption: "Embedded interpretation interface on desktop"
                },
                {
                    asset: "assllMobileLibrary",
                    caption: "Saudi Sign Language library on mobile"
                },
                {
                    asset: "assllMobileInterpreter",
                    caption: "Responsive interpretation interface on mobile"
                },
                {
                    asset: "assllPoster",
                    caption: "Graduation project research poster"
                },
                {
                    asset: "assllLogo",
                    caption: "ASSLL visual identity"
                },
                {
                    asset: "assllAward",
                    caption: "First-place graduation project trophy"
                }
            ],

            acknowledgment:
                "Special thanks to the Digital Government Authority (DGA) for providing access to its specialized labs for usability testing.",

            supervisor:
                "Dr. Mohammad J. AlGhamdi — Dean, College of Computing",

            collaborators: [],

            live: false
        });

        /* ==========================================
           ASSLL — ARABIC
        ========================================== */

        const assllAR =
            ar.projects.find(p => p.id === "assll");

        Object.assign(assllAR, {

            summary:
                "حل رقمي حائز على المركز الأول، يهدف إلى تعزيز إمكانية الوصول والشمول الرقمي من خلال دمج لغة الإشارة السعودية المتحركة في الخدمات الرقمية لدعم استقلالية الصم وضعاف السمع.",

            role:
                "مصمم تجربة وواجهة المستخدم، ومساهم في أبحاث المستخدم واختبارات قابلية الاستخدام وتحليل نتائجها",

            context:
                "جامعة أم القرى · تخصص تفاعل الإنسان مع الحاسب · مشروع التخرج",

            tags: [
                "تصميم UX/UI",
                "HCI",
                "إمكانية الوصول",
                "أبحاث المستخدم",
                "اختبارات قابلية الاستخدام",
                "تحليل البيانات",
                "SVG"
            ],

            tools: [
                "Figma",
                "Framer",
                "Spline",
                "Notion",
                "Google Suite",
                "Tobii Labs",
                "SVG"
            ],

            stats: [
                {
                    value: "المركز الأول",
                    label: "معرض إنجاز لمشاريع التخرج 2026"
                },
                {
                    value: "4/5",
                    label: "متوسط رضا المستخدمين بناءً على اختبارات قابلية الاستخدام التي أُجريت في المختبرات المتخصصة بهيئة الحكومة الرقمية"
                }
            ],

            sections: [

                {
                    title: "نبذة عن المشروع",

                    text:
                        "المكتبة المتحركة للغة الإشارة السعودية ASSLL هي حل رقمي يركز على إمكانية الوصول، ويساعد المطورين والجهات على دمج لغة الإشارة السعودية المتحركة داخل المواقع والخدمات الرقمية، باستخدام مكتبة قابلة لإعادة الاستخدام وواجهة تفاعلية للترجمة."
                },

                {
                    title: "المشكلة والتحديات",

                    text:
                        "يواجه الصم وضعاف السمع تحديات عند استخدام الخدمات الرقمية المعتمدة على النصوص، بسبب الاختلافات اللغوية بين اللغة العربية المكتوبة ولغة الإشارة السعودية، مما قد يؤثر على فهم المعلومات واستقلالية الوصول إليها."
                },

                {
                    title: "الحل المقترح",

                    text:
                        "يوفر المشروع مكتبة متكاملة للإشارات المتحركة بتقنية SVG، ونظام ترجمة مدمجاً داخل المواقع، وواجهة مخصصة للترجمة بلغة الإشارة، بهدف تحسين إمكانية الوصول مع المحافظة على أداء وقابلية استخدام الخدمات الرقمية."
                },

                {
                    title: "أبحاث المستخدم ومنهجية التصميم",

                    bullets: [
                        "إجراء أبحاث المستخدم والتحليل التنافسي.",
                        "المساهمة في تحديد احتياجات المستخدمين وتحديات إمكانية الوصول.",
                        "تصميم شخصيات المستخدم ورحلاته ومسارات الاستخدام.",
                        "تصميم المخططات الأولية والواجهات عالية الدقة باستخدام Figma.",
                        "بناء نماذج تفاعلية وواجهات متجاوبة باستخدام Framer.",
                        "المساهمة في تصميم ودمج العناصر ثلاثية الأبعاد باستخدام Spline."
                    ]
                },

                {
                    title: "دوري ومسؤولياتي",

                    bullets: [
                        "تصميم تجربة وواجهة المستخدم مع التركيز على إمكانية الوصول.",
                        "المساهمة في تطوير وتقييم النماذج الأولية التفاعلية.",
                        "المشاركة في تحديد متطلبات النظام وإعداد مخططاته.",
                        "المساهمة في إعداد الأبحاث وكتابة التقارير وتوثيق مراحل العمل.",
                        "التعاون مع فريق المشروع خلال مراحل البحث والتصميم والتطوير والتقييم.",
                        "المشاركة في اختبارات قابلية الاستخدام وتحديد فرص تحسين تجربة المستخدم."
                    ]
                },

                {
                    title: "البحث وتحليل البيانات",

                    bullets: [
                        "المساهمة في تنظيم ملاحظات المستخدمين والبيانات الناتجة عن اختبارات قابلية الاستخدام.",
                        "المشاركة في مراجعة البيانات السلوكية وتحديد أنماط الاستخدام.",
                        "المساهمة في تفسير نتائج الاختبارات وتحويلها إلى مقترحات لتحسين التصميم.",
                        "توثيق النتائج والمساهمة في إعداد التوصيات ومشاركتها مع فريق المشروع."
                    ]
                },

                {
                    title: "اختبارات قابلية الاستخدام والنتائج",

                    text:
                        "أُجريت اختبارات قابلية الاستخدام في المختبرات المتخصصة التابعة لهيئة الحكومة الرقمية، بهدف تقييم سهولة الاستخدام ووضوح الإشارات وإمكانية الوصول. وأسفرت الاختبارات عن متوسط رضا للمستخدمين بلغ 4 من 5، وساهمت الملاحظات والنتائج في تحسين تجربة الاستخدام."
                },

                {
                    title: "الإنجاز والتكريم",

                    text:
                        "حصل المشروع على المركز الأول في معرض إنجاز لمشاريع التخرج لعام 2026، ضمن برنامج تفاعل الإنسان مع الحاسب في جامعة أم القرى."
                }
            ],

            gallery: [
                {
                    asset: "assllDesktop",
                    caption: "تصور لتجربة الترجمة على أجهزة الكمبيوتر"
                },
                {
                    asset: "assllInterpreter",
                    caption: "واجهة الترجمة المدمجة على أجهزة الكمبيوتر"
                },
                {
                    asset: "assllMobileLibrary",
                    caption: "مكتبة لغة الإشارة السعودية على الجوال"
                },
                {
                    asset: "assllMobileInterpreter",
                    caption: "واجهة الترجمة المتجاوبة على الجوال"
                },
                {
                    asset: "assllPoster",
                    caption: "البوستر البحثي لمشروع التخرج"
                },
                {
                    asset: "assllLogo",
                    caption: "الهوية البصرية للمشروع"
                },
                {
                    asset: "assllAward",
                    caption: "جائزة المركز الأول لمشروع التخرج"
                }
            ],

            acknowledgment:
                "الشكر والتقدير لهيئة الحكومة الرقمية لإتاحة إجراء اختبارات قابلية الاستخدام في مختبراتها المتخصصة.",

            supervisor:
                "الدكتور محمد الغامدي — عميد كلية الحاسب الآلي",

            collaborators: [],

            live: false
        });

        /* ==========================================
           AALAM — ENGLISH
        ========================================== */

        const aalamEN =
            en.projects.find(p => p.id === "aalam");

        Object.assign(aalamEN, {

            subtitle:
                "Cross-platform educational experience",

            summary:
                "An educational digital experience designed for mobile and desktop devices, applying the Saudi Digital Government Authority's Kod Platforms Design System throughout the design process.",

            tags: [
                "Figma",
                "UI/UX",
                "Kod Design System",
                "Responsive Design",
                "Accessibility"
            ],

            role:
                "UI/UX Designer",

            tools: [
                "Figma",
                "Kod Platforms Design System"
            ],

            sections: [
                {
                    title: "Project overview",

                    text:
                        "Aalam is an educational platform designed for smartphones, laptops and desktop devices. Its experience encourages learners to practice, improve their knowledge, interact with classmates and participate in educational challenges."
                },

                {
                    title: "Saudi digital design system",

                    text:
                        "The project was designed with a commitment to the Kod Platforms Design System developed by the Saudi Digital Government Authority (DGA). Design components, typography, colors and interface patterns were applied throughout the design process to support consistency and accessibility."
                },

                {
                    title: "Responsive user experience",

                    text:
                        "The experience was designed to accommodate different screen sizes, from mobile devices to desktop and laptop interfaces."
                },

                {
                    title: "My responsibilities",

                    bullets: [
                        "Designed wireframes and high-fidelity user interfaces in Figma.",
                        "Applied Kod Platforms design components throughout the project.",
                        "Created interactive prototypes and responsive interface designs.",
                        "Applied usability and accessibility best practices.",
                        "Contributed to designing motivational learning widgets."
                    ]
                },

                {
                    title: "Learning widgets",

                    text:
                        "The widget concepts encourage users to maintain their learning streaks and complete daily exercises through clear visual progress indicators and reminders."
                }
            ],

            gallery: [
                {
                    asset: "aalamWidgetWide",
                    caption: "Learning streak reminder — wide widget"
                },
                {
                    asset: "aalamWidgetSquare",
                    caption: "Daily learning motivation — compact widget"
                },
                {
                    asset: "aalamPoster",
                    caption: "Aalam interface design presentation"
                },
                {
                    asset: "kod",
                    caption: "Kod Platforms Design System"
                }
            ],

            collaborators: [],

            live: false
        });

        /* ==========================================
           AALAM — ARABIC
        ========================================== */

        const aalamAR =
            ar.projects.find(p => p.id === "aalam");

        Object.assign(aalamAR, {

            subtitle:
                "منصة تعليمية متعددة الأجهزة",

            summary:
                "تصميم تجربة رقمية تعليمية للهواتف الذكية وأجهزة الكمبيوتر، مع الالتزام بتطبيق نظام التصميم السعودي الموحد «كود المنصات» التابع لهيئة الحكومة الرقمية طوال مراحل التصميم.",

            tags: [
                "Figma",
                "تصميم UX/UI",
                "كود المنصات",
                "التصميم المتجاوب",
                "إمكانية الوصول"
            ],

            role:
                "مصمم تجربة وواجهة المستخدم",

            tools: [
                "Figma",
                "نظام تصميم كود المنصات"
            ],

            sections: [

                {
                    title: "نبذة عن المشروع",

                    text:
                        "علم هي منصة تعليمية صُممت للهواتف الذكية وأجهزة الكمبيوتر المكتبية والمحمولة، بهدف تشجيع المتعلمين على ممارسة الأنشطة التعليمية وتطوير معرفتهم والتفاعل مع زملائهم والمشاركة في التحديات."
                },

                {
                    title: "نظام التصميم السعودي الموحد",

                    text:
                        "اعتمد المشروع على نظام التصميم الموحد «كود المنصات» التابع لهيئة الحكومة الرقمية السعودية، مع الالتزام باستخدام مكونات النظام وألوانه وخطوطه وأنماط واجهاته طوال مراحل التصميم، لتحقيق الاتساق البصري ودعم إمكانية الوصول."
                },

                {
                    title: "تجربة استخدام متجاوبة",

                    text:
                        "صُممت تجربة المنصة لتناسب أحجام الشاشات المختلفة، بدءاً من الهواتف الذكية وحتى أجهزة الكمبيوتر المكتبية والمحمولة."
                },

                {
                    title: "دوري ومسؤولياتي",

                    bullets: [
                        "تصميم المخططات الأولية والواجهات عالية الدقة باستخدام Figma.",
                        "تطبيق مكونات نظام تصميم كود المنصات طوال المشروع.",
                        "إنشاء النماذج الأولية التفاعلية وتصميم واجهات متجاوبة.",
                        "تطبيق أفضل ممارسات قابلية الاستخدام وإمكانية الوصول.",
                        "المساهمة في تصميم الواجهات المصغرة التحفيزية للتعلم."
                    ]
                },

                {
                    title: "الواجهات المصغرة Widgets",

                    text:
                        "صُممت الواجهات المصغرة لتشجيع المستخدم على الاستمرار في التعلم والالتزام بالتمارين اليومية، من خلال مؤشرات بصرية للتقدم وتنبيهات تحفيزية."
                }
            ],

            gallery: [
                {
                    asset: "aalamWidgetWide",
                    caption: "واجهة مصغرة للتذكير باستمرار سلسلة التعلم"
                },
                {
                    asset: "aalamWidgetSquare",
                    caption: "واجهة مصغرة للتحفيز على التمارين اليومية"
                },
                {
                    asset: "aalamPoster",
                    caption: "عرض تصاميم واجهات منصة علم"
                },
                {
                    asset: "kod",
                    caption: "نظام التصميم السعودي الموحد — كود المنصات"
                }
            ],

            collaborators: [],

            live: false
        });

        /* ==========================================
           HEART ATTACK DASHBOARD
        ========================================== */

        en.projects.find(p => p.id === "heart-attack").role =
            "Data Management & Analysis Trainee";

        ar.projects.find(p => p.id === "heart-attack").role =
            "متدرب إدارة وتحليل البيانات";

        /* ==========================================
           UQU GRADUATES DASHBOARD — ENGLISH
        ========================================== */

        en.projects.push({

            id: "graduates",

            title:
                "UQU Graduates Dashboard",

            subtitle:
                "Higher education data analytics",

            group: "data",

            meta:
                "Microsoft Excel · Data Analytics Project",

            cover: "graduates",

            summary:
                "An interactive Microsoft Excel dashboard designed to analyze Umm Al-Qura University graduate data, presenting academic performance, graduate demographics and institutional statistics through a clear visual experience inspired by the university's visual identity.",

            role:
                "Data Analyst & Dashboard Designer",

            context:
                "Umm Al-Qura University graduate dataset",

            tags: [
                "Microsoft Excel",
                "XLOOKUP",
                "Pivot Tables",
                "Data Analysis",
                "Data Visualization",
                "Dashboard Design"
            ],

            tools: [
                "Microsoft Excel",
                "XLOOKUP",
                "AVERAGE",
                "Pivot Tables",
                "Slicers",
                "Excel Charts"
            ],

            stats: [
                {
                    value: "3,487",
                    label: "Graduate records"
                },
                {
                    value: "3.02",
                    label: "Average GPA"
                },
                {
                    value: "28",
                    label: "Colleges"
                },
                {
                    value: "139",
                    label: "Academic specializations"
                }
            ],

            sections: [

                {
                    title: "Project overview",

                    text:
                        "An interactive dashboard created to analyze graduate data and provide a comprehensive view of academic performance and graduate demographics using Microsoft Excel."
                },

                {
                    title: "Data preparation & analysis",

                    bullets: [
                        "Organized and prepared graduate data for analysis.",
                        "Used XLOOKUP to retrieve and match related information.",
                        "Used AVERAGE and aggregation functions to calculate statistical indicators.",
                        "Summarized data based on colleges, departments, specializations and nationalities.",
                        "Used interactive filters to explore different graduate categories."
                    ]
                },

                {
                    title: "Dashboard features",

                    bullets: [
                        "Total number of graduates and average GPA.",
                        "Distribution of graduates by academic grade.",
                        "Saudi and non-Saudi graduate distribution.",
                        "Number of colleges, departments and specializations.",
                        "Graduate distribution by admission year and semester.",
                        "Interactive filters for nationality, academic level and grade."
                    ]
                },

                {
                    title: "Visual identity & user experience",

                    text:
                        "The dashboard was designed using colors and typography inspired by Umm Al-Qura University's visual identity. Visual hierarchy and consistent chart styling were applied to make the information easier to explore and understand."
                }
            ],

            gallery: [
                {
                    asset: "graduates",
                    caption: "Full-resolution UQU graduates Excel dashboard"
                }
            ]
        });

        /* ==========================================
           UQU GRADUATES DASHBOARD — ARABIC
        ========================================== */

        ar.projects.push({

            id: "graduates",

            title:
                "لوحة معلومات خريجي جامعة أم القرى",

            subtitle:
                "تحليل بيانات التعليم العالي",

            group: "data",

            meta:
                "Microsoft Excel · مشروع تحليل بيانات",

            cover: "graduates",

            summary:
                "لوحة معلومات تفاعلية باستخدام Microsoft Excel لتحليل بيانات خريجي جامعة أم القرى، واستعراض المؤشرات الأكاديمية والديموغرافية والإحصاءات الجامعية، بتصميم مستوحى من الهوية البصرية للجامعة.",

            role:
                "محلل بيانات ومصمم لوحات معلومات",

            context:
                "مجموعة بيانات خريجي جامعة أم القرى",

            tags: [
                "Microsoft Excel",
                "XLOOKUP",
                "الجداول المحورية",
                "تحليل البيانات",
                "تصور البيانات",
                "تصميم لوحات المعلومات"
            ],

            tools: [
                "Microsoft Excel",
                "XLOOKUP",
                "AVERAGE",
                "Pivot Tables",
                "Slicers",
                "Excel Charts"
            ],

            stats: [
                {
                    value: "3,487",
                    label: "سجل خريج"
                },
                {
                    value: "3.02",
                    label: "متوسط المعدل"
                },
                {
                    value: "28",
                    label: "كلية"
                },
                {
                    value: "139",
                    label: "تخصصاً أكاديمياً"
                }
            ],

            sections: [

                {
                    title: "نبذة عن المشروع",

                    text:
                        "لوحة معلومات تفاعلية صُممت بهدف تحليل بيانات الخريجين وتقديم رؤية شاملة للأداء الأكاديمي وخصائص الخريجين والإحصاءات الجامعية، باستخدام Microsoft Excel."
                },

                {
                    title: "تجهيز وتحليل البيانات",

                    bullets: [
                        "تنظيم وتجهيز بيانات الخريجين للتحليل.",
                        "استخدام دالة XLOOKUP لاسترجاع المعلومات وربط البيانات ذات الصلة.",
                        "استخدام دالة AVERAGE والدوال التجميعية لحساب المؤشرات الإحصائية.",
                        "تلخيص البيانات حسب الكليات والأقسام والتخصصات والجنسيات.",
                        "استخدام المرشحات التفاعلية لاستكشاف الفئات المختلفة من الخريجين."
                    ]
                },

                {
                    title: "محتوى لوحة المعلومات",

                    bullets: [
                        "إجمالي عدد الخريجين ومتوسط المعدل الأكاديمي.",
                        "توزيع الخريجين حسب التقدير.",
                        "نسبة الخريجين السعوديين وغير السعوديين.",
                        "عدد الكليات والأقسام والتخصصات.",
                        "توزيع الخريجين حسب سنة وفصل القبول.",
                        "مرشحات تفاعلية حسب الجنسية والمرحلة الدراسية والتقدير."
                    ]
                },

                {
                    title: "الهوية البصرية وتجربة المستخدم",

                    text:
                        "صُممت لوحة المعلومات باستخدام الألوان والخطوط المستوحاة من الهوية البصرية لجامعة أم القرى، مع مراعاة التسلسل البصري وتناسق المخططات وتسهيل الوصول إلى المؤشرات والمعلومات."
                }
            ],

            gallery: [
                {
                    asset: "graduates",
                    caption: "لوحة معلومات خريجي جامعة أم القرى بالدقة الأصلية"
                }
            ]
        });

        /* ==========================================
           KING ABDULAZIZ UNIVERSITY CERTIFICATE
        ========================================== */

        en.certificates.unshift({

            id: "kau-data",

            title:
                "Data Management and Analysis",

            issuer:
                "King Abdulaziz University — Data Management Office",

            date:
                "Feb 16 – May 22, 2025",

            duration:
                "3 months",

            category: "data",

            desc:
                "Certificate of completion · Excel, SQL, Python and Power BI",

            asset: "kauCertificate"
        });

        ar.certificates.unshift({

            id: "kau-data",

            title:
                "شهادة إتمام برنامج إدارة وتحليل البيانات",

            issuer:
                "جامعة الملك عبدالعزيز — مكتب إدارة البيانات",

            date:
                "16 فبراير – 22 مايو 2025",

            duration:
                "3 أشهر",

            category: "data",

            desc:
                "شهادة إتمام التدريب في إدارة وتحليل البيانات باستخدام Excel وSQL وPython وPower BI.",

            asset: "kauCertificate"
        });
    }


    /* ==========================================
       ACTIVE NAVIGATION
    ========================================== */

    function setActiveNav(id) {

        document.querySelectorAll("[data-nav]").forEach(link => {

            const active = link.dataset.nav === id;

            link.toggleAttribute("data-v3-active", active);

            link.classList.toggle("active", active);

            if (active) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    }

    function updateNavigation() {

        if (projectID) {
            setActiveNav("work");
            return;
        }

        const sections = [
    "home",
    "about",
    "work",
    "experience",
    "certificates"
];

        let activeSection = "home";

        sections.forEach(id => {
            const section = document.getElementById(id);

            if (
                section &&
                section.getBoundingClientRect().top <= 180
            ) {
                activeSection = id;
            }
        });

        setActiveNav(activeSection);
    }

    let scrollFrame = 0;

    window.addEventListener("scroll", function () {

        if (scrollFrame) return;

        scrollFrame = requestAnimationFrame(function () {
            updateNavigation();
            scrollFrame = 0;
        });

    }, { passive: true });

    window.addEventListener("resize", updateNavigation);


    /* ==========================================
       LARGE DEMO CARD
    ========================================== */

    function createDemoCard(id, data) {

        const isASSLL = id === "assll";

        const section = document.createElement("section");

        section.className = "v3-demo-section";

        const link = document.createElement("a");

        link.className = "v3-demo-card";
        link.href = LINKS[id];
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        const heading = document.createElement("div");

        heading.className = "v3-demo-heading";

        const title = document.createElement("h2");

        title.textContent = isASSLL
            ? text("Check out the demo", "جرّب المشروع")
            : text("Explore the Figma prototype", "استكشف النموذج التفاعلي");

        const arrow = document.createElement("span");

        arrow.className = "v3-demo-arrow";
        arrow.setAttribute("aria-hidden", "true");
        arrow.textContent = "↗";

        heading.append(title, arrow);

        const preview = document.createElement("div");

        preview.className = "v3-demo-preview";

        if (!isASSLL) {
            preview.classList.add("v3-aalam-preview");
        }

        const image = document.createElement("img");

        image.src = isASSLL
            ? data.assets.assllDesktop
            : data.assets.aalamPoster;

        image.loading = "lazy";

        image.alt = isASSLL
            ? text("ASSLL interactive demo", "النموذج التفاعلي لمشروع التخرج")
            : text("Aalam Figma prototype", "نموذج مشروع علم على فيجما");

        preview.appendChild(image);

        const footer = document.createElement("div");

        footer.className = "v3-demo-footer";

        const name = document.createElement("span");

        name.textContent = isASSLL
            ? "ASSLL"
            : "Aalam";

        const platform = document.createElement("span");

        platform.textContent = isASSLL
            ? "Framer · Live Demo"
            : "Figma · Prototype";

        footer.append(name, platform);

        link.append(heading, preview, footer);
        section.appendChild(link);

        return section;
    }


    /* ==========================================
       INTERACTIVE PROJECT CAROUSEL
    ========================================== */

    function createCarousel(main, id) {

        const gallery = main.querySelector(".gallery-grid");

        if (!gallery) return null;

        const keys = id === "assll"
            ? [
                "assllDesktop",
                "assllInterpreter",
                "assllMobileLibrary",
                "assllMobileInterpreter"
            ]
            : [
                "aalamWidgetWide",
                "aalamWidgetSquare"
            ];

        const figures = Array.from(gallery.children)
            .filter(figure => {

                const button =
                    figure.querySelector("[data-image]");

                return button &&
                    keys.includes(button.dataset.image);
            });

        if (!figures.length) return null;

        const section = document.createElement("section");

        section.className = "v3-carousel-section";

        const title = document.createElement("h2");

        title.textContent = id === "assll"
            ? text("Explore the experience", "استكشف تجربة المشروع")
            : text("Learning widgets", "الواجهات المصغرة");

        const carousel = document.createElement("div");

        carousel.className = "v3-carousel";

        carousel.tabIndex = 0;

        carousel.setAttribute(
            "aria-label",
            text("Project image gallery", "معرض صور المشروع")
        );

        carousel.setAttribute("role", "region");

        const slides = document.createElement("div");

        slides.className = "v3-slides";

        figures.forEach(figure => {
            slides.appendChild(figure);
        });

        const controls = document.createElement("div");

        controls.className = "v3-carousel-controls";
        controls.dir = "ltr";

        function makeButton(label, content, className) {

            const button = document.createElement("button");

            button.type = "button";
            button.className = className;
            button.setAttribute("aria-label", label);
            button.textContent = content;

            return button;
        }

        const previous = makeButton(
            text("Previous image", "الصورة السابقة"),
            "‹",
            "v3-carousel-button"
        );

        const next = makeButton(
            text("Next image", "الصورة التالية"),
            "›",
            "v3-carousel-button"
        );

        const dots = document.createElement("div");

        dots.className = "v3-carousel-dots";

        const counter = document.createElement("span");

        counter.className = "v3-carousel-counter";
        counter.setAttribute("aria-live", "polite");

        const dotButtons = figures.map((figure, number) => {

            const dot = makeButton(
                text("Show image ", "عرض الصورة ") + (number + 1),
                "",
                "v3-carousel-dot"
            );

            dot.addEventListener("click", function () {
                show(number);
            });

            dots.appendChild(dot);

            return dot;
        });

        let current = 0;

        function show(index) {

            current =
                (index + figures.length) % figures.length;

            figures.forEach((figure, number) => {

                figure.hidden = number !== current;

                figure.classList.toggle(
                    "v3-current-slide",
                    number === current
                );

                dotButtons[number].classList.toggle(
                    "active",
                    number === current
                );

                dotButtons[number].setAttribute(
                    "aria-current",
                    String(number === current)
                );
            });

            counter.textContent =
                (current + 1) + " / " + figures.length;
        }

        previous.addEventListener("click", function () {
            show(current - 1);
        });

        next.addEventListener("click", function () {
            show(current + 1);
        });

        carousel.addEventListener("keydown", function (event) {

            if (event.key === "ArrowLeft") {
                event.preventDefault();
                show(current - 1);
            }

            if (event.key === "ArrowRight") {
                event.preventDefault();
                show(current + 1);
            }
        });

        let touchStart = 0;

        slides.addEventListener("touchstart", function (event) {

            touchStart = event.changedTouches[0].screenX;

        }, { passive: true });

        slides.addEventListener("touchend", function (event) {

            const distance =
                event.changedTouches[0].screenX - touchStart;

            if (distance > 60) {
                show(current - 1);
            }

            if (distance < -60) {
                show(current + 1);
            }

        }, { passive: true });

        controls.append(previous, dots, counter, next);

        carousel.append(slides, controls);

        section.append(title, carousel);

        show(0);

        return section;
    }


    /* ==========================================
       PROJECT SUPERVISION AND TOOLS
    ========================================== */

    function updateProjectDetails(main, project) {

        if (!project) return;

        const sidebar =
            main.querySelector(".detail-sidebar");

        if (sidebar && project.tools) {

            const tags = sidebar.querySelector(".tags");

            if (tags) {

                tags.replaceChildren();

                project.tools.forEach(tool => {

                    const span = document.createElement("span");

                    span.textContent = tool;

                    tags.appendChild(span);
                });
            }
        }

        if (project.supervisor) {

            const credit =
                main.querySelector(".credit-section");

            if (credit) {

                const title = document.createElement("h3");

                title.textContent =
                    text("Supervised by", "بإشراف");

                const name = document.createElement("p");

                name.textContent = project.supervisor;

                credit.append(title, name);
            }
        }
    }


    /* ==========================================
       FULL PAGE ENHANCEMENTS
    ========================================== */

    function enhancePage(data) {

        const main = app.querySelector("main");

        if (!main || main.dataset.v3Enhanced) return;

        if (!app.querySelector(".floating-header")) return;

        main.dataset.v3Enhanced = "true";

        updateNavigation();

        app.querySelectorAll("[data-nav]").forEach(link => {

            link.addEventListener("click", function () {
                setActiveNav(link.dataset.nav);
            });
        });

        if (!projectID) return;

        const language =
            document.documentElement.lang === "ar"
                ? "ar"
                : "en";

        const project =
            data[language].projects.find(
                item => item.id === projectID
            );

        updateProjectDetails(main, project);

        if (
            projectID === "assll" ||
            projectID === "aalam"
        ) {

            const hero = main.querySelector(".detail-hero");

            if (!hero) return;

            const anchor =
                main.querySelector(".stat-row") || hero;

            const demo = createDemoCard(projectID, data);

            anchor.after(demo);

            const carousel =
                createCarousel(main, projectID);

            if (carousel) {
                demo.after(carousel);
            }
        }

        if (
            projectID === "heart-attack" ||
            projectID === "graduates"
        ) {
            main.classList.add("v3-dashboard-page");
        }
    }


    /* ==========================================
       START PORTFOLIO
    ========================================== */

    try {

        if (!window.PORTFOLIO) {
            await loadScript("translations.js");
        }

        if (!window.PORTFOLIO) {
            throw new Error("Portfolio content not found");
        }

        const data = window.PORTFOLIO;

updateContent(data);

data.assets.portrait =
    root + "assets/portrait-avatar.png";
/* ASSLL Homepage Cover */

data.assets.assllNewCover =
    root + "assets/assll-cover.webp";

data.en.projects.find(
    p => p.id === "assll"
).cover = "assllNewCover";

data.ar.projects.find(
    p => p.id === "assll"
).cover = "assllNewCover";

await loadScript("portfolio-v4.js");
await loadScript("portfolio-v5.js");
await loadScript("portfolio-v6.js");

        const observer = new MutationObserver(function () {
            enhancePage(data);
        });

        observer.observe(app, {
            childList: true
        });

        await loadScript("main.js");

        enhancePage(data);

    } catch (error) {

        console.error(error);

        app.textContent =
            "Unable to load portfolio. Please check that main.js, translations.js and portfolio-v3.js are in the correct folder.";
    }

})();


/* ASSLL PROJECT UPDATE */

(function () {

    const projectID =
        document.body.dataset.project ||
        new URLSearchParams(location.search).get("project");

    if (projectID !== "assll") return;

    const root = window.portfolioRoot || "./";
    const app = document.getElementById("app");

    if (!app) return;

    function updateASSLL() {

        const main = app.querySelector(".detail-page");

        if (!main) return;

        const cover = main.querySelector(".detail-cover.assll");

        const demo = main.querySelector(".v3-demo-section");

        if (!cover || !demo) return;

        if (main.dataset.assllFixed === "true") return;

        main.dataset.assllFixed = "true";

        const isArabic =
            document.documentElement.lang === "ar";

        /* New project cover */

        const coverPath =
            root + "assets/assll-cover.webp";

        const coverImage = cover.querySelector("img");

        if (coverImage) {

            coverImage.src = coverPath;

            coverImage.style.width = "100%";
            coverImage.style.height = "auto";
            coverImage.style.objectFit = "contain";

            cover.style.height = "auto";
            cover.style.padding = "0";

            if (window.PORTFOLIO?.assets) {

                window.PORTFOLIO.assets.assllNewCover =
                    coverPath;

                cover.dataset.image = "assllNewCover";

            }

            cover.dataset.caption = isArabic
                ? "واجهات مشروع التخرج"
                : "ASSLL Project Interfaces";

        }

        /* New live demo image */

        const demoImage =
            demo.querySelector(".v3-demo-preview img");

        if (demoImage) {

            demoImage.src =
                root + "assets/assll-demo.webp";

            demoImage.style.width = "100%";
            demoImage.style.height = "auto";
            demoImage.style.maxHeight = "none";

        }

        const demoLink =
            demo.querySelector(".v3-demo-card");

        if (demoLink) {

            demoLink.href =
                "https://assll.framer.website";

            demoLink.target = "_blank";

        }

        /* Move demo to the end */

        const nextProject =
            main.querySelector(".next-project");

        if (nextProject &&
            nextProject.parentElement === main) {

            main.insertBefore(demo, nextProject);

        } else {

            main.appendChild(demo);

        }

        demo.style.marginTop = "65px";
        demo.style.marginBottom = "35px";

    }

    let frame = 0;

    function scheduleUpdate() {

        if (frame) return;

        frame = requestAnimationFrame(function () {

            frame = 0;
            updateASSLL();

        });

    }

    const observer = new MutationObserver(scheduleUpdate);

    observer.observe(app, {
        childList: true,
        subtree: true
    });

    scheduleUpdate();

})();