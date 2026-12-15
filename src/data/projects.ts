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
    theme: {
      id: 'mitrax-obsidian-blue',
      rimGradient:
        'linear-gradient(90deg, transparent 4%, #06B6D4 24%, #38BDF8 50%, #3B82F6 76%, transparent 96%)',
      primaryHex: '#38BDF8',
      secondaryHex: '#3B82F6',
      modalSurfaceClass:
        'border-cyan-400/20 bg-[#070A12]/97 shadow-[0_32px_95px_rgba(0,0,0,0.88),0_0_56px_rgba(56,189,248,0.16)]',
      scrollbarClass: 'project-scroll-blue',
    },
  },
];
