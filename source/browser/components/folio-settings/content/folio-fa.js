/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */

// Persian (fa) for the settings page, 2026-12-30.
// The page's strings are English in the code. Instead of touching every one of them, this file keeps a
// dictionary from the English text to its Persian translation and swaps it in the DOM after each render.
// Untranslated text simply stays English, so the dictionary can grow one entry at a time, and every
// entry here is the whole string, exactly as written in the code.
// RTL: the document direction is flipped for Persian, and the RTL block at the end of about-folio.css
// patches the few rules that use physical left/right where the direction matters.
(() => {
  const locale = (Services.locale.appLocaleAsBCP47 || "en-US").toLowerCase();
  if (!locale.startsWith("fa")) return;

  const FA = {
    // ---- the page frame ----
    Settings: "تنظیمات",
    Search: "جستجو",
    Back: "بازگشت",
    Close: "بستن",
    Done: "انجام شد",
    Cancel: "لغو",
    Save: "ذخیره",
    Open: "باز کردن",
    Add: "افزودن",
    Remove: "حذف",
    Reset: "بازنشانی",
    On: "روشن",
    Off: "خاموش",
    "New tab": "تب جدید",
    "New window": "پنجره جدید",

    // ---- sections ----
    Appearance: "ظاهر",
    Tabs: "تب‌ها",
    Privacy: "حریم خصوصی",
    AI: "هوش مصنوعی",
    Community: "اجتماع کاربری",
    Performance: "کارایی",
    Keys: "کلیدها",
    Sounds: "صداها",

    // ---- the main cards: heads ----
    "Quick settings": "تنظیمات سریع",
    "Browser layout": "چیدمان مرورگر",
    "Address bar": "نوار آدرس",
    "Page size": "اندازه صفحه",
    "Wallpaper theme": "تم والپیپر",
    "Wallpaper glass": "شیشه والپیپر",
    "See-through window": "پنجره شفاف",
    "Tab style": "ظاهر تب‌ها",
    Sidebar: "نوار کناری",
    "Page card": "قاب صفحه",
    "Toolbar buttons": "دکمه‌های نوار ابزار",
    "Address bar buttons": "دکمه‌های نوار آدرس",
    Spaces: "Spaceها",
    "Tab Islands": "جزیره‌های تب",
    "Space routing": "مسیریابی Space",
    Essentials: "ضروری‌ها",
    Hibernation: "خواب زمستانی",
    "Dutil on your phone": "Dutil روی گوشی",
    "Dutil on Discord": "Dutil در دیسکورد",
    "Support Dutil": "حمایت از Dutil",
    "RAM limiter": "محدودکننده RAM",
    "CPU limiter": "محدودکننده CPU",
    "Back and Forward": "عقب و جلو",
    "Show keys as you press them": "نمایش کلیدها هنگام فشردن",
    "Keyboard Shortcuts": "میان‌برهای صفحه‌کلید",
    Volume: "صدا",
    "Background music": "موسیقی پس‌زمینه",
    "Typing sounds": "صدای تایپ",
    Agents: "Agentها",
    "AI assistants": "دستیارهای هوش مصنوعی",
    "Mozilla account and sync": "حساب Mozilla و همگام‌سازی",
    "Import from Arc": "ورود از Arc",
    "Default search engine": "موتور جستجوی پیش‌فرض",
    "My search shortcuts": "میان‌برهای جستجوی من",
    "More search settings": "تنظیمات بیشتر جستجو",
    "Ad blocker": "مسدودکننده تبلیغات",
    "What leaves your browser": "چه چیزی از مرورگر شما خارج می‌شود",
    "What Dutil may download": "آنچه Dutil ممکن است دانلود کند",
    "Protected video": "ویدیوی محافظت‌شده",

    // ---- the main cards: one-line texts ----
    "The things people change most.": "چیزهایی که بیشتر از همه تغییر می‌دهند.",
    "Where your tabs and the address bar sit.": "جای تب‌ها و نوار آدرس.",
    "Where the address bar opens when you use it.": "جای باز شدن نوار آدرس هنگام استفاده.",
    "How big websites look. Bigger only for the sites you choose.": "اندازه نمایش سایت‌ها. بزرگ‌تر فقط برای سایت‌هایی که انتخاب کنید.",
    "Colors and a blurred sidebar, taken from an image.": "رنگ‌ها و نوار کناری مات‌شده، از یک تصویر.",
    "How tabs look in the sidebar.": "ظاهر تب‌ها در نوار کناری.",
    "Your tabs, spaces and Essentials.": "تب‌ها، Spaceها و ضروری‌های شما.",
    "The frame around the page.": "قاب دور صفحه.",
    "Hiding a button only removes it from view.": "پنهان کردن یک دکمه فقط آن را از دید دور می‌کند.",
    "Buttons inside the address bar.": "دکمه‌های داخل نوار آدرس.",
    "A space is a set of tabs with its own folders.": "Space مجموعه‌ای از تب‌ها با پوشه‌های خودش است.",
    "Sites pinned to the top of the sidebar.": "سایت‌های سنجاق‌شده به بالای نوار کناری.",
    "Give your channel or page a helper. It works in its own tabs while you browse, and asks before it posts.":
      "به کانال یا صفحه‌تان یک کمک‌کننده بدهید. در تب‌های خودش کار می‌کند و قبل از انتشار می‌پرسد.",
    "Sign in to sync bookmarks, passwords and tabs between your devices.":
      "برای همگام‌سازی نشانک‌ها، رمزها و تب‌ها بین دستگاه‌ها وارد شوید.",
    "Your Arc spaces, folders, pinned tabs and Favorites.": "Spaceها، پوشه‌ها، تب‌های سنجاق‌شده و علاقه‌مندی‌های Arc شما.",
    "Used when you search from the address bar.": "هنگام جستجو از نوار آدرس استفاده می‌شود.",
    "Search shortcuts, suggestions and other engines.": "میان‌برهای جستجو، پیشنهادها و موتورهای دیگر.",
    "Dutil is set up to send nothing to Mozilla.": "Dutil طوری تنظیم شده که چیزی به Mozilla نفرستد.",
    "Netflix, Spotify, Disney+ and other sites that lock their videos (DRM).":
      "نتفلیکس، اسپاتیفای، دیزنی‌پلاس و سایت‌های دیگری که ویدیویشان را قفل می‌کنند (DRM).",
    "Calm music while you browse. Ten tracks, or your own.": "موسیقی آرام هنگام مرور. ده قطعه، یا قطعه‌های خودتان.",
    "The sound of a real keyboard as you type.": "صدای یک صفحه‌کلید واقعی هنگام تایپ.",
    "How loud Dutil's sounds are.": "بلندی صدای صداهای Dutil.",

    // ---- layout, spaces and essentials ----
    Vertical: "عمودی",
    "A sidebar with the address bar inside it. No top bar.": "نوار کناری با نوار آدرس در داخلش. بدون نوار بالا.",
    Horizontal: "افقی",
    "A top bar across the window, with the sidebar beside the page.": "نوار بالا در عرض پنجره، با نوار کناری کنار صفحه.",
    Compact: "فشرده",
    "The sidebar is hidden. Only the top bar and the page.": "نوار کناری پنهان است. فقط نوار بالا و صفحه.",
    Island: "جزیره",
    "The address bar floats over the page as a small pill, and opens wide when you use it.":
      "نوار آدرس مثل یک قرص کوچک روی صفحه شناور است و هنگام استفاده پهن می‌شود.",
    "Open a Dutil window to manage routing.": "برای مدیریت مسیریابی، یک پنجره Dutil باز کنید.",
    "Links from other apps open in": "لینک‌های برنامه‌های دیگر باز می‌شوند در",
    "Little Dutil": "Dutil کوچک",
    Shortcut: "میان‌بر",
    Name: "نام",
    Link: "لینک",
    Add: "افزودن",
    "Open a Dutil window to manage spaces.": "برای مدیریت Spaceها، یک پنجره Dutil باز کنید.",
    "Space name": "نام Space",
    Edit: "ویرایش",
    Delete: "حذف",
    "Delete and close its tabs": "حذف و بستن تب‌هایش",
    "New space": "Space جدید",
    "Open a Dutil window to manage Essentials.": "برای مدیریت ضروری‌ها، یک پنجره Dutil باز کنید.",
    "No Essentials yet. Pin a tab to add one.": "هنوز چیزی در ضروری‌ها نیست. برای افزودن، یک تب را سنجاق کنید.",

    // ---- privacy card ----
    "Telemetry, studies and crash reports": "داده‌های آماری، مطالعات و گزارش‌های خرابی",
    "Off. Dutil sends nothing about how you use it.": "خاموش. Dutil هیچ چیزی درباره نحوه استفاده شما نمی‌فرستد.",
    "Ads and sponsored content": "تبلیغات و محتوای اسپانسری",
    "Off. No sponsored tiles, no suggestion server.": "خاموش. بدون کاشی‌های اسپانسری، بدون سرور پیشنهاد.",
    "Search suggestions": "پیشنهادهای جستجو",
    "Only the search engine you picked sees what you type, and only once you start typing.":
      "فقط موتور جستجویی که انتخاب کرده‌اید آنچه تایپ می‌کنید را می‌بیند، و فقط وقتی شروع به تایپ کنید.",
    "Google Safe Browsing": "مرور ایمن Google",
    "Location, push and prefetching": "موقعیت، اعلان‌ها و پیش‌واکشی",
    "Off. No location lookups, no push server, no connections to sites you have not opened.":
      "خاموش. بدون جستجوی موقعیت، بدون سرور اعلان، بدون اتصال به سایت‌هایی که باز نکرده‌اید.",
    "Not fully off: check Privacy and security settings.": "کاملاً خاموش نیست: تنظیمات حریم خصوصی و امنیت را ببینید.",
    "Privacy and security settings": "تنظیمات حریم خصوصی و امنیت",
    Standard: "استاندارد",
    "Strong, reliable protection that works with most websites.": "محافظت قوی و مطمئن که با بیشتر سایت‌ها کار می‌کند.",
    Strict: "سخت‌گیرانه",
    "Stronger protection. Some sites may not work.": "محافظت قوی‌تر. ممکن است بعضی سایت‌ها کار نکنند.",
    "These are the only things that can reach Mozilla. Turn off either one and Dutil stops connecting.":
      "این‌ها تنها چیزهایی هستند که می‌توانند به Mozilla برسند. هر کدام را خاموش کنید، Dutil متوقف می‌شود.",
    "Security updates": "به‌روزرسانی‌های امنیتی",
    "Related settings": "تنظیمات مرتبط",
    "See-through needs Windows 11": "پنجره شفاف به ویندوز ۱۱ نیاز دارد",

    // ---- address bar, page size ----
    "In place": "در همان‌جا",
    "The address bar stays where it is.": "نوار آدرس همان‌جا می‌ماند.",
    "Floating when typing": "شناور هنگام تایپ",
    "It stays where it is when you click it or press Ctrl+L, and moves to the middle of the page when you start typing.":
      "با کلیک یا Ctrl+L همان‌جا می‌ماند و با شروع تایپ به وسط صفحه می‌رود.",
    "Always floating": "همیشه شناور",
    "It opens in the middle of the page as soon as you click it or press Ctrl+L, before you type.":
      "به محض کلیک یا Ctrl+L، قبل از تایپ، در وسط صفحه باز می‌شود.",
    "Open a Dutil window to change the page size.": "برای تغییر اندازه صفحه، یک پنجره Dutil باز کنید.",
    "Sites with their own size": "سایت‌هایی با اندازه خودشان",
    "Back to the default size": "بازگشت به اندازه پیش‌فرض",
    Site: "سایت",

    // ---- AI card ----
    "Add to Claude Code": "افزودن به Claude Code",
    "Let Claude use Dutil": "اجازه به Claude برای استفاده از Dutil",
    "Adding…": "در حال افزودن…",
    Added: "افزوده شد",
    "Copy the line instead": "به‌جای آن، خط را کپی کنید",
    "Dutil Claude setup:": "تنظیم Dutil برای Claude:",
    Copy: "کپی",
    Copied: "کپی شد",
    "Starting…": "در حال شروع…",
    "New key": "کلید جدید",
    Key: "کلید",

    // ---- music ----
    Tracks: "قطعه‌ها",
    Pause: "توقف",
    Play: "پخش",
    Paused: "متوقف شده",
    "Quiet while a tab plays sound or Dutil isn't in front": "ساکت وقتی تبی صدا پخش می‌کند یا Dutil جلو نیست",
    Shuffle: "پخش تصادفی",
    "Playing this track": "در حال پخش این قطعه",
    "Music fades away while a tab plays sound or Dutil isn't the window in front, and comes back after.":
      "موسیقی وقتی تبی صدا پخش می‌کند یا Dutil پنجره جلو نیست محو می‌شود و بعد برمی‌گردد.",
    "This file can't be played": "این فایل قابل پخش نیست",
    "Track name": "نام قطعه",
    "Waveform: drag the left and right edges to trim, the top corners to set the fades":
      "موج صدا: لبه‌های چپ و راست را برای برش و گوشه‌های بالا را برای تنظیم محو بکشید",
    "Find a seamless loop": "یافتن حلقه بی‌درز",
    "Loop: on": "حلقه: روشن",
    "Loop: off": "حلقه: خاموش",
    Saved: "ذخیره شد",

    // ---- sounds ----
    "Creamy, soft": "نرم و ملایم",
    "Bright, light": "روشن و سبک",
    "Loud click": "کلیک بلند",
    "Quiet, tactile": "آرام، لمسی",
    "Low, heavy": "بم و سنگین",
    "Round, muted": "گرد و خفه",
    "Play typing sounds": "پخش صدای تایپ",
    "Keyboard sound": "صدای صفحه‌کلید",

    // ---- theme and keys ----
    "Color wheel": "چرخ رنگ",
    Brightness: "روشنایی",
    Hex: "هگز",
    Accent: "رنگ تاکیدی",
    "Change image…": "تغییر تصویر…",
    "Choose image…": "انتخاب تصویر…",
    "Pick any image for the current space. Dutil takes its colors from it.":
      "هر تصویری برای Space فعلی انتخاب کنید. Dutil رنگ‌هایش را از آن می‌گیرد.",
    "Shortcuts can be changed from a browser window.": "میان‌برها از پنجره مرورگر قابل تغییرند.",
    "Search shortcuts": "میان‌برهای جستجو",
    "Reset all": "بازنشانی همه",
    "Click again to reset all": "برای بازنشانی همه دوباره کلیک کنید",
    "All shortcuts reset": "همه میان‌برها بازنشانی شدند",
    Undo: "واگرد",
    "Press keys": "کلیدها را فشار دهید",
    "Add Ctrl or Alt so it doesn't clash with typing.": "Ctrl یا Alt اضافه کنید تا با تایپ تداخل نکند.",
    "No shortcut matches.": "هیچ میانبری مطابق نیست.",
    "Remove this shortcut": "حذف این میانبر",

    // ---- performance ----
    "Yield to other apps": "واگذاری به برنامه‌های دیگر",
    "Linux only for now": "فعلاً فقط لینوکس",
    "Sleeping tabs": "تب‌های خوابیده",
    "Near the limit, the tabs you use least go to sleep first.": "نزدیک سقف، تب‌هایی که کمتر استفاده می‌کنید اول خوابیده می‌شوند.",
    "When the computer is busy, Dutil steps back.": "وقتی کامپیوتر مشغول است، Dutil کنار می‌کشد.",

    // ---- misc ----
    "Ask where to save": "پرسیدن محل ذخیره",
    "Website appearance": "ظاهر سایت‌ها",
    System: "سیستم",
    Light: "روشن",
    Dark: "تیره",
    Quiet: "آرام",
    Boxes: "جعبه‌ها",
    Look: "ظاهر",
    Left: "چپ",
    Right: "راست",
    Full: "کامل",
    "Icons only": "فقط آیکون‌ها",
    Clock: "ساعت",
    Automatic: "خودکار",
    "Open a Dutil window to import from Arc.": "برای ورود از Arc، یک پنجره Dutil باز کنید.",
    "Choose another file": "انتخاب فایل دیگر",
    "Choose Arc's sidebar file": "انتخاب فایل نوار کناری Arc",
    "Look and Feel": "ظاهر و احساس",
    "Loading search engines…": "در حال بارگذاری موتورهای جستجو…",
    "Search engines are not available here.": "موتورهای جستجو اینجا در دسترس نیستند.",
    "Add a search engine…": "افزودن موتور جستجو…",
    NEW: "جدید",
    "Search engines could not be loaded.": "موتورهای جستجو بارگذاری نشدند.",
    "Reading...": "در حال خواندن...",
    "Private": "خصوصی",
    "Private tab": "تب خصوصی",
    "History, cookies and searches from this window are forgotten when you close it.": "تاریخچه، کوکی‌ها و جستجوهای این پنجره هنگام بستن فراموش می‌شوند.",
    "Your own page": "صفحه خودتان",
    "Match wallpaper": "هماهنگ با والپیپر",
    "Dutil saved you": "Dutil امروز",
    "of memory today": "حافظه آزاد کرد",
    "Close": "بستن",
    "Good morning ☀ have a good one": "صبح بخیر ☀ روز خوبی داشته باشید",
    "Morning! Coffee first, tabs later": "صبح! اول قهوه، بعد تب‌ها",
    "A fresh day. Go make it yours": "یک روز تازه. آن را از آن خودتان کنید",
    "Rise and shine": "بیدار شوید و بدرخشید",
    "Today's a good day to start something": "امروز روز خوبی برای شروع چیزی است",
    "Morning. You've got this": "صبح. از پسش برمی‌آیید",
    "Hope your day is going well": "امیدوارم روزتان خوب پیش برود",
    "Take a sip of water, you deserve it": "یک جرعه آب بنوشید، لایقش هستید",
    "You're doing great today": "امروز عالی پیش می‌روید",
    "Halfway there, keep going": "نیمه راه است، ادامه دهید",
    "Stretch a little, your back will thank you": "کمی کش‌وقوس بدهید، کمرتان سپاسگزار می‌شود",
    "Proud of you for showing up today": "به بودن امروزتان افتخار می‌کنم",
    "Good evening. Time to slow down a little": "عصر بخیر. وقت کمی آرامش است",
    "Hope today was kind to you": "امیدوارم امروز با شما مهربان بود",
    "Evening already? You did well": "دیگر عصر شد؟ خوب کارکردید",
    "Take a breath, the day is almost done": "یک نفس بکشید، روز تقریباً تمام شد",
    "You earned a calm evening": "یک عصر آرام را به دست آوردید",
    "Whatever today was, you made it through": "هر چه امروز بود، از آن گذشتید",
    "It's late, don't forget to sleep 🌙": "دیر شده، خواب را فراموش نکنید 🌙",
    "Night owl mode. Be kind to your eyes": "حالت جغد شب. به چشمانتان مهربان باشید",
    "Still here? Rest soon": "هنوز بیدارید؟ زود استراحت کنید",
    "The tabs will wait until tomorrow": "تب‌ها تا فردا منتظر می‌مانند",
    "Sleep is a feature too": "خواب هم یک قابلیت است",
    "Quiet hours. Take it easy": "ساعات آرام. راحت باشید",
    "You look great today": "امروز خوب به نظر می‌رسید",
    "Glad you're here": "خوشحالم که هستید",
    "Have a lovely day": "روز دلپذیری داشته باشید",
    "You've got this": "از پسش برمی‌آیید",
    "Be gentle with yourself today": "امروز با خودتان مهربان باشید",
    "Small steps still count": "قدم‌های کوچک هم به حساب می‌آیند",
    "You're doing better than you think": "بهتر از آنچه فکر می‌کنید پیش می‌روید",
    "Somebody is happy you exist": "کسی خوشحال است که شما هستید",
    "Happy weekend! Enjoy it": "آخر هفته مبارک! لذتش را ببرید",
    "It's the weekend. Take it easy": "آخر هفته است. راحت باشید",
    "The weekend is almost here": "تقریباً آخر هفته شد",
    "Dutil is on Android too": "Dutil روی اندروید هم هست",
    "Your spaces, bookmarks and open tabs, on your phone.": "Spaceها، نشانک‌ها و تب‌های بازتان، روی گوشی.",
    "Get it": "بگیریدش",
    "Welcome to Dutil": "به Dutil خوش آمدید",
    "Next": "بعدی",
    "Install": "نصب",
    "Started": "شروع شد",
    "Fresh": "تازه",
    "Sidebar, no top bar": "نوار کناری، بدون نوار بالا",
    "Top bar + sidebar": "نوار بالا + نوار کناری",
    "Just the page": "فقط صفحه",
    "A floating address pill": "یک قرص شناور آدرس",
    "See-through": "شفاف",
    "Your desktop shows through, blurred": "دسکتاپتان از پشت دیده می‌شود، مات",
    "Solid": "یکدست",
    "A calm, opaque window": "پنجره‌ای آرام و مات",
    "Searching with": "جستجو با",
    "Your pick": "انتخاب شما",
    "Sync": "همگام‌سازی",
    "Only if you sign in": "فقط اگر وارد شوید",
    "Everything else that used to phone Mozilla is switched off for good.": "هر چیز دیگری که قبلاً به Mozilla زنگ می‌زد برای همیشه خاموش شده.",
    "Bring your stuff along": "وسایل‌تان را همراه بیاورید",
    "Pick a browser, then choose what comes with you.": "یک مرورگر انتخاب کنید، بعد انتخاب کنید چه چیزی همراه‌تان بیاید.",
    "Pick your search": "موتور جستجو را انتخاب کنید",
    "Sorted from private to nosy. Change it any time in Settings.": "از خصوصی‌ترین تا کنجکاوترین مرتب شده. هر وقت خواستید در تنظیمات عوض کنید.",
    "Pick your layout": "چیدمان را انتخاب کنید",
    "Tabs down a sidebar, or a bar across the top. Switch any time in Settings.": "تب‌ها در نوار کناری یا نوار بالا. هر وقت خواستید در تنظیمات عوض کنید.",
    "Make Dutil see-through?": "Dutil را شفاف کنیم؟",
    "The window turns to glass over your wallpaper. Change it any time in Settings.": "پنجره روی والپیپر شما شیشه‌ای می‌شود. هر وقت خواستید در تنظیمات عوضش کنید.",
    "What reaches Mozilla": "چه چیزی به Mozilla می‌رسد",
    "Just these three, and only when you use them.": "فقط همین سه چیز، و فقط وقتی از آن‌ها استفاده کنید.",
    "Make Dutil your default?": "Dutil را پیش‌فرض کنیم؟",
    "Links you open from other apps will land here.": "لینک‌هایی که از برنامه‌های دیگر باز می‌کنید اینجا باز می‌شوند.",
    "You're all set": "همه چیز آماده است",
    "Here's your Dutil, set up your way.": "این Dutil شماست، آن‌طور که خودتان خواستید.",
    "Bookmarks": "نشانک‌ها",
    "History": "تاریخچه",
    "Folder": "پوشه",
    "Bookmarks toolbar": "نوار نشانک‌ها",
    "Bookmarks menu": "منوی نشانک‌ها",
    "Other bookmarks": "نشانک‌های دیگر",
    "Mobile bookmarks": "نشانک‌های موبایل",
    "Spaces, folders and pinned tabs": "Spaceها، پوشه‌ها و تب‌های سنجاق‌شده",
    "Your Arc sidebar, rebuilt as Dutil spaces. Pinned tabs wait asleep until you open them.": "نوار کناری Arc شما، بازساخته به‌شکل Spaceهای Dutil. تب‌های سنجاق‌شده خواب می‌مانند تا بازشان کنید.",
    "Some privacy": "حریم خصوصی نسبی",
    "Tracks you": "شما را ردیابی می‌کند",
    "Not rated": "ارزیابی نشده",
    "Haven't checked this one, so no promises either way.": "این یکی را بررسی نکرده‌ام، پس قولی هم نمی‌دهم.",
    "Search engines aren't available in this build.": "موتورهای جستجو در این نسخه در دسترس نیستند.",
  };

  // The English strings can have runs of spaces or line breaks; the code writes them normalized.
  const norm = (s) => s.replace(/\s+/g, " ").trim();
  const table = new Map();
  for (const [en, fa] of Object.entries(FA)) table.set(norm(en), fa);

  const ATTRS = ["placeholder", "title", "aria-label"];
  const translateText = (node) => {
    const fa = table.get(norm(node.nodeValue));
    if (fa !== undefined) node.nodeValue = node.nodeValue.replace(node.nodeValue.trim(), fa);
  };
  const translateElement = (el) => {
    for (const a of ATTRS) {
      const v = el.getAttribute?.(a);
      if (v) { const fa = table.get(norm(v)); if (fa !== undefined) el.setAttribute(a, fa); }
    }
  };
  const walk = (node) => {
    if (node.nodeType === Node.TEXT_NODE) return translateText(node);
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    translateElement(node);
    for (const child of node.childNodes) walk(child);
  };

  const start = () => {
    document.documentElement.setAttribute("dir", "rtl");
    walk(document.body);
    // Cards and pages are rebuilt on every click or search, so each added subtree is translated as it appears.
    new MutationObserver((records) => {
      for (const r of records) for (const n of r.addedNodes) walk(n);
    }).observe(document.body, { childList: true, subtree: true });
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, { once: true });
  else start();
})();
