/** Copy for /about/, /privacy/, /terms/ in English and Bangla. */
import type { Lang } from '../lib/i18n';

export interface InfoSection { h: string; p?: string[]; list?: string[] }
export interface InfoCopy { title: string; description: string; h1: string; lead: string; updated?: string; sections: InfoSection[]; crumb: string }
export type InfoKind = 'about' | 'privacy' | 'terms';

export const INFO: Record<InfoKind, Record<Lang, InfoCopy>> = {
  about: {
    en: {
      title: 'About ShobFree Art — Free Design Editor | ShobFree Art',
      description: 'Why we built a free, private, Bangla-ready design editor that runs in the browser, what it can do today, and what is planned next.',
      h1: 'About ShobFree Art',
      crumb: 'About',
      lead: 'ShobFree Art is a free design editor that runs entirely in your web browser. It is part of ShobFree, a collection of free online tools.',
      sections: [
        { h: 'Why it exists', p: [
          'Small shops, students, teachers, mosques, clubs and families make posters, posts and cards every week. Many of them use a phone, pay for mobile data, and write in Bangla. They should not need a subscription, an account or a design degree to make a clear notice or a beautiful greeting.',
        ] },
        { h: 'What we promise', list: [
          'Free: every feature, no paid tier, no watermark.',
          'Private: no accounts, no cookies, no tracking; designs never leave your device unless you share them.',
          'Bangla first: Bangla interface and fonts, tested for correct conjuncts.',
          'Honest: we say clearly what the editor cannot do yet.',
          'Original: templates are our own work; fonts and icons are open-licence and credited.',
        ] },
        { h: 'How it works', p: [
          'The site is a set of static files. When you open the editor, your browser downloads the program and then does all the work itself: drawing, editing, saving to local storage and exporting files. Fonts, icons and templates are fetched in small pieces from this site only when you use them.',
        ] },
        { h: 'What is next', p: [
          'Planned features include animation and video export, an in-browser background remover, a pen tool, bulk creation from spreadsheets, and many more templates. Plans can change; this page will say what is actually available.',
        ] },
      ],
    },
    bn: {
      title: 'ShobFree Art সম্পর্কে — ফ্রি ডিজাইন এডিটর | ShobFree Art',
      description: 'কেন আমরা ব্রাউজারে চলা একটা ফ্রি, গোপনীয়তা-রক্ষাকারী, বাংলায় প্রস্তুত ডিজাইন এডিটর বানালাম, আজ কী করা যায় আর এরপর কী আসছে।',
      h1: 'ShobFree Art সম্পর্কে',
      crumb: 'আমাদের কথা',
      lead: 'ShobFree Art একটা ফ্রি ডিজাইন এডিটর, যা পুরোটাই আপনার ওয়েব ব্রাউজারে চলে। এটা ShobFree-এর অংশ — ফ্রি অনলাইন টুলের একটা সংগ্রহ।',
      sections: [
        { h: 'কেন এই উদ্যোগ', p: [
          'ছোট দোকান, শিক্ষার্থী, শিক্ষক, মসজিদ, ক্লাব আর পরিবার — প্রতি সপ্তাহেই কেউ না কেউ পোস্টার, পোস্ট বা কার্ড বানান। তাঁদের অনেকেই ফোন ব্যবহার করেন, মোবাইল ডেটার জন্য টাকা দেন, আর বাংলায় লেখেন। একটা পরিষ্কার নোটিশ বা সুন্দর শুভেচ্ছা কার্ড বানাতে তাঁদের সাবস্ক্রিপশন, অ্যাকাউন্ট বা ডিজাইনের ডিগ্রি লাগা উচিত নয়।',
        ] },
        { h: 'আমাদের প্রতিশ্রুতি', list: [
          'ফ্রি: প্রতিটা ফিচার, কোনো পেইড স্তর নেই, ওয়াটারমার্ক নেই।',
          'গোপনীয়: অ্যাকাউন্ট নেই, কুকি নেই, ট্র্যাকিং নেই; আপনি শেয়ার না করলে ডিজাইন কখনো ডিভাইসের বাইরে যায় না।',
          'বাংলা আগে: বাংলা ইন্টারফেস আর ফন্ট, সঠিক যুক্তাক্ষরের জন্য যাচাই করা।',
          'সৎ: এডিটর এখনো কী পারে না, তা আমরা পরিষ্কার বলি।',
          'মৌলিক: টেমপ্লেট আমাদের নিজেদের কাজ; ফন্ট আর আইকন ওপেন-লাইসেন্সের এবং কৃতজ্ঞতাসহ উল্লেখ করা।',
        ] },
        { h: 'যেভাবে কাজ করে', p: [
          'সাইটটা কিছু স্থির (স্ট্যাটিক) ফাইলের সমষ্টি। এডিটর খুললে আপনার ব্রাউজার প্রোগ্রামটা ডাউনলোড করে, তারপর সব কাজ নিজেই করে: আঁকা, এডিট, লোকাল স্টোরেজে সেভ আর ফাইল এক্সপোর্ট। ফন্ট, আইকন আর টেমপ্লেট এই সাইট থেকেই ছোট ছোট অংশে আসে, শুধু যখন আপনি সেগুলো ব্যবহার করেন।',
        ] },
        { h: 'এরপর যা আসছে', p: [
          'পরিকল্পনায় আছে অ্যানিমেশন ও ভিডিও এক্সপোর্ট, ব্রাউজারেই ব্যাকগ্রাউন্ড রিমুভার, পেন টুল, স্প্রেডশিট থেকে একসঙ্গে অনেক ডিজাইন, আর আরও অনেক টেমপ্লেট। পরিকল্পনা বদলাতে পারে; আসলে কী পাওয়া যায়, এই পেজে সেটাই লেখা থাকবে।',
        ] },
      ],
    },
  },
  privacy: {
    en: {
      title: 'Privacy Policy — No Cookies, No Tracking | ShobFree Art',
      description: 'ShobFree Art uses no cookies, no analytics and no accounts. Your designs and photos stay in your browser. Read exactly what is and is not collected.',
      h1: 'Privacy policy',
      crumb: 'Privacy',
      lead: 'Short version: we do not collect your designs, your photos or your personal details. There are no accounts, no cookies and no tracking.',
      updated: 'Last updated: 12 November 2026',
      sections: [
        { h: 'Your designs and photos', p: [
          'Everything you create is processed by your own browser. Designs, the photos you add and their thumbnails are stored in your browser\'s local storage (IndexedDB) on your device. They are not sent to our server or to anyone else.',
          'You can delete them at any time from the editor, or by clearing this site\'s data in your browser settings. Browsers may also remove stored data on their own (for example in private windows or when storage is low), so keep a project file if a design matters to you.',
        ] },
        { h: 'Cookies and tracking', list: [
          'No cookies are set by this site.',
          'No analytics, advertising or social-media scripts are loaded.',
          'No third-party fonts, icons or libraries are loaded at runtime; everything comes from this site.',
        ] },
        { h: 'What servers see', p: [
          'Like every website, the servers that deliver these files (our web server and Cloudflare, which protects and speeds up the site) receive technical request data: IP address, browser type, the page or file requested and the time. This is used only to deliver the site and keep it secure, and is not combined with anything else.',
        ] },
        { h: 'Children', p: ['The site does not ask for or knowingly collect any information from anyone, including children.'] },
        { h: 'Changes', p: ['If we ever add something like privacy-friendly visitor statistics, this page will be updated before it goes live, with the date above changed.'] },
      ],
    },
    bn: {
      title: 'গোপনীয়তা নীতি — কুকি ও ট্র্যাকিং নেই | ShobFree Art',
      description: 'ShobFree Art কোনো কুকি, অ্যানালিটিক্স বা অ্যাকাউন্ট ব্যবহার করে না। আপনার ডিজাইন ও ছবি থাকে আপনার ব্রাউজারে। কী নেওয়া হয় আর কী হয় না, বিস্তারিত পড়ুন।',
      h1: 'গোপনীয়তা নীতি',
      crumb: 'গোপনীয়তা',
      lead: 'সংক্ষেপে: আমরা আপনার ডিজাইন, ছবি বা ব্যক্তিগত তথ্য সংগ্রহ করি না। কোনো অ্যাকাউন্ট নেই, কুকি নেই, ট্র্যাকিংও নেই।',
      updated: 'সর্বশেষ হালনাগাদ: ১২ নভেম্বর ২০২৬',
      sections: [
        { h: 'আপনার ডিজাইন ও ছবি', p: [
          'আপনি যা বানান সবকিছু প্রসেস করে আপনার নিজের ব্রাউজার। ডিজাইন, আপনার দেওয়া ছবি আর সেগুলোর থাম্বনেইল জমা থাকে আপনার ডিভাইসে ব্রাউজারের লোকাল স্টোরেজে (IndexedDB)। এগুলো আমাদের সার্ভারে বা অন্য কারও কাছে পাঠানো হয় না।',
          'এডিটর থেকে, অথবা ব্রাউজারের সেটিংসে এই সাইটের ডেটা মুছে, যেকোনো সময় এগুলো মুছতে পারবেন। ব্রাউজার নিজেও জমানো ডেটা মুছে ফেলতে পারে (যেমন প্রাইভেট উইন্ডোতে বা জায়গা কম থাকলে), তাই জরুরি ডিজাইনের প্রজেক্ট ফাইল রেখে দিন।',
        ] },
        { h: 'কুকি ও ট্র্যাকিং', list: [
          'এই সাইট কোনো কুকি সেট করে না।',
          'কোনো অ্যানালিটিক্স, বিজ্ঞাপন বা সোশ্যাল মিডিয়া স্ক্রিপ্ট লোড হয় না।',
          'চলার সময় তৃতীয় পক্ষের কোনো ফন্ট, আইকন বা লাইব্রেরি লোড হয় না; সবকিছু আসে এই সাইট থেকেই।',
        ] },
        { h: 'সার্ভার যা দেখে', p: [
          'অন্য যেকোনো ওয়েবসাইটের মতো, যে সার্ভারগুলো এই ফাইলগুলো পৌঁছে দেয় (আমাদের ওয়েব সার্ভার আর সাইটকে সুরক্ষিত ও দ্রুত রাখা Cloudflare), সেগুলো অনুরোধের প্রযুক্তিগত তথ্য পায়: আইপি ঠিকানা, ব্রাউজারের ধরন, কোন পেজ বা ফাইল চাওয়া হলো আর সময়। এটা শুধু সাইট পৌঁছে দেওয়া ও সুরক্ষার কাজে লাগে, অন্য কিছুর সঙ্গে মেলানো হয় না।',
        ] },
        { h: 'শিশুরা', p: ['সাইটটি শিশুসহ কারও কাছ থেকে কোনো তথ্য চায় না বা জেনেশুনে সংগ্রহ করে না।'] },
        { h: 'পরিবর্তন', p: ['কখনো গোপনীয়তা-বান্ধব ভিজিটর পরিসংখ্যানের মতো কিছু যোগ করলে, চালুর আগেই এই পেজ হালনাগাদ হবে এবং ওপরের তারিখ বদলাবে।'] },
      ],
    },
  },
  terms: {
    en: {
      title: 'Terms of Use — Free Design Editor | ShobFree Art',
      description: 'Plain-language terms for using ShobFree Art: free to use, your designs are yours, respect other people\'s rights, and the service is provided as is.',
      h1: 'Terms of use',
      crumb: 'Terms',
      lead: 'By using ShobFree Art you agree to these short terms. They are written in plain language on purpose.',
      updated: 'Last updated: 12 November 2026',
      sections: [
        { h: 'Free to use', p: ['You may use the editor for personal and commercial work at no cost. There is no account and no subscription.'] },
        { h: 'Your designs are yours', p: [
          'You own what you create. We do not receive your designs and claim no rights to them.',
          'You are responsible for what you put in a design. Only use photos, logos and text you have the right to use, and do not make content that is illegal, deceptive or harmful (for example forged documents or certificates).',
        ] },
        { h: 'Fonts, icons and templates', p: [
          'Fonts and icons are provided under their open licences (see the licences page) and may be used inside your designs, including commercially. Do not redistribute the font or icon files themselves as a separate product. Templates may be used and changed freely as the starting point of your own designs.',
        ] },
        { h: 'No guarantee', p: [
          'The service is provided "as is", without warranties. Your work is stored in your browser, which can lose data; keep project files and exported copies of anything important. We are not liable for lost designs or for printing results.',
        ] },
        { h: 'Changes', p: ['We may change or stop features at any time. Updated terms will be posted on this page with a new date.'] },
      ],
    },
    bn: {
      title: 'ব্যবহারের শর্তাবলি — ফ্রি ডিজাইন এডিটর | ShobFree Art',
      description: 'ShobFree Art ব্যবহারের সহজ ভাষার শর্তাবলি: ব্যবহার ফ্রি, ডিজাইন আপনার, অন্যের অধিকারকে সম্মান করুন, আর সেবা দেওয়া হয় যেমন আছে তেমন।',
      h1: 'ব্যবহারের শর্তাবলি',
      crumb: 'শর্তাবলি',
      lead: 'ShobFree Art ব্যবহার করলে আপনি এই ছোট শর্তগুলো মেনে নিচ্ছেন। ইচ্ছা করেই এগুলো সহজ ভাষায় লেখা।',
      updated: 'সর্বশেষ হালনাগাদ: ১২ নভেম্বর ২০২৬',
      sections: [
        { h: 'ব্যবহার ফ্রি', p: ['ব্যক্তিগত ও বাণিজ্যিক — দুই ধরনের কাজেই বিনা খরচে এডিটর ব্যবহার করতে পারবেন। কোনো অ্যাকাউন্ট বা সাবস্ক্রিপশন নেই।'] },
        { h: 'আপনার ডিজাইন আপনার', p: [
          'যা বানাবেন তার মালিক আপনি। আমরা আপনার ডিজাইন পাই না এবং এর ওপর কোনো অধিকার দাবি করি না।',
          'ডিজাইনে কী রাখবেন তার দায় আপনার। শুধু সেই ছবি, লোগো আর লেখা ব্যবহার করুন যেগুলো ব্যবহারের অধিকার আপনার আছে, আর বেআইনি, প্রতারণামূলক বা ক্ষতিকর কিছু বানাবেন না (যেমন জাল কাগজপত্র বা সার্টিফিকেট)।',
        ] },
        { h: 'ফন্ট, আইকন ও টেমপ্লেট', p: [
          'ফন্ট আর আইকন তাদের ওপেন লাইসেন্সের অধীনে দেওয়া (লাইসেন্স পেজ দেখুন) এবং আপনার ডিজাইনের ভেতরে, বাণিজ্যিকভাবেও, ব্যবহার করা যায়। তবে ফন্ট বা আইকনের ফাইল আলাদা পণ্য হিসেবে আবার বিতরণ করবেন না। টেমপ্লেট নিজের ডিজাইনের শুরু হিসেবে স্বাধীনভাবে ব্যবহার ও বদলানো যায়।',
        ] },
        { h: 'কোনো নিশ্চয়তা নেই', p: [
          'সেবাটি "যেমন আছে তেমন" দেওয়া হয়, কোনো ওয়ারেন্টি ছাড়া। আপনার কাজ থাকে ব্রাউজারে, যেখান থেকে ডেটা হারাতে পারে; জরুরি কাজের প্রজেক্ট ফাইল আর এক্সপোর্ট করা কপি রেখে দিন। হারানো ডিজাইন বা ছাপার ফলাফলের জন্য আমরা দায়ী নই।',
        ] },
        { h: 'পরিবর্তন', p: ['আমরা যেকোনো সময় ফিচার বদলাতে বা বন্ধ করতে পারি। হালনাগাদ শর্ত নতুন তারিখসহ এই পেজে দেওয়া হবে।'] },
      ],
    },
  },
};
