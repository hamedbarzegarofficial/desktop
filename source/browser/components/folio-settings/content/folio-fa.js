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
    General: "عمومی",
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
    Mods: "Modها",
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
