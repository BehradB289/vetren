import type { ProjectItem } from '../types/project';

/**
 * Standardized project showcase registry.
 * Each project links automatically to `public/projects/<slug>/` for its demo video,
 * gallery screenshots, and presentation files.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'mitrax',
    slug: 'mitrax',
    title: 'میتراکس — دستیار خودمختار هوشمند',
    subtitle: 'هوش مصنوعی‌ای که می‌بیند، می‌شنود و به‌جای شما عمل می‌کند',
    category: 'ai',
    categoryLabel: 'هوش مصنوعی',
    gradeLevel: 'secondary',
    badgeLabel: 'نسل جدید',
    span: '2x2',
    author: 'بهراد بشارتی',
    tags: [
      'میتراکس',
      'Mitrax',
      'هوش مصنوعی',
      'دستیار',
      'خودمختار',
      'بهراد',
      'بهراد بشارتی',
      'تعامل صوتی فارسی',
    ],
    detailHeading: 'میتراکس (Mitrax) — نسل جدید دستیارهای خودمختار هوشمند',
    detailHook:
      'فراتر از یک چت‌بات؛ همکار هوشمندی که محیط شما را درک می‌کند و ایده‌ها را به عمل تبدیل می‌سازد.',
    overviewParagraphs: [
      '«میتراکس مرز میان انسان و کامپیوتر را از نو تعریف می‌کند. در حالی که اغلب ابزارهای هوش مصنوعی تنها در حد پاسخ‌های متنی باقی می‌مانند، میتراکس به‌عنوان یک دستیار تمام‌عیار و خودمختار، فضای کاری شما را به‌صورت زنده درک می‌کند، با صدایی کاملاً طبیعی به زبان فارسی با شما هم‌کلام می‌شود و فرمان‌های پیچیده و چندمرحله‌ای را از ابتدا تا انتها، دقیقاً مانند یک همکار حرفه‌ای به انجام می‌رساند.»',
      '«این پروژه با هدف خلق یک تجربه یکپارچه، فوق‌سریع و آینده‌نگر ساخته شده است؛ جایی که تنها با یک فرمان صوتی یا جمله‌ای کوتاه، مدیریت کارهای روزمره، تعامل با نرم‌افزارها و انجام فرآیندهای پیچیده را به هوش مصنوعی می‌سپارید تا تمام تمرکز شما روی خلاقیت و تصمیم‌های بزرگ‌تر باشد.»',
    ],
    highlights: [
      {
        id: 'vision',
        title: 'درک زنده و هوشمند محیط',
        description:
          'تحلیل لحظه‌ای فضای کاری برای شناخت دقیق آنچه در صفحه می‌گذرد، بدون نیاز به توضیحات تکراری و پیچیده.',
        icon: 'eye',
      },
      {
        id: 'autonomy',
        title: 'اجرای خودمختار و چندمرحله‌ای',
        description:
          'تبدیل یک درخواست ساده به مجموعه‌ای از اقدامات دقیق، پیوسته و هدفمند با قابلیت تصمیم‌گیری هوشمند در هر مرحله.',
        icon: 'workflow',
      },
      {
        id: 'voice',
        title: 'تعامل صوتی طبیعی و بومی فارسی',
        description:
          'شنود دقیق و گفتگویی روان، سریع و انسانی به زبان فارسی برای تجربه‌ای کاملاً بی‌واسطه و مدرن.',
        icon: 'audio',
      },
      {
        id: 'safety',
        title: 'طراحی آینده‌نگر و کنترل امن',
        description:
          'رابط کاربری شناور و چشم‌نواز همراه با لایه‌های حفاظتی هوشمند که امنیت و اختیار نهایی کاربر را در هر لحظه تضمین می‌کند.',
        icon: 'shield',
      },
    ],
    capabilities: [
      'هوش مصنوعی خودمختار',
      'درک زنده تصویر',
      'تعامل صوتی فارسی',
      'اجرای چندمرحله‌ای',
      'حافظه هوشمند',
      'امنیت و حریم خصوصی',
    ],
    creator: {
      fullName: 'بهراد بشارتی',
      monogram: 'ب',
      gradeAndMajor: '۱۱ تجربی',
      festivalSection: 'هوش مصنوعی',
      role: 'ایده‌پرداز، طراح و توسعه‌دهنده',
      bio: '«علاقه‌مند به فناوری‌های نوین، طراحی سیستم‌های هوشمند و خلق تجربه‌های دیجیتال آینده‌نگر.»',
    },
    contactLinks: [
      {
        id: 'github',
        label: 'گیت‌هاب',
        subLabel: 'BehradB289',
        href: 'https://github.com/BehradB289',
      },
      {
        id: 'linkedin',
        label: 'لینکدین',
        subLabel: 'behrad-besharati',
        href: 'https://www.linkedin.com/in/behrad-besharati-9172513a1/',
      },
      {
        id: 'telegram',
        label: 'تلگرام',
        subLabel: '@BehradB2',
        href: 'https://t.me/BehradB2',
      },
      {
        id: 'phone',
        label: 'تماس تلفنی',
        subLabel: '09929782732',
        href: 'tel:+989929782732',
        copyValue: '09929782732',
      },
    ],
    mediaTabs: ['preview', 'video'],
    previewTabLabel: 'پیش‌نمایش زنده',
    theme: {
      id: 'mitrax-obsidian-blue',
      rimGradient:
        'linear-gradient(90deg, transparent 4%, #06B6D4 24%, #38BDF8 50%, #3B82F6 76%, transparent 96%)',
      primaryHex: '#38BDF8',
      secondaryHex: '#3B82F6',
      modalSurfaceClass:
        'border-cyan-400/20 bg-[#070A12]/97 shadow-[0_32px_95px_rgba(0,0,0,0.88),0_0_56px_rgba(56,189,248,0.16)]',
      modalHeaderClass: 'bg-[#070A12]/94',
      badgeClass:
        'border-cyan-400/35 bg-cyan-500/14 text-cyan-200 shadow-[0_0_12px_rgba(56,189,248,0.16)]',
      closeButtonClass:
        'hover:border-cyan-400/45 hover:bg-cyan-500/12 focus-visible:ring-cyan-400/75',
      hookTextClass: 'text-cyan-300',
      highlightCardClass:
        'border-white/[0.08] bg-[#0D1321]/85 hover:border-cyan-400/35',
      highlightIconBoxClass: 'border-cyan-400/20 bg-cyan-500/[0.08]',
      creatorCardClass:
        'border-cyan-400/20 bg-gradient-to-b from-[#0E1525]/95 to-[#080B13]/95',
      avatarGlowCss:
        'radial-gradient(circle, rgba(56,189,248,0.36) 0%, rgba(59,130,246,0.16) 55%, transparent 78%)',
      avatarCircleClass:
        'border-cyan-400/50 bg-gradient-to-br from-[#0F2744] to-[#080F1E] shadow-[0_10px_28px_rgba(56,189,248,0.28)]',
      metaIconPrimaryClass: 'text-cyan-400',
      metaIconSecondaryClass: 'text-blue-400',
      activeTabClass:
        'border-cyan-400/50 bg-gradient-to-l from-cyan-500/32 via-sky-500/24 to-blue-600/32 shadow-[0_0_22px_rgba(56,189,248,0.28)]',
      videoEmptyClass:
        'border-cyan-400/25 bg-gradient-to-b from-[#0D1424] to-[#060911]',
      videoIconBoxClass:
        'border-cyan-400/35 bg-cyan-500/14 text-cyan-300 shadow-[0_0_26px_rgba(56,189,248,0.22)]',
      videoPathBadgeClass: 'border-cyan-400/25 text-cyan-200',
      contactCardClass:
        'border-white/[0.09] bg-[#0B101D]/90 hover:border-cyan-400/50 hover:bg-cyan-500/[0.08] hover:shadow-[0_0_26px_rgba(56,189,248,0.2)]',
      contactIconBoxClass: 'border-cyan-400/20 bg-black/50 text-cyan-300',
      contactCopyBtnClass:
        'border-white/[0.1] bg-black/60 text-slate-300 hover:border-cyan-400/45 hover:bg-cyan-500/15 hover:text-cyan-200 focus-visible:ring-cyan-400/75',
      contactCopiedBtnClass:
        'border-cyan-400/55 bg-cyan-500/20 text-cyan-100 shadow-[0_0_16px_rgba(56,189,248,0.22)]',
      scrollbarClass: 'project-scroll-blue',
    },
  },
  {
    id: 'ocupilot-pro',
    slug: 'ocupilot-pro',
    title: 'OcuPilot Pro v5.0 — کنترل ماوس با چشم',
    subtitle: 'کنترل دقیق و بدون‌دست رایانه با چشم و سر — مقاوم در برابر انعکاس عینک',
    category: 'coding',
    categoryLabel: 'کدنویسی',
    gradeLevel: 'secondary',
    badgeLabel: 'پایتون و بینایی ماشین',
    span: '2x2',
    author: 'بهراد بشارتی',
    tags: [
      'OcuPilot Pro',
      'OcuPilot Pro v5.0',
      'اوکوپایلوت',
      'کدنویسی',
      'پایتون',
      'Python',
      'بینایی ماشین',
      'MediaPipe',
      'OpenCV',
      'ردیابی چشم و سر',
      'تعامل انسان و رایانه',
      'HCI',
      'کنترل ماوس با چشم',
      'One-Euro',
      'بهراد بشارتی',
      '۱۱ تجربی',
    ],
    detailHeading: 'OcuPilot Pro v5.0 — سیستم هوشمند کنترل ماوس با حرکت سر و چشم',
    detailHook:
      'کنترل دقیق، روان و کاملاً بدون‌دست رایانه با وبکم معمولی و هوش مصنوعی — مقاوم در برابر انعکاس عینک.',
    overviewParagraphs: [
      'OcuPilot Pro v5.0 یک نرم‌افزار هوشمند مبتنی بر بینایی ماشین (MediaPipe FaceMesh و OpenCV) است که با استفاده از یک وبکم معمولی (۱۲۸۰×۷۲۰ و ۶۰ فریم بر ثانیه) امکان کنترل کامل نشانگر ماوس، کلیک، دابل‌کلیک، راست‌کلیک، درگ‌انددراپ و اسکرول را بدون نیاز به دست یا سخت‌افزار جانبی گران‌قیمت فراهم می‌کند. این سیستم به‌صورت کاملاً بی‌صدا در پس‌زمینه اجرا می‌شود و از طریق یک نوار کنترل شناور (Floating Control Pill) و نشانگر هولوگرافیک شفاف (Click-Through HUD) وضعیت را به کاربر نمایش می‌دهد.',
      'یکی از نوآوری‌های کلیدی این پروژه، مقاومت هوشمند در برابر انعکاس نور روی عینک است که با تشخیص بازتاب درخشان (Specular Glare) به‌صورت خودکار وزن پردازش را بین عنبیه چشم و موقعیت سه‌بعدی سر (6-DOF Rigid Cranial Pose) تنظیم می‌کند. همچنین فیلتر دو مرحله‌ای One-Euro به همراه سیستم بازگشت زمانی ۱۸۰ میلی‌ثانیه‌ای (Time-Machine Cursor Rewind) لرزش دست‌نخورده نشانگر هنگام پلک‌زدن را حذف کرده و دقت کلیک روی آیکون‌های کوچک را تضمین می‌کند.',
    ],
    highlights: [
      {
        id: 'op-glare-fusion',
        title: 'ترکیب حسگرها و مقاومت در برابر عینک',
        description:
          'جبران زاویه چرخش سر (−θ)، تشخیص بازتاب نور روی شیشه عینک و تغییر پویای وزن عنبیه در بازه [۰٫۰۵ تا ۰٫۳۰] با تکیه بر نقاط صلب استخوانی صورت.',
        icon: 'scanEye',
      },
      {
        id: 'op-biometric-gestures',
        title: 'موتور ژست‌های بیومتریک ۵گانه',
        description:
          'پشتیبانی از چشمک چپ (کلیک چپ)، دابل‌چشمک (دابل‌کلیک قفل‌شده روی پیکسل)، چشمک راست (راست‌کلیک)، نگه‌داشتن پلک چپ (درگ‌انددراپ دوحالته) و بستن دو چشم همراه با حرکت عمودی سر (اسکرول روان).',
        icon: 'crosshair',
      },
      {
        id: 'op-one-euro-rewind',
        title: 'دقت و پایداری با فیلتر دو مرحله‌ای و قفل زمانی',
        description:
          'به‌کارگیری فیلتر آبشاری One-Euro، میراگر میکرو پیوسته Cubic Hermite و بافر بازگشت زمانی ۱۸۰ میلی‌ثانیه‌ای پیش از شروع حرکت پلک برای حذف کامل پرش نشانگر هنگام کلیک.',
        icon: 'history',
      },
      {
        id: 'op-multithreaded-win32',
        title: 'معماری چندنخی و کنترل مستقیم سیستم‌عامل',
        description:
          'دریافت تصویر در ترد جداگانه (ThreadedCamera)، پخش صوت غیرمسدودکننده (AsyncSoundEngine)، حرکت و کلیک با API بومی ویندوز (Win32) و کالیبراسیون خودکار ۵ نقطه‌ای بدون نیاز به دست.',
        icon: 'cpu',
      },
    ],
    capabilities: [
      'کدنویسی پایتون',
      'بینایی ماشین',
      'MediaPipe و OpenCV',
      'ردیابی چشم و سر',
      'تعامل انسان و رایانه (HCI)',
      'مقاوم در برابر عینک',
    ],
    creator: {
      fullName: 'بهراد بشارتی',
      monogram: 'ب',
      gradeAndMajor: '۱۱ تجربی',
      festivalSection: 'کدنویسی (پایتون)',
      role: 'ایده‌پرداز، طراح و توسعه‌دهنده',
      bio: '«علاقه‌مند به فناوری‌های نوین، طراحی سیستم‌های هوشمند و خلق تجربه‌های دیجیتال آینده‌نگر.»',
    },
    contactLinks: [
      {
        id: 'github',
        label: 'گیت‌هاب',
        subLabel: 'BehradB289',
        href: 'https://github.com/BehradB289',
      },
      {
        id: 'linkedin',
        label: 'لینکدین',
        subLabel: 'behrad-besharati1',
        href: 'https://www.linkedin.com/in/behrad-besharati-9172513a1/',
      },
      {
        id: 'telegram',
        label: 'تلگرام',
        subLabel: '@BehradB2',
        href: 'https://t.me/BehradB2',
      },
      {
        id: 'phone',
        label: 'تماس تلفنی',
        subLabel: '09929782732',
        href: 'tel:+989929782732',
        copyValue: '09929782732',
      },
    ],
    mediaTabs: ['gallery'],
    theme: {
      id: 'ocupilot-optic-mint',
      rimGradient:
        'linear-gradient(90deg, transparent 4%, #0D9488 24%, #2EE6C5 52%, #22D3EE 78%, transparent 96%)',
      primaryHex: '#2EE6C5',
      secondaryHex: '#22D3EE',
      modalSurfaceClass:
        'border-[#2EE6C5]/22 bg-[#040B0E]/97 shadow-[0_32px_95px_rgba(2,10,12,0.9),0_0_56px_rgba(46,230,197,0.16)]',
      modalHeaderClass: 'bg-[#040B0E]/94',
      badgeClass:
        'border-[#2EE6C5]/35 bg-[#2EE6C5]/14 text-[#A7F3D0] shadow-[0_0_12px_rgba(46,230,197,0.18)]',
      closeButtonClass:
        'hover:border-[#2EE6C5]/45 hover:bg-[#2EE6C5]/14 focus-visible:ring-[#2EE6C5]/75',
      hookTextClass: 'text-[#2EE6C5]',
      highlightCardClass:
        'border-[#2EE6C5]/[0.1] bg-[#08151A]/85 hover:border-[#2EE6C5]/38',
      highlightIconBoxClass: 'border-[#2EE6C5]/25 bg-[#2EE6C5]/[0.1]',
      creatorCardClass:
        'border-[#2EE6C5]/22 bg-gradient-to-b from-[#09181D]/95 to-[#040A0D]/95',
      avatarGlowCss:
        'radial-gradient(circle, rgba(46,230,197,0.36) 0%, rgba(34,211,238,0.16) 55%, transparent 78%)',
      avatarCircleClass:
        'border-[#2EE6C5]/50 bg-gradient-to-br from-[#0D3D38] to-[#06181C] shadow-[0_10px_28px_rgba(46,230,197,0.28)]',
      metaIconPrimaryClass: 'text-[#2EE6C5]',
      metaIconSecondaryClass: 'text-cyan-300',
      activeTabClass:
        'border-[#2EE6C5]/50 bg-gradient-to-l from-teal-500/32 via-emerald-400/22 to-cyan-500/28 shadow-[0_0_22px_rgba(46,230,197,0.28)]',
      videoEmptyClass:
        'border-[#2EE6C5]/25 bg-gradient-to-b from-[#08171C] to-[#040A0D]',
      videoIconBoxClass:
        'border-[#2EE6C5]/35 bg-[#2EE6C5]/14 text-[#99F6E4] shadow-[0_0_26px_rgba(46,230,197,0.22)]',
      videoPathBadgeClass: 'border-[#2EE6C5]/28 text-[#99F6E4]',
      contactCardClass:
        'border-[#2EE6C5]/[0.12] bg-[#071418]/90 hover:border-[#2EE6C5]/55 hover:bg-[#2EE6C5]/[0.09] hover:shadow-[0_0_26px_rgba(46,230,197,0.22)]',
      contactIconBoxClass:
        'border-[#2EE6C5]/25 bg-[#030A0D]/75 text-[#2EE6C5]',
      contactCopyBtnClass:
        'border-[#2EE6C5]/[0.14] bg-[#030A0D]/75 text-teal-100/80 hover:border-[#2EE6C5]/50 hover:bg-[#2EE6C5]/16 hover:text-[#A7F3D0] focus-visible:ring-[#2EE6C5]/75',
      contactCopiedBtnClass:
        'border-[#2EE6C5]/60 bg-[#2EE6C5]/22 text-[#ECFEFF] shadow-[0_0_16px_rgba(46,230,197,0.24)]',
      scrollbarClass: 'project-scroll-optic',
    },
  },
  {
    id: 'neurospace-omega',
    slug: 'neurospace-omega',
    title: 'نورواسپیس امگا — NeuroSpace',
    subtitle: 'توان‌بخشی عصبی–حرکتی و آنالیز زنده لرزش دست در فضای سه‌بعدی با وبکم',
    category: 'medical-bio',
    categoryLabel: 'پزشکی و زیست',
    gradeLevel: 'secondary',
    badgeLabel: 'فناوری سلامت',
    span: '2x2',
    author: 'بهراد بشارتی',
    tags: [
      'نورواسپیس امگا',
      'نورواسپیس',
      'NeuroSpace',
      'OMEGA ULTIMATE',
      'پزشکی',
      'پزشکی و زیست',
      'توان‌بخشی',
      'توانبخشی',
      'آنالیز لرزش دست',
      'لرزش دست',
      'Tremor',
      'MediaPipe',
      'HandLandmarker',
      'Three.js',
      'UnrealBloomPass',
      'سفالگری سه‌بعدی',
      'سلامت دیجیتال',
      'بینایی ماشین',
      'بهراد بشارتی',
      '۱۱ تجربی',
    ],
    detailHeading: 'نورواسپیس امگا (NeuroSpace — OMEGA ULTIMATE)',
    detailHook:
      'سیستم پیشرفته توان‌بخشی عصبی–حرکتی و آنالیز زنده لرزش دست در فضای سه‌بعدی با وبکم معمولی.',
    overviewParagraphs: [
      'نورواسپیس امگا (NeuroSpace) یک سامانه تحت وب برای توان‌بخشی حرکتی دست و پایش لحظه‌ای لرزش (Tremor) است که بدون نیاز به سنسور پوشیدنی و تنها با یک وبکم معمولی اجرا می‌شود. این پروژه با ترکیب MediaPipe HandLandmarker (تشخیص همزمان ۲۱ نقطه کلیدی دو دست روی GPU) و موتور گرافیکی سه‌بعدی Three.js با افکت نوری UnrealBloomPass، اسکلت نئونی دست کاربر را در فضای تعاملی بازسازی می‌کند.',
      'کاربر می‌تواند در دو حالت تمرین هوشمند خودکار و تمرین دستی انتخابی (برای دست راست یا چپ و با مدت‌زمان قابل تنظیم) یکی از سه بخش مانیتورینگ لرزش، نقاشی روی الگوی مارپیچ و قلب و سفالگری سه‌بعدی را اجرا کند و میزان لرزش (بر حسب میلی‌متر)، فرکانس (هرتز) و درصد شکل‌دهی سفال را به‌صورت زنده مشاهده نماید.',
    ],
    highlights: [
      {
        id: 'ns-monitor-mode',
        title: 'آنالیز زنده و مانیتورینگ لرزش دست (Monitor Mode)',
        description:
          'ردیابی ۲۱ مفصل دست در لحظه با MediaPipe، نمایش مدل سه‌بعدی نئونی (راست آبی / چپ بنفش) و محاسبه زنده میزان لرزش (mm) و فرکانس (Hz).',
        icon: 'activity',
      },
      {
        id: 'ns-draw-mode',
        title: 'تمرین دقت حرکتی و نقاشی تعاملی (Draw Mode)',
        description:
          'دنبال‌کردن الگوهای توان‌بخشی مارپیچ (Spiral) و قلب (Heart) روی بوم با ژست نیشگون (Pinch انگشت شست و اشاره) برای تقویت هماهنگی عصبی–عضلانی.',
        icon: 'penTool',
      },
      {
        id: 'ns-pottery-mode',
        title: 'سفالگری سه‌بعدی تعاملی (Pottery Mode)',
        description:
          'تغییر فرم لحظه‌ای مش استوانه‌ای سه‌بعدی در جهت الگوی راهنما با اعمال نیروی نیشگون انگشتان و نمایش درصد پیشرفت شکل‌دهی.',
        icon: 'box',
      },
      {
        id: 'ns-focus-ui',
        title: 'رابط کاربری مدرن و حالت تمرکز (Focus Mode)',
        description:
          'طراحی شیشه‌ای (Glassmorphism) همراه با پنل تنظیمات پیش از شروع، تایمر دیجیتال، نمایش وضعیت دست هدف و قابلیت مخفی‌کردن پنل‌های جانبی برای تمرکز کامل کاربر.',
        icon: 'sliders',
      },
    ],
    capabilities: [
      'توان‌بخشی عصبی–حرکتی',
      'آنالیز زنده لرزش دست',
      'MediaPipe و Three.js',
      'سفالگری سه‌بعدی تعاملی',
      'سلامت دیجیتال',
      'پایش ۲۱ مفصل دست',
    ],
    creator: {
      fullName: 'بهراد بشارتی',
      monogram: 'ب',
      gradeAndMajor: '۱۱ تجربی',
      festivalSection: 'پزشکی و فناوری سلامت',
      role: 'ایده‌پرداز، طراح و توسعه‌دهنده',
      bio: '«علاقه‌مند به فناوری‌های نوین، طراحی سیستم‌های هوشمند و خلق تجربه‌های دیجیتال آینده‌نگر.»',
    },
    contactLinks: [
      {
        id: 'github',
        label: 'گیت‌هاب',
        subLabel: 'BehradB289',
        href: 'https://github.com/BehradB289',
      },
      {
        id: 'linkedin',
        label: 'لینکدین',
        subLabel: 'behrad-besharati1',
        href: 'https://www.linkedin.com/in/behrad-besharati-9172513a1/',
      },
      {
        id: 'telegram',
        label: 'تلگرام',
        subLabel: '@BehradB2',
        href: 'https://t.me/BehradB2',
      },
      {
        id: 'phone',
        label: 'تماس تلفنی',
        subLabel: '09929782732',
        href: 'tel:+989929782732',
        copyValue: '09929782732',
      },
    ],
    mediaTabs: ['gallery'],
    theme: {
      id: 'neurospace-neural-neon',
      rimGradient:
        'linear-gradient(90deg, transparent 4%, #A855F7 24%, #00E5FF 52%, #C084FC 78%, transparent 96%)',
      primaryHex: '#00E5FF',
      secondaryHex: '#A855F7',
      modalSurfaceClass:
        'border-cyan-400/24 bg-[#060614]/97 shadow-[0_32px_95px_rgba(3,4,16,0.92),0_0_58px_rgba(0,229,255,0.16),0_0_36px_rgba(168,85,247,0.14)]',
      modalHeaderClass: 'bg-[#060614]/94',
      badgeClass:
        'border-cyan-300/38 bg-cyan-400/14 text-cyan-100 shadow-[0_0_12px_rgba(0,229,255,0.18)]',
      closeButtonClass:
        'hover:border-cyan-300/50 hover:bg-cyan-400/14 focus-visible:ring-cyan-300/75',
      hookTextClass: 'text-cyan-300',
      highlightCardClass:
        'border-cyan-300/[0.11] bg-[#0B0A22]/85 hover:border-purple-400/42',
      highlightIconBoxClass: 'border-cyan-300/25 bg-cyan-400/[0.1]',
      creatorCardClass:
        'border-purple-400/24 bg-gradient-to-b from-[#0E0B28]/95 to-[#060614]/95',
      avatarGlowCss:
        'radial-gradient(circle, rgba(0,229,255,0.36) 0%, rgba(168,85,247,0.2) 55%, transparent 78%)',
      avatarCircleClass:
        'border-cyan-300/55 bg-gradient-to-br from-[#1B134C] to-[#081F30] shadow-[0_10px_28px_rgba(0,229,255,0.28)]',
      metaIconPrimaryClass: 'text-cyan-300',
      metaIconSecondaryClass: 'text-purple-300',
      activeTabClass:
        'border-cyan-300/55 bg-gradient-to-l from-cyan-500/30 via-sky-500/22 to-purple-600/32 shadow-[0_0_22px_rgba(0,229,255,0.26)]',
      videoEmptyClass:
        'border-cyan-300/25 bg-gradient-to-b from-[#0C0B24] to-[#050511]',
      videoIconBoxClass:
        'border-cyan-300/38 bg-cyan-400/14 text-cyan-200 shadow-[0_0_26px_rgba(0,229,255,0.24)]',
      videoPathBadgeClass: 'border-purple-400/30 text-cyan-200',
      contactCardClass:
        'border-cyan-300/[0.13] bg-[#0B0A20]/90 hover:border-cyan-300/55 hover:bg-cyan-400/[0.09] hover:shadow-[0_0_26px_rgba(0,229,255,0.22)]',
      contactIconBoxClass:
        'border-purple-400/30 bg-[#050512]/80 text-cyan-300',
      contactCopyBtnClass:
        'border-cyan-300/[0.15] bg-[#050512]/80 text-cyan-100/80 hover:border-cyan-300/50 hover:bg-cyan-400/16 hover:text-cyan-100 focus-visible:ring-cyan-300/75',
      contactCopiedBtnClass:
        'border-cyan-300/60 bg-cyan-400/22 text-cyan-50 shadow-[0_0_16px_rgba(0,229,255,0.26)]',
      scrollbarClass: 'project-scroll-neural',
    },
  },
  {
    id: 'b2-book-translator',
    slug: 'b2-book-translator',
    title: 'B2 Book Translator — مترجم هوشمند کتاب',
    subtitle: 'پلتفرم هوشمند ترجمه دوزبانه کتاب، رمان و مانگا با همگام‌سازی ابری',
    category: 'ai',
    categoryLabel: 'هوش مصنوعی',
    gradeLevel: 'secondary',
    badgeLabel: 'NLP و PWA',
    span: '2x2',
    author: 'بهراد بشارتی',
    tags: [
      'B2 Book Translator',
      'B2',
      'مترجم کتاب',
      'کتابخوان هوشمند',
      'ترجمه دوزبانه',
      'هوش مصنوعی',
      'پردازش زبان طبیعی',
      'NLP',
      'بینایی ماشین',
      'مانگا',
      'MangaLensOverlay',
      'B2MasterBrain',
      'OCR',
      'PWA',
      'TypeScript',
      'React',
      'IndexedDB',
      'همگام‌سازی ابری',
      'بهراد بشارتی',
      '۱۱ تجربی',
    ],
    detailHeading: 'B2 Book Translator — مترجم و کتابخوان هوشمند دوزبانه',
    detailHook:
      'پلتفرم جامع ترجمه هوشمند کتاب، رمان و مانگا با هوش مصنوعی، همگام‌سازی ابری و تجربه مطالعه همه‌جانبه.',
    overviewParagraphs: [
      'B2 Book Translator یک وب‌اپلیکیشن پیشرفته (PWA) مبتنی بر React، TypeScript و Vite است که با معماری ماژولار و هسته مرکزی (B2MasterBrain) برای ترجمه، مطالعه دوزبانه و مدیریت هوشمند کتاب‌ها، رمان‌ها و مانگا طراحی شده است. این سامانه با بهره‌گیری از موتورهای هوش مصنوعی، پردازش بینایی ماشین برای اسکن و ترجمه حباب‌های مانگا (MangaLensOverlay) و پایگاه داده محلی IndexedDB، امکان مطالعه آفلاین و آنلاین را به‌صورت یکپارچه فراهم می‌کند.',
      'از جمله قابلیت‌های برجسته این پروژه می‌توان به ورود همگانی فرمت‌های PDF و EPUB، جمع‌آوری خودکار فصل‌ها، همگام‌سازی بین‌دستگاهی (OmniDeviceSync)، واژه‌نامه و فلش‌کارت هوشمند، گراف روابط شخصیت‌ها، چت درباره داستان و محیط صوتی و بصری تعاملی (AudioAmbiencePanel و RainCanvas) اشاره کرد.',
    ],
    highlights: [
      {
        id: 'b2-translation-vision',
        title: 'موتور ترجمه چندگانه و بینایی ماشین مانگا',
        description:
          'استفاده از TextTranslationBrain، FastNeuralTranslator و MangaVisionPrecisionEngine برای ترجمه دقیق متن، OCR حباب‌های مانگا و نمایش دوزبانه.',
        icon: 'languages',
      },
      {
        id: 'b2-master-core',
        title: 'هسته مرکزی و معماری پایدار (Core)',
        description:
          'مدیریت هوشمند درخواست‌ها با TaskScheduler، CircuitBreaker، B2MasterBrain و IntegrityGuard به همراه توابع Serverless در functions/api.',
        icon: 'brainCircuit',
      },
      {
        id: 'b2-reading-tools',
        title: 'ابزارهای مطالعه پیشرفته و تحلیل داستان',
        description:
          'شامل فلش‌کارت، واژه‌نامه تخصصی (Glossary Codex)، یادداشت و بوکمارک، گراف روابط (Relationship Graph)، چت هوشمند با محتوای کتاب (Lore Chat) و خروجی‌گیری از کتاب و نقل‌قول.',
        icon: 'bookMarked',
      },
      {
        id: 'b2-cloud-pwa',
        title: 'همگام‌سازی ابری، P2P و پشتیبانی کامل PWA',
        description:
          'ذخیره‌سازی محلی در IndexedDB، همگام‌سازی بین‌دستگاهی با omniDeviceSync و syncEngine، قابلیت نصب روی موبایل و دسکتاپ و حالت مطالعه متمرکز (Reading Mode).',
        icon: 'cloud',
      },
    ],
    capabilities: [
      'هوش مصنوعی و NLP',
      'مترجم دوزبانه کتاب',
      'لنز OCR مانگا',
      'وب‌اپلیکیشن PWA',
      'TypeScript و React',
      'همگام‌سازی ابری',
    ],
    creator: {
      fullName: 'بهراد بشارتی',
      monogram: 'ب',
      gradeAndMajor: '۱۱ تجربی',
      festivalSection: 'هوش مصنوعی (NLP و PWA)',
      role: 'ایده‌پرداز، طراح و توسعه‌دهنده',
      bio: '«علاقه‌مند به فناوری‌های نوین، طراحی سیستم‌های هوشمند و خلق تجربه‌های دیجیتال آینده‌نگر.»',
    },
    contactLinks: [
      {
        id: 'github',
        label: 'گیت‌هاب',
        subLabel: 'BehradB289',
        href: 'https://github.com/BehradB289',
      },
      {
        id: 'linkedin',
        label: 'لینکدین',
        subLabel: 'behrad-besharati1',
        href: 'https://www.linkedin.com/in/behrad-besharati-9172513a1/',
      },
      {
        id: 'telegram',
        label: 'تلگرام',
        subLabel: '@BehradB2',
        href: 'https://t.me/BehradB2',
      },
      {
        id: 'phone',
        label: 'تماس تلفنی',
        subLabel: '09929782732',
        href: 'tel:+989929782732',
        copyValue: '09929782732',
      },
    ],
    mediaTabs: ['gallery'],
    theme: {
      id: 'b2-literary-gold',
      rimGradient:
        'linear-gradient(90deg, transparent 4%, #FB7185 24%, #F5C26B 52%, #FDE68A 78%, transparent 96%)',
      primaryHex: '#F5C26B',
      secondaryHex: '#FB7185',
      modalSurfaceClass:
        'border-[#F5C26B]/24 bg-[#10090E]/97 shadow-[0_32px_95px_rgba(14,5,10,0.92),0_0_58px_rgba(245,194,107,0.16),0_0_32px_rgba(251,113,133,0.12)]',
      modalHeaderClass: 'bg-[#10090E]/94',
      badgeClass:
        'border-[#F5C26B]/38 bg-[#F5C26B]/14 text-amber-100 shadow-[0_0_12px_rgba(245,194,107,0.18)]',
      closeButtonClass:
        'hover:border-[#F5C26B]/50 hover:bg-[#F5C26B]/14 focus-visible:ring-[#F5C26B]/75',
      hookTextClass: 'text-[#F5C26B]',
      highlightCardClass:
        'border-[#F5C26B]/[0.11] bg-[#190F16]/85 hover:border-rose-400/40',
      highlightIconBoxClass: 'border-[#F5C26B]/25 bg-[#F5C26B]/[0.1]',
      creatorCardClass:
        'border-[#F5C26B]/24 bg-gradient-to-b from-[#1C1018]/95 to-[#0E070C]/95',
      avatarGlowCss:
        'radial-gradient(circle, rgba(245,194,107,0.36) 0%, rgba(251,113,133,0.18) 55%, transparent 78%)',
      avatarCircleClass:
        'border-[#F5C26B]/55 bg-gradient-to-br from-[#47252B] to-[#1A0E16] shadow-[0_10px_28px_rgba(245,194,107,0.28)]',
      metaIconPrimaryClass: 'text-[#F5C26B]',
      metaIconSecondaryClass: 'text-rose-300',
      activeTabClass:
        'border-[#F5C26B]/55 bg-gradient-to-l from-amber-500/30 via-[#F5C26B]/24 to-rose-500/28 shadow-[0_0_22px_rgba(245,194,107,0.26)]',
      videoEmptyClass:
        'border-[#F5C26B]/25 bg-gradient-to-b from-[#1A1017] to-[#0D070B]',
      videoIconBoxClass:
        'border-[#F5C26B]/38 bg-[#F5C26B]/14 text-amber-200 shadow-[0_0_26px_rgba(245,194,107,0.22)]',
      videoPathBadgeClass: 'border-rose-400/30 text-amber-200',
      contactCardClass:
        'border-[#F5C26B]/[0.13] bg-[#180E15]/90 hover:border-[#F5C26B]/55 hover:bg-[#F5C26B]/[0.09] hover:shadow-[0_0_26px_rgba(245,194,107,0.22)]',
      contactIconBoxClass:
        'border-rose-400/28 bg-[#0D070B]/80 text-[#F5C26B]',
      contactCopyBtnClass:
        'border-[#F5C26B]/[0.15] bg-[#0D070B]/80 text-amber-100/80 hover:border-[#F5C26B]/50 hover:bg-[#F5C26B]/16 hover:text-amber-100 focus-visible:ring-[#F5C26B]/75',
      contactCopiedBtnClass:
        'border-[#F5C26B]/60 bg-[#F5C26B]/22 text-amber-50 shadow-[0_0_16px_rgba(245,194,107,0.26)]',
      scrollbarClass: 'project-scroll-literary',
    },
  },
  {
    id: 'b2-hybrid-cognitive',
    slug: 'b2-hybrid-cognitive',
    title: 'معماری شناختی B2-Hybrid-Cognitive',
    subtitle: 'سامانه ادراکی–شناختی یکپارچه برای ترجمه عصبی و رایانش Edge-Cloud',
    category: 'science-research',
    categoryLabel: 'علمی و پژوهشی',
    gradeLevel: 'secondary',
    badgeLabel: 'پژوهش هوش مصنوعی',
    span: '2x2',
    author: 'بهراد بشارتی',
    tags: [
      'B2-Hybrid-Cognitive',
      'معماری شناختی ترکیبی',
      'معماری شناختی',
      'پژوهش هوش مصنوعی',
      'هوش مصنوعی',
      'علمی و پژوهشی',
      'ترجمه عصبی زمینه‌محور',
      'Cognitive Chunking',
      'Edge-Cloud',
      'B2MasterBrain',
      'CircuitBreaker',
      'TaskScheduler',
      'IntegrityGuard',
      'MangaVisionPrecisionEngine',
      'LensOcrScanner',
      'RelationshipGraph',
      'گراف دانش',
      'PWA',
      'بهراد بشارتی',
      '۱۱ تجربی',
    ],
    detailHeading:
      'طراحی و پیاده‌سازی معماری شناختی ترکیبی \u2066B2\u2011Hybrid\u2011Cognitive\u2069',
    detailHook:
      'گذر از ترجمه ماشین‌محورِ گسسته به سامانه ادراکی–شناختیِ یکپارچه و مقاوم در برابر خطا.',
    overviewParagraphs: [
      'ترجمه ماشینی متون طولانی ادبی و تصاویر چندرسانه‌ای (مانند مانگا و کتب مصور) با سه چالش بنیادین مواجه است: گسست بافت معنایی (Context Fragmentation) در قطعات طولانی، افت دقت تشخیص و بازسازی بصری در پس‌زمینه‌های پیچیده، و ناپایداری ارتباطی در سرویس‌های تمام‌ابری. این پژوهش با ارائه معماری چندلایه B2-Hybrid-Cognitive در بستر وب‌اپلیکیشن پیش‌رونده (PWA)، مدلی جدید برای حل همزمان این سه مسئله پیشنهاد می‌دهد.',
      'روش‌شناسی پژوهش مبتنی بر طراحی هسته توزیع‌کننده هوشمند (B2MasterBrain) با الگوی قطع‌کننده مدار (CircuitBreaker) و زمان‌بند وظایف (TaskScheduler) است. در لایه پردازش زبان، پایپلاین قطعه‌بندی‌شده با حفظ واژه‌نامه پویا (Glossary Codex) انسجام نام‌های خاص و اصطلاحات را در طول کتاب حفظ می‌کند. در لایه بینایی ماشین، موتور MangaVisionPrecisionEngine نواحی متنی را با پوشش‌سنجی دقیق تفکیک و بازسازی می‌کند و لایه ذخیره‌سازی محلی IndexedDB به‌همراه موتور همگام‌سازی دوطرفه، پایداری ۱۰۰ درصدی داده را در شرایط قطع شبکه تضمین می‌نماید.',
    ],
    highlights: [
      {
        id: 'b2c-cognitive-chunking',
        title: 'انسجام معنایی با معماری Cognitive Chunking',
        description:
          'حل مشکل فراموشی بافت (Context Loss) در کتب طولانی از طریق ترکیب TextTranslationBrain، تزریق پویای واژه‌نامه (Glossary Injection) و پیش‌واکشی پیش‌بینانه فصل‌ها (predictivePrefetcher).',
        icon: 'layers',
      },
      {
        id: 'b2c-multilayer-vision',
        title: 'ادراک بصری چندلایه و تفکیک دقیق حباب‌های متنی',
        description:
          'تلفیق LensOcrScanner و MangaVisionPrecisionEngine برای تشخیص، محاسبه سطح پوشش (Bubble Coverage) و بازترجمه بدون تداخل با لایه هنری تصویر.',
        icon: 'scanLine',
      },
      {
        id: 'b2c-fault-tolerance',
        title: 'مقاومت خطا و پایداری در سطح سازمانی (Fault Tolerance)',
        description:
          'پیاده‌سازی الگوی CircuitBreaker، نگهبان تمامیت داده (IntegrityGuard) و صندوق خروجی آفلاین (syncOutbox) برای جلوگیری از ریزش درخواست‌ها در شبکه‌های ناپایدار.',
        icon: 'server',
      },
      {
        id: 'b2c-lore-graph',
        title: 'گراف دانش و تعامل شناختی با متن (Lore & Graph)',
        description:
          'استخراج و بصری‌سازی روابط شخصیت‌ها (RelationshipGraph)، چت زمینه‌محور با محتوای کتاب (LoreChatPanel) و سامانه فلش‌کارت مبتنی بر یادگیری فعال.',
        icon: 'gitBranch',
      },
    ],
    capabilities: [
      'معماری Edge-Cloud',
      'ترجمه عصبی زمینه‌محور',
      'Circuit Breaker',
      'ادراک بصری OCR',
      'گراف دانش',
      'وب‌اپلیکیشن PWA',
    ],
    creator: {
      fullName: 'بهراد بشارتی',
      monogram: 'ب',
      gradeAndMajor: '۱۱ تجربی',
      festivalSection: 'علمی و پژوهشی (هوش مصنوعی)',
      role: 'پژوهشگر اصلی، معمار سیستم و توسعه‌دهنده',
      bio: '«علاقه‌مند به پژوهش در مرزهای هوش مصنوعی، طراحی معماری‌های تاب‌آور و خلق سیستم‌های شناختی آینده‌نگر.»',
    },
    contactLinks: [
      {
        id: 'github',
        label: 'گیت‌هاب',
        subLabel: 'BehradB289',
        href: 'https://github.com/BehradB289',
      },
      {
        id: 'linkedin',
        label: 'لینکدین',
        subLabel: 'behrad-besharati1',
        href: 'https://www.linkedin.com/in/behrad-besharati-9172513a1/',
      },
      {
        id: 'telegram',
        label: 'تلگرام',
        subLabel: '@BehradB2',
        href: 'https://t.me/BehradB2',
      },
      {
        id: 'phone',
        label: 'تماس تلفنی',
        subLabel: '09929782732',
        href: 'tel:+989929782732',
        copyValue: '09929782732',
      },
    ],
    mediaTabs: ['presentation'],
    presentationFormat: 'pptx',
    theme: {
      id: 'b2-cognitive-blueprint',
      rimGradient:
        'linear-gradient(90deg, transparent 4%, #3B82F6 24%, #93C5FD 50%, #34D399 78%, transparent 96%)',
      primaryHex: '#60A5FA',
      secondaryHex: '#34D399',
      modalSurfaceClass:
        'border-blue-400/24 bg-[#070B14]/97 shadow-[0_32px_95px_rgba(3,6,14,0.92),0_0_58px_rgba(96,165,250,0.16),0_0_32px_rgba(52,211,153,0.1)]',
      modalHeaderClass: 'bg-[#070B14]/94',
      badgeClass:
        'border-blue-400/38 bg-blue-500/14 text-blue-100 shadow-[0_0_12px_rgba(96,165,250,0.18)]',
      closeButtonClass:
        'hover:border-blue-400/50 hover:bg-blue-500/14 focus-visible:ring-blue-400/75',
      hookTextClass: 'text-blue-300',
      highlightCardClass:
        'border-blue-300/[0.11] bg-[#0C1222]/85 hover:border-emerald-400/38',
      highlightIconBoxClass: 'border-blue-400/25 bg-blue-500/[0.1]',
      creatorCardClass:
        'border-blue-400/24 bg-gradient-to-b from-[#0D1528]/95 to-[#060912]/95',
      avatarGlowCss:
        'radial-gradient(circle, rgba(96,165,250,0.36) 0%, rgba(52,211,153,0.16) 55%, transparent 78%)',
      avatarCircleClass:
        'border-blue-400/55 bg-gradient-to-br from-[#162C54] to-[#081224] shadow-[0_10px_28px_rgba(96,165,250,0.28)]',
      metaIconPrimaryClass: 'text-blue-300',
      metaIconSecondaryClass: 'text-emerald-300',
      activeTabClass:
        'border-blue-400/55 bg-gradient-to-l from-blue-500/32 via-sky-500/22 to-emerald-500/26 shadow-[0_0_22px_rgba(96,165,250,0.26)]',
      videoEmptyClass:
        'border-blue-400/25 bg-gradient-to-b from-[#0C1324] to-[#060912]',
      videoIconBoxClass:
        'border-blue-300/38 bg-blue-500/14 text-blue-200 shadow-[0_0_26px_rgba(96,165,250,0.22)]',
      videoPathBadgeClass: 'border-emerald-400/30 text-blue-200',
      contactCardClass:
        'border-blue-300/[0.13] bg-[#0B1120]/90 hover:border-blue-400/55 hover:bg-blue-500/[0.09] hover:shadow-[0_0_26px_rgba(96,165,250,0.22)]',
      contactIconBoxClass:
        'border-emerald-400/26 bg-[#050811]/80 text-blue-300',
      contactCopyBtnClass:
        'border-blue-300/[0.15] bg-[#050811]/80 text-blue-100/80 hover:border-blue-400/50 hover:bg-blue-500/16 hover:text-blue-100 focus-visible:ring-blue-400/75',
      contactCopiedBtnClass:
        'border-blue-400/60 bg-blue-500/22 text-blue-50 shadow-[0_0_16px_rgba(96,165,250,0.26)]',
      scrollbarClass: 'project-scroll-blueprint',
    },
  },
  {
    id: 'new-horizons',
    slug: 'new-horizons',
    title: 'کاوشگر افق‌های نو',
    subtitle: 'می‌خواهم از نزدیک ببینم آنچه که دیدنی است.',
    category: 'science-research',
    categoryLabel: 'علمی و پژوهشی',
    gradeLevel: 'kindergarten-elementary',
    badgeLabel: 'گرایش نجوم',
    span: '2x2',
    author: 'امیر علی باهوش',
    tags: [
      'کاوشگر افق‌های نو',
      'افق‌های نو',
      'New Horizons',
      'پلوتو',
      'سیاره کوتوله',
      'کمربند کوییپر',
      'آروکات',
      'اولتیما تولی',
      'شارون',
      'نجوم',
      'ناسا',
      'فضا',
      'علمی و پژوهشی',
      'امیر علی باهوش',
      'امیرعلی باهوش',
      'پایه ششم',
    ],
    detailHeading: 'کاوشگر افق‌های نو — سفر ۹٫۵ ساله تا مرزهای منظومه شمسی',
    detailHook: 'می‌خواهم از نزدیک ببینم آنچه که دیدنی است.',
    overviewParagraphs: [
      'این پروژه در قالب یک کتابچه داستانی–علمی با هدف پاسخ به کنجکاوی درباره فضا و ارائه یافته‌های علمی جدید نجومی به زبان ساده تهیه شده است. در این اثر، سفر ۹٫۵ ساله فضاپیمای افق‌های نو (New Horizons) ناسا — که در سال ۲۰۰۶ پرتاب شد و در سال ۲۰۱۵ از نزدیک‌ترین فاصله به پلوتو عبور کرد — روایت می‌شود تا رازهای این سیاره کوتوله و اجرام دوردست منظومه شمسی برای مخاطبان آشکار گردد.',
      'با توجه به اینکه پلوتو در گذشته نهمین سیاره منظومه شمسی شناخته می‌شد، در این پژوهش دلیل تغییر نامگذاری آن به «سیاره کوتوله» توسط اتحادیه بین‌المللی اخترشناسان بررسی شده و ویژگی‌های طبیعی، مدار حرکت، قمرها و موقعیت آن در کمربند کوییپر به‌صورت مرحله‌به‌مرحله معرفی شده است.',
    ],
    highlights: [
      {
        id: 'pluto-surface-orbit',
        title: 'بررسی ساختار سطحی و مدار پلوتو',
        description:
          'معرفی مدار بیضی و شیبدار پلوتو (گردش ۲۴۸ ساله به دور خورشید)، سطح یخی با دمای منفی ۲۳۰ درجه سانتی‌گراد، کوه‌های یخی به ارتفاع ۴ کیلومتر و دشت‌های پهناور ۳ کیلومتر پایین‌تر از سطح اصلی.',
        icon: 'orbit',
      },
      {
        id: 'dwarf-planet-status',
        title: 'تبیین تغییر جایگاه علمی پلوتو',
        description:
          'توضیح علت خروج پلوتو از فهرست سیاره‌ها و قرار گرفتن آن در رده «سیارات کوتوله» به‌دلیل شکل مدار و وجود همسایه‌های نزدیک در اطراف آن.',
        icon: 'planet',
      },
      {
        id: 'pluto-moons',
        title: 'معرفی قمرهای پنج‌گانه پلوتو',
        description:
          'شناخت قمرهای شارون، نیکس (نکسوس)، هیدرا، کربروس و استیکس به ترتیب سال کشف و ارتباط نامگذاری آن‌ها با اسطوره‌های یونانی و رومی.',
        icon: 'moons',
      },
      {
        id: 'kuiper-arrokoth',
        title: 'آشنایی با کمربند کوییپر و سیارک آروکات',
        description:
          'بررسی کمربند کوییپر به‌عنوان منطقه سرد و حلقوی در لبه منظومه شمسی و معرفی سیارک قرمزرنگ آروکات (اولتیما تولی) که آخرین تصویر آن در ۱ ژانویه ۲۰۱۹ توسط کاوشگر ارسال شد.',
        icon: 'telescope',
      },
    ],
    capabilities: [
      'کاوشگر افق‌های نو',
      'پلوتو',
      'سیاره کوتوله',
      'کمربند کوییپر',
      'نجوم',
      'ناسا',
    ],
    creator: {
      fullName: 'امیر علی باهوش',
      monogram: 'ا',
      gradeAndMajor: 'پایه ششم — دبستان علوم پزشکی شیراز',
      festivalSection: 'علمی و پژوهشی (نجوم)',
      role: 'پژوهشگر و نویسنده (با راهنمایی سرکار خانم ارادت)',
      bio: '«من امیر علی هستم؛ دوستدار فضا و هرچه داخل فضا وجود دارد. با یک کاوشگر کوچولو هم می‌توان کارهای بزرگ انجام داد.»',
    },
    contactLinks: [],
    mediaTabs: ['video'],
    theme: {
      id: 'new-horizons-deep-space',
      rimGradient:
        'linear-gradient(90deg, transparent 4%, #6366F1 22%, #A78BFA 50%, #FBBF24 78%, transparent 96%)',
      primaryHex: '#A78BFA',
      secondaryHex: '#FBBF24',
      modalSurfaceClass:
        'border-violet-400/22 bg-[#070815]/97 shadow-[0_32px_95px_rgba(3,4,14,0.9),0_0_56px_rgba(167,139,250,0.16)]',
      modalHeaderClass: 'bg-[#070815]/94',
      badgeClass:
        'border-violet-400/35 bg-violet-500/16 text-violet-200 shadow-[0_0_12px_rgba(167,139,250,0.18)]',
      closeButtonClass:
        'hover:border-violet-400/45 hover:bg-violet-500/14 focus-visible:ring-violet-400/75',
      hookTextClass: 'text-amber-300',
      highlightCardClass:
        'border-indigo-200/[0.09] bg-[#0F1229]/85 hover:border-violet-400/35',
      highlightIconBoxClass: 'border-violet-400/25 bg-violet-500/[0.1]',
      creatorCardClass:
        'border-violet-400/22 bg-gradient-to-b from-[#11142D]/95 to-[#080A18]/95',
      avatarGlowCss:
        'radial-gradient(circle, rgba(167,139,250,0.36) 0%, rgba(251,191,36,0.16) 55%, transparent 78%)',
      avatarCircleClass:
        'border-violet-400/50 bg-gradient-to-br from-[#231B4A] to-[#0D1026] shadow-[0_10px_28px_rgba(167,139,250,0.28)]',
      metaIconPrimaryClass: 'text-violet-300',
      metaIconSecondaryClass: 'text-amber-300',
      activeTabClass:
        'border-violet-400/50 bg-gradient-to-l from-indigo-500/32 via-violet-500/26 to-amber-500/22 shadow-[0_0_22px_rgba(167,139,250,0.28)]',
      videoEmptyClass:
        'border-violet-400/25 bg-gradient-to-b from-[#10132C] to-[#070815]',
      videoIconBoxClass:
        'border-amber-300/35 bg-amber-400/12 text-amber-200 shadow-[0_0_26px_rgba(251,191,36,0.2)]',
      videoPathBadgeClass: 'border-violet-400/25 text-violet-200',
      contactCardClass:
        'border-indigo-200/[0.1] bg-[#0E1128]/90 hover:border-violet-400/50 hover:bg-violet-500/[0.1] hover:shadow-[0_0_26px_rgba(167,139,250,0.22)]',
      contactIconBoxClass: 'border-violet-400/25 bg-[#070815]/75 text-violet-300',
      contactCopyBtnClass:
        'border-indigo-200/[0.12] bg-[#070815]/75 text-slate-300 hover:border-violet-400/45 hover:bg-violet-500/16 hover:text-violet-200 focus-visible:ring-violet-400/75',
      contactCopiedBtnClass:
        'border-violet-400/55 bg-violet-500/22 text-violet-100 shadow-[0_0_16px_rgba(167,139,250,0.24)]',
      scrollbarClass: 'project-scroll-cosmic',
    },
  },
  {
    id: 'yeast-bubble',
    slug: 'yeast-bubble',
    title: 'مخمر کوچک، حباب بزرگ',
    subtitle: 'مخمر؛ موجودی کوچک با قدرتی بزرگ',
    category: 'medical-bio',
    categoryLabel: 'پزشکی و زیست',
    gradeLevel: 'kindergarten-elementary',
    badgeLabel: 'زیست‌فناوری',
    span: '2x2',
    author: 'امیر علی زارع',
    tags: [
      'مخمر کوچک حباب بزرگ',
      'مخمر',
      'حباب',
      'تخمیر',
      'کربن دی اکسید',
      'زیست',
      'زیست فناوری',
      'پزشکی و زیست',
      'آزمایش علمی',
      'امیر علی زارع',
      'امیرعلی زارع',
      'دوم ابتدایی',
    ],
    detailHeading: 'مخمر کوچک، حباب بزرگ — آزمایش زیست‌فناوری و تخمیر',
    detailHook: 'مخمر؛ موجودی کوچک با قدرتی بزرگ',
    overviewParagraphs: [
      'هدف از آزمایش «مخمر کوچک، حباب بزرگ»، آشنایی با یک موجود زنده میکروسکوپی به نام مخمر و شناخت نقش آن در فرایند تخمیر است. در این آزمایش، مقداری مخمر خشک را به ترکیب آب ولرم و شکر اضافه می‌کنیم و چند دقیقه منتظر می‌مانیم.',
      'مخمر از قند به‌عنوان منبع غذایی استفاده می‌کند و در فرایند تخمیر، گاز کربن دی‌اکسید تولید می‌کند. این گاز به شکل حباب و کف ظاهر می‌شود و نشان‌دهنده فعالیت مخمر است. این آزمایش به ما نشان می‌دهد چگونه یک موجود زنده بسیار کوچک می‌تواند با فعالیت خود، تغییرات بزرگی ایجاد کند و باعث پف کردن خمیر نان شود.',
    ],
    highlights: [
      {
        id: 'yeast-organism',
        title: 'قارچ زنده و تک‌سلولی',
        description:
          'مخمر نوعی قارچ زنده و تک‌سلولی است که با چشم دیده نمی‌شود.',
        icon: 'microscope',
      },
      {
        id: 'sugar-nutrition',
        title: 'تغذیه از شکر',
        description: 'شکر غذای مخمر است و به فعالیت آن کمک می‌کند.',
        icon: 'flask',
      },
      {
        id: 'fermentation-co2',
        title: 'تولید گاز کربن دی‌اکسید',
        description:
          'مخمر با انجام فرایند تخمیر، گاز کربن دی‌اکسید تولید می‌کند.',
        icon: 'wind',
      },
      {
        id: 'foam-bubbles',
        title: 'تشکیل حباب و کف',
        description:
          'حباب‌ها و کف ایجادشده نشان‌دهنده فعالیت مخمر و تولید گاز هستند.',
        icon: 'sparkles',
      },
    ],
    capabilities: [
      'زیست‌فناوری',
      'فرایند تخمیر',
      'مخمر تک‌سلولی',
      'گاز کربن دی‌اکسید',
      'آزمایش علمی',
    ],
    creator: {
      fullName: 'امیر علی زارع',
      monogram: 'ا',
      gradeAndMajor: 'دوم ابتدایی',
      festivalSection: 'زیست (زیست‌فناوری)',
      role: 'پژوهشگر',
      bio: '«پژوهشگر کوچک علاقه‌مند به آزمایش‌های زیستی و کشف دنیای موجودات میکروسکوپی.»',
    },
    contactLinks: [
      {
        id: 'website',
        label: 'وب‌سایت',
        subLabel: 'amiraaz.ir',
        href: 'https://amiraaz.ir/',
      },
      {
        id: 'phone',
        label: 'تماس تلفنی',
        subLabel: '09171003255',
        href: 'tel:+989171003255',
        copyValue: '09171003255',
      },
    ],
    mediaTabs: ['video'],
    theme: {
      id: 'yeast-bio-emerald',
      rimGradient:
        'linear-gradient(90deg, transparent 4%, #059669 24%, #10B981 50%, #34D399 76%, transparent 96%)',
      primaryHex: '#34D399',
      secondaryHex: '#10B981',
      modalSurfaceClass:
        'border-emerald-400/22 bg-[#06100D]/97 shadow-[0_32px_95px_rgba(2,12,9,0.9),0_0_52px_rgba(16,185,129,0.15)]',
      modalHeaderClass: 'bg-[#06100D]/94',
      badgeClass:
        'border-emerald-400/35 bg-emerald-500/15 text-emerald-200 shadow-[0_0_12px_rgba(16,185,129,0.16)]',
      closeButtonClass:
        'hover:border-emerald-400/45 hover:bg-emerald-500/14 focus-visible:ring-emerald-400/75',
      hookTextClass: 'text-emerald-300',
      highlightCardClass:
        'border-emerald-200/[0.09] bg-[#0B1A15]/85 hover:border-emerald-400/35',
      highlightIconBoxClass: 'border-emerald-400/25 bg-emerald-500/[0.1]',
      creatorCardClass:
        'border-emerald-400/22 bg-gradient-to-b from-[#0C1D17]/95 to-[#06100D]/95',
      avatarGlowCss:
        'radial-gradient(circle, rgba(52,211,153,0.34) 0%, rgba(16,185,129,0.16) 55%, transparent 78%)',
      avatarCircleClass:
        'border-emerald-400/50 bg-gradient-to-br from-[#0F392B] to-[#071812] shadow-[0_10px_28px_rgba(16,185,129,0.26)]',
      metaIconPrimaryClass: 'text-emerald-300',
      metaIconSecondaryClass: 'text-teal-300',
      activeTabClass:
        'border-emerald-400/50 bg-gradient-to-l from-emerald-500/32 via-teal-500/24 to-emerald-600/30 shadow-[0_0_22px_rgba(16,185,129,0.26)]',
      videoEmptyClass:
        'border-emerald-400/25 bg-gradient-to-b from-[#0B1C16] to-[#06100D]',
      videoIconBoxClass:
        'border-emerald-300/35 bg-emerald-400/12 text-emerald-200 shadow-[0_0_26px_rgba(16,185,129,0.2)]',
      videoPathBadgeClass: 'border-emerald-400/25 text-emerald-200',
      contactCardClass:
        'border-emerald-300/[0.12] bg-[#0A1A14]/90 hover:border-emerald-400/55 hover:bg-emerald-500/[0.1] hover:shadow-[0_0_26px_rgba(16,185,129,0.22)]',
      contactIconBoxClass:
        'border-emerald-400/25 bg-[#05100C]/75 text-emerald-300',
      contactCopyBtnClass:
        'border-emerald-300/[0.14] bg-[#05100C]/75 text-emerald-100/80 hover:border-emerald-400/50 hover:bg-emerald-500/16 hover:text-emerald-100 focus-visible:ring-emerald-400/75',
      contactCopiedBtnClass:
        'border-emerald-400/60 bg-emerald-500/22 text-emerald-100 shadow-[0_0_16px_rgba(16,185,129,0.24)]',
      scrollbarClass: 'project-scroll-emerald',
    },
  },
  {
    id: 'red-cabbage',
    slug: 'red-cabbage',
    title: 'کلم قرمزی، نگهبان رنگی',
    subtitle: 'آنتوسیانین؛ راز زیبایی و هوشمندی گیاهان',
    category: 'medical-bio',
    categoryLabel: 'پزشکی و زیست',
    gradeLevel: 'kindergarten-elementary',
    badgeLabel: 'زیست‌فناوری',
    span: '2x2',
    author: 'امیر محمد زارع',
    tags: [
      'کلم قرمزی نگهبان رنگی',
      'کلم قرمز',
      'آنتوسیانین',
      'اسید و باز',
      'شناساگر طبیعی',
      'زیست',
      'زیست فناوری',
      'پزشکی و زیست',
      'آزمایش علمی',
      'امیر محمد زارع',
      'امیرمحمد زارع',
      'دوم ابتدایی',
    ],
    detailHeading: 'کلم قرمزی، نگهبان رنگی — شناساگر طبیعی اسید و باز',
    detailHook: 'آنتوسیانین؛ راز زیبایی و هوشمندی گیاهان',
    overviewParagraphs: [
      'هدف از این آزمایش، آشنایی با ماده‌ای طبیعی به نام «آنتوسیانین» و شناخت ویژگی جالب آن در تشخیص اسیدها و بازهاست. آنتوسیانین رنگدانه‌ای طبیعی در کلم قرمز است که باعث رنگ بنفش آن می‌شود. برای انجام آزمایش، برگ‌های کلم قرمز را خرد می‌کنیم و با آب گرم مخلوط می‌کنیم تا رنگدانه‌های آن وارد آب شوند.',
      'سپس عصاره بنفش‌رنگ را به چند ماده مانند آب لیمو، سرکه، آب و محلول جوش شیرین اضافه می‌کنیم. با تغییر محیط شیمیایی، رنگ آنتوسیانین نیز تغییر می‌کند؛ در محیط اسیدی به رنگ قرمز یا صورتی و در محیط بازی به رنگ آبی، سبز یا گاهی زرد درمی‌آید. این آزمایش نشان می‌دهد که طبیعت می‌تواند با کمک رنگ‌ها، اطلاعات جالبی درباره مواد اطرافمان در اختیار ما قرار دهد.',
    ],
    highlights: [
      {
        id: 'anthocyanin-pigment',
        title: 'رنگدانه طبیعی کلم قرمز',
        description:
          'آنتوسیانین رنگدانه‌ای طبیعی است که به کلم قرمز رنگ بنفش می‌دهد.',
        icon: 'leaf',
      },
      {
        id: 'natural-indicator',
        title: 'شناساگر طبیعی اسید و باز',
        description:
          'آنتوسیانین یک شناساگر طبیعی برای تشخیص اسیدها و بازهاست.',
        icon: 'droplet',
      },
      {
        id: 'acidic-shift',
        title: 'تغییر رنگ در محیط اسیدی',
        description:
          'در محیط اسیدی، رنگ عصاره کلم قرمز به صورتی یا قرمز تغییر می‌کند.',
        icon: 'flame',
      },
      {
        id: 'alkaline-shift',
        title: 'تغییر رنگ در محیط بازی',
        description:
          'در محیط بازی، رنگ عصاره به آبی، سبز یا گاهی زرد تغییر می‌کند.',
        icon: 'palette',
      },
    ],
    capabilities: [
      'آنتوسیانین',
      'شناساگر طبیعی',
      'تشخیص اسید و باز',
      'زیست‌فناوری',
      'آزمایش علمی',
    ],
    creator: {
      fullName: 'امیر محمد زارع',
      monogram: 'ا',
      gradeAndMajor: 'دوم ابتدایی',
      festivalSection: 'زیست (زیست‌فناوری)',
      role: 'پژوهشگر',
      bio: '«پژوهشگر کوچک علاقه‌مند به دنیای رنگارنگ گیاهان و کشف رازهای شگفت‌انگیز طبیعت.»',
    },
    contactLinks: [
      {
        id: 'website',
        label: 'وب‌سایت',
        subLabel: 'amiraaz.ir',
        href: 'https://amiraaz.ir/',
      },
      {
        id: 'phone',
        label: 'تماس تلفنی',
        subLabel: '09171003255',
        href: 'tel:+989171003255',
        copyValue: '09171003255',
      },
    ],
    mediaTabs: ['video'],
    theme: {
      id: 'anthocyanin-magenta',
      rimGradient:
        'linear-gradient(90deg, transparent 4%, #F43F5E 22%, #D946EF 50%, #14B8A6 78%, transparent 96%)',
      primaryHex: '#F472B6',
      secondaryHex: '#D946EF',
      modalSurfaceClass:
        'border-fuchsia-400/22 bg-[#110713]/97 shadow-[0_32px_95px_rgba(14,4,16,0.9),0_0_54px_rgba(217,70,239,0.16)]',
      modalHeaderClass: 'bg-[#110713]/94',
      badgeClass:
        'border-fuchsia-400/35 bg-fuchsia-500/15 text-fuchsia-200 shadow-[0_0_12px_rgba(217,70,239,0.18)]',
      closeButtonClass:
        'hover:border-pink-400/45 hover:bg-pink-500/14 focus-visible:ring-pink-400/75',
      hookTextClass: 'text-pink-300',
      highlightCardClass:
        'border-fuchsia-200/[0.09] bg-[#1A0D1E]/85 hover:border-pink-400/35',
      highlightIconBoxClass: 'border-fuchsia-400/25 bg-fuchsia-500/[0.1]',
      creatorCardClass:
        'border-fuchsia-400/22 bg-gradient-to-b from-[#1D0E22]/95 to-[#100612]/95',
      avatarGlowCss:
        'radial-gradient(circle, rgba(244,114,182,0.36) 0%, rgba(217,70,239,0.16) 55%, transparent 78%)',
      avatarCircleClass:
        'border-pink-400/50 bg-gradient-to-br from-[#4A123E] to-[#1D0A22] shadow-[0_10px_28px_rgba(244,114,182,0.28)]',
      metaIconPrimaryClass: 'text-pink-300',
      metaIconSecondaryClass: 'text-fuchsia-300',
      activeTabClass:
        'border-pink-400/50 bg-gradient-to-l from-rose-500/32 via-fuchsia-500/26 to-purple-600/28 shadow-[0_0_22px_rgba(244,114,182,0.26)]',
      videoEmptyClass:
        'border-fuchsia-400/25 bg-gradient-to-b from-[#1B0C20] to-[#0E0611]',
      videoIconBoxClass:
        'border-pink-300/35 bg-pink-400/12 text-pink-200 shadow-[0_0_26px_rgba(244,114,182,0.22)]',
      videoPathBadgeClass: 'border-fuchsia-400/25 text-fuchsia-200',
      contactCardClass:
        'border-fuchsia-300/[0.12] bg-[#190B1D]/90 hover:border-pink-400/55 hover:bg-pink-500/[0.1] hover:shadow-[0_0_26px_rgba(244,114,182,0.22)]',
      contactIconBoxClass:
        'border-pink-400/25 bg-[#0D0510]/75 text-pink-300',
      contactCopyBtnClass:
        'border-fuchsia-300/[0.14] bg-[#0D0510]/75 text-pink-100/80 hover:border-pink-400/50 hover:bg-pink-500/16 hover:text-pink-100 focus-visible:ring-pink-400/75',
      contactCopiedBtnClass:
        'border-pink-400/60 bg-pink-500/22 text-pink-100 shadow-[0_0_16px_rgba(244,114,182,0.24)]',
      scrollbarClass: 'project-scroll-magenta',
    },
  },
  {
    id: 'fiery-rocket',
    slug: 'fiery-rocket',
    title: 'راکت آتشین',
    subtitle: 'از قانون نیوتون تا پرواز موشک‌ها',
    category: 'science-research',
    categoryLabel: 'علمی و پژوهشی',
    gradeLevel: 'kindergarten-elementary',
    badgeLabel: 'فیزیک و هوافضا',
    span: '2x2',
    author: 'امیر مهدی زارع',
    tags: [
      'راکت آتشین',
      'راکت',
      'موشک',
      'قانون نیوتون',
      'قانون سوم نیوتون',
      'کنش و واکنش',
      'پیشرانش',
      'فیزیک',
      'هوافضا',
      'علمی و پژوهشی',
      'آزمایش علمی',
      'امیر مهدی زارع',
      'امیرمهدی زارع',
      'اول ابتدایی',
    ],
    detailHeading: 'راکت آتشین — از قانون نیوتون تا پرواز موشک‌ها',
    detailHook: 'کشف راز حرکت موشک‌ها و تجربه عملی قانون سوم نیوتون (کنش و واکنش)',
    overviewParagraphs: [
      'این پروژه با هدف کشف راز حرکت موشک‌ها و بررسی نیروی پیشرانش انجام شده است. در این آزمایش، با استفاده از وسایل ساده، یک مدل کوچک از راکت ساخته شده است تا قانون سوم نیوتون (کنش و واکنش) به‌صورت عملی نشان داده شود.',
      'با خروج گازهای حاصل از احتراق، راکت در جهت مخالف به حرکت درمی‌آید. این پدیده نشان می‌دهد که چگونه انرژی ذخیره‌شده در سوخت می‌تواند به انرژی حرکتی تبدیل شود. در این پروژه، مفاهیم علمی نیرو، حرکت، انرژی و پیشرانش به زبانی ساده و قابل فهم بررسی شده و ارتباط آن‌ها با نحوه عملکرد موشک‌ها و فناوری هوافضا به نمایش درآمده است.',
    ],
    highlights: [
      {
        id: 'newton-third-law',
        title: 'درک قانون سوم نیوتون',
        description: 'مشاهده عملی مفهوم کنش و واکنش.',
        icon: 'arrowUpDown',
      },
      {
        id: 'aerospace-propulsion',
        title: 'آشنایی با فناوری هوافضا',
        description: 'شناخت نیروی پیشرانش و نحوه حرکت موشک‌ها.',
        icon: 'rocket',
      },
      {
        id: 'scientific-modeling',
        title: 'مدل‌سازی علمی',
        description: 'ساخت راکت با ابزارهای ساده و تقویت مهارت‌های مهندسی.',
        icon: 'wrench',
      },
      {
        id: 'scientific-thinking',
        title: 'پرورش تفکر علمی',
        description: 'تقویت مهارت مشاهده، تحلیل و نتیجه‌گیری از آزمایش.',
        icon: 'lightbulb',
      },
    ],
    capabilities: [
      'قانون سوم نیوتون',
      'نیروی پیشرانش',
      'فیزیک و هوافضا',
      'مدل‌سازی مهندسی',
      'آزمایش علمی',
    ],
    creator: {
      fullName: 'امیر مهدی زارع',
      monogram: 'ا',
      gradeAndMajor: 'اول ابتدایی',
      festivalSection: 'فیزیک و علوم هوافضا',
      role: 'پژوهشگر',
      bio: '«پژوهشگر کوچک علاقه‌مند به دنیای فیزیک، پرواز موشک‌ها و کشف قوانین شگفت‌انگیز حرکت.»',
    },
    contactLinks: [
      {
        id: 'website',
        label: 'وب‌سایت',
        subLabel: 'amiraaz.ir',
        href: 'https://amiraaz.ir/',
      },
      {
        id: 'phone',
        label: 'تماس تلفنی',
        subLabel: '09171003255',
        href: 'tel:+989171003255',
        copyValue: '09171003255',
      },
    ],
    mediaTabs: ['video'],
    theme: {
      id: 'rocket-ignition-crimson',
      rimGradient:
        'linear-gradient(90deg, transparent 4%, #DC2626 22%, #FB7185 48%, #FBBF24 76%, transparent 96%)',
      primaryHex: '#F87171',
      secondaryHex: '#FBBF24',
      modalSurfaceClass:
        'border-red-400/22 bg-[#120709]/97 shadow-[0_32px_95px_rgba(16,4,6,0.9),0_0_54px_rgba(239,68,68,0.16)]',
      modalHeaderClass: 'bg-[#120709]/94',
      badgeClass:
        'border-red-400/35 bg-red-500/15 text-red-200 shadow-[0_0_12px_rgba(239,68,68,0.18)]',
      closeButtonClass:
        'hover:border-red-400/45 hover:bg-red-500/14 focus-visible:ring-red-400/75',
      hookTextClass: 'text-amber-300',
      highlightCardClass:
        'border-red-200/[0.09] bg-[#1C0C0F]/85 hover:border-red-400/35',
      highlightIconBoxClass: 'border-red-400/25 bg-red-500/[0.1]',
      creatorCardClass:
        'border-red-400/22 bg-gradient-to-b from-[#1F0D10]/95 to-[#110608]/95',
      avatarGlowCss:
        'radial-gradient(circle, rgba(248,113,113,0.36) 0%, rgba(251,191,36,0.16) 55%, transparent 78%)',
      avatarCircleClass:
        'border-red-400/50 bg-gradient-to-br from-[#4C1219] to-[#1D090C] shadow-[0_10px_28px_rgba(239,68,68,0.28)]',
      metaIconPrimaryClass: 'text-red-300',
      metaIconSecondaryClass: 'text-amber-300',
      activeTabClass:
        'border-red-400/50 bg-gradient-to-l from-red-500/32 via-rose-500/24 to-amber-500/22 shadow-[0_0_22px_rgba(239,68,68,0.26)]',
      videoEmptyClass:
        'border-red-400/25 bg-gradient-to-b from-[#1C0C0F] to-[#0E0507]',
      videoIconBoxClass:
        'border-amber-300/35 bg-red-500/14 text-amber-200 shadow-[0_0_26px_rgba(239,68,68,0.22)]',
      videoPathBadgeClass: 'border-red-400/25 text-red-200',
      contactCardClass:
        'border-red-300/[0.12] bg-[#1B0B0E]/90 hover:border-red-400/55 hover:bg-red-500/[0.1] hover:shadow-[0_0_26px_rgba(239,68,68,0.22)]',
      contactIconBoxClass:
        'border-red-400/25 bg-[#0E0507]/75 text-red-300',
      contactCopyBtnClass:
        'border-red-300/[0.14] bg-[#0E0507]/75 text-red-100/80 hover:border-red-400/50 hover:bg-red-500/16 hover:text-red-100 focus-visible:ring-red-400/75',
      contactCopiedBtnClass:
        'border-red-400/60 bg-red-500/22 text-red-100 shadow-[0_0_16px_rgba(239,68,68,0.24)]',
      scrollbarClass: 'project-scroll-crimson',
    },
  },
  {
    id: 'nuclear-club',
    slug: 'nuclear-club',
    title: 'انجمن علوم و فنون هسته‌ای',
    subtitle: 'فایل گزارش فعالیت‌های انجمن',
    category: 'science-research',
    categoryLabel: 'علمی و پژوهشی',
    gradeLevel: 'secondary',
    badgeLabel: 'علوم هسته‌ای',
    span: '2x2',
    author: 'انجمن علوم و فنون هسته‌ای',
    tags: [
      'انجمن علوم و فنون هسته‌ای',
      'علوم هسته‌ای',
      'فنون هسته‌ای',
      'پادکست اورانیوم',
      'راکتور',
      'نیایش کریمی',
      'فاطمه روشنی قلب',
      'زهرا فرجی',
      'زهرا نیک بنیاد',
      'دبیرستان دخترانه علوم پزشکی',
      'علمی و پژوهشی',
    ],
    detailHeading: 'انجمن علوم و فنون هسته‌ای',
    detailHook: 'فایل PDF گزارش و مستندات انجمن',
    overviewParagraphs: [
      'گزارش فعالیت‌های انجمن علوم و فنون هسته‌ای دبیرستان دخترانه علوم پزشکی (ناحیه دو) در قالب فایل PDF ارائه شده است.',
    ],
    highlights: [
      {
        id: 'club-content',
        title: 'محتوای هفتگی',
        description: 'پوستر، نشریه ماهانه و پادکست اورانیوم.',
        icon: 'fileText',
      },
      {
        id: 'club-contests',
        title: 'مسابقات انجمن',
        description: 'مسابقه طراحی ماکت راکتور و لیگ علمی شو.',
        icon: 'trophy',
      },
      {
        id: 'club-webinars',
        title: 'وبینار آموزشی',
        description: 'اطلاع‌رسانی و برگزاری وبینار فناوری هسته‌ای.',
        icon: 'radio',
      },
      {
        id: 'club-topics',
        title: 'مطالب هسته‌ای',
        description: 'آشنایی ساده با کاربردهای انرژی هسته‌ای.',
        icon: 'atom',
      },
    ],
    capabilities: ['علوم هسته‌ای', 'انجمن علمی', 'فایل PDF'],
    creator: {
      fullName: 'نیایش کریمی و اعضا',
      monogram: 'ن',
      gradeAndMajor: 'دوره دوم متوسطه — دبیرستان دخترانه علوم پزشکی',
      festivalSection: 'علوم و فنون هسته‌ای',
      role: 'اعضای انجمن',
      bio: 'اعضای انجمن: فاطمه روشنی قلب، زهرا فرجی، زهرا نیک بنیاد — سرگروه: نیایش کریمی',
    },
    contactLinks: [
      {
        id: 'website',
        label: 'لینک وبینار',
        subLabel: 'class.ec.sums.ac.ir/gh2-10t1',
        href: 'http://class.ec.sums.ac.ir/gh2-10t1',
      },
      {
        id: 'channel',
        label: 'کانال پادکست',
        subLabel: '@uranium_podcast',
        href: '#uranium-podcast',
        copyValue: '@uranium_podcast',
      },
      {
        id: 'handle',
        label: 'آیدی سرگروه',
        subLabel: '@niya80_k',
        href: '#niya80-k',
        copyValue: '@niya80_k',
      },
    ],
    mediaTabs: ['presentation'],
    theme: {
      id: 'nuclear-atomic-gold',
      rimGradient:
        'linear-gradient(90deg, transparent 4%, #CA8A04 22%, #FACC15 50%, #FDE047 78%, transparent 96%)',
      primaryHex: '#FACC15',
      secondaryHex: '#EAB308',
      modalSurfaceClass:
        'border-yellow-400/22 bg-[#0E0D08]/97 shadow-[0_32px_95px_rgba(12,10,4,0.9),0_0_52px_rgba(234,179,8,0.14)]',
      modalHeaderClass: 'bg-[#0E0D08]/94',
      badgeClass:
        'border-yellow-400/35 bg-yellow-500/14 text-yellow-200 shadow-[0_0_12px_rgba(234,179,8,0.16)]',
      closeButtonClass:
        'hover:border-yellow-400/45 hover:bg-yellow-500/14 focus-visible:ring-yellow-400/75',
      hookTextClass: 'text-yellow-300',
      highlightCardClass:
        'border-yellow-200/[0.09] bg-[#17150C]/85 hover:border-yellow-400/35',
      highlightIconBoxClass: 'border-yellow-400/25 bg-yellow-500/[0.1]',
      creatorCardClass:
        'border-yellow-400/22 bg-gradient-to-b from-[#1A170D]/95 to-[#0D0C07]/95',
      avatarGlowCss:
        'radial-gradient(circle, rgba(250,204,21,0.34) 0%, rgba(234,179,8,0.14) 55%, transparent 78%)',
      avatarCircleClass:
        'border-yellow-400/50 bg-gradient-to-br from-[#3F340B] to-[#171408] shadow-[0_10px_28px_rgba(234,179,8,0.24)]',
      metaIconPrimaryClass: 'text-yellow-300',
      metaIconSecondaryClass: 'text-amber-300',
      activeTabClass:
        'border-yellow-400/50 bg-gradient-to-l from-yellow-500/30 via-amber-500/22 to-yellow-600/28 shadow-[0_0_22px_rgba(234,179,8,0.24)]',
      videoEmptyClass:
        'border-yellow-400/25 bg-gradient-to-b from-[#18160C] to-[#0C0B06]',
      videoIconBoxClass:
        'border-yellow-300/35 bg-yellow-400/12 text-yellow-200 shadow-[0_0_26px_rgba(234,179,8,0.2)]',
      videoPathBadgeClass: 'border-yellow-400/25 text-yellow-200',
      contactCardClass:
        'border-yellow-300/[0.12] bg-[#16140B]/90 hover:border-yellow-400/55 hover:bg-yellow-500/[0.09] hover:shadow-[0_0_26px_rgba(234,179,8,0.2)]',
      contactIconBoxClass:
        'border-yellow-400/25 bg-[#0C0B06]/75 text-yellow-300',
      contactCopyBtnClass:
        'border-yellow-300/[0.14] bg-[#0C0B06]/75 text-yellow-100/80 hover:border-yellow-400/50 hover:bg-yellow-500/16 hover:text-yellow-100 focus-visible:ring-yellow-400/75',
      contactCopiedBtnClass:
        'border-yellow-400/60 bg-yellow-500/22 text-yellow-100 shadow-[0_0_16px_rgba(234,179,8,0.22)]',
      scrollbarClass: 'project-scroll-gold',
    },
  },
  {
    id: 'ideation-governance',
    slug: 'ideation-governance',
    title: 'ایده‌پردازی در مدیریت و حکمرانی',
    subtitle: 'فایل پاورپوینت پژوهش',
    category: 'science-research',
    categoryLabel: 'علمی و پژوهشی',
    gradeLevel: 'secondary',
    badgeLabel: 'علوم انسانی',
    span: '2x2',
    author: 'فاطمه شاه‌علی',
    tags: [
      'ایده‌پردازی در مدیریت و حکمرانی',
      'ایده‌پردازی',
      'مدیریت',
      'حکمرانی',
      'تفکر طراحی',
      'تفکر سیستمی',
      'نوآوری باز',
      'فاطمه شاه‌علی',
      'فاطمه شاه علی',
      'ادبیات و علوم انسانی',
      'علمی و پژوهشی',
      'پاورپوینت',
    ],
    detailHeading: 'ایده‌پردازی در مدیریت و حکمرانی',
    detailHook: 'فایل پاورپوینت ارائه پژوهش',
    overviewParagraphs: [
      'پژوهش کتابخانه‌ای درباره مفهوم ایده‌پردازی در مدیریت و حکمرانی که در قالب یک فایل پاورپوینت ارائه شده است.',
    ],
    highlights: [
      {
        id: 'gov-frameworks',
        title: 'چارچوب‌های نظری',
        description: 'اشاره به تفکر طراحی، تفکر سیستمی و نوآوری باز.',
        icon: 'bookOpen',
      },
      {
        id: 'gov-process',
        title: 'مراحل ایده‌پردازی',
        description: 'فهرست ۷ مرحله از تعریف مسئله تا اجرا.',
        icon: 'listChecks',
      },
      {
        id: 'gov-barriers',
        title: 'عوامل و موانع',
        description: 'بررسی مختصر عوامل مؤثر و موانع سازمانی.',
        icon: 'scale',
      },
      {
        id: 'gov-cases',
        title: 'نمونه‌های جهانی',
        description: 'اشاره به نمونه‌هایی از چند شرکت و کشور.',
        icon: 'landmark',
      },
    ],
    capabilities: ['ایده‌پردازی', 'مدیریت و حکمرانی', 'فایل پاورپوینت'],
    creator: {
      fullName: 'فاطمه شاه‌علی',
      monogram: 'ف',
      gradeAndMajor: 'یازدهم تجربی — دبیرستان دخترانه علوم پزشکی',
      festivalSection: 'ادبیات و علوم انسانی',
      role: 'پژوهشگر',
      bio: 'استاد راهنما: سرکار خانم شبنم حقایق — دبیرستان دخترانه علوم پزشکی (ناحیه دو شیراز)',
    },
    contactLinks: [
      {
        id: 'phone',
        label: 'تلفن استاد راهنما',
        subLabel: '09173874658',
        href: 'tel:+989173874658',
        copyValue: '09173874658',
      },
    ],
    mediaTabs: ['presentation'],
    presentationFormat: 'pptx',
    theme: {
      id: 'ideation-slate-teal',
      rimGradient:
        'linear-gradient(90deg, transparent 4%, #0D9488 24%, #2DD4BF 52%, #94A3B8 78%, transparent 96%)',
      primaryHex: '#2DD4BF',
      secondaryHex: '#94A3B8',
      modalSurfaceClass:
        'border-teal-400/22 bg-[#070F12]/97 shadow-[0_32px_95px_rgba(3,10,14,0.9),0_0_52px_rgba(45,212,191,0.14)]',
      modalHeaderClass: 'bg-[#070F12]/94',
      badgeClass:
        'border-teal-400/35 bg-teal-500/14 text-teal-200 shadow-[0_0_12px_rgba(45,212,191,0.16)]',
      closeButtonClass:
        'hover:border-teal-400/45 hover:bg-teal-500/14 focus-visible:ring-teal-400/75',
      hookTextClass: 'text-teal-300',
      highlightCardClass:
        'border-teal-200/[0.09] bg-[#0B171B]/85 hover:border-teal-400/35',
      highlightIconBoxClass: 'border-teal-400/25 bg-teal-500/[0.1]',
      creatorCardClass:
        'border-teal-400/22 bg-gradient-to-b from-[#0C191E]/95 to-[#060E11]/95',
      avatarGlowCss:
        'radial-gradient(circle, rgba(45,212,191,0.34) 0%, rgba(148,163,184,0.14) 55%, transparent 78%)',
      avatarCircleClass:
        'border-teal-400/50 bg-gradient-to-br from-[#0F363A] to-[#08171B] shadow-[0_10px_28px_rgba(45,212,191,0.24)]',
      metaIconPrimaryClass: 'text-teal-300',
      metaIconSecondaryClass: 'text-slate-300',
      activeTabClass:
        'border-teal-400/50 bg-gradient-to-l from-teal-500/30 via-cyan-600/22 to-slate-500/24 shadow-[0_0_22px_rgba(45,212,191,0.24)]',
      videoEmptyClass:
        'border-teal-400/25 bg-gradient-to-b from-[#0B181C] to-[#060D10]',
      videoIconBoxClass:
        'border-teal-300/35 bg-teal-400/12 text-teal-200 shadow-[0_0_26px_rgba(45,212,191,0.2)]',
      videoPathBadgeClass: 'border-teal-400/25 text-teal-200',
      contactCardClass:
        'border-teal-300/[0.12] bg-[#0A161A]/90 hover:border-teal-400/55 hover:bg-teal-500/[0.09] hover:shadow-[0_0_26px_rgba(45,212,191,0.2)]',
      contactIconBoxClass:
        'border-teal-400/25 bg-[#050C0F]/75 text-teal-300',
      contactCopyBtnClass:
        'border-teal-300/[0.14] bg-[#050C0F]/75 text-teal-100/80 hover:border-teal-400/50 hover:bg-teal-500/16 hover:text-teal-100 focus-visible:ring-teal-400/75',
      contactCopiedBtnClass:
        'border-teal-400/60 bg-teal-500/22 text-teal-100 shadow-[0_0_16px_rgba(45,212,191,0.22)]',
      scrollbarClass: 'project-scroll-teal',
    },
  },
  {
    id: 'science-tech-history',
    slug: 'science-tech-history',
    title: 'تاریخ علم و فناوری نوین',
    subtitle: 'فایل پاورپوینت ارائه',
    category: 'science-research',
    categoryLabel: 'علمی و پژوهشی',
    gradeLevel: 'secondary',
    badgeLabel: 'تاریخ علم',
    span: '2x2',
    author: 'مهتا خوانچه بمهر',
    tags: [
      'تاریخ علم و فناوری نوین',
      'تاریخ علم',
      'فناوری نوین',
      'عصر طلایی اسلام',
      'انقلاب علمی',
      'روش علمی',
      'مهتا خوانچه بمهر',
      'پاورپوینت',
      'علمی و پژوهشی',
    ],
    detailHeading: 'تاریخ علم و فناوری نوین',
    detailHook: 'ارائه ۱۱ اسلایدی در قالب پاورپوینت',
    overviewParagraphs: [
      'ارائه پاورپوینت ۱۱ اسلایدی درباره مرور کلی تاریخ علم و برخی فناوری‌های امروزی.',
    ],
    highlights: [
      {
        id: 'hist-ancient',
        title: 'تمدن‌های کهن',
        description: 'اشاره کوتاه به علم در تمدن‌های قدیم و عصر طلایی اسلام.',
        icon: 'hourglass',
      },
      {
        id: 'hist-revolution',
        title: 'انقلاب علمی',
        description: 'فهرست چند دانشمند و کشفیات قرن‌های ۱۸ تا ۲۰.',
        icon: 'compass',
      },
      {
        id: 'hist-method',
        title: 'روش علمی',
        description: 'ذکر مراحل ساده روش علمی از مشاهده تا نتیجه.',
        icon: 'flask',
      },
      {
        id: 'hist-modern',
        title: 'فناوری‌های امروز',
        description: 'نام بردن از هوش مصنوعی، رباتیک و فناوری‌های جدید.',
        icon: 'cpu',
      },
    ],
    capabilities: ['تاریخ علم', 'فناوری نوین', 'فایل پاورپوینت'],
    creator: {
      fullName: 'مهتا خوانچه بمهر',
      monogram: 'م',
      gradeAndMajor: 'دوره متوسطه',
      festivalSection: 'تاریخ علم و فناوری',
      role: 'پژوهشگر و ارائه‌دهنده',
      bio: 'ارائه فردی در بخش علمی و پژوهشی (تاریخ علم و فناوری‌های نوین)',
    },
    contactLinks: [],
    mediaTabs: ['presentation'],
    presentationFormat: 'pptx',
    theme: {
      id: 'chronicle-copper-bronze',
      rimGradient:
        'linear-gradient(90deg, transparent 4%, #9A5B32 24%, #E2A46B 52%, #F3D1A8 78%, transparent 96%)',
      primaryHex: '#E2A46B',
      secondaryHex: '#C27849',
      modalSurfaceClass:
        'border-amber-200/20 bg-[#100B08]/97 shadow-[0_32px_95px_rgba(14,8,4,0.9),0_0_52px_rgba(226,164,107,0.14)]',
      modalHeaderClass: 'bg-[#100B08]/94',
      badgeClass:
        'border-amber-300/30 bg-amber-500/12 text-amber-100 shadow-[0_0_12px_rgba(226,164,107,0.16)]',
      closeButtonClass:
        'hover:border-amber-300/45 hover:bg-amber-500/12 focus-visible:ring-amber-300/75',
      hookTextClass: 'text-[#E2A46B]',
      highlightCardClass:
        'border-amber-200/[0.09] bg-[#19110C]/85 hover:border-amber-300/35',
      highlightIconBoxClass: 'border-amber-300/25 bg-amber-500/[0.08]',
      creatorCardClass:
        'border-amber-300/20 bg-gradient-to-b from-[#1C130D]/95 to-[#0F0A07]/95',
      avatarGlowCss:
        'radial-gradient(circle, rgba(226,164,107,0.34) 0%, rgba(194,120,73,0.16) 55%, transparent 78%)',
      avatarCircleClass:
        'border-amber-300/45 bg-gradient-to-br from-[#3E2414] to-[#1A100A] shadow-[0_10px_28px_rgba(226,164,107,0.24)]',
      metaIconPrimaryClass: 'text-[#E2A46B]',
      metaIconSecondaryClass: 'text-amber-200',
      activeTabClass:
        'border-amber-300/45 bg-gradient-to-l from-amber-600/28 via-orange-700/20 to-amber-500/24 shadow-[0_0_22px_rgba(226,164,107,0.24)]',
      videoEmptyClass:
        'border-amber-300/22 bg-gradient-to-b from-[#1A120C] to-[#0E0906]',
      videoIconBoxClass:
        'border-amber-200/32 bg-amber-500/12 text-[#F3D1A8] shadow-[0_0_26px_rgba(226,164,107,0.2)]',
      videoPathBadgeClass: 'border-amber-300/25 text-amber-100',
      contactCardClass:
        'border-amber-200/[0.12] bg-[#18100B]/90 hover:border-amber-300/50 hover:bg-amber-500/[0.09] hover:shadow-[0_0_26px_rgba(226,164,107,0.2)]',
      contactIconBoxClass:
        'border-amber-300/25 bg-[#0D0806]/75 text-[#E2A46B]',
      contactCopyBtnClass:
        'border-amber-200/[0.14] bg-[#0D0806]/75 text-amber-100/80 hover:border-amber-300/45 hover:bg-amber-500/14 hover:text-amber-100 focus-visible:ring-amber-300/75',
      contactCopiedBtnClass:
        'border-amber-300/55 bg-amber-500/20 text-amber-100 shadow-[0_0_16px_rgba(226,164,107,0.22)]',
      scrollbarClass: 'project-scroll-bronze',
    },
  },
  {
    id: 'body-supporting-foods',
    slug: 'body-supporting-foods',
    title: 'غذاهای پشتیبان بدن',
    subtitle: 'ویدیوی تولید محتوا',
    category: 'art-design',
    categoryLabel: 'هنر و طراحی',
    gradeLevel: 'secondary',
    badgeLabel: 'تولید محتوا',
    span: '2x2',
    author: 'آرنیکا تشکر',
    tags: [
      'غذاهای پشتیبان بدن',
      'تولید محتوا',
      'دیجیتال مارکتینگ',
      'آزمایشگاه',
      'آرنیکا تشکر',
      'دهم تجربی',
      'پژوهش‌سرای رازی',
      'دبیرستان دخترانه علوم پزشکی',
      'هنر و طراحی',
    ],
    detailHeading: 'غذاهای پشتیبان بدن',
    detailHook: 'اثر ویدیویی در گرایش تولید محتوا',
    overviewParagraphs: [
      'این اثر با عنوان «غذاهای پشتیبان بدن» در بخش دیجیتال مارکتینگ و گرایش تولید محتوا با موضوع تولید محتوا در رابطه با آزمایشگاه تهیه شده است.',
    ],
    highlights: [
      {
        id: 'bf-topic',
        title: 'محوریت اثر',
        description: 'تولید محتوا در رابطه با آزمایشگاه با عنوان غذاهای پشتیبان بدن.',
        icon: 'sprout',
      },
      {
        id: 'bf-format',
        title: 'قالب ارائه',
        description: 'ارائه ویدیویی در بخش دیجیتال مارکتینگ (گرایش تولید محتوا).',
        icon: 'film',
      },
    ],
    capabilities: [
      'غذاهای پشتیبان بدن',
      'تولید محتوا',
      'دیجیتال مارکتینگ',
      'آزمایشگاه',
    ],
    creator: {
      fullName: 'آرنیکا تشکر',
      monogram: 'آ',
      gradeAndMajor: 'دهم تجربی — دبیرستان دخترانه علوم پزشکی',
      festivalSection: 'دیجیتال مارکتینگ',
      role: 'تولیدکننده محتوا (اثر انفرادی)',
      bio: 'استاد راهنما: سرکار خانم شبنم حقایق — پژوهش‌سرای رازی شیراز',
    },
    contactLinks: [],
    mediaTabs: ['video'],
    theme: {
      id: 'botanical-olive-lime',
      rimGradient:
        'linear-gradient(90deg, transparent 4%, #4D7C0F 24%, #A3E635 52%, #D9F99D 78%, transparent 96%)',
      primaryHex: '#A3E635',
      secondaryHex: '#84CC16',
      modalSurfaceClass:
        'border-lime-300/20 bg-[#0A0F06]/97 shadow-[0_32px_95px_rgba(6,12,4,0.9),0_0_52px_rgba(163,230,53,0.14)]',
      modalHeaderClass: 'bg-[#0A0F06]/94',
      badgeClass:
        'border-lime-400/32 bg-lime-500/12 text-lime-200 shadow-[0_0_12px_rgba(163,230,53,0.16)]',
      closeButtonClass:
        'hover:border-lime-400/45 hover:bg-lime-500/12 focus-visible:ring-lime-400/75',
      hookTextClass: 'text-lime-300',
      highlightCardClass:
        'border-lime-200/[0.09] bg-[#121A0C]/85 hover:border-lime-400/35',
      highlightIconBoxClass: 'border-lime-400/25 bg-lime-500/[0.08]',
      creatorCardClass:
        'border-lime-400/20 bg-gradient-to-b from-[#131C0D]/95 to-[#090E06]/95',
      avatarGlowCss:
        'radial-gradient(circle, rgba(163,230,53,0.34) 0%, rgba(132,204,22,0.14) 55%, transparent 78%)',
      avatarCircleClass:
        'border-lime-400/45 bg-gradient-to-br from-[#273E11] to-[#111A0A] shadow-[0_10px_28px_rgba(163,230,53,0.24)]',
      metaIconPrimaryClass: 'text-lime-300',
      metaIconSecondaryClass: 'text-lime-200',
      activeTabClass:
        'border-lime-400/45 bg-gradient-to-l from-lime-600/28 via-lime-500/20 to-emerald-600/22 shadow-[0_0_22px_rgba(163,230,53,0.24)]',
      videoEmptyClass:
        'border-lime-400/22 bg-gradient-to-b from-[#121B0C] to-[#080D05]',
      videoIconBoxClass:
        'border-lime-300/32 bg-lime-500/12 text-lime-200 shadow-[0_0_26px_rgba(163,230,53,0.2)]',
      videoPathBadgeClass: 'border-lime-400/25 text-lime-200',
      contactCardClass:
        'border-lime-200/[0.12] bg-[#11190B]/90 hover:border-lime-400/50 hover:bg-lime-500/[0.09] hover:shadow-[0_0_26px_rgba(163,230,53,0.2)]',
      contactIconBoxClass:
        'border-lime-400/25 bg-[#080C05]/75 text-lime-300',
      contactCopyBtnClass:
        'border-lime-200/[0.14] bg-[#080C05]/75 text-lime-100/80 hover:border-lime-400/45 hover:bg-lime-500/14 hover:text-lime-100 focus-visible:ring-lime-400/75',
      contactCopiedBtnClass:
        'border-lime-400/55 bg-lime-500/20 text-lime-100 shadow-[0_0_16px_rgba(163,230,53,0.22)]',
      scrollbarClass: 'project-scroll-lime',
    },
  },
  {
    id: 'nuclear-reactor-model',
    slug: 'nuclear-reactor-model',
    title: 'شبیه‌سازی راکتور هسته‌ای',
    subtitle: 'تصویر ماکت راکتور',
    category: 'science-research',
    categoryLabel: 'علمی و پژوهشی',
    gradeLevel: 'secondary',
    badgeLabel: 'شبیه‌سازی هسته‌ای',
    span: '2x2',
    author: 'ستایش عباسی و باران فریدونی',
    tags: [
      'شبیه‌سازی راکتور هسته‌ای',
      'راکتور هسته‌ای',
      'شبیه‌سازی هسته‌ای',
      'توربین',
      'ژنراتور',
      'انرژی الکتریکی',
      'ستایش عباسی',
      'باران فریدونی',
      'یازدهم تجربی',
      'علمی و پژوهشی',
    ],
    detailHeading: 'شبیه‌سازی کارکرد راکتور هسته‌ای',
    detailHook: 'نمایش تصویری ماکت ساده راکتور',
    overviewParagraphs: [
      'ماکت ساده‌ای با وسایل در دسترس برای نمایش کلی تولید بخار، حرکت توربین، انتقال به ژنراتور و روشن شدن چراغ LED.',
    ],
    highlights: [
      {
        id: 'nr-materials',
        title: 'ماکت با وسایل ساده',
        description: 'ساخت‌شده با قوطی، چوب بستنی، توربین پلاستیکی، آرمیچر و LED.',
        icon: 'cog',
      },
      {
        id: 'nr-energy',
        title: 'تبدیل انرژی',
        description: 'نمایش ساده چرخش توربین و تبدیل انرژی به برق برای روشن شدن LED.',
        icon: 'zap',
      },
    ],
    capabilities: ['راکتور هسته‌ای', 'شبیه‌سازی هسته‌ای', 'تصویر ماکت'],
    creator: {
      fullName: 'ستایش عباسی و باران فریدونی',
      monogram: 'س',
      gradeAndMajor: 'یازدهم تجربی — دبیرستان دخترانه علوم پزشکی',
      festivalSection: 'شبیه‌سازی هسته‌ای',
      role: 'سرگروه و عضو تیم',
      bio: 'استاد راهنما: سرکار خانم شبنم حقایق — پژوهش‌سرای رازی شیراز',
    },
    contactLinks: [
      {
        id: 'phone',
        label: 'تلفن استاد راهنما',
        subLabel: '09173874658',
        href: 'tel:+989173874658',
        copyValue: '09173874658',
      },
    ],
    mediaTabs: ['gallery'],
    theme: {
      id: 'reactor-cobalt-indigo',
      rimGradient:
        'linear-gradient(90deg, transparent 4%, #4338CA 24%, #818CF8 52%, #C7D2FE 78%, transparent 96%)',
      primaryHex: '#818CF8',
      secondaryHex: '#6366F1',
      modalSurfaceClass:
        'border-indigo-300/22 bg-[#070914]/97 shadow-[0_32px_95px_rgba(4,6,18,0.9),0_0_52px_rgba(129,140,248,0.16)]',
      modalHeaderClass: 'bg-[#070914]/94',
      badgeClass:
        'border-indigo-400/35 bg-indigo-500/14 text-indigo-200 shadow-[0_0_12px_rgba(129,140,248,0.16)]',
      closeButtonClass:
        'hover:border-indigo-400/45 hover:bg-indigo-500/14 focus-visible:ring-indigo-400/75',
      hookTextClass: 'text-indigo-300',
      highlightCardClass:
        'border-indigo-200/[0.09] bg-[#0E1226]/85 hover:border-indigo-400/35',
      highlightIconBoxClass: 'border-indigo-400/25 bg-indigo-500/[0.1]',
      creatorCardClass:
        'border-indigo-400/22 bg-gradient-to-b from-[#0F142B]/95 to-[#070914]/95',
      avatarGlowCss:
        'radial-gradient(circle, rgba(129,140,248,0.36) 0%, rgba(99,102,241,0.16) 55%, transparent 78%)',
      avatarCircleClass:
        'border-indigo-400/50 bg-gradient-to-br from-[#21255C] to-[#0C0F24] shadow-[0_10px_28px_rgba(129,140,248,0.26)]',
      metaIconPrimaryClass: 'text-indigo-300',
      metaIconSecondaryClass: 'text-indigo-200',
      activeTabClass:
        'border-indigo-400/50 bg-gradient-to-l from-indigo-600/30 via-indigo-500/22 to-blue-600/26 shadow-[0_0_22px_rgba(129,140,248,0.26)]',
      videoEmptyClass:
        'border-indigo-400/25 bg-gradient-to-b from-[#0E1228] to-[#060812]',
      videoIconBoxClass:
        'border-indigo-300/35 bg-indigo-500/14 text-indigo-200 shadow-[0_0_26px_rgba(129,140,248,0.22)]',
      videoPathBadgeClass: 'border-indigo-400/25 text-indigo-200',
      contactCardClass:
        'border-indigo-300/[0.12] bg-[#0D1125]/90 hover:border-indigo-400/55 hover:bg-indigo-500/[0.1] hover:shadow-[0_0_26px_rgba(129,140,248,0.22)]',
      contactIconBoxClass:
        'border-indigo-400/25 bg-[#060812]/75 text-indigo-300',
      contactCopyBtnClass:
        'border-indigo-300/[0.14] bg-[#060812]/75 text-indigo-100/80 hover:border-indigo-400/50 hover:bg-indigo-500/16 hover:text-indigo-100 focus-visible:ring-indigo-400/75',
      contactCopiedBtnClass:
        'border-indigo-400/60 bg-indigo-500/22 text-indigo-100 shadow-[0_0_16px_rgba(129,140,248,0.24)]',
      scrollbarClass: 'project-scroll-indigo',
    },
  },
  {
    id: 'secret-of-motion',
    slug: 'secret-of-motion',
    title: 'راز حرکت و سکون',
    subtitle: 'هر جسمی داستانی متفاوت در دنیای فیزیک دارد.',
    category: 'science-research',
    categoryLabel: 'علمی و پژوهشی',
    gradeLevel: 'secondary',
    badgeLabel: 'فیزیک و اینرسی',
    span: '2x2',
    author: 'پارسا مقبول و امیررضا مومن‌زاده',
    tags: [
      'راز حرکت و سکون',
      'لختی',
      'اینرسی',
      'حرکت و سکون',
      'فیزیک',
      'آزمایش',
      'قانون اول نیوتن',
      'اصطکاک',
      'کمربند ایمنی',
      'پارسا مقبول',
      'امیررضا مومن زاده',
      'امیررضا مومن‌زاده',
      'دهم ریاضی',
      'علمی و پژوهشی',
    ],
    detailHeading: 'راز حرکت و سکون — بررسی پدیده لختی و قانون اول نیوتن',
    detailHook: 'هر جسمی داستانی متفاوت در دنیای فیزیک دارد.',
    overviewParagraphs: [
      'پروژه «راز حرکت و سکون» با هدف بررسی مفهوم لختی یا اینرسی و شناخت تأثیر آن بر حرکت و سکون اجسام تهیه شده است. در این پروژه، با زبانی ساده و با استفاده از تصاویر، مثال‌های روزمره و آزمایش‌های علمی، توضیح داده می‌شود که چرا اجسام تمایل دارند وضعیت حرکتی خود را حفظ کنند و برای تغییر حالت سکون یا حرکت آن‌ها به نیروی خارجی نیاز است. آزمایش‌هایی مانند قرار دادن سکه روی کارت و لیوان، بررسی چرخش تخم‌مرغ خام و پخته و حرکت اجسام روی سطوح مختلف، نمونه‌هایی از فعالیت‌های عملی این پروژه هستند.',
      'در ادامه، تأثیر اصطکاک بر حرکت اجسام، تفاوت حرکت روی سطوح صاف و زبر و همچنین کاربرد لختی در زندگی روزمره بررسی می‌شود. از جمله این کاربردها می‌توان به حرکت ناگهانی خودرو، ترمز کردن و اهمیت استفاده از کمربند ایمنی اشاره کرد. در پایان نیز با معرفی قانون اول نیوتن، ارتباط میان لختی و قانون اینرسی مشخص می‌شود تا مخاطبان درک بهتری از یکی از مفاهیم بنیادی فیزیک پیدا کنند و بتوانند نمونه‌های آن را در محیط اطراف خود تشخیص دهند.',
    ],
    highlights: [
      {
        id: 'som-inertia',
        title: 'درک مفهوم لختی (اینرسی)',
        description:
          'آشنایی با مفهوم اینرسی در دنیای فیزیک و پیوند آن با زندگی روزمره.',
        icon: 'scale',
      },
      {
        id: 'som-experiments',
        title: 'یادگیری از طریق آزمایش‌های عملی',
        description:
          'مشاهده و تجربه مستقیم پدیده لختی با استفاده از آزمایش‌های ساده و جذاب علمی.',
        icon: 'flask',
      },
      {
        id: 'som-daily-life',
        title: 'ارتباط علم با زندگی روزمره',
        description:
          'شناسایی کاربرد لختی در پدیده‌هایی مانند حرکت خودرو، ترمز کردن و استفاده از کمربند ایمنی.',
        icon: 'car',
      },
      {
        id: 'som-scientific-thinking',
        title: 'تقویت تفکر علمی و مهارت مشاهده',
        description:
          'افزایش توانایی دانش‌آموزان در طرح پرسش، پیش‌بینی نتایج، انجام آزمایش و تحلیل پدیده‌های فیزیکی.',
        icon: 'lightbulb',
      },
    ],
    capabilities: [
      'لختی',
      'اینرسی',
      'حرکت و سکون',
      'فیزیک',
      'آزمایش',
      'قانون اول نیوتن',
    ],
    creator: {
      fullName: 'پارسا مقبول و امیررضا مومن‌زاده',
      monogram: 'پ',
      gradeAndMajor: 'دهم ریاضی یک',
      festivalSection: 'علمی و پژوهشی',
      role: 'پژوهشگران و ارائه‌دهندگان',
      bio: '',
    },
    contactLinks: [],
    mediaTabs: ['gallery'],
    staticGalleryImages: ['/assets/aistudio/p3_b1545bf0.png'],
    theme: {
      id: 'inertia-kinetic-amber',
      rimGradient:
        'linear-gradient(90deg, transparent 4%, #38BDF8 24%, #FBBF24 52%, #F59E0B 78%, transparent 96%)',
      primaryHex: '#FBBF24',
      secondaryHex: '#38BDF8',
      modalSurfaceClass:
        'border-amber-300/22 bg-[#070B12]/97 shadow-[0_32px_95px_rgba(3,7,14,0.92),0_0_54px_rgba(251,191,36,0.14),0_0_32px_rgba(56,189,248,0.12)]',
      modalHeaderClass: 'bg-[#070B12]/94',
      badgeClass:
        'border-amber-300/35 bg-amber-400/14 text-amber-100 shadow-[0_0_12px_rgba(251,191,36,0.16)]',
      closeButtonClass:
        'hover:border-amber-300/50 hover:bg-amber-400/14 focus-visible:ring-amber-300/75',
      hookTextClass: 'text-amber-300',
      highlightCardClass:
        'border-amber-200/[0.1] bg-[#0E1521]/86 hover:border-sky-300/40',
      highlightIconBoxClass: 'border-amber-300/25 bg-amber-400/[0.09]',
      creatorCardClass:
        'border-amber-300/22 bg-gradient-to-b from-[#0F1725]/95 to-[#070B12]/95',
      avatarGlowCss:
        'radial-gradient(circle, rgba(251,191,36,0.34) 0%, rgba(56,189,248,0.18) 55%, transparent 78%)',
      avatarCircleClass:
        'border-amber-300/50 bg-gradient-to-br from-[#3D2E0D] to-[#0C1D30] shadow-[0_10px_28px_rgba(251,191,36,0.24)]',
      metaIconPrimaryClass: 'text-amber-300',
      metaIconSecondaryClass: 'text-sky-300',
      activeTabClass:
        'border-amber-300/52 bg-gradient-to-l from-amber-500/28 via-amber-400/20 to-sky-500/26 shadow-[0_0_22px_rgba(251,191,36,0.24)]',
      videoEmptyClass:
        'border-amber-300/24 bg-gradient-to-b from-[#0E1623] to-[#060A10]',
      videoIconBoxClass:
        'border-amber-300/35 bg-amber-400/14 text-amber-200 shadow-[0_0_26px_rgba(251,191,36,0.22)]',
      videoPathBadgeClass: 'border-sky-300/30 text-amber-200',
      contactCardClass:
        'border-amber-200/[0.12] bg-[#0D1420]/90 hover:border-amber-300/52 hover:bg-amber-400/[0.09] hover:shadow-[0_0_26px_rgba(251,191,36,0.2)]',
      contactIconBoxClass:
        'border-sky-300/25 bg-[#060A10]/80 text-amber-300',
      contactCopyBtnClass:
        'border-amber-200/[0.14] bg-[#060A10]/80 text-amber-100/80 hover:border-amber-300/48 hover:bg-amber-400/16 hover:text-amber-100 focus-visible:ring-amber-300/75',
      contactCopiedBtnClass:
        'border-amber-300/60 bg-amber-400/22 text-amber-50 shadow-[0_0_16px_rgba(251,191,36,0.24)]',
      scrollbarClass: 'project-scroll-kinetic',
    },
  },
  {
    id: 'microbial-resistance',
    slug: 'microbial-resistance',
    title: 'علوم آزمایشگاهی و مقاومت میکروبی',
    subtitle: 'شناخت مقاومت میکروبی، گامی برای استفاده آگاهانه از داروهای ضدمیکروبی',
    category: 'medical-bio',
    categoryLabel: 'پزشکی و زیست',
    gradeLevel: 'secondary',
    badgeLabel: 'انیمیشن آزمایشگاهی',
    span: '2x2',
    author: 'آریا اسلامی‌نسب و آراد اسلامی‌نسب',
    tags: [
      'علوم آزمایشگاهی و مقاومت میکروبی',
      'مقاومت میکروبی',
      'مصرف آگاهانه دارو',
      'علوم آزمایشگاهی',
      'آنتی‌بیوتیک',
      'انیمیشن',
      'انیمیشن آموزشی',
      'پریمیر',
      'آریا اسلامی نسب',
      'آریا اسلامی‌نسب',
      'آراد اسلامی نسب',
      'آراد اسلامی‌نسب',
      'یازدهم ریاضی',
      'پزشکی و زیست',
    ],
    detailHeading: 'علوم آزمایشگاهی و مقاومت میکروبی',
    detailHook:
      'شناخت مقاومت میکروبی، گامی برای استفاده آگاهانه از داروهای ضد میکروبی',
    overviewParagraphs: [
      'این پروژه با هدف آشنایی دانش‌آموزان با مفهوم مقاومت میکروبی و اهمیت مصرف صحیح و آگاهانه داروهای ضد میکروبی تهیه شده است. پیامدهای مصرف خودسرانه آنتی‌بیوتیک‌ها برای علائم ویروسی مثل آنفولانزا، نه‌تنها کمکی نمی‌کند، بلکه باعث مقاوم شدن میکروب‌ها شده و بعداً درمان عفونت‌های واقعی سخت‌تر و پرهزینه‌تر می‌شود.',
      'این انیمیشن با بهره‌گیری از محتوای علمی و شیوه ارائه خلاقانه به‌صورت انیمیشن، تلاش می‌کند آگاهی مخاطبان را افزایش دهد و آن‌ها را به مصرف مسئولانه داروهای ضد میکروبی و رعایت توصیه‌های پزشک تشویق کند.',
    ],
    highlights: [
      {
        id: 'mr-simple-science',
        title: 'ارائه محتوای علمی و آموزشی به زبان ساده',
        description:
          'انتقال مفاهیم مقاومت میکروبی، پیامدهای مصرف خودسرانه آنتی‌بیوتیک‌ها و اهمیت مصرف صحیح داروهای ضدمیکروبی با زبانی قابل فهم و متناسب با مخاطبان دانش‌آموز.',
        icon: 'microscope',
      },
      {
        id: 'mr-creative-animation',
        title: 'خلاقیت و نوآوری در تولید محتوای دیجیتال',
        description:
          'طراحی و تولید انیمیشن آموزشی با بهره‌گیری از تصویرسازی، تدوین و صداگذاری با مشارکت گروهی دانش‌آموزان، با هدف افزایش جذابیت و اثربخشی آموزش.',
        icon: 'clapperboard',
      },
      {
        id: 'mr-viral-vs-bacterial',
        title: 'هشدار درباره مصرف خودسرانه در بیماری‌های ویروسی',
        description:
          'تبیین این واقعیت علمی که مصرف آنتی‌بیوتیک برای علائم ویروسی مانند آنفولانزا مؤثر نیست و به مقاوم شدن میکروب‌ها دامن می‌زند.',
        icon: 'pill',
      },
      {
        id: 'mr-responsible-use',
        title: 'ترویج مصرف مسئولانه و رعایت توصیه پزشک',
        description:
          'تشویق مخاطبان به استفاده آگاهانه از داروهای ضدمیکروبی تا درمان عفونت‌های واقعی در آینده سخت‌تر و پرهزینه‌تر نشود.',
        icon: 'shield',
      },
    ],
    capabilities: [
      'مقاومت میکروبی',
      'مصرف آگاهانه دارو',
      'علوم آزمایشگاهی',
      'آنتی‌بیوتیک',
      'انیمیشن آموزشی',
    ],
    creator: {
      fullName: 'آریا اسلامی‌نسب و آراد اسلامی‌نسب',
      monogram: 'آ',
      gradeAndMajor: 'یازدهم رشته ریاضی',
      festivalSection: 'علوم آزمایشگاهی — انیمیشن',
      role: 'تهیه، تدوین و صداگذاری انیمیشن (پریمیر)',
      bio: '«آراد و آریا، دانش‌آموزان پایه یازدهم، با علاقه به یادگیری و تولید محتوای آموزشی، این انیمیشن را با مشارکت گروهی در تدوین و صداگذاری تهیه کرده‌اند.»',
    },
    contactLinks: [],
    mediaTabs: ['video'],
    theme: {
      id: 'microbial-coral-mint',
      rimGradient:
        'linear-gradient(90deg, transparent 4%, #2DD4BF 24%, #FB7185 52%, #FDA4AF 78%, transparent 96%)',
      primaryHex: '#FB7185',
      secondaryHex: '#2DD4BF',
      modalSurfaceClass:
        'border-rose-400/22 bg-[#060F13]/97 shadow-[0_32px_95px_rgba(3,10,14,0.92),0_0_54px_rgba(251,113,133,0.16),0_0_32px_rgba(45,212,191,0.12)]',
      modalHeaderClass: 'bg-[#060F13]/94',
      badgeClass:
        'border-rose-400/35 bg-rose-500/14 text-rose-100 shadow-[0_0_12px_rgba(251,113,133,0.18)]',
      closeButtonClass:
        'hover:border-rose-400/50 hover:bg-rose-500/14 focus-visible:ring-rose-400/75',
      hookTextClass: 'text-rose-300',
      highlightCardClass:
        'border-rose-300/[0.1] bg-[#0B171C]/86 hover:border-teal-300/42',
      highlightIconBoxClass: 'border-rose-400/25 bg-rose-500/[0.09]',
      creatorCardClass:
        'border-rose-400/22 bg-gradient-to-b from-[#0C191F]/95 to-[#060F13]/95',
      avatarGlowCss:
        'radial-gradient(circle, rgba(251,113,133,0.34) 0%, rgba(45,212,191,0.18) 55%, transparent 78%)',
      avatarCircleClass:
        'border-rose-400/50 bg-gradient-to-br from-[#471625] to-[#0B2D2E] shadow-[0_10px_28px_rgba(251,113,133,0.26)]',
      metaIconPrimaryClass: 'text-rose-300',
      metaIconSecondaryClass: 'text-teal-300',
      activeTabClass:
        'border-rose-400/52 bg-gradient-to-l from-rose-500/28 via-rose-400/20 to-teal-500/26 shadow-[0_0_22px_rgba(251,113,133,0.24)]',
      videoEmptyClass:
        'border-rose-400/24 bg-gradient-to-b from-[#0B181E] to-[#050C10]',
      videoIconBoxClass:
        'border-rose-400/35 bg-rose-500/14 text-rose-200 shadow-[0_0_26px_rgba(251,113,133,0.22)]',
      videoPathBadgeClass: 'border-teal-300/30 text-rose-200',
      contactCardClass:
        'border-rose-300/[0.12] bg-[#0A161B]/90 hover:border-rose-400/52 hover:bg-rose-500/[0.09] hover:shadow-[0_0_26px_rgba(251,113,133,0.2)]',
      contactIconBoxClass:
        'border-teal-300/25 bg-[#050C10]/80 text-rose-300',
      contactCopyBtnClass:
        'border-rose-300/[0.14] bg-[#050C10]/80 text-rose-100/80 hover:border-rose-400/48 hover:bg-rose-500/16 hover:text-rose-100 focus-visible:ring-rose-400/75',
      contactCopiedBtnClass:
        'border-rose-400/60 bg-rose-500/22 text-rose-50 shadow-[0_0_16px_rgba(251,113,133,0.24)]',
      scrollbarClass: 'project-scroll-biolab',
    },
  },
  {
    id: 'ear-anatomy',
    slug: 'ear-anatomy',
    title: 'آناتومی گوش',
    subtitle: 'آشنایی با ساختار و بخش‌های گوش انسان؛ از گوش خارجی تا گوش داخلی',
    category: 'science-research',
    categoryLabel: 'علمی و پژوهشی',
    gradeLevel: 'kindergarten-elementary',
    badgeLabel: 'آناتومی و شنوایی',
    span: '2x2',
    author: 'ماهان معماری و رهام معماری',
    tags: [
      'آناتومی گوش',
      'گوش انسان',
      'گوش خارجی',
      'گوش میانی',
      'گوش داخلی',
      'مسیر انتقال صدا',
      'شنوایی',
      'فرآیند شنیدن صدا',
      'ماهان معماری',
      'رهام معماری',
      'پایه پنجم',
      'پایه چهارم',
      'علمی و پژوهشی',
    ],
    detailHeading: 'آناتومی گوش — آشنایی با ساختار و عملکرد شنوایی انسان',
    detailHook:
      'در این پروژه قصد داریم با آناتومی گوش انسان و بخش‌های مختلف آن، از گوش خارجی تا گوش داخلی، آشنا شویم.',
    overviewParagraphs: [
      'معرفی آناتومی گوش انسان و آشنایی با بخش‌های مختلف آن شامل گوش خارجی، گوش میانی و گوش داخلی است. در این پروژه ساختار هر بخش، اجزای تشکیل‌دهنده و نحوه عملکرد آن‌ها در فرآیند شنیدن صدا بررسی می‌شود تا مخاطب با مسیر انتقال صدا از محیط به مغز و نقش هر قسمت از گوش آشنا شود.',
    ],
    highlights: [
      {
        id: 'ea-educational',
        title: 'آموزشی',
        description: 'معرفی ساختار و آناتومی گوش انسان.',
        icon: 'ear',
      },
      {
        id: 'ea-sections',
        title: 'بخش‌بندی',
        description: 'بررسی گوش خارجی، گوش میانی و گوش داخلی.',
        icon: 'layers',
      },
      {
        id: 'ea-function',
        title: 'تشریح عملکرد',
        description: 'توضیح وظیفه هر قسمت در فرآیند شنوایی.',
        icon: 'audio',
      },
      {
        id: 'ea-signal',
        title: 'انتقال اطلاعات',
        description: 'نمایش مسیر حرکت صدا از محیط تا مغز به زبان ساده.',
        icon: 'waves',
      },
    ],
    capabilities: [
      'آناتومی گوش',
      'گوش خارجی',
      'گوش میانی',
      'گوش داخلی',
      'مسیر انتقال صدا',
      'شنوایی',
    ],
    creator: {
      fullName: 'ماهان معماری و رهام معماری',
      monogram: 'م',
      gradeAndMajor: 'پایه پنجم و پایه چهارم',
      festivalSection: 'علمی و پژوهشی',
      role: 'پژوهشگران و ارائه‌دهندگان',
      bio: '',
    },
    contactLinks: [],
    mediaTabs: ['video'],
    theme: {
      id: 'ear-acoustic-violet',
      rimGradient:
        'linear-gradient(90deg, transparent 4%, #C084FC 24%, #FB923C 52%, #FDBA74 78%, transparent 96%)',
      primaryHex: '#FB923C',
      secondaryHex: '#C084FC',
      modalSurfaceClass:
        'border-orange-300/22 bg-[#0D0713]/97 shadow-[0_32px_95px_rgba(7,3,12,0.92),0_0_54px_rgba(251,146,60,0.15),0_0_32px_rgba(192,132,252,0.12)]',
      modalHeaderClass: 'bg-[#0D0713]/94',
      badgeClass:
        'border-orange-300/35 bg-orange-400/14 text-orange-100 shadow-[0_0_12px_rgba(251,146,60,0.18)]',
      closeButtonClass:
        'hover:border-orange-300/50 hover:bg-orange-400/14 focus-visible:ring-orange-300/75',
      hookTextClass: 'text-orange-300',
      highlightCardClass:
        'border-orange-200/[0.1] bg-[#160D20]/86 hover:border-purple-300/42',
      highlightIconBoxClass: 'border-orange-300/25 bg-orange-400/[0.09]',
      creatorCardClass:
        'border-orange-300/22 bg-gradient-to-b from-[#170E22]/95 to-[#0D0713]/95',
      avatarGlowCss:
        'radial-gradient(circle, rgba(251,146,60,0.34) 0%, rgba(192,132,252,0.18) 55%, transparent 78%)',
      avatarCircleClass:
        'border-orange-300/50 bg-gradient-to-br from-[#4A2212] to-[#26113D] shadow-[0_10px_28px_rgba(251,146,60,0.26)]',
      metaIconPrimaryClass: 'text-orange-300',
      metaIconSecondaryClass: 'text-purple-300',
      activeTabClass:
        'border-orange-300/52 bg-gradient-to-l from-orange-500/28 via-orange-400/20 to-purple-500/26 shadow-[0_0_22px_rgba(251,146,60,0.24)]',
      videoEmptyClass:
        'border-orange-300/24 bg-gradient-to-b from-[#160D21] to-[#0B0610]',
      videoIconBoxClass:
        'border-orange-300/35 bg-orange-400/14 text-orange-200 shadow-[0_0_26px_rgba(251,146,60,0.22)]',
      videoPathBadgeClass: 'border-purple-300/30 text-orange-200',
      contactCardClass:
        'border-orange-200/[0.12] bg-[#140C1D]/90 hover:border-orange-300/52 hover:bg-orange-400/[0.09] hover:shadow-[0_0_26px_rgba(251,146,60,0.2)]',
      contactIconBoxClass:
        'border-purple-300/25 bg-[#0B0610]/80 text-orange-300',
      contactCopyBtnClass:
        'border-orange-200/[0.14] bg-[#0B0610]/80 text-orange-100/80 hover:border-orange-300/48 hover:bg-orange-400/16 hover:text-orange-100 focus-visible:ring-orange-300/75',
      contactCopiedBtnClass:
        'border-orange-300/60 bg-orange-400/22 text-orange-50 shadow-[0_0_16px_rgba(251,146,60,0.24)]',
      scrollbarClass: 'project-scroll-acoustic',
    },
  },
  {
    id: 'plant-doctor',
    slug: 'plant-doctor',
    title: 'پزشک گیاه',
    subtitle: 'یک ربات، هزاران انسان سالم‌تر در آینده',
    category: 'engineering',
    categoryLabel: 'فنی و مهندسی',
    gradeLevel: 'secondary',
    badgeLabel: 'دست‌سازه هوشمند',
    span: '2x2',
    author: 'میکاییل کاوه',
    tags: [
      'پزشک گیاه',
      'پزشک گلخانه',
      'ربات کشاورزی',
      'دست‌سازه',
      'دست سازه',
      'پایش سلامت گیاهان',
      'تشخیص بیماری گیاهان',
      'آفات',
      'سم‌پاشی یکنواخت',
      'کنترل با تلفن همراه',
      'میکاییل کاوه',
      'یازدهم ریاضی',
      'فنی و مهندسی',
    ],
    detailHeading: 'پزشک گیاه — سامانه هوشمند پایش سلامت و سم‌پاشی گلخانه',
    detailHook: 'یک ربات، هزاران انسان سالم‌تر در آینده',
    overviewParagraphs: [
      'پزشک گلخانه یک سامانه هوشمند برای مدیریت و پایش سلامت گیاهان است. این دستگاه با استفاده از دوربین و تصویربرداری از گیاهان، بیماری‌ها، آفات و وضعیت سلامت آن‌ها را شناسایی کرده و نتایج را به گلخانه‌دار اطلاع می‌دهد. همچنین قابلیت سم‌پاشی یکنواخت از مرحله نهال تا زمان برداشت محصول را در گلخانه‌ها و زمین‌های کشاورزی دارد. این سامانه علاوه بر عملکرد خودکار، امکان حرکت و کنترل دستی را نیز فراهم می‌کند و از طریق تلفن همراه قابل هدایت و مدیریت است. هدف این طرح افزایش بهره‌وری، کاهش مصرف سموم و کمک به حفظ سلامت محصولات کشاورزی است.',
    ],
    highlights: [
      {
        id: 'pd-vision-diagnosis',
        title: 'پایش هوشمند و تشخیص سریع بیماری‌ها',
        description:
          'تصویربرداری از گیاهان با دوربین برای شناسایی سریع بیماری‌ها و آفات و اطلاع‌رسانی به گلخانه‌دار پیش از گسترش بیماری.',
        icon: 'scanEye',
      },
      {
        id: 'pd-uniform-spray',
        title: 'سم‌پاشی یکنواخت از نهال تا برداشت',
        description:
          'قابلیت سم‌پاشی دقیق و یکنواخت در گلخانه‌ها و زمین‌های کشاورزی از مرحله نهال تا زمان برداشت محصول.',
        icon: 'droplet',
      },
      {
        id: 'pd-auto-mobile',
        title: 'عملکرد خودکار و کنترل با تلفن همراه',
        description:
          'پشتیبانی از حرکت و عملکرد خودکار در کنار امکان حرکت و کنترل دستی از طریق تلفن همراه.',
        icon: 'smartphone',
      },
      {
        id: 'pd-less-pesticides',
        title: 'افزایش بهره‌وری و کاهش مصرف سموم',
        description:
          'بهینه‌سازی مصرف سموم کشاورزی و کمک به حفظ سلامت محصولات و تغذیه سالم‌تر.',
        icon: 'sprout',
      },
    ],
    capabilities: [
      'ربات دست‌سازه',
      'پزشک گلخانه',
      'پایش سلامت گیاه',
      'تشخیص آفات',
      'سم‌پاشی یکنواخت',
      'کنترل با موبایل',
    ],
    creator: {
      fullName: 'میکاییل کاوه',
      monogram: 'م',
      gradeAndMajor: 'یازدهم ریاضی',
      festivalSection: 'دست‌سازه',
      role: 'طراح و سازنده (اثر انفرادی)',
      bio: '',
    },
    contactLinks: [],
    mediaTabs: ['video'],
    theme: {
      id: 'plant-doctor-agritech',
      rimGradient:
        'linear-gradient(90deg, transparent 4%, #22D3EE 24%, #4ADE80 52%, #A7F3D0 78%, transparent 96%)',
      primaryHex: '#4ADE80',
      secondaryHex: '#22D3EE',
      modalSurfaceClass:
        'border-emerald-400/22 bg-[#04100C]/97 shadow-[0_32px_95px_rgba(2,10,7,0.92),0_0_54px_rgba(74,222,128,0.16),0_0_32px_rgba(34,211,238,0.12)]',
      modalHeaderClass: 'bg-[#04100C]/94',
      badgeClass:
        'border-emerald-400/35 bg-emerald-500/14 text-emerald-100 shadow-[0_0_12px_rgba(74,222,128,0.18)]',
      closeButtonClass:
        'hover:border-emerald-400/50 hover:bg-emerald-500/14 focus-visible:ring-emerald-400/75',
      hookTextClass: 'text-emerald-300',
      highlightCardClass:
        'border-emerald-300/[0.1] bg-[#081A14]/86 hover:border-cyan-300/42',
      highlightIconBoxClass: 'border-emerald-400/25 bg-emerald-500/[0.09]',
      creatorCardClass:
        'border-emerald-400/22 bg-gradient-to-b from-[#091D16]/95 to-[#04100C]/95',
      avatarGlowCss:
        'radial-gradient(circle, rgba(74,222,128,0.34) 0%, rgba(34,211,238,0.18) 55%, transparent 78%)',
      avatarCircleClass:
        'border-emerald-400/50 bg-gradient-to-br from-[#0F3F2B] to-[#082B36] shadow-[0_10px_28px_rgba(74,222,128,0.26)]',
      metaIconPrimaryClass: 'text-emerald-300',
      metaIconSecondaryClass: 'text-cyan-300',
      activeTabClass:
        'border-emerald-400/52 bg-gradient-to-l from-emerald-500/28 via-emerald-400/20 to-cyan-500/26 shadow-[0_0_22px_rgba(74,222,128,0.24)]',
      videoEmptyClass:
        'border-emerald-400/24 bg-gradient-to-b from-[#081B14] to-[#030C09]',
      videoIconBoxClass:
        'border-emerald-400/35 bg-emerald-500/14 text-emerald-200 shadow-[0_0_26px_rgba(74,222,128,0.22)]',
      videoPathBadgeClass: 'border-cyan-300/30 text-emerald-200',
      contactCardClass:
        'border-emerald-300/[0.12] bg-[#071812]/90 hover:border-emerald-400/52 hover:bg-emerald-500/[0.09] hover:shadow-[0_0_26px_rgba(74,222,128,0.2)]',
      contactIconBoxClass:
        'border-cyan-300/25 bg-[#030C09]/80 text-emerald-300',
      contactCopyBtnClass:
        'border-emerald-300/[0.14] bg-[#030C09]/80 text-emerald-100/80 hover:border-emerald-400/48 hover:bg-emerald-500/16 hover:text-emerald-100 focus-visible:ring-emerald-400/75',
      contactCopiedBtnClass:
        'border-emerald-400/60 bg-emerald-500/22 text-emerald-50 shadow-[0_0_16px_rgba(74,222,128,0.24)]',
      scrollbarClass: 'project-scroll-agritech',
    },
  },
  {
    id: 'liquid-density',
    slug: 'liquid-density',
    title: 'بررسی و محاسبه چگالی مایعات',
    subtitle: 'از اندازه‌گیری تا کشف؛ بررسی علمی رفتار مایعات',
    category: 'science-research',
    categoryLabel: 'علمی و پژوهشی',
    gradeLevel: 'secondary',
    badgeLabel: 'آزمایش فیزیک',
    span: '2x2',
    author: 'محمد مرادی حنیفقانی',
    tags: [
      'بررسی و محاسبه چگالی مایعات',
      'چگالی مایعات',
      'چگالی',
      'آب و روغن',
      'روغن روی سطح آب',
      'جرم و حجم',
      'روابط فیزیکی',
      'رفتار مایعات',
      'آزمایش فیزیک',
      'فیزیک',
      'محمد مرادی حنیفقانی',
      'دهم ریاضی‌فیزیک',
      'دهم ریاضی فیزیک',
      'علمی و پژوهشی',
    ],
    detailHeading: 'بررسی و محاسبه چگالی مایعات با استفاده از روابط فیزیکی',
    detailHook: 'از اندازه‌گیری تا کشف؛ بررسی علمی رفتار مایعات',
    overviewParagraphs: [
      'در این پروژه، چگالی دو مایع آب و روغن با اندازه‌گیری جرم و حجم و استفاده از رابطه فیزیکی چگالی محاسبه شده است. هدف آزمایش، شناخت رابطه میان جرم، حجم و چگالی و بررسی تأثیر تفاوت چگالی بر رفتار مایعات است.',
      'با مقایسه چگالی آب و روغن، علت قرار گرفتن روغن روی سطح آب از نظر فیزیکی بررسی شده است. این پروژه نشان می‌دهد چگونه می‌توان با اندازه‌گیری‌های ساده و روابط علمی، پدیده‌های روزمره را توضیح داد.',
    ],
    highlights: [
      {
        id: 'ld-mass-volume',
        title: 'اندازه‌گیری جرم و حجم مایعات',
        description:
          'سنجش دقیق جرم و حجم دو مایع آب و روغن به‌عنوان پایه علمی انجام آزمایش و ثبت داده‌های دقیق.',
        icon: 'scale',
      },
      {
        id: 'ld-density-calc',
        title: 'محاسبه چگالی آب و روغن',
        description:
          'به‌کارگیری رابطه فیزیکی چگالی (ρ = m / V) برای محاسبه چگالی هر یک از دو مایع بر اساس داده‌های اندازه‌گیری‌شده.',
        icon: 'flask',
      },
      {
        id: 'ld-compare-liquids',
        title: 'مقایسه چگالی دو مایع',
        description:
          'مقایسه علمی مقدار چگالی آب و روغن برای درک تفاوت میان چگالی مایعات و تأثیر آن بر رفتار فیزیکی آن‌ها.',
        icon: 'arrowUpDown',
      },
      {
        id: 'ld-oil-on-water',
        title: 'بررسی رفتار روغن روی سطح آب',
        description:
          'تحلیل و تبیین علت قرار گرفتن روغن روی سطح آب با توجه به تفاوت چگالی دو مایع و پیوند علم با پدیده‌های روزمره.',
        icon: 'droplet',
      },
    ],
    capabilities: [
      'چگالی مایعات',
      'رابطه ρ = m / V',
      'آب و روغن',
      'جرم و حجم',
      'آزمایش فیزیک',
    ],
    creator: {
      fullName: 'محمد مرادی حنیفقانی',
      monogram: 'م',
      gradeAndMajor: 'دهم ریاضی‌فیزیک',
      festivalSection: 'علمی و پژوهشی',
      role: 'پژوهشگر و مجری آزمایش (اثر انفرادی)',
      bio: '',
    },
    contactLinks: [],
    mediaTabs: [],
    theme: {
      id: 'liquid-density-aqua-amber',
      rimGradient:
        'linear-gradient(90deg, transparent 4%, #0EA5E9 24%, #38BDF8 48%, #FBBF24 76%, transparent 96%)',
      primaryHex: '#FBBF24',
      secondaryHex: '#38BDF8',
      modalSurfaceClass:
        'border-sky-400/24 bg-[#04101E]/97 shadow-[0_32px_95px_rgba(2,8,18,0.92),0_0_54px_rgba(56,189,248,0.16),0_0_32px_rgba(251,191,36,0.12)]',
      modalHeaderClass: 'bg-[#04101E]/94',
      badgeClass:
        'border-sky-400/35 bg-sky-500/14 text-sky-100 shadow-[0_0_12px_rgba(56,189,248,0.18)]',
      closeButtonClass:
        'hover:border-amber-300/50 hover:bg-amber-400/14 focus-visible:ring-amber-300/75',
      hookTextClass: 'text-amber-300',
      highlightCardClass:
        'border-sky-300/[0.11] bg-[#08192C]/86 hover:border-amber-300/42',
      highlightIconBoxClass: 'border-sky-400/25 bg-sky-500/[0.09]',
      creatorCardClass:
        'border-sky-400/22 bg-gradient-to-b from-[#091D32]/95 to-[#04101E]/95',
      avatarGlowCss:
        'radial-gradient(circle, rgba(251,191,36,0.32) 0%, rgba(56,189,248,0.2) 55%, transparent 78%)',
      avatarCircleClass:
        'border-amber-300/50 bg-gradient-to-br from-[#2B220B] to-[#08243D] shadow-[0_10px_28px_rgba(251,191,36,0.22)]',
      metaIconPrimaryClass: 'text-amber-300',
      metaIconSecondaryClass: 'text-sky-300',
      activeTabClass:
        'border-amber-300/52 bg-gradient-to-l from-amber-500/26 via-sky-500/20 to-sky-600/28 shadow-[0_0_22px_rgba(251,191,36,0.22)]',
      videoEmptyClass:
        'border-sky-400/24 bg-gradient-to-b from-[#08192C] to-[#030B14]',
      videoIconBoxClass:
        'border-amber-300/35 bg-amber-400/14 text-amber-200 shadow-[0_0_26px_rgba(251,191,36,0.2)]',
      videoPathBadgeClass: 'border-sky-300/30 text-sky-200',
      contactCardClass:
        'border-sky-300/[0.12] bg-[#071728]/90 hover:border-amber-300/50 hover:bg-amber-400/[0.08] hover:shadow-[0_0_26px_rgba(251,191,36,0.18)]',
      contactIconBoxClass:
        'border-sky-300/25 bg-[#030B14]/80 text-amber-300',
      contactCopyBtnClass:
        'border-sky-300/[0.14] bg-[#030B14]/80 text-sky-100/80 hover:border-amber-300/48 hover:bg-amber-400/16 hover:text-amber-100 focus-visible:ring-amber-300/75',
      contactCopiedBtnClass:
        'border-amber-300/60 bg-amber-400/22 text-amber-50 shadow-[0_0_16px_rgba(251,191,36,0.24)]',
      scrollbarClass: 'project-scroll-density',
    },
  },
  {
    id: 'nexus',
    slug: 'nexus',
    title: 'نکسوس — پیام‌رسان و شبکه اجتماعی',
    subtitle: 'گفت‌وگو کنید، به اشتراک بگذارید، کشف کنید.',
    category: 'engineering',
    categoryLabel: 'فنی و مهندسی',
    gradeLevel: 'secondary',
    badgeLabel: 'شبکه اجتماعی',
    span: '2x2',
    author: 'مهراد برزه',
    tags: [
      'نکسوس',
      'Nexus',
      'نکسوس میت',
      'Nexus Meet',
      'پیام‌رسان',
      'پیام رسان',
      'شبکه اجتماعی',
      'تماس تصویری',
      'تماس صوتی',
      'جلسه آنلاین',
      'ویدیوی کوتاه',
      'ریلز',
      'استوری',
      'اکسپلور',
      'فلاتر',
      'Flutter',
      'کلادفلر ورکرز',
      'Cloudflare Workers',
      'D1',
      'مهراد برزه',
      'یازدهم ریاضی و فیزیک',
      'فنی و مهندسی',
    ],
    detailHeading: 'نکسوس (Nexus) | پیام‌رسان و شبکه اجتماعی',
    detailHook: 'گفت‌وگو کنید، به اشتراک بگذارید، کشف کنید.',
    overviewParagraphs: [
      'نکسوس یک پیام‌رسان و شبکه اجتماعی است که گفت‌وگوی خصوصی، ارتباط گروهی و انتشار عمومی محتوا را در یک حساب کاربری کنار هم می‌آورد. در طراحی آن، مهم‌ترین مسئله برایم این بود که کاربر بتواند خودش انتخاب کند چه چیزی را با چه کسانی به اشتراک بگذارد. مثلاً می‌تواند یک ویدیو را برای دوستی بفرستد، در یک گروه درباره‌اش گفت‌وگو کند یا آن را به‌صورت ریلز در صفحه خود منتشر کند.',
      'بخش پیام‌رسان، گفت‌وگوهای شخصی، گروه‌ها و کانال‌ها را جدا نمایش می‌دهد و امکان ارسال پیام صوتی، عکس و فایل و ذخیره پیام‌های مهم را فراهم می‌کند. برای صحبت زنده، کاربران می‌توانند تماس صوتی یا تصویری بگیرند و در جلسات گروهی نکسوس میت صفحه‌نمایش خود را به اشتراک بگذارند. در بخش اجتماعی، کاربران از طریق اکسپلور و ویدیوهای کوتاه با افراد تازه آشنا می‌شوند، از روی هر پست به پروفایل سازنده می‌روند و با دنبال کردن او، پست‌ها و استوری‌های بعدی‌اش را می‌بینند.',
    ],
    highlights: [
      {
        id: 'nx-realtime-chat',
        title: 'پیام‌رسانی لحظه‌ای و ذخیره پیام‌ها',
        description:
          'تفکیک گفت‌وگوهای شخصی، گروه‌ها و کانال‌ها همراه با امکان ارسال پیام صوتی، عکس، فایل و ذخیره پیام‌های مهم.',
        icon: 'messageCircle',
      },
      {
        id: 'nx-meet-calls',
        title: 'تماس صوتی و تصویری و نکسوس میت',
        description:
          'برقراری تماس صوتی و تصویری زنده و برگزاری جلسات گروهی آنلاین در نکسوس میت با قابلیت اشتراک صفحه‌نمایش.',
        icon: 'video',
      },
      {
        id: 'nx-unified-publish',
        title: 'انتشار پست، استوری و ویدیوی کوتاه',
        description:
          'انتشار عمومی محتوا در قالب پست، استوری و ریلز کنار پیام‌رسانی خصوصی و گروهی در یک حساب کاربری واحد.',
        icon: 'film',
      },
      {
        id: 'nx-explore-social',
        title: 'کشف محتوا در اکسپلور و تعامل',
        description:
          'آشنایی با سازندگان تازه از طریق اکسپلور و ویدیوهای کوتاه، مشاهده پروفایل‌ها، دنبال کردن و ثبت نظر.',
        icon: 'compass',
      },
    ],
    capabilities: [
      'پیام‌رسان',
      'شبکه اجتماعی',
      'تماس تصویری',
      'جلسه آنلاین',
      'ویدیوی کوتاه',
    ],
    creator: {
      fullName: 'مهراد برزه',
      monogram: 'م',
      gradeAndMajor: 'یازدهم ریاضی و فیزیک',
      festivalSection: 'فنی و مهندسی',
      role: 'طراحی و برنامه‌نویسی (پروژه فردی)',
      bio: '«نکسوس را با فلاتر توسعه داده‌ام و برای پردازش درخواست‌ها و ذخیره داده‌ها از کلادفلر ورکرز و پایگاه داده D1 استفاده کرده‌ام.»',
    },
    contactLinks: [
      {
        id: 'telegram',
        label: 'تلگرام',
        subLabel: '@mehradbmz',
        href: 'https://t.me/mehradbmz',
        copyValue: '@mehradbmz',
      },
    ],
    mediaTabs: ['video'],
    theme: {
      id: 'nexus-obsidian-cobalt',
      rimGradient:
        'linear-gradient(90deg, transparent 4%, #1D4ED8 24%, #3B82F6 50%, #93C5FD 78%, transparent 96%)',
      primaryHex: '#3B82F6',
      secondaryHex: '#60A5FA',
      modalSurfaceClass:
        'border-blue-500/26 bg-[#03060E]/97 shadow-[0_32px_95px_rgba(1,3,10,0.94),0_0_58px_rgba(59,130,246,0.2)]',
      modalHeaderClass: 'bg-[#03060E]/94',
      badgeClass:
        'border-blue-500/40 bg-blue-600/18 text-blue-100 shadow-[0_0_12px_rgba(59,130,246,0.22)]',
      closeButtonClass:
        'hover:border-blue-400/55 hover:bg-blue-500/16 focus-visible:ring-blue-400/75',
      hookTextClass: 'text-blue-300',
      highlightCardClass:
        'border-blue-400/[0.12] bg-[#070D1D]/88 hover:border-blue-400/45',
      highlightIconBoxClass: 'border-blue-500/30 bg-blue-500/[0.1]',
      creatorCardClass:
        'border-blue-500/26 bg-gradient-to-b from-[#081024]/96 to-[#03060E]/96',
      avatarGlowCss:
        'radial-gradient(circle, rgba(59,130,246,0.38) 0%, rgba(29,78,216,0.18) 55%, transparent 78%)',
      avatarCircleClass:
        'border-blue-400/55 bg-gradient-to-br from-[#0F2454] to-[#040914] shadow-[0_10px_28px_rgba(59,130,246,0.3)]',
      metaIconPrimaryClass: 'text-blue-400',
      metaIconSecondaryClass: 'text-sky-300',
      activeTabClass:
        'border-blue-400/55 bg-gradient-to-l from-blue-600/34 via-blue-500/24 to-indigo-600/28 shadow-[0_0_22px_rgba(59,130,246,0.28)]',
      videoEmptyClass:
        'border-blue-500/26 bg-gradient-to-b from-[#070D1D] to-[#02040A]',
      videoIconBoxClass:
        'border-blue-400/40 bg-blue-500/16 text-blue-200 shadow-[0_0_26px_rgba(59,130,246,0.24)]',
      videoPathBadgeClass: 'border-blue-400/32 text-blue-200',
      contactCardClass:
        'border-blue-400/[0.14] bg-[#060C1A]/92 hover:border-blue-400/55 hover:bg-blue-500/[0.1] hover:shadow-[0_0_26px_rgba(59,130,246,0.22)]',
      contactIconBoxClass:
        'border-blue-400/30 bg-[#02040A]/85 text-blue-300',
      contactCopyBtnClass:
        'border-blue-400/[0.16] bg-[#02040A]/85 text-blue-100/80 hover:border-blue-400/50 hover:bg-blue-500/18 hover:text-blue-100 focus-visible:ring-blue-400/75',
      contactCopiedBtnClass:
        'border-blue-400/65 bg-blue-500/24 text-blue-50 shadow-[0_0_16px_rgba(59,130,246,0.26)]',
      scrollbarClass: 'project-scroll-nexus',
    },
  },
  {
    id: 'smart-home-energy',
    slug: 'smart-home-energy',
    title: 'سامانه هوشمند مدیریت انرژی خانگی',
    subtitle: 'آب از باران، گرما به اندازه، انرژی پایدار.',
    category: 'engineering',
    categoryLabel: 'فنی و مهندسی',
    gradeLevel: 'secondary',
    badgeLabel: 'خانه هوشمند',
    span: '2x2',
    author: 'ماهانه تهمتن',
    tags: [
      'سامانه هوشمند مدیریت انرژی خانگی',
      'مدیریت انرژی',
      'خانه هوشمند',
      'آب باران',
      'مخزن آب گرم',
      'بهینه‌سازی مصرف',
      'بهینه سازی مصرف',
      'هشدار هوشمند',
      'صرفه‌جویی',
      'صرفه جویی',
      'باتری پشتیبان',
      'انرژی پایدار',
      'ماهانه تهمتن',
      'هشتم',
      'دبیرستان علوم پزشکی',
      'فنی و مهندسی',
    ],
    detailHeading: 'سامانه هوشمند مدیریت انرژی خانگی',
    detailHook: 'آب از باران، گرما به اندازه، انرژی پایدار.',
    overviewParagraphs: [
      'این پروژه یک سامانه هوشمند برای مدیریت مصرف انرژی در خانه است. سامانه دمای مخزن آب گرم را اندازه‌گیری می‌کند و آب آن از باران پشت‌بام تأمین می‌شود. اگر دما از حد مجاز بالاتر برود یا پنجره باز باشد، سامانه هشدار می‌دهد و از هدررفت انرژی جلوگیری می‌کند. هدف این طرح، کمک به خانواده‌ها برای مصرف بهینه آب، برق و گاز است.',
      'سامانه ساده، کاربردی و قابل استفاده در خانه‌ها و مدرسه‌هاست. در زمان قطع برق نیز با باتری پشتیبان کار می‌کند و هشدارها فعال می‌مانند. این طرح هم به کاهش هزینه‌های خانوار کمک می‌کند و هم به حفظ منابع آب و انرژی.',
    ],
    highlights: [
      {
        id: 'she-smart-temp',
        title: 'مدیریت هوشمند دما',
        description:
          'دمای مخزن آب گرم را اندازه‌گیری می‌کند و در صورت بالا رفتن از حد مجاز، هشدار می‌دهد.',
        icon: 'thermometer',
      },
      {
        id: 'she-rainwater',
        title: 'تأمین آب از باران',
        description:
          'آب مورد نیاز مخزن از باران پشت‌بام تأمین می‌شود و به صرفه‌جویی در مصرف آب کمک می‌کند.',
        icon: 'droplet',
      },
      {
        id: 'she-timely-alert',
        title: 'هشدار به‌موقع',
        description:
          'در صورت باز بودن پنجره یا بالا رفتن دما، هشدار صوتی و نوری می‌دهد تا از هدررفت انرژی جلوگیری شود.',
        icon: 'bell',
      },
      {
        id: 'she-power-resilience',
        title: 'تاب‌آوری در قطع برق',
        description:
          'با باتری پشتیبان، در زمان قطع برق هم هشدارها فعال می‌مانند و سامانه از کار نمی‌افتد.',
        icon: 'batteryCharging',
      },
    ],
    capabilities: [
      'مدیریت انرژی',
      'خانه هوشمند',
      'آب باران',
      'بهینه‌سازی مصرف',
      'هشدار هوشمند',
      'صرفه‌جویی',
    ],
    creator: {
      fullName: 'ماهانه تهمتن',
      monogram: 'م',
      gradeAndMajor: 'هشتم — دبیرستان علوم پزشکی',
      festivalSection: 'فنی و مهندسی',
      role: 'ایده‌پرداز و طراح',
      bio: '«به فناوری و صرفه‌جویی در انرژی علاقه دارم و دوست دارم طرح‌هایی بسازم که به خانواده‌ها کمک کند.»',
    },
    contactLinks: [],
    mediaTabs: ['gallery'],
    theme: {
      id: 'smart-energy-thermal-rain',
      rimGradient:
        'linear-gradient(90deg, transparent 4%, #2DD4BF 24%, #FB923C 54%, #FDE047 80%, transparent 96%)',
      primaryHex: '#FB923C',
      secondaryHex: '#2DD4BF',
      modalSurfaceClass:
        'border-orange-400/24 bg-[#0D0A08]/97 shadow-[0_32px_95px_rgba(8,6,4,0.92),0_0_54px_rgba(251,146,60,0.16),0_0_32px_rgba(45,212,191,0.12)]',
      modalHeaderClass: 'bg-[#0D0A08]/94',
      badgeClass:
        'border-orange-400/38 bg-orange-500/16 text-orange-100 shadow-[0_0_12px_rgba(251,146,60,0.2)]',
      closeButtonClass:
        'hover:border-teal-300/50 hover:bg-teal-400/14 focus-visible:ring-orange-400/75',
      hookTextClass: 'text-teal-300',
      highlightCardClass:
        'border-orange-300/[0.11] bg-[#16110E]/86 hover:border-teal-300/42',
      highlightIconBoxClass: 'border-orange-400/26 bg-orange-500/[0.1]',
      creatorCardClass:
        'border-orange-400/22 bg-gradient-to-b from-[#18120E]/95 to-[#0D0A08]/95',
      avatarGlowCss:
        'radial-gradient(circle, rgba(251,146,60,0.34) 0%, rgba(45,212,191,0.18) 55%, transparent 78%)',
      avatarCircleClass:
        'border-orange-400/50 bg-gradient-to-br from-[#3D1D0D] to-[#0B282A] shadow-[0_10px_28px_rgba(251,146,60,0.24)]',
      metaIconPrimaryClass: 'text-orange-300',
      metaIconSecondaryClass: 'text-teal-300',
      activeTabClass:
        'border-orange-400/52 bg-gradient-to-l from-orange-500/30 via-amber-500/20 to-teal-500/24 shadow-[0_0_22px_rgba(251,146,60,0.24)]',
      videoEmptyClass:
        'border-orange-400/24 bg-gradient-to-b from-[#17110D] to-[#090807]',
      videoIconBoxClass:
        'border-orange-400/38 bg-orange-500/15 text-orange-200 shadow-[0_0_26px_rgba(251,146,60,0.22)]',
      videoPathBadgeClass: 'border-teal-300/32 text-teal-200',
      contactCardClass:
        'border-orange-300/[0.12] bg-[#15100C]/90 hover:border-orange-400/52 hover:bg-orange-500/[0.09] hover:shadow-[0_0_26px_rgba(251,146,60,0.2)]',
      contactIconBoxClass:
        'border-teal-300/25 bg-[#090807]/80 text-orange-300',
      contactCopyBtnClass:
        'border-orange-300/[0.14] bg-[#090807]/80 text-orange-100/80 hover:border-orange-400/48 hover:bg-orange-500/16 hover:text-orange-100 focus-visible:ring-orange-400/75',
      contactCopiedBtnClass:
        'border-orange-400/60 bg-orange-500/22 text-orange-50 shadow-[0_0_16px_rgba(251,146,60,0.24)]',
      scrollbarClass: 'project-scroll-smart-energy',
    },
  },
  {
    id: 'fantasy-crochet-crafts',
    slug: 'fantasy-crochet-crafts',
    title: 'هنر خلق دست‌سازه‌های فانتزی',
    subtitle: 'با کاموا و قلاب به ایده‌ها جان می‌بخشم.',
    category: 'art-design',
    categoryLabel: 'هنر و طراحی',
    gradeLevel: 'secondary',
    badgeLabel: 'قلاب‌بافی و دست‌سازه',
    span: '2x2',
    author: 'رستا معینی',
    tags: [
      'هنر خلق دست‌سازه‌های فانتزی',
      'هنر خلق دست سازه های فانتزی',
      'قلاب‌بافی',
      'قلاب بافی',
      'بافتنی',
      'دست‌بافته',
      'دست بافته',
      'هنرهای دستی',
      'خلاقیت',
      'دست‌سازه‌های هنری',
      'دست سازه های هنری',
      'عروسک‌بافی',
      'عروسک بافی',
      'کاموا',
      'رستا معینی',
      'پایه هفتم',
      'هنر و طراحی',
    ],
    detailHeading: 'هنر خلق دست‌سازه‌های فانتزی',
    detailHook: 'با کاموا و قلاب به ایده‌ها جان می‌بخشم.',
    overviewParagraphs: [
      'این پروژه با هدف طراحی و تولید محصولات هنری دست‌ساز با استفاده از هنر قلاب‌بافی اجرا شده است. در این مجموعه، با بهره‌گیری از نخ‌های رنگارنگ و تکنیک‌های مختلف بافت، محصولات متنوعی از جمله عروسک‌های فانتزی، جاکلیدی، اکسسوری‌های مو، دستکش‌های تزئینی و وسایل دکوراتیو تولید شده‌اند.',
      'در این فعالیت، با ترکیب خلاقیت، مهارت‌های هنری و دقت در اجرا، طرح‌های ذهنی به محصولات کاربردی و تزئینی تبدیل شده است.',
    ],
    highlights: [
      {
        id: 'fcc-handmade-products',
        title: 'طراحی و تولید محصولات دست‌ساز',
        description:
          'طراحی و تولید محصولات متنوع و دست‌ساز با قلاب‌بافی.',
        icon: 'penTool',
      },
      {
        id: 'fcc-colorful-designs',
        title: 'طرح‌های فانتزی و رنگارنگ',
        description:
          'خلق طرح‌های فانتزی و خلاقانه با استفاده از ترکیب رنگ‌ها و فرم‌های مختلف.',
        icon: 'palette',
      },
      {
        id: 'fcc-practical-craft',
        title: 'تبدیل مهارت هنری به محصول کاربردی',
        description:
          'تبدیل یک مهارت هنری به محصولات کاربردی و قابل عرضه.',
        icon: 'sparkles',
      },
      {
        id: 'fcc-creativity-patience',
        title: 'تقویت خلاقیت و مهارت‌های عملی',
        description:
          'تقویت خلاقیت، ظرافت، صبر و مهارت‌های عملی.',
        icon: 'lightbulb',
      },
      {
        id: 'fcc-art-business',
        title: 'ظرفیت کسب‌وکارهای هنری',
        description:
          'امکان توسعه فعالیت در زمینه کسب‌وکارهای هنری و تولید محصولات دست‌ساز.',
        icon: 'trophy',
      },
    ],
    capabilities: [
      'قلاب‌بافی',
      'هنرهای دستی',
      'خلاقیت',
      'دست‌سازه‌های هنری',
      'عروسک‌بافی',
    ],
    creator: {
      fullName: 'رستا معینی',
      monogram: 'ر',
      gradeAndMajor: 'پایه هفتم',
      festivalSection: 'هنر و طراحی',
      role: 'طراح و هنرمند دست‌سازه',
      bio: 'علاقه‌مند به هنرهای دستی و خلق آثار خلاقانه هستم و از تبدیل نخ‌های ساده به دست‌سازه‌های رنگارنگ و منحصربه‌فرد لذت می‌برم.',
    },
    contactLinks: [],
    mediaTabs: ['gallery'],
    theme: {
      id: 'crochet-warm-yarn',
      rimGradient:
        'linear-gradient(90deg, transparent 4%, #FB7185 26%, #FDBA74 54%, #C084FC 80%, transparent 96%)',
      primaryHex: '#FB7185',
      secondaryHex: '#FDBA74',
      modalSurfaceClass:
        'border-rose-400/24 bg-[#10090E]/97 shadow-[0_32px_95px_rgba(10,5,9,0.92),0_0_54px_rgba(251,113,133,0.16),0_0_32px_rgba(253,186,116,0.12)]',
      modalHeaderClass: 'bg-[#10090E]/94',
      badgeClass:
        'border-rose-400/38 bg-rose-500/16 text-rose-100 shadow-[0_0_12px_rgba(251,113,133,0.2)]',
      closeButtonClass:
        'hover:border-amber-300/50 hover:bg-amber-400/14 focus-visible:ring-rose-400/75',
      hookTextClass: 'text-amber-200',
      highlightCardClass:
        'border-rose-300/[0.11] bg-[#190F17]/86 hover:border-amber-300/42',
      highlightIconBoxClass: 'border-rose-400/26 bg-rose-500/[0.1]',
      creatorCardClass:
        'border-rose-400/22 bg-gradient-to-b from-[#1B1018]/95 to-[#10090E]/95',
      avatarGlowCss:
        'radial-gradient(circle, rgba(251,113,133,0.34) 0%, rgba(253,186,116,0.18) 55%, transparent 78%)',
      avatarCircleClass:
        'border-rose-400/50 bg-gradient-to-br from-[#3D1224] to-[#3B1F0F] shadow-[0_10px_28px_rgba(251,113,133,0.24)]',
      metaIconPrimaryClass: 'text-rose-300',
      metaIconSecondaryClass: 'text-amber-300',
      activeTabClass:
        'border-rose-400/52 bg-gradient-to-l from-rose-500/30 via-amber-400/20 to-purple-500/22 shadow-[0_0_22px_rgba(251,113,133,0.24)]',
      videoEmptyClass:
        'border-rose-400/24 bg-gradient-to-b from-[#180E16] to-[#0B070A]',
      videoIconBoxClass:
        'border-rose-400/38 bg-rose-500/15 text-rose-200 shadow-[0_0_26px_rgba(251,113,133,0.22)]',
      videoPathBadgeClass: 'border-amber-300/32 text-amber-200',
      contactCardClass:
        'border-rose-300/[0.12] bg-[#170D15]/90 hover:border-rose-400/52 hover:bg-rose-500/[0.09] hover:shadow-[0_0_26px_rgba(251,113,133,0.2)]',
      contactIconBoxClass:
        'border-amber-300/25 bg-[#0B070A]/80 text-rose-300',
      contactCopyBtnClass:
        'border-rose-300/[0.14] bg-[#0B070A]/80 text-rose-100/80 hover:border-rose-400/48 hover:bg-rose-500/16 hover:text-rose-100 focus-visible:ring-rose-400/75',
      contactCopiedBtnClass:
        'border-rose-400/60 bg-rose-500/22 text-rose-50 shadow-[0_0_16px_rgba(251,113,133,0.24)]',
      scrollbarClass: 'project-scroll-crochet',
    },
  },
  {
    id: 'smart-periodic-table',
    slug: 'smart-periodic-table',
    title: 'اپلیکیشن هوشمند جدول تناوبی',
    subtitle: 'دنیای عناصر همیشه در دسترس تو',
    category: 'ai',
    categoryLabel: 'هوش مصنوعی',
    gradeLevel: 'secondary',
    badgeLabel: 'اپلیکیشن آموزشی',
    span: '2x2',
    author: 'آوینا خفاجیان و هلینا ادهمی',
    tags: [
      'اپلیکیشن هوشمند جدول تناوبی',
      'اپلیکیشن',
      'جدول تناوبی',
      'عناصر شیمیایی',
      'آموزش دیجیتال',
      'شیمی',
      'شماره اتمی',
      'نماد شیمیایی',
      'آوینا خفاجیان',
      'هلینا ادهمی',
      'پایه هفتم',
      'هوش مصنوعی',
    ],
    detailHeading: 'اپلیکیشن هوشمند جدول تناوبی',
    detailHook: 'دنیای عناصر همیشه در دسترس تو',
    overviewParagraphs: [
      'این پروژه با هدف طراحی و توسعه یک اپلیکیشن آموزشی برای معرفی و شناخت جدول تناوبی عناصر شیمیایی انجام شده است. این اپلیکیشن با فراهم کردن دسترسی آسان و ساختاریافته به اطلاعات عناصر، به کاربران کمک می‌کند تا با مشخصات، نمادهای شیمیایی، شماره اتمی، ویژگی‌ها و جایگاه عناصر در جدول تناوبی آشنا شوند.',
      'این برنامه با رویکرد آموزش دیجیتال و ساده‌سازی دسترسی به اطلاعات علمی، تلاش می‌کند یادگیری شیمی را جذاب‌تر، کاربردی‌تر و تعاملی‌تر کند.',
    ],
    highlights: [
      {
        id: 'spt-dedicated-app',
        title: 'اپلیکیشن اختصاصی جدول تناوبی',
        description:
          'طراحی یک اپلیکیشن اختصاصی برای آموزش جدول تناوبی.',
        icon: 'smartphone',
      },
      {
        id: 'spt-fast-access',
        title: 'دسترسی سریع به اطلاعات عناصر',
        description:
          'دسترسی سریع به اطلاعات عناصر شیمیایی و معرفی ویژگی‌ها و مشخصات علمی عناصر.',
        icon: 'atom',
      },
      {
        id: 'spt-categories-position',
        title: 'شناخت دسته‌بندی و جایگاه عناصر',
        description:
          'کمک به شناخت دسته‌بندی‌ها و موقعیت عناصر در جدول تناوبی.',
        icon: 'layers',
      },
      {
        id: 'spt-digital-resource',
        title: 'منبع علمی دیجیتال و در دسترس',
        description:
          'تبدیل یک منبع علمی آموزشی به ابزاری دیجیتال و قابل دسترس.',
        icon: 'bookOpen',
      },
      {
        id: 'spt-chemistry-review',
        title: 'تسهیل یادگیری و مرور شیمی',
        description:
          'تسهیل فرایند یادگیری و مرور مفاهیم شیمی.',
        icon: 'flask',
      },
    ],
    capabilities: [
      'اپلیکیشن',
      'جدول تناوبی',
      'عناصر شیمیایی',
      'آموزش دیجیتال',
    ],
    creator: {
      fullName: 'آوینا خفاجیان و هلینا ادهمی',
      monogram: 'آ',
      gradeAndMajor: 'پایه هفتم',
      festivalSection: 'هوش مصنوعی',
      role: 'طراحان و توسعه‌دهندگان اپلیکیشن',
      bio: 'علاقه‌مند به طراحی ابزارهای آموزشی دیجیتال هستیم.',
    },
    contactLinks: [],
    mediaTabs: ['video'],
    theme: {
      id: 'periodic-teal-cyan',
      rimGradient:
        'linear-gradient(90deg, transparent 4%, #14B8A6 25%, #38BDF8 54%, #F59E0B 82%, transparent 96%)',
      primaryHex: '#14B8A6',
      secondaryHex: '#38BDF8',
      modalSurfaceClass:
        'border-teal-400/24 bg-[#060C14]/97 shadow-[0_32px_95px_rgba(3,8,15,0.94),0_0_54px_rgba(20,184,166,0.16),0_0_32px_rgba(56,189,248,0.12)]',
      modalHeaderClass: 'bg-[#060C14]/94',
      badgeClass:
        'border-teal-400/38 bg-teal-500/16 text-teal-100 shadow-[0_0_12px_rgba(20,184,166,0.2)]',
      closeButtonClass:
        'hover:border-sky-400/50 hover:bg-sky-500/14 focus-visible:ring-teal-400/75',
      hookTextClass: 'text-sky-300',
      highlightCardClass:
        'border-teal-300/[0.11] bg-[#0B141F]/86 hover:border-sky-400/42',
      highlightIconBoxClass: 'border-teal-400/26 bg-teal-500/[0.1]',
      creatorCardClass:
        'border-teal-400/22 bg-gradient-to-b from-[#0C1622]/95 to-[#060C14]/95',
      avatarGlowCss:
        'radial-gradient(circle, rgba(20,184,166,0.34) 0%, rgba(56,189,248,0.18) 55%, transparent 78%)',
      avatarCircleClass:
        'border-teal-400/50 bg-gradient-to-br from-[#0A2E30] to-[#0C243D] shadow-[0_10px_28px_rgba(20,184,166,0.24)]',
      metaIconPrimaryClass: 'text-teal-300',
      metaIconSecondaryClass: 'text-sky-300',
      activeTabClass:
        'border-teal-400/52 bg-gradient-to-l from-teal-500/30 via-sky-500/20 to-amber-500/18 shadow-[0_0_22px_rgba(20,184,166,0.24)]',
      videoEmptyClass:
        'border-teal-400/24 bg-gradient-to-b from-[#091420] to-[#04080E]',
      videoIconBoxClass:
        'border-teal-400/38 bg-teal-500/15 text-teal-200 shadow-[0_0_26px_rgba(20,184,166,0.22)]',
      videoPathBadgeClass: 'border-sky-400/32 text-sky-200',
      contactCardClass:
        'border-teal-300/[0.12] bg-[#0A131E]/90 hover:border-teal-400/52 hover:bg-teal-500/[0.09] hover:shadow-[0_0_26px_rgba(20,184,166,0.2)]',
      contactIconBoxClass:
        'border-sky-400/25 bg-[#04080E]/80 text-teal-300',
      contactCopyBtnClass:
        'border-teal-300/[0.14] bg-[#04080E]/80 text-teal-100/80 hover:border-teal-400/48 hover:bg-teal-500/16 hover:text-teal-100 focus-visible:ring-teal-400/75',
      contactCopiedBtnClass:
        'border-teal-400/60 bg-teal-500/22 text-teal-50 shadow-[0_0_16px_rgba(20,184,166,0.24)]',
      scrollbarClass: 'project-scroll-periodic',
    },
  },
  {
    id: 'citadel-of-magic-knowledge',
    slug: 'citadel-of-magic-knowledge',
    title: 'ارگ جادو و دانش',
    subtitle: 'بازی کن، یاد بگیر و با دانش بدرخش!',
    category: 'coding',
    categoryLabel: 'کدنویسی',
    gradeLevel: 'secondary',
    badgeLabel: 'بازی آموزشی',
    span: '2x2',
    author: 'رونیکا طیبی',
    tags: [
      'ارگ جادو و دانش',
      'بازی آموزشی',
      'کدنویسی',
      'یادگیری تعاملی',
      'متوسطه اول',
      'مرور درس‌ها',
      'مرور درس ها',
      'بازی و آموزش',
      'رونیکا طیبی',
      'پایه هفتم',
      'انفرادی',
    ],
    detailHeading: 'ارگ جادو و دانش',
    detailHook: 'بازی کن، یاد بگیر و با دانش بدرخش!',
    overviewParagraphs: [
      '«ارگ جادو و دانش» یک بازی آموزشی با محوریت یادگیری و مرور درس‌هاست که با هدف ایجاد فضایی سرگرم‌کننده و هیجان‌انگیز برای دانش‌آموزان طراحی و ساخته شده است. این پروژه تلاش می‌کند یادگیری را از حالت یکنواخت و خسته‌کننده خارج کند و با ترکیب بازی و آموزش، علاقه دانش‌آموزان را به مطالعه افزایش دهد. این برنامه با استفاده از لپ‌تاپ اجرا می‌شود و برای دانش‌آموزان پایه‌های هفتم، هشتم و نهم دوره متوسطه اول در نظر گرفته شده است.',
      'هدف اصلی پروژه، کمک به مرور و یادگیری مطالب درسی از طریق بازی است. دانش‌آموز با اجرای برنامه روی لپ‌تاپ، در قالب یک تجربه بازی‌محور با محتوای آموزشی تعامل می‌کند و درس‌ها را همراه با هیجان مرور می‌کند.',
    ],
    highlights: [
      {
        id: 'cmk-motivation',
        title: 'افزایش انگیزه یادگیری',
        description:
          'افزایش علاقه‌مندی و انگیزه دانش‌آموزان برای یادگیری درس‌ها.',
        icon: 'sparkles',
      },
      {
        id: 'cmk-fun-review',
        title: 'مرور سرگرم‌کننده درس‌ها',
        description:
          'مرور مطالب درسی در فضایی سرگرم‌کننده و دور از خستگی و یکنواختی.',
        icon: 'compass',
      },
      {
        id: 'cmk-deep-understanding',
        title: 'درک بهتر و تقویت یادگیری',
        description:
          'کمک به درک بهتر مطالب و تقویت یادگیری.',
        icon: 'bookOpen',
      },
      {
        id: 'cmk-game-education',
        title: 'ترکیب آموزش و بازی',
        description:
          'ترکیب آموزش و بازی برای ایجاد تجربه‌ای جذاب‌تر از مطالعه.',
        icon: 'zap',
      },
    ],
    capabilities: [
      'بازی آموزشی',
      'کدنویسی',
      'یادگیری تعاملی',
      'متوسطه اول',
      'مرور درس‌ها',
    ],
    creator: {
      fullName: 'رونیکا طیبی',
      monogram: 'ر',
      gradeAndMajor: 'پایه هفتم',
      festivalSection: 'کدنویسی',
      role: 'طراح و سازنده بازی (اثر انفرادی)',
      bio: 'به موضوعات علمی‌تخیلی و کار با هوش مصنوعی علاقه‌مند است؛ از نگاه او همراه شدن درس خواندن با بازی و هیجان می‌تواند به یادگیری عمیق‌تر کمک کند.',
    },
    contactLinks: [],
    mediaTabs: ['video'],
    theme: {
      id: 'citadel-violet-gold',
      rimGradient:
        'linear-gradient(90deg, transparent 4%, #A855F7 26%, #FBBF24 54%, #818CF8 82%, transparent 96%)',
      primaryHex: '#A855F7',
      secondaryHex: '#FBBF24',
      modalSurfaceClass:
        'border-purple-400/24 bg-[#0B0714]/97 shadow-[0_32px_95px_rgba(7,4,15,0.94),0_0_54px_rgba(168,85,247,0.18),0_0_32px_rgba(251,191,36,0.12)]',
      modalHeaderClass: 'bg-[#0B0714]/94',
      badgeClass:
        'border-purple-400/38 bg-purple-500/16 text-purple-100 shadow-[0_0_12px_rgba(168,85,247,0.22)]',
      closeButtonClass:
        'hover:border-amber-300/50 hover:bg-amber-400/14 focus-visible:ring-purple-400/75',
      hookTextClass: 'text-amber-300',
      highlightCardClass:
        'border-purple-300/[0.11] bg-[#140D24]/86 hover:border-amber-300/42',
      highlightIconBoxClass: 'border-purple-400/26 bg-purple-500/[0.1]',
      creatorCardClass:
        'border-purple-400/22 bg-gradient-to-b from-[#170F29]/95 to-[#0B0714]/95',
      avatarGlowCss:
        'radial-gradient(circle, rgba(168,85,247,0.34) 0%, rgba(251,191,36,0.18) 55%, transparent 78%)',
      avatarCircleClass:
        'border-purple-400/50 bg-gradient-to-br from-[#2C144D] to-[#3B2A0C] shadow-[0_10px_28px_rgba(168,85,247,0.24)]',
      metaIconPrimaryClass: 'text-purple-300',
      metaIconSecondaryClass: 'text-amber-300',
      activeTabClass:
        'border-purple-400/52 bg-gradient-to-l from-purple-500/32 via-amber-400/20 to-indigo-500/24 shadow-[0_0_22px_rgba(168,85,247,0.26)]',
      videoEmptyClass:
        'border-purple-400/24 bg-gradient-to-b from-[#130C22] to-[#07050D]',
      videoIconBoxClass:
        'border-purple-400/38 bg-purple-500/15 text-purple-200 shadow-[0_0_26px_rgba(168,85,247,0.24)]',
      videoPathBadgeClass: 'border-amber-300/32 text-amber-200',
      contactCardClass:
        'border-purple-300/[0.12] bg-[#120B20]/90 hover:border-purple-400/52 hover:bg-purple-500/[0.09] hover:shadow-[0_0_26px_rgba(168,85,247,0.22)]',
      contactIconBoxClass:
        'border-amber-300/25 bg-[#07050D]/80 text-purple-300',
      contactCopyBtnClass:
        'border-purple-300/[0.14] bg-[#07050D]/80 text-purple-100/80 hover:border-purple-400/48 hover:bg-purple-500/16 hover:text-purple-100 focus-visible:ring-purple-400/75',
      contactCopiedBtnClass:
        'border-purple-400/60 bg-purple-500/22 text-purple-50 shadow-[0_0_16px_rgba(168,85,247,0.24)]',
      scrollbarClass: 'project-scroll-citadel',
    },
  },
  {
    id: 'brain-mri-ct-analyzer',
    slug: 'brain-mri-ct-analyzer',
    title: 'طراحی برنامه تحلیل ام‌آر‌آی و سی‌تی‌اسکن مغز',
    subtitle: 'از تصویر تا تشخیص',
    category: 'ai',
    categoryLabel: 'هوش مصنوعی',
    gradeLevel: 'secondary',
    badgeLabel: 'هوش مصنوعی و پزشکی',
    span: '2x2',
    author: 'رزا فرمانی، فاطمه شیبانی و پرنا فخرایی',
    tags: [
      'طراحی برنامه تحلیل ام آر آی و سی تی اسکن مغز',
      'ام آر آی',
      'ام‌آر‌آی',
      'MRI',
      'سی تی اسکن',
      'سی‌تی‌اسکن',
      'CT Scan',
      'مغز',
      'تحلیل تصاویر پزشکی',
      'PHP',
      'JavaScript',
      'هوش مصنوعی',
      'کدنویسی',
      'رزا فرمانی',
      'فاطمه شیبانی',
      'پرنا فخرایی',
      'پایه هشتم',
    ],
    detailHeading: 'طراحی برنامه تحلیل ام‌آر‌آی و سی‌تی‌اسکن مغز',
    detailHook: 'از تصویر تا تشخیص',
    overviewParagraphs: [
      'این پروژه با هدف طراحی و توسعه یک سامانه هوشمند برای کمک به تحلیل تصاویر پزشکی مغز، به‌ویژه تصاویر MRI و CT Scan، توسط دانش‌آموزان طراحی و پیاده‌سازی شده است. در این سامانه، با استفاده از زبان‌های برنامه‌نویسی PHP و JavaScript، بستری نرم‌افزاری برای دریافت، پردازش و تحلیل تصاویر پزشکی و همچنین بررسی و تحلیل اسناد و اطلاعات مرتبط با پرونده‌های پزشکی ایجاد شده است.',
      'یکی از بخش‌های اصلی پروژه، بهره‌گیری از فناوری هوش مصنوعی برای بررسی تصاویر مغزی و استخراج اطلاعات و الگوهای قابل تحلیل از آن‌هاست. همچنین سامانه امکان استفاده از اطلاعات و مستندات پزشکی را فراهم می‌کند تا تحلیل تصاویر در کنار داده‌های متنی و سوابق پزشکی انجام شود. هدف اصلی این طرح، توسعه ابزاری فناورانه در حوزه پزشکی هوشمند و کمک به ارتقای سرعت، دقت و انسجام فرایند بررسی اطلاعات پزشکی است.',
    ],
    highlights: [
      {
        id: 'bmri-ai-vision',
        title: 'تحلیل هوشمند تصاویر پزشکی',
        description:
          'استفاده از هوش مصنوعی برای پردازش و تحلیل تصاویر MRI و CT Scan مغز.',
        icon: 'brainCircuit',
      },
      {
        id: 'bmri-docs-fusion',
        title: 'ترکیب تحلیل تصویر و اسناد پزشکی',
        description:
          'امکان بررسی همزمان تصاویر پزشکی و مستندات متنی مرتبط با بیمار با هدف ارائه تحلیل جامع‌تر.',
        icon: 'fileText',
      },
      {
        id: 'bmri-web-stack',
        title: 'توسعه نرم‌افزار با فناوری‌های وب',
        description:
          'طراحی بستر نرم‌افزاری با استفاده از PHP و JavaScript.',
        icon: 'cpu',
      },
      {
        id: 'bmri-multimodal-data',
        title: 'رویکرد چندمنظوره در تحلیل داده‌های پزشکی',
        description:
          'تلاش برای ایجاد ارتباط میان داده‌های تصویری و اطلاعات متنی پزشکی در یک سامانه واحد.',
        icon: 'layers',
      },
      {
        id: 'bmri-healthcare-ai',
        title: 'کاربرد هوش مصنوعی در حوزه سلامت',
        description:
          'به‌کارگیری فناوری‌های نوین هوش مصنوعی در یکی از حوزه‌های مهم و تخصصی علوم پزشکی.',
        icon: 'activity',
      },
      {
        id: 'bmri-student-innovation',
        title: 'توسعه راهکار فناورانه دانش‌آموزی',
        description:
          'تجربه عملی در تلفیق برنامه‌نویسی، هوش مصنوعی، پردازش تصویر و علوم پزشکی.',
        icon: 'scanEye',
      },
    ],
    capabilities: [
      'ام آر آی',
      'سی تی اسکن',
      'هوش مصنوعی',
      'کدنویسی',
      'PHP و JavaScript',
    ],
    creator: {
      fullName: 'رزا فرمانی، فاطمه شیبانی و پرنا فخرایی',
      monogram: 'ر',
      gradeAndMajor: 'پایه هشتم',
      festivalSection: 'هوش مصنوعی و فنی و مهندسی',
      role: 'تیم طراحی، برنامه‌نویسی و هوش مصنوعی',
      bio: 'علاقه‌مند به تلفیق برنامه‌نویسی و هوش مصنوعی با علوم پزشکی و توسعه فناوری‌های نوین برای کمک به تشخیص و تحلیل دقیق‌تر بیماری‌ها.',
    },
    contactLinks: [],
    mediaTabs: ['video'],
    theme: {
      id: 'brain-scan-ice-blue',
      rimGradient:
        'linear-gradient(90deg, transparent 4%, #22D3EE 26%, #3B82F6 54%, #67E8F9 82%, transparent 96%)',
      primaryHex: '#22D3EE',
      secondaryHex: '#3B82F6',
      modalSurfaceClass:
        'border-cyan-400/24 bg-[#050A14]/97 shadow-[0_32px_95px_rgba(2,6,15,0.94),0_0_54px_rgba(34,211,238,0.16),0_0_32px_rgba(59,130,246,0.14)]',
      modalHeaderClass: 'bg-[#050A14]/94',
      badgeClass:
        'border-cyan-400/38 bg-cyan-500/16 text-cyan-100 shadow-[0_0_12px_rgba(34,211,238,0.2)]',
      closeButtonClass:
        'hover:border-blue-400/50 hover:bg-blue-500/14 focus-visible:ring-cyan-400/75',
      hookTextClass: 'text-cyan-300',
      highlightCardClass:
        'border-cyan-300/[0.11] bg-[#0A1324]/86 hover:border-blue-400/42',
      highlightIconBoxClass: 'border-cyan-400/26 bg-cyan-500/[0.1]',
      creatorCardClass:
        'border-cyan-400/22 bg-gradient-to-b from-[#0B1528]/95 to-[#050A14]/95',
      avatarGlowCss:
        'radial-gradient(circle, rgba(34,211,238,0.34) 0%, rgba(59,130,246,0.2) 55%, transparent 78%)',
      avatarCircleClass:
        'border-cyan-400/50 bg-gradient-to-br from-[#0A2C3D] to-[#11234A] shadow-[0_10px_28px_rgba(34,211,238,0.24)]',
      metaIconPrimaryClass: 'text-cyan-300',
      metaIconSecondaryClass: 'text-blue-300',
      activeTabClass:
        'border-cyan-400/52 bg-gradient-to-l from-cyan-500/30 via-blue-500/22 to-sky-500/22 shadow-[0_0_22px_rgba(34,211,238,0.24)]',
      videoEmptyClass:
        'border-cyan-400/24 bg-gradient-to-b from-[#081222] to-[#03060C]',
      videoIconBoxClass:
        'border-cyan-400/38 bg-cyan-500/15 text-cyan-200 shadow-[0_0_26px_rgba(34,211,238,0.22)]',
      videoPathBadgeClass: 'border-blue-400/32 text-blue-200',
      contactCardClass:
        'border-cyan-300/[0.12] bg-[#091222]/90 hover:border-cyan-400/52 hover:bg-cyan-500/[0.09] hover:shadow-[0_0_26px_rgba(34,211,238,0.2)]',
      contactIconBoxClass:
        'border-blue-400/25 bg-[#03060C]/80 text-cyan-300',
      contactCopyBtnClass:
        'border-cyan-300/[0.14] bg-[#03060C]/80 text-cyan-100/80 hover:border-cyan-400/48 hover:bg-cyan-500/16 hover:text-cyan-100 focus-visible:ring-cyan-400/75',
      contactCopiedBtnClass:
        'border-cyan-400/60 bg-cyan-500/22 text-cyan-50 shadow-[0_0_16px_rgba(34,211,238,0.24)]',
      scrollbarClass: 'project-scroll-brainscan',
    },
  },
  {
    id: 'eagle-characteristics',
    slug: 'eagle-characteristics',
    title: 'ویژگی‌های عقاب',
    subtitle: 'آشنایی با سلطان آسمان؛ بینایی تیز، بال‌های نیرومند و زندگی عقاب‌ها',
    category: 'medical-bio',
    categoryLabel: 'پزشکی و زیست',
    gradeLevel: 'kindergarten-elementary',
    badgeLabel: 'جانورشناسی کودکستان',
    span: '2x2',
    author: 'اوین سلطانی',
    tags: [
      'ویژگی‌های عقاب',
      'ویژگی های عقاب',
      'عقاب',
      'اوین سلطانی',
      'کودکستان',
      'پرندگان شکاری',
      'جانورشناسی',
      'زیست‌شناسی',
      'پاورپوینت',
      'ویدیو',
    ],
    detailHeading: 'ویژگی‌های عقاب',
    detailHook: 'آشنایی با سلطان آسمان؛ بینایی تیز، بال‌های نیرومند و زندگی عقاب‌ها',
    overviewParagraphs: [
      'در این پروژه کودکستانی، نوآموز با دنیای شگفت‌انگیز عقاب‌ها به‌عنوان یکی از قدرتمندترین پرندگان شکاری طبیعت آشنا می‌شود. در این ارائه و ویدیو، ویژگی‌های ظاهری و زیستی عقاب شامل بینایی بسیار تیز، بال‌های گسترده برای اوج گرفتن در ارتفاع بالا، منقار خمیده و چنگال‌های نیرومند به زبانی ساده و قابل فهم معرفی می‌شود.',
      'هدف این طرح، تقویت کنجکاوی علمی در سنین کودکستان، آشنایی با زیستگاه کوهستانی و شیوه لانه‌سازی عقاب‌ها و درک نقش ارزشمند پرندگان در حفظ تعادل طبیعت است.',
    ],
    highlights: [
      {
        id: 'ec-sharp-vision',
        title: 'بینایی فوق‌العاده تیز',
        description:
          'آشنایی با قدرت دید چشم عقاب در تشخیص اهداف از فاصله‌های بسیار دور در آسمان.',
        icon: 'scanEye',
      },
      {
        id: 'ec-powerful-wings',
        title: 'بال‌های نیرومند و اوج‌گیری',
        description:
          'بررسی ساختار بال‌های گسترده عقاب برای پرواز طولانی و اوج گرفتن در جریان‌های هوا.',
        icon: 'wind',
      },
      {
        id: 'ec-mountain-habitat',
        title: 'زیستگاه و لانه‌سازی در ارتفاعات',
        description:
          'شناخت شیوه ساخت لانه‌های بزرگ عقاب بر فراز صخره‌های بلند و درختان مرتفع.',
        icon: 'compass',
      },
      {
        id: 'ec-dual-media',
        title: 'ارائه دوگانه با پاورپوینت و ویدیو',
        description:
          'ترکیب اسلایدهای مصور و ویدیوی معرفی برای بیان جذاب و کودک‌پسند ویژگی‌های عقاب.',
        icon: 'sparkles',
      },
    ],
    capabilities: [
      'ویژگی‌های عقاب',
      'جانورشناسی',
      'پرندگان شکاری',
      'پروژه کودکستان',
      'پاورپوینت و ویدیو',
    ],
    creator: {
      fullName: 'اوین سلطانی',
      monogram: 'ا',
      gradeAndMajor: 'کودکستان',
      festivalSection: 'پزشکی و زیست',
      role: 'نوآموز پژوهشگر',
      bio: 'نوآموز کنجکاو کودکستان، علاقه‌مند به شناخت حیوانات، پرندگان و شگفتی‌های طبیعت.',
    },
    contactLinks: [],
    mediaTabs: ['video', 'presentation'],
    presentationFormat: 'pptx',
    theme: {
      id: 'eagle-golden-sky',
      rimGradient:
        'linear-gradient(90deg, transparent 4%, #F59E0B 26%, #FDE047 52%, #38BDF8 82%, transparent 96%)',
      primaryHex: '#F59E0B',
      secondaryHex: '#38BDF8',
      modalSurfaceClass:
        'border-amber-400/24 bg-[#0D0B09]/97 shadow-[0_32px_95px_rgba(8,6,4,0.94),0_0_54px_rgba(245,158,11,0.16),0_0_32px_rgba(56,189,248,0.12)]',
      modalHeaderClass: 'bg-[#0D0B09]/94',
      badgeClass:
        'border-amber-400/38 bg-amber-500/16 text-amber-100 shadow-[0_0_12px_rgba(245,158,11,0.2)]',
      closeButtonClass:
        'hover:border-sky-400/50 hover:bg-sky-500/14 focus-visible:ring-amber-400/75',
      hookTextClass: 'text-amber-300',
      highlightCardClass:
        'border-amber-300/[0.11] bg-[#16120D]/86 hover:border-sky-400/42',
      highlightIconBoxClass: 'border-amber-400/26 bg-amber-500/[0.1]',
      creatorCardClass:
        'border-amber-400/22 bg-gradient-to-b from-[#18130D]/95 to-[#0D0B09]/95',
      avatarGlowCss:
        'radial-gradient(circle, rgba(245,158,11,0.34) 0%, rgba(56,189,248,0.18) 55%, transparent 78%)',
      avatarCircleClass:
        'border-amber-400/50 bg-gradient-to-br from-[#3D260A] to-[#0E283D] shadow-[0_10px_28px_rgba(245,158,11,0.24)]',
      metaIconPrimaryClass: 'text-amber-300',
      metaIconSecondaryClass: 'text-sky-300',
      activeTabClass:
        'border-amber-400/52 bg-gradient-to-l from-amber-500/30 via-yellow-500/18 to-sky-500/22 shadow-[0_0_22px_rgba(245,158,11,0.24)]',
      videoEmptyClass:
        'border-amber-400/24 bg-gradient-to-b from-[#15110B] to-[#080706]',
      videoIconBoxClass:
        'border-amber-400/38 bg-amber-500/15 text-amber-200 shadow-[0_0_26px_rgba(245,158,11,0.22)]',
      videoPathBadgeClass: 'border-sky-400/32 text-sky-200',
      contactCardClass:
        'border-amber-300/[0.12] bg-[#14100B]/90 hover:border-amber-400/52 hover:bg-amber-500/[0.09] hover:shadow-[0_0_26px_rgba(245,158,11,0.2)]',
      contactIconBoxClass:
        'border-sky-400/25 bg-[#080706]/80 text-amber-300',
      contactCopyBtnClass:
        'border-amber-300/[0.14] bg-[#080706]/80 text-amber-100/80 hover:border-amber-400/48 hover:bg-amber-500/16 hover:text-amber-100 focus-visible:ring-amber-400/75',
      contactCopiedBtnClass:
        'border-amber-400/60 bg-amber-500/22 text-amber-50 shadow-[0_0_16px_rgba(245,158,11,0.24)]',
      scrollbarClass: 'project-scroll-eagle',
    },
  },
  {
    id: 'quail-life',
    slug: 'quail-life',
    title: 'آشنایی با زندگی بلدرچین',
    subtitle: 'سفری شیرین به دنیای پرنده کوچک طبیعت؛ از تخم و جوجه تا تغذیه و زیستگاه',
    category: 'medical-bio',
    categoryLabel: 'پزشکی و زیست',
    gradeLevel: 'kindergarten-elementary',
    badgeLabel: 'زیست‌شناسی کودکستان',
    span: '2x2',
    author: 'دانیال ودیعه صفت شیرازی',
    tags: [
      'آشنایی با زندگی بلدرچین',
      'زندگی بلدرچین',
      'بلدرچین',
      'دانیال ودیعه صفت شیرازی',
      'کودکستان',
      'پرندگان',
      'تخم بلدرچین',
      'زیست‌شناسی',
      'پاورپوینت',
    ],
    detailHeading: 'آشنایی با زندگی بلدرچین',
    detailHook: 'سفری شیرین به دنیای پرنده کوچک طبیعت؛ از تخم و جوجه تا تغذیه و زیستگاه',
    overviewParagraphs: [
      'این پروژه کودکستانی به معرفی ساده، جذاب و مصور زندگی پرنده بلدرچین می‌پردازد. در اسلایدهای این پاورپوینت، نوآموز ویژگی‌های ظاهری این پرنده کوچک و سریع، رنگ‌بندی خاص پرها برای استتار در طبیعت، شیوه تغذیه از دانه‌ها و حشرات کوچک و چرخه رشد از تخم خال‌دار تا جوجه‌آوری را روایت می‌کند.',
      'آشنایی کودکان با پرندگان بومی و نحوه زندگی و مراقبت از آن‌ها، علاوه بر گسترش دانش زیستی، حس مهربانی با حیوانات و احترام به محیط زیست را از سنین پایین پرورش می‌دهد.',
    ],
    highlights: [
      {
        id: 'ql-appearance',
        title: 'ویژگی‌های ظاهری و استتار',
        description:
          'معرفی جثه کوچک، پرهای نقش‌دار و توانایی استتار بلدرچین در میان بوته‌ها و مزارع.',
        icon: 'leaf',
      },
      {
        id: 'ql-lifecycle',
        title: 'چرخه زندگی؛ از تخم تا جوجه',
        description:
          'آشنایی کودک‌پسند با تخم‌های خال‌دار بلدرچین و مراحل رشد جوجه‌ها.',
        icon: 'sprout',
      },
      {
        id: 'ql-diet-habitat',
        title: 'تغذیه و زیستگاه طبیعی',
        description:
          'شناخت محل زندگی، دانه‌خواری و عادت‌های روزمره بلدرچین در طبیعت.',
        icon: 'bookOpen',
      },
      {
        id: 'ql-slide-story',
        title: 'ارائه مصور در قالب پاورپوینت',
        description:
          'نمایش اسلایدهای رنگی و منظم برای آموزش شاد و قابل فهم به همسالان.',
        icon: 'sparkles',
      },
    ],
    capabilities: [
      'زندگی بلدرچین',
      'زیست‌شناسی کودکستان',
      'پرندگان و طبیعت',
      'پاورپوینت آموزشی',
    ],
    creator: {
      fullName: 'دانیال ودیعه صفت شیرازی',
      monogram: 'د',
      gradeAndMajor: 'کودکستان',
      festivalSection: 'پزشکی و زیست',
      role: 'نوآموز پژوهشگر',
      bio: 'نوآموز علاقه‌مند به دنیای پرندگان، طبیعت و کشف نحوه زندگی جانداران کوچک.',
    },
    contactLinks: [],
    mediaTabs: ['presentation'],
    presentationFormat: 'pptx',
    theme: {
      id: 'quail-meadow-warm',
      rimGradient:
        'linear-gradient(90deg, transparent 4%, #34D399 26%, #FBBF24 54%, #6EE7B7 82%, transparent 96%)',
      primaryHex: '#34D399',
      secondaryHex: '#FBBF24',
      modalSurfaceClass:
        'border-emerald-400/24 bg-[#090D0A]/97 shadow-[0_32px_95px_rgba(4,8,5,0.94),0_0_54px_rgba(52,211,153,0.16),0_0_32px_rgba(251,191,36,0.12)]',
      modalHeaderClass: 'bg-[#090D0A]/94',
      badgeClass:
        'border-emerald-400/38 bg-emerald-500/16 text-emerald-100 shadow-[0_0_12px_rgba(52,211,153,0.2)]',
      closeButtonClass:
        'hover:border-amber-300/50 hover:bg-amber-400/14 focus-visible:ring-emerald-400/75',
      hookTextClass: 'text-amber-300',
      highlightCardClass:
        'border-emerald-300/[0.11] bg-[#101712]/86 hover:border-amber-300/42',
      highlightIconBoxClass: 'border-emerald-400/26 bg-emerald-500/[0.1]',
      creatorCardClass:
        'border-emerald-400/22 bg-gradient-to-b from-[#121A14]/95 to-[#090D0A]/95',
      avatarGlowCss:
        'radial-gradient(circle, rgba(52,211,153,0.34) 0%, rgba(251,191,36,0.18) 55%, transparent 78%)',
      avatarCircleClass:
        'border-emerald-400/50 bg-gradient-to-br from-[#0F3323] to-[#3B2A0C] shadow-[0_10px_28px_rgba(52,211,153,0.24)]',
      metaIconPrimaryClass: 'text-emerald-300',
      metaIconSecondaryClass: 'text-amber-300',
      activeTabClass:
        'border-emerald-400/52 bg-gradient-to-l from-emerald-500/30 via-amber-400/20 to-teal-500/22 shadow-[0_0_22px_rgba(52,211,153,0.24)]',
      videoEmptyClass:
        'border-emerald-400/24 bg-gradient-to-b from-[#0E1610] to-[#060907]',
      videoIconBoxClass:
        'border-emerald-400/38 bg-emerald-500/15 text-emerald-200 shadow-[0_0_26px_rgba(52,211,153,0.22)]',
      videoPathBadgeClass: 'border-amber-300/32 text-amber-200',
      contactCardClass:
        'border-emerald-300/[0.12] bg-[#0F1510]/90 hover:border-emerald-400/52 hover:bg-emerald-500/[0.09] hover:shadow-[0_0_26px_rgba(52,211,153,0.2)]',
      contactIconBoxClass:
        'border-amber-300/25 bg-[#060907]/80 text-emerald-300',
      contactCopyBtnClass:
        'border-emerald-300/[0.14] bg-[#060907]/80 text-emerald-100/80 hover:border-emerald-400/48 hover:bg-emerald-500/16 hover:text-emerald-100 focus-visible:ring-emerald-400/75',
      contactCopiedBtnClass:
        'border-emerald-400/60 bg-emerald-500/22 text-emerald-50 shadow-[0_0_16px_rgba(52,211,153,0.24)]',
      scrollbarClass: 'project-scroll-quail',
    },
  },
  {
    id: 'escaping-pepper',
    slug: 'escaping-pepper',
    title: 'فلفل‌های فراری',
    subtitle: 'آزمایش آب، فلفل سیاه و مایع دست‌شویی؛ چرا میکروب‌ها از صابون فرار می‌کنند؟',
    category: 'science-research',
    categoryLabel: 'علمی و پژوهشی',
    gradeLevel: 'kindergarten-elementary',
    badgeLabel: 'آزمایش علمی کودکستان',
    span: '2x2',
    author: 'ماهان فلامک',
    tags: [
      'فلفل‌های فراری',
      'فلفل های فراری',
      'فلفل سیاه',
      'مایع دست‌شویی',
      'مایع دست',
      'میکروب',
      'کشش سطحی آب',
      'آزمایش علمی',
      'بهداشت دست',
      'ماهان فلامک',
      'کودکستان',
    ],
    detailHeading: 'فلفل‌های فراری',
    detailHook: 'آزمایش آب، فلفل سیاه و مایع دست‌شویی؛ چرا میکروب‌ها از صابون فرار می‌کنند؟',
    overviewParagraphs: [
      'در این آزمایش علمی و کاربردی، نوآموز در ظرفی آب می‌ریزد و مقداری فلفل سیاه روی سطح آن می‌پاشد؛ سپس سر انگشت خود را به مایع دست‌شویی آغشته کرده و وارد آب می‌کند. در این نمایش، ذرات فلفل سیاه در نقش میکروب‌ها قرار می‌گیرند و به‌محض وارد شدن مایع دست‌شویی به آب، به‌سرعت از مرکز ظرف به اطراف پراکنده و فراری می‌شوند.',
      'این آزمایش ساده و هیجان‌انگیز با استفاده از پدیده علمی کاهش کشش سطحی آب توسط شوینده‌ها، به شکلی کاملاً ملموس به کودکان نشان می‌دهد که شست‌وشوی مرتب دست‌ها با آب و مایع دست‌شویی چه نقش مهمی در دور کردن میکروب‌ها و حفظ سلامت دارد.',
    ],
    highlights: [
      {
        id: 'ep-microbe-model',
        title: 'فلفل سیاه در نقش میکروب‌ها',
        description:
          'پاشیدن ذرات فلفل سیاه روی سطح آب برای شبیه‌سازی دیداری و قابل فهم آلودگی‌ها و میکروب‌ها.',
        icon: 'microscope',
      },
      {
        id: 'ep-soap-scatter',
        title: 'پراکندگی فوری با مایع دست‌شویی',
        description:
          'آغشته کردن سر انگشت به مایع دست‌شویی و مشاهده فرار ناگهانی فلفل‌ها به‌سمت لبه‌های ظرف.',
        icon: 'droplet',
      },
      {
        id: 'ep-surface-tension',
        title: 'آشنایی با کشش سطحی آب',
        description:
          'تجربه عملی اثر شوینده‌ها در کاهش کشش سطحی آب به زبانی ساده و کودک‌پسند.',
        icon: 'waves',
      },
      {
        id: 'ep-hygiene-habit',
        title: 'آموزش شیرین بهداشت فردی',
        description:
          'تشویق کودکان به شست‌وشوی منظم و صحیح دست‌ها برای پیشگیری از بیماری‌ها.',
        icon: 'shield',
      },
    ],
    capabilities: [
      'فلفل‌های فراری',
      'آزمایش علمی',
      'کشش سطحی آب',
      'بهداشت دست',
      'پروژه کودکستان',
    ],
    creator: {
      fullName: 'ماهان فلامک',
      monogram: 'م',
      gradeAndMajor: 'کودکستان',
      festivalSection: 'علمی و پژوهشی',
      role: 'نوآموز آزمایشگر',
      bio: 'نوآموز کنجکاو و علاقه‌مند به انجام آزمایش‌های علمی جذاب و یادگیری اصول بهداشت از طریق تجربه عملی.',
    },
    contactLinks: [],
    mediaTabs: ['video'],
    theme: {
      id: 'pepper-aqua-bubble',
      rimGradient:
        'linear-gradient(90deg, transparent 4%, #38BDF8 26%, #2DD4BF 54%, #7DD3FC 82%, transparent 96%)',
      primaryHex: '#38BDF8',
      secondaryHex: '#2DD4BF',
      modalSurfaceClass:
        'border-sky-400/24 bg-[#050C14]/97 shadow-[0_32px_95px_rgba(3,8,15,0.94),0_0_54px_rgba(56,189,248,0.16),0_0_32px_rgba(45,212,191,0.12)]',
      modalHeaderClass: 'bg-[#050C14]/94',
      badgeClass:
        'border-sky-400/38 bg-sky-500/16 text-sky-100 shadow-[0_0_12px_rgba(56,189,248,0.2)]',
      closeButtonClass:
        'hover:border-teal-300/50 hover:bg-teal-400/14 focus-visible:ring-sky-400/75',
      hookTextClass: 'text-teal-300',
      highlightCardClass:
        'border-sky-300/[0.11] bg-[#0A1520]/86 hover:border-teal-300/42',
      highlightIconBoxClass: 'border-sky-400/26 bg-sky-500/[0.1]',
      creatorCardClass:
        'border-sky-400/22 bg-gradient-to-b from-[#0B1724]/95 to-[#050C14]/95',
      avatarGlowCss:
        'radial-gradient(circle, rgba(56,189,248,0.34) 0%, rgba(45,212,191,0.18) 55%, transparent 78%)',
      avatarCircleClass:
        'border-sky-400/50 bg-gradient-to-br from-[#0B2A42] to-[#0A3030] shadow-[0_10px_28px_rgba(56,189,248,0.24)]',
      metaIconPrimaryClass: 'text-sky-300',
      metaIconSecondaryClass: 'text-teal-300',
      activeTabClass:
        'border-sky-400/52 bg-gradient-to-l from-sky-500/30 via-teal-400/22 to-cyan-500/22 shadow-[0_0_22px_rgba(56,189,248,0.24)]',
      videoEmptyClass:
        'border-sky-400/24 bg-gradient-to-b from-[#081320] to-[#04080E]',
      videoIconBoxClass:
        'border-sky-400/38 bg-sky-500/15 text-sky-200 shadow-[0_0_26px_rgba(56,189,248,0.22)]',
      videoPathBadgeClass: 'border-teal-300/32 text-teal-200',
      contactCardClass:
        'border-sky-300/[0.12] bg-[#09141F]/90 hover:border-sky-400/52 hover:bg-sky-500/[0.09] hover:shadow-[0_0_26px_rgba(56,189,248,0.2)]',
      contactIconBoxClass:
        'border-teal-300/25 bg-[#04080E]/80 text-sky-300',
      contactCopyBtnClass:
        'border-sky-300/[0.14] bg-[#04080E]/80 text-sky-100/80 hover:border-sky-400/48 hover:bg-sky-500/16 hover:text-sky-100 focus-visible:ring-sky-400/75',
      contactCopiedBtnClass:
        'border-sky-400/60 bg-sky-500/22 text-sky-50 shadow-[0_0_16px_rgba(56,189,248,0.24)]',
      scrollbarClass: 'project-scroll-pepper',
    },
  },
  {
    id: 'day-and-night',
    slug: 'day-and-night',
    title: 'شب و روز',
    subtitle: 'چگونه خورشید و چرخش زمین، روشنایی روز و آرامش شب را می‌سازند؟',
    category: 'science-research',
    categoryLabel: 'علمی و پژوهشی',
    gradeLevel: 'kindergarten-elementary',
    badgeLabel: 'نجوم کودکستان',
    span: '2x2',
    author: 'مدیسا رخشان',
    tags: [
      'شب و روز',
      'روز و شب',
      'چرخش زمین',
      'خورشید',
      'ماه و ستاره',
      'نجوم کودکستان',
      'مدیسا رخشان',
      'کودکستان',
    ],
    detailHeading: 'شب و روز',
    detailHook: 'چگونه خورشید و چرخش زمین، روشنایی روز و آرامش شب را می‌سازند؟',
    overviewParagraphs: [
      'طرح «شب و روز» یک پروژه علمی کودکستانی است که یکی از ملموس‌ترین پدیده‌های طبیعت، یعنی پیدایش روز و شب را به زبانی شیرین و تصویری توضیح می‌دهد. در این ویدیو نشان داده می‌شود که با چرخش کره زمین به دور محور خودش، بخشی از زمین که رو به خورشید قرار می‌گیرد روشن و روز می‌شود و بخش پشت به خورشید در تاریکی شب فرو می‌رود.',
      'این پروژه به کودکان کمک می‌کند تفاوت آسمان روز و شب، نقش خورشید به‌عنوان منبع نور و گرما، و حضور ماه و ستارگان در شب را درک کنند و پیوند آن را با نظم زندگی روزمره، فعالیت و استراحت بشناسند.',
    ],
    highlights: [
      {
        id: 'dn-earth-spin',
        title: 'چرخش زمین به دور خود',
        description:
          'آشنایی ساده با حرکت وضعی زمین به‌عنوان دلیل اصلی تغییر پیوسته روز و شب.',
        icon: 'orbit',
      },
      {
        id: 'dn-sunlight',
        title: 'خورشید؛ منبع نور و گرمای روز',
        description:
          'درک نقش تابش نور خورشید در روشن شدن نیمکره روز و ایجاد گرما برای موجودات زنده.',
        icon: 'lightbulb',
      },
      {
        id: 'dn-night-sky',
        title: 'آسمان شب، ماه و ستارگان',
        description:
          'شناخت جلوه آسمان در هنگام شب و تفاوت‌های دیداری روز و شب در طبیعت.',
        icon: 'moons',
      },
      {
        id: 'dn-daily-rhythm',
        title: 'نظم طبیعی شبانه‌روز',
        description:
          'آشنایی با گردش زمان و پیوند آن با فعالیت و یادگیری در روز و استراحت در شب.',
        icon: 'hourglass',
      },
    ],
    capabilities: [
      'شب و روز',
      'چرخش زمین',
      'خورشید و ماه',
      'نجوم کودکستان',
      'پروژه کودکستان',
    ],
    creator: {
      fullName: 'مدیسا رخشان',
      monogram: 'م',
      gradeAndMajor: 'کودکستان',
      festivalSection: 'علمی و پژوهشی',
      role: 'نوآموز پژوهشگر',
      bio: 'نوآموز کنجکاو کودکستان، علاقه‌مند به آسمان، خورشید، ماه و شناخت چرایی پدیده‌های روزمره طبیعت.',
    },
    contactLinks: [],
    mediaTabs: ['video'],
    theme: {
      id: 'day-night-duality',
      rimGradient:
        'linear-gradient(90deg, transparent 4%, #FBBF24 26%, #FB923C 48%, #818CF8 78%, transparent 96%)',
      primaryHex: '#FBBF24',
      secondaryHex: '#818CF8',
      modalSurfaceClass:
        'border-indigo-400/24 bg-[#090B17]/97 shadow-[0_32px_95px_rgba(5,6,15,0.94),0_0_54px_rgba(251,191,36,0.14),0_0_34px_rgba(129,140,248,0.16)]',
      modalHeaderClass: 'bg-[#090B17]/94',
      badgeClass:
        'border-indigo-400/38 bg-indigo-500/16 text-indigo-100 shadow-[0_0_12px_rgba(129,140,248,0.2)]',
      closeButtonClass:
        'hover:border-amber-300/50 hover:bg-amber-400/14 focus-visible:ring-indigo-400/75',
      hookTextClass: 'text-amber-300',
      highlightCardClass:
        'border-indigo-300/[0.11] bg-[#111428]/86 hover:border-amber-300/42',
      highlightIconBoxClass: 'border-indigo-400/26 bg-indigo-500/[0.1]',
      creatorCardClass:
        'border-indigo-400/22 bg-gradient-to-b from-[#13172C]/95 to-[#090B17]/95',
      avatarGlowCss:
        'radial-gradient(circle, rgba(251,191,36,0.32) 0%, rgba(129,140,248,0.22) 55%, transparent 78%)',
      avatarCircleClass:
        'border-amber-300/50 bg-gradient-to-br from-[#3D2B0B] to-[#1D224D] shadow-[0_10px_28px_rgba(129,140,248,0.24)]',
      metaIconPrimaryClass: 'text-amber-300',
      metaIconSecondaryClass: 'text-indigo-300',
      activeTabClass:
        'border-indigo-400/52 bg-gradient-to-l from-amber-500/26 via-indigo-500/26 to-purple-500/22 shadow-[0_0_22px_rgba(129,140,248,0.24)]',
      videoEmptyClass:
        'border-indigo-400/24 bg-gradient-to-b from-[#101325] to-[#060711]',
      videoIconBoxClass:
        'border-amber-300/38 bg-amber-400/15 text-amber-200 shadow-[0_0_26px_rgba(251,191,36,0.22)]',
      videoPathBadgeClass: 'border-indigo-400/32 text-indigo-200',
      contactCardClass:
        'border-indigo-300/[0.12] bg-[#0F1224]/90 hover:border-amber-300/52 hover:bg-indigo-500/[0.09] hover:shadow-[0_0_26px_rgba(129,140,248,0.2)]',
      contactIconBoxClass:
        'border-amber-300/25 bg-[#060711]/80 text-amber-300',
      contactCopyBtnClass:
        'border-indigo-300/[0.14] bg-[#060711]/80 text-indigo-100/80 hover:border-amber-300/48 hover:bg-indigo-500/16 hover:text-indigo-100 focus-visible:ring-indigo-400/75',
      contactCopiedBtnClass:
        'border-indigo-400/60 bg-indigo-500/22 text-indigo-50 shadow-[0_0_16px_rgba(129,140,248,0.24)]',
      scrollbarClass: 'project-scroll-daynight',
    },
  },
  {
    id: 'solar-system-kids',
    slug: 'solar-system-kids',
    title: 'منظومه شمسی',
    subtitle: 'سفر به دنیای شگفت‌انگیز خورشید و هشت سیاره در مدارهای کیهانی',
    category: 'science-research',
    categoryLabel: 'علمی و پژوهشی',
    gradeLevel: 'kindergarten-elementary',
    badgeLabel: 'نجوم کودکستان',
    span: '2x2',
    author: 'هومان سیروس',
    tags: [
      'منظومه شمسی',
      'خورشید',
      'سیاره‌ها',
      'سیاره ها',
      'عطارد',
      'زهره',
      'زمین',
      'مریخ',
      'مشتری',
      'زحل',
      'اورانوس',
      'نپتون',
      'فضا و نجوم',
      'هومان سیروس',
      'هرمان سیروس',
      'کودکستان',
    ],
    detailHeading: 'منظومه شمسی',
    detailHook: 'سفر به دنیای شگفت‌انگیز خورشید و هشت سیاره در مدارهای کیهانی',
    overviewParagraphs: [
      'پروژه «منظومه شمسی» سفری آموزنده و جذاب به فضای بیکران برای آشنایی با خورشید و سیاره‌هایی است که در مدارهای منظم به دور آن می‌چرخند. در این ویدیو، نوآموز با زبانی کودکانه و دقیق، ستاره درخشان خورشید و هشت سیاره منظومه شمسی (عطارد، زهره، زمین، مریخ، مشتری، زحل، اورانوس و نپتون) و ویژگی‌های برجسته هرکدام را معرفی می‌کند.',
      'این طرح با هدف شکوفایی علاقه به علم نجوم در دوره کودکستان، به کودکان نشان می‌دهد که سیاره آبی ما «زمین» در چه جایگاه ویژه‌ای نسبت به خورشید قرار گرفته و چگونه نظم شگفت‌انگیز منظومه شمسی امکان زندگی را فراهم کرده است.',
    ],
    highlights: [
      {
        id: 'ss-sun-center',
        title: 'خورشید در مرکز منظومه',
        description:
          'معرفی خورشید به‌عنوان ستاره مرکزی که با نور و گرمای خود به تمام سیاره‌ها انرژی می‌بخشد.',
        icon: 'flame',
      },
      {
        id: 'ss-eight-planets',
        title: 'شناخت هشت سیاره و ترتیب مدارها',
        description:
          'آشنایی با نام، اندازه و جایگاه هشت سیاره از نزدیک‌ترین سیاره (عطارد) تا دوردست‌ترین (نپتون).',
        icon: 'orbit',
      },
      {
        id: 'ss-planet-wonders',
        title: 'ویژگی‌های شگفت‌انگیز سیاره‌ها',
        description:
          'مرور نکات جذاب فضایی مانند سیاره سرخ مریخ، بزرگی مشتری و حلقه‌های زیبای زحل.',
        icon: 'telescope',
      },
      {
        id: 'ss-earth-home',
        title: 'جایگاه ویژه سیاره زمین',
        description:
          'درک اهمیت کره زمین به‌عنوان خانه سرسبز و پرآب انسان‌ها و جانداران در منظومه شمسی.',
        icon: 'planet',
      },
    ],
    capabilities: [
      'منظومه شمسی',
      'خورشید و سیاره‌ها',
      'نجوم کودکستان',
      'فضا و کیهان',
      'پروژه کودکستان',
    ],
    creator: {
      fullName: 'هومان سیروس',
      monogram: 'ه',
      gradeAndMajor: 'کودکستان',
      festivalSection: 'علمی و پژوهشی',
      role: 'نوآموز پژوهشگر',
      bio: 'نوآموز علاقه‌مند به فضا، سیاره‌ها و کشف شگفتی‌های منظومه شمسی و آسمان شب.',
    },
    contactLinks: [],
    mediaTabs: ['video'],
    theme: {
      id: 'solar-system-cosmos',
      rimGradient:
        'linear-gradient(90deg, transparent 4%, #F59E0B 26%, #38BDF8 54%, #F472B6 82%, transparent 96%)',
      primaryHex: '#F59E0B',
      secondaryHex: '#38BDF8',
      modalSurfaceClass:
        'border-amber-400/24 bg-[#050813]/97 shadow-[0_32px_95px_rgba(3,5,13,0.94),0_0_54px_rgba(245,158,11,0.16),0_0_32px_rgba(56,189,248,0.14)]',
      modalHeaderClass: 'bg-[#050813]/94',
      badgeClass:
        'border-amber-400/38 bg-amber-500/16 text-amber-100 shadow-[0_0_12px_rgba(245,158,11,0.2)]',
      closeButtonClass:
        'hover:border-sky-400/50 hover:bg-sky-500/14 focus-visible:ring-amber-400/75',
      hookTextClass: 'text-sky-300',
      highlightCardClass:
        'border-amber-300/[0.11] bg-[#0B1022]/86 hover:border-sky-400/42',
      highlightIconBoxClass: 'border-amber-400/26 bg-amber-500/[0.1]',
      creatorCardClass:
        'border-amber-400/22 bg-gradient-to-b from-[#0D1326]/95 to-[#050813]/95',
      avatarGlowCss:
        'radial-gradient(circle, rgba(245,158,11,0.34) 0%, rgba(56,189,248,0.2) 55%, transparent 78%)',
      avatarCircleClass:
        'border-amber-400/50 bg-gradient-to-br from-[#3D2508] to-[#0B2340] shadow-[0_10px_28px_rgba(245,158,11,0.24)]',
      metaIconPrimaryClass: 'text-amber-300',
      metaIconSecondaryClass: 'text-sky-300',
      activeTabClass:
        'border-amber-400/52 bg-gradient-to-l from-amber-500/30 via-sky-500/22 to-pink-500/20 shadow-[0_0_22px_rgba(245,158,11,0.24)]',
      videoEmptyClass:
        'border-amber-400/24 bg-gradient-to-b from-[#0A0F20] to-[#04060E]',
      videoIconBoxClass:
        'border-amber-400/38 bg-amber-500/15 text-amber-200 shadow-[0_0_26px_rgba(245,158,11,0.22)]',
      videoPathBadgeClass: 'border-sky-400/32 text-sky-200',
      contactCardClass:
        'border-amber-300/[0.12] bg-[#0A0E1E]/90 hover:border-amber-400/52 hover:bg-amber-500/[0.09] hover:shadow-[0_0_26px_rgba(245,158,11,0.2)]',
      contactIconBoxClass:
        'border-sky-400/25 bg-[#04060E]/80 text-amber-300',
      contactCopyBtnClass:
        'border-amber-300/[0.14] bg-[#04060E]/80 text-amber-100/80 hover:border-amber-400/48 hover:bg-amber-500/16 hover:text-amber-100 focus-visible:ring-amber-400/75',
      contactCopiedBtnClass:
        'border-amber-400/60 bg-amber-500/22 text-amber-50 shadow-[0_0_16px_rgba(245,158,11,0.24)]',
      scrollbarClass: 'project-scroll-solarsystem',
    },
  },
  {
    id: 'persian-voice-podcast',
    slug: 'persian-voice-podcast',
    title: 'پادکست هوشمند با صدای نویسنده',
    subtitle: 'زنده نگه‌داشتن صدای اصیل',
    category: 'ai',
    categoryLabel: 'هوش مصنوعی',
    gradeLevel: 'secondary',
    badgeLabel: 'هوش مصنوعی و ادبیات',
    span: '2x2',
    author: 'ماهان فاموری، یاسین هنر و رهام آقابیگی',
    tags: [
      'پادکست هوشمند با صدای نویسنده',
      'تبدیل متن نویسنده به صدای نویسنده',
      'صدای اصیل',
      'پادکست',
      'ادبیات',
      'هوش مصنوعی',
      'نویسندگان و شاعران',
      'ماهان فاموری',
      'یاسین هنر',
      'رهام آقابیگی',
      'رهام آقا بیگی',
      'پایه هشتم',
    ],
    detailHeading: 'پادکست هوشمند با صدای نویسنده',
    detailHook: 'زنده نگه‌داشتن صدای اصیل',
    overviewParagraphs: [
      'این پروژه با کمک هوش مصنوعی طراحی شده و هدف آن تبدیل متن نویسنده به صدای نویسنده در قالب پادکست است تا آثار ادبی با صدای اصیل خالق اثر شنیده شوند.',
      'تمرکز این طرح بر زنده نگه‌داشتن صدای اصیل پارسی و تولید پادکست از آثار شاعران و نویسندگان با بهره‌گیری از فناوری هوش مصنوعی است.',
    ],
    highlights: [
      {
        id: 'pvp-authentic-voice',
        title: 'زنده نگه‌داشتن صدای اصیل شاعران و نویسندگان',
        description:
          'حفظ و بازآفرینی صدای اصیل پارسی برای آشنایی بیشتر با آثار شاعران و نویسندگان.',
        icon: 'audio',
      },
      {
        id: 'pvp-author-podcast',
        title: 'پادکست با صدای نویسنده',
        description:
          'تبدیل متن نویسنده به صدای نویسنده به‌صورت پادکست شنیداری.',
        icon: 'radio',
      },
      {
        id: 'pvp-ai-generation',
        title: 'ساخت پادکست با هوش مصنوعی',
        description:
          'بهره‌گیری از فناوری هوش مصنوعی برای تولید صدا و آماده‌سازی قسمت‌های پادکست.',
        icon: 'cpu',
      },
      {
        id: 'pvp-first-experience',
        title: 'تجربه پیوند ادبیات و فناوری',
        description:
          'ایده‌ای برای پیوند ادبیات فارسی با ابزارهای نوین تولید محتوای صوتی.',
        icon: 'bookOpen',
      },
    ],
    capabilities: [
      'صدای اصیل',
      'پادکست',
      'ادبیات',
      'هوش مصنوعی',
      'نویسندگان و شاعران',
    ],
    creator: {
      fullName: 'ماهان فاموری، یاسین هنر و رهام آقابیگی',
      monogram: 'م',
      gradeAndMajor: 'پایه هشتم — هوش مصنوعی و ادبیات',
      festivalSection: 'هوش مصنوعی',
      role: 'ماهان فاموری (سرگروه و پژوهش صدا)، یاسین هنر (ساخت صدا و فناوری)، رهام آقابیگی (تکمیل پادکست‌ها)',
      bio: 'گروه دانش‌آموزی پایه هشتم علاقه‌مند به هوش مصنوعی و ادبیات فارسی با هدف زنده نگه‌داشتن صدای اصیل پارسی.',
    },
    contactLinks: [],
    mediaTabs: [],
    theme: {
      id: 'persian-podcast-slate',
      rimGradient:
        'linear-gradient(90deg, transparent 6%, #F59E0B 38%, #CBD5E1 68%, transparent 94%)',
      primaryHex: '#F59E0B',
      secondaryHex: '#94A3B8',
      modalSurfaceClass:
        'border-amber-400/20 bg-[#0D0C0F]/97 shadow-[0_32px_95px_rgba(6,6,8,0.92),0_0_44px_rgba(245,158,11,0.12)]',
      modalHeaderClass: 'bg-[#0D0C0F]/94',
      badgeClass:
        'border-amber-400/34 bg-amber-500/14 text-amber-100',
      closeButtonClass:
        'hover:border-amber-400/48 hover:bg-amber-500/12 focus-visible:ring-amber-400/75',
      hookTextClass: 'text-amber-300',
      highlightCardClass:
        'border-white/[0.09] bg-[#151318]/86 hover:border-amber-400/38',
      highlightIconBoxClass: 'border-amber-400/24 bg-amber-500/[0.09]',
      creatorCardClass:
        'border-amber-400/18 bg-gradient-to-b from-[#16141A]/95 to-[#0D0C0F]/95',
      avatarGlowCss:
        'radial-gradient(circle, rgba(245,158,11,0.28) 0%, rgba(148,163,184,0.14) 55%, transparent 78%)',
      avatarCircleClass:
        'border-amber-400/44 bg-gradient-to-br from-[#34230B] to-[#1E222A] shadow-[0_10px_26px_rgba(245,158,11,0.18)]',
      metaIconPrimaryClass: 'text-amber-300',
      metaIconSecondaryClass: 'text-slate-300',
      activeTabClass:
        'border-amber-400/48 bg-amber-500/20 shadow-[0_0_18px_rgba(245,158,11,0.2)]',
      videoEmptyClass:
        'border-amber-400/20 bg-gradient-to-b from-[#151318] to-[#0A090C]',
      videoIconBoxClass:
        'border-amber-400/34 bg-amber-500/12 text-amber-200',
      videoPathBadgeClass: 'border-slate-400/30 text-slate-200',
      contactCardClass:
        'border-white/[0.1] bg-[#141217]/90 hover:border-amber-400/45 hover:bg-amber-500/[0.08]',
      contactIconBoxClass:
        'border-slate-400/25 bg-[#0A090C]/80 text-amber-300',
      contactCopyBtnClass:
        'border-white/[0.12] bg-[#0A090C]/80 text-slate-200/80 hover:border-amber-400/45 hover:bg-amber-500/14 hover:text-amber-100 focus-visible:ring-amber-400/75',
      contactCopiedBtnClass:
        'border-amber-400/55 bg-amber-500/20 text-amber-50',
      scrollbarClass: 'project-scroll-podcast',
    },
  },
  {
    id: 'cipherlab-pro',
    slug: 'cipherlab-pro',
    title: 'CipherLab Pro',
    subtitle: 'بومی‌سازی‌شده و رایگان — ابزار حرفه‌ای رمزنگاری و تحلیل داده',
    category: 'coding',
    categoryLabel: 'کدنویسی',
    gradeLevel: 'secondary',
    badgeLabel: 'امنیت و رمزنگاری',
    span: '2x2',
    author: 'طاها ظهرابی',
    tags: [
      'CipherLab Pro',
      'CipherLab',
      'طاها ظهرابی',
      'پایه نهم',
      'رمزنگاری',
      'تحلیل داده',
      'AES',
      'XOR',
      'Hex',
      'Hash',
      'q-bit',
      'aec',
      'analyzer',
      'anlazer',
      'امنیت اطلاعات',
      'بومی‌سازی‌شده',
      'رایگان',
      'کدنویسی',
    ],
    detailHeading: 'CipherLab Pro',
    detailHook: 'بومی‌سازی‌شده و رایگان — محیط یکپارچه رمزنگاری و تحلیل داده‌های رمزنگاری‌شده',
    overviewParagraphs: [
      'CipherLab Pro یک ابزار حرفه‌ای رمزنگاری و تحلیل داده است که امکاناتی مانند رمزنگاری AES، تحلیل XOR، پردازش Hex، تولید هش و رمزگذاری و رمزگشایی اطلاعات را در یک محیط یکپارچه ارائه می‌دهد. هدف آن فراهم‌کردن محیطی کاربردی برای یادگیری، آزمایش و بررسی الگوریتم‌های رمزنگاری است.',
      'همچنین CipherLab Pro با طراحی ماژولار و رابط کاربری ساده، امکان دسترسی سریع به ابزارهای مختلف رمزنگاری را فراهم می‌کند. این پروژه با هدف افزایش امنیت اطلاعات، شناخت بهتر الگوریتم‌ها و ساده‌سازی فرایند تحلیل داده‌های رمزنگاری‌شده توسعه یافته است.',
    ],
    highlights: [
      {
        id: 'clp-free',
        title: 'رایگان و در دسترس',
        description:
          'ارائه کامل ابزارهای رمزنگاری و تحلیل داده به‌صورت کاملاً رایگان برای یادگیری و آزمایش.',
        icon: 'sparkles',
      },
      {
        id: 'clp-localized',
        title: 'بومی‌سازی‌شده',
        description:
          'طراحی و پیاده‌سازی بومی‌سازی‌شده متناسب با نیاز کاربران و علاقه‌مندان به امنیت اطلاعات.',
        icon: 'shield',
      },
      {
        id: 'clp-easy-decrypt',
        title: 'رمزگشای ساده و یکپارچه',
        description:
          'رمزگذاری و رمزگشایی سریع با پشتیبانی از AES، تحلیل XOR، پردازش Hex و تولید هش.',
        icon: 'cpu',
      },
      {
        id: 'clp-modular-ui',
        title: 'طراحی ماژولار و بدون دردسر',
        description:
          'رابط کاربری ساده و ماژولار برای دسترسی فوری و بی‌دردسر به ابزارهای تحلیل داده‌های رمزنگاری‌شده.',
        icon: 'layers',
      },
    ],
    capabilities: [
      'AES',
      'XOR',
      'Hex',
      'Q-Bit & Hash',
      'تحلیل داده',
      'بومی‌سازی‌شده و رایگان',
    ],
    creator: {
      fullName: 'طاها ظهرابی',
      monogram: 'ط',
      gradeAndMajor: 'پایه نهم',
      festivalSection: 'کدنویسی',
      role: 'طراح و توسعه‌دهنده CipherLab Pro',
      bio: 'دانش‌آموز پایه نهم و توسعه‌دهنده ابزار رایگان و بومی‌سازی‌شده CipherLab Pro در حوزه رمزنگاری، امنیت اطلاعات و تحلیل داده.',
    },
    contactLinks: [
      {
        id: 'github',
        label: 'مخزن گیت‌هاب',
        subLabel: 'github.com/tahazo2012/CipherLab-Pro',
        href: 'https://github.com/tahazo2012/CipherLab-Pro',
        copyValue: 'https://github.com/tahazo2012/CipherLab-Pro',
      },
      {
        id: 'website',
        label: 'دیاگرام معماری (GitDiagram)',
        subLabel: 'gitdiagram.com/tahazo2012/cipherlab-pro',
        href: 'https://gitdiagram.com/tahazo2012/cipherlab-pro',
        copyValue: 'https://gitdiagram.com/tahazo2012/cipherlab-pro',
      },
      {
        id: 'phone',
        label: 'شماره تماس',
        subLabel: '09339396956',
        href: 'tel:09339396956',
        copyValue: '09339396956',
      },
      {
        id: 'telegram',
        label: 'تلگرام',
        subLabel: '@tahazo26',
        href: 'https://t.me/tahazo26',
        copyValue: '@tahazo26',
      },
    ],
    mediaTabs: ['gallery'],
    theme: {
      id: 'cipherlab-matrix-emerald',
      rimGradient:
        'linear-gradient(90deg, transparent 4%, #10B981 26%, #06B6D4 54%, #6EE7B7 82%, transparent 96%)',
      primaryHex: '#10B981',
      secondaryHex: '#06B6D4',
      modalSurfaceClass:
        'border-emerald-400/24 bg-[#050C0D]/97 shadow-[0_32px_95px_rgba(2,10,9,0.94),0_0_54px_rgba(16,185,129,0.16),0_0_32px_rgba(6,182,212,0.12)]',
      modalHeaderClass: 'bg-[#050C0D]/94',
      badgeClass:
        'border-emerald-400/38 bg-emerald-500/16 text-emerald-100 shadow-[0_0_12px_rgba(16,185,129,0.2)]',
      closeButtonClass:
        'hover:border-cyan-400/50 hover:bg-cyan-500/14 focus-visible:ring-emerald-400/75',
      hookTextClass: 'text-cyan-300',
      highlightCardClass:
        'border-emerald-300/[0.11] bg-[#0A1617]/86 hover:border-cyan-400/42',
      highlightIconBoxClass: 'border-emerald-400/26 bg-emerald-500/[0.1]',
      creatorCardClass:
        'border-emerald-400/22 bg-gradient-to-b from-[#0B1819]/95 to-[#050C0D]/95',
      avatarGlowCss:
        'radial-gradient(circle, rgba(16,185,129,0.34) 0%, rgba(6,182,212,0.18) 55%, transparent 78%)',
      avatarCircleClass:
        'border-emerald-400/50 bg-gradient-to-br from-[#0A3327] to-[#0B2A38] shadow-[0_10px_28px_rgba(16,185,129,0.24)]',
      metaIconPrimaryClass: 'text-emerald-300',
      metaIconSecondaryClass: 'text-cyan-300',
      activeTabClass:
        'border-emerald-400/52 bg-gradient-to-l from-emerald-500/30 via-cyan-500/22 to-teal-500/22 shadow-[0_0_22px_rgba(16,185,129,0.24)]',
      videoEmptyClass:
        'border-emerald-400/24 bg-gradient-to-b from-[#081516] to-[#030709]',
      videoIconBoxClass:
        'border-emerald-400/38 bg-emerald-500/15 text-emerald-200 shadow-[0_0_26px_rgba(16,185,129,0.22)]',
      videoPathBadgeClass: 'border-cyan-400/32 text-cyan-200',
      contactCardClass:
        'border-emerald-300/[0.12] bg-[#091516]/90 hover:border-emerald-400/52 hover:bg-emerald-500/[0.09] hover:shadow-[0_0_26px_rgba(16,185,129,0.2)]',
      contactIconBoxClass:
        'border-cyan-400/25 bg-[#030709]/80 text-emerald-300',
      contactCopyBtnClass:
        'border-emerald-300/[0.14] bg-[#030709]/80 text-emerald-100/80 hover:border-emerald-400/48 hover:bg-emerald-500/16 hover:text-emerald-100 focus-visible:ring-emerald-400/75',
      contactCopiedBtnClass:
        'border-emerald-400/60 bg-emerald-500/22 text-emerald-50 shadow-[0_0_16px_rgba(16,185,129,0.24)]',
      scrollbarClass: 'project-scroll-cipherlab',
    },
  },
];
