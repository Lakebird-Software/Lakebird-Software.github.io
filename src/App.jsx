import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BellOff,
  Bird,
  Calendar,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Command,
  Compass,
  Cookie,
  Copy,
  CreditCard,
  Crown,
  Database,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileSpreadsheet,
  FileText,
  Filter,
  Flame,
  FolderOpen,
  Globe,
  Grid,
  HardDrive,
  History,
  Home,
  Image,
  Info,
  Landmark,
  Layers,
  Lock,
  Mail,
  MapPin,
  Moon,
  Mountain,
  Navigation,
  Paperclip,
  Pencil,
  PieChart,
  Plus,
  Receipt,
  RefreshCw,
  RotateCcw,
  Search,
  Settings,
  Shield,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Square,
  Star,
  Sun,
  Tag,
  Trash2,
  User,
  UserCog,
  Video,
  Wallet,
  WifiOff,
  X,
  Zap
} from 'lucide-react';

// ============================================================================
// 1. FUTURE-PROOF STUDIO & PLUG-AND-PLAY APPS REGISTRY
// Adding App #4, #5, etc. here automatically generates its Spatial App Monolith,
// Built Around Real Life card, App Detail page, Footer link, Privacy route,
// and Command Palette entry.
// ============================================================================

const STUDIO_INFO = {
  name: 'Lakebird Software',
  email: 'support.pbandroidapps@gmail.com',
  playStoreDevUrl: 'https://play.google.com/store/apps/dev?id=4838867310728822473',
  location: 'BANGALORE, IN',
  consentKey: 'lakebird-cookie-consent-v1',
  themeKey: 'lakebird-theme'
};

const APPS_REGISTRY = [
  {
    index: '01',
    slug: 'finly',
    name: 'FINLY',
    subtitle: 'Personal Finance',
    tagline: 'See your money more clearly.',
    realLifePill: 'CLARITY',
    realLifeSummary:
      'Track daily spending, smart category budgets, accounts, and cashflow insights offline — with zero ads, zero tracking, and optional encrypted Drive backup.',
    description:
      'A calm, local-first expense and budget companion engineered for clarity. Log transactions in seconds, balance Cash, Bank, Credit Card, and UPI accounts, monitor monthly category limits, and export clean CSV, PDF, or full JSON backups on your terms.',
    status: 'LIVE ON GOOGLE PLAY',
    isLive: true,
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.prithveeshbhat.finly',
    portalLabel: 'ENTER FINLY ↗',
    choreography: 'finly',
    accentPrimary: '#00D4FF',
    accentSecondary: '#FFB800',
    accentBadge: 'text-cyan-300 bg-cyan-500/15 border-cyan-400/30',
    highlights: [
      'Ad-free & tracking-free local SQLite storage',
      'Multi-account balances: Cash, Bank, Card & UPI',
      'Monthly category budgets & spending insights',
      'One-tap CSV, PDF reports & full JSON backup'
    ]
  },
  {
    index: '02',
    slug: 'gps-camera',
    name: 'GPS Camera',
    subtitle: 'Location Photography',
    tagline: 'Keep the details that matter.',
    realLifePill: 'CONTEXT',
    realLifeSummary:
      'Capture field photos and geotagged videos with embedded GPS coordinates, compass bearing, map thumbnails, custom notes, project folders, and instant PDF site reports.',
    description:
      'Purpose-built location photography for site inspections, surveys, deliveries, and travel logs. Stamp exact latitude, longitude, elevation, timestamp, and map overlays directly onto photos and videos, organize captures into project folders, and generate shareable PDF field reports.',
    status: 'LIVE ON GOOGLE PLAY',
    isLive: true,
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.prithveeshbhat.gpscamera',
    portalLabel: 'ENTER GPS CAMERA ↗',
    choreography: 'gps',
    accentPrimary: '#00C8FF',
    accentSecondary: '#FF9500',
    accentBadge: 'text-sky-300 bg-sky-500/15 border-sky-400/30',
    highlights: [
      'Precision GPS coordinates, address & map stamp',
      'Geotagged video capture with live telemetry',
      'Project folders, albums & custom field notes',
      'One-click branded PDF site inspection reports'
    ]
  },
  {
    index: '03',
    slug: 'filtra',
    name: 'Filtra',
    subtitle: 'Notification Firewall',
    tagline: 'Silence noise without losing control.',
    realLifePill: 'FOCUS',
    realLifeSummary:
      'A 10-layer on-device notification firewall that quarantines promo spam in a Filter Box, auto-copies bank OTPs, respects VIP contacts, and protects privacy with Stealth Mode.',
    description:
      'Reclaim your Android notification shade with a 100% on-device 10-layer priority engine. Filtra intercepts promotional clutter into a reviewable Filter Box, auto-copies OTPs to your clipboard, lets VIP contacts break through Focus Modes, and keeps every byte strictly local.',
    status: 'COMING SOON · CLOSED TESTING',
    isLive: false,
    playStoreUrl: null,
    portalLabel: 'EXPERIENCE FILTRA ↗',
    choreography: 'filtra',
    accentPrimary: '#936BFF',
    accentSecondary: '#FFB703',
    accentBadge: 'text-amber-300 bg-amber-500/15 border-amber-400/30',
    highlights: [
      '10-layer on-device rules & spam detection engine',
      'Safe Filter Box vault, Stealth Mode & Roast Mode',
      'Instant OTP auto-copy & VIP contact bypass',
      'Zero cloud servers, zero login, zero ads'
    ]
  }
];

const GUIDING_PILLARS = [
  {
    num: '01',
    title: 'Purpose',
    description:
      'Meaningful functionality, thoughtfully chosen. Every screen earns its place by solving a real everyday friction cleanly.',
    accent: '#00E5FF'
  },
  {
    num: '02',
    title: 'Experience',
    description:
      'Clear interactions that feel natural to use. Fast feedback, calm visual hierarchy, and zero intrusive clutter.',
    accent: '#00FFA3'
  },
  {
    num: '03',
    title: 'Craft',
    description:
      'Care in the details, from first tap to last. Engineered offline-first with respect for battery, speed, and privacy.',
    accent: '#FFB800'
  }
];

// ============================================================================
// 2. FULL DEDICATED PRIVACY POLICIES (WEBSITE, FINLY, GPS CAMERA, FILTRA)
// Preserves full legal structure, sticky TOC, Privacy Banners & Glance panels.
// ============================================================================

const PRIVACY_POLICIES = {
  website: {
    key: 'website',
    routeLabel: '/privacy/',
    eyebrow: 'LAKEBIRD SOFTWARE · WEBSITE PRIVACY',
    title: 'Website Privacy Policy',
    effectiveDate: '26 November 2026',
    subtitle:
      'How the Lakebird Software studio website handles basic hosting logs, theme preferences, and optional Analytics cookies.',
    bannerPills: ['STATIC GITHUB PAGES', 'COOKIES OFF BY DEFAULT', 'NO ACCOUNT LOGIN'],
    glanceSummary:
      'This website is an informational studio showcase hosted on GitHub Pages. Non-essential Analytics cookies stay strictly disabled unless you explicitly accept them in Cookie Preferences.',
    summaryStrip: [
      { label: 'Hosting', value: 'GitHub Pages Static Site' },
      { label: 'Analytics', value: 'Opt-in Analytics Only (Default Off)' },
      { label: 'Preferences', value: 'Local Browser Storage Only' }
    ],
    sections: [
      {
        id: 'scope',
        title: '1. Scope',
        body: [
          'This Website Privacy Policy applies to the Lakebird Software website (lakebird-software.github.io) and its informational pages. Individual Android applications published by Lakebird Software maintain their own dedicated Privacy Policies tailored to each app’s exact permissions and on-device practices.'
        ]
      },
      {
        id: 'information-handled',
        title: '2. Information Handled',
        body: [
          'Hosting Logs: This site is served via GitHub Pages. Like standard web hosts, GitHub may process technical request metadata such as IP address, user agent, and timestamp for security, reliability, and abuse prevention.',
          'Local Theme & Cookie Choice: Your Dark/Light theme choice (lakebird-theme) and your cookie consent decision (lakebird-cookie-consent-v1) are stored locally inside your browser’s localStorage so the interface remembers your preference.',
          'Optional Analytics: If — and only if — you choose “Accept Cookies” in our Cookie Preferences banner, the site loads Analytics, which sets cookies such as _ga and _ga_* to measure aggregate page traffic and navigation patterns. By default, Analytics is completely disabled.'
        ]
      },
      {
        id: 'how-used',
        title: '3. How Information Is Used',
        body: [
          'Technical hosting logs help keep the site available and secure. Local storage preferences keep your chosen visual theme and consent choice intact across visits. Aggregate Analytics (only when opted in) help us understand which app showcases and documentation pages visitors find useful.'
        ]
      },
      {
        id: 'sharing',
        title: '4. Sharing & Service Providers',
        body: [
          'Lakebird Software does not sell, rent, or trade visitor data. Infrastructure and optional measurement services are limited to GitHub Pages (static site delivery) and Analytics (strictly when enabled via your consent choice).'
        ]
      },
      {
        id: 'storage-retention',
        title: '5. Storage & Retention',
        body: [
          'Local browser preferences persist until you clear site data or change your selection. If you later reject cookies via Cookie Preferences, Lakebird Software clears _ga and _ga_* cookies on this domain and stops loading Analytics on subsequent page views.'
        ]
      },
      {
        id: 'your-choices',
        title: '6. Your Choices',
        body: [
          'You can open Cookie Preferences at any time from the website footer to accept or reject optional Analytics cookies. You may also clear browser localStorage, block cookies via browser settings, or use private browsing without affecting access to any page or download link.'
        ]
      },
      {
        id: 'external-links',
        title: '7. External Links & Services',
        body: [
          'Our pages link to external destinations such as Google Play Store app listings and developer profiles. Once you leave lakebird-software.github.io, those platforms operate under their own privacy policies and terms.'
        ]
      },
      {
        id: 'children',
        title: '8. Children’s Privacy',
        body: [
          'This studio website is intended for a general audience and does not knowingly collect personal information from children under 13 (or the applicable age of digital consent in your jurisdiction).'
        ]
      },
      {
        id: 'security',
        title: '9. Security',
        body: [
          'All pages on lakebird-software.github.io are served over HTTPS to protect traffic in transit. Because this site requires no user accounts or submitted forms, exposure of personal data is minimized by architecture.'
        ]
      },
      {
        id: 'copyright',
        title: '10. Copyright & Trademarks',
        body: [
          'Lakebird Software, FINLY, GPS Camera, Filtra, and associated interface designs are owned by Lakebird Software. Android and Google Play are trademarks of Google LLC.'
        ]
      },
      {
        id: 'changes',
        title: '11. Changes to This Policy',
        body: [
          'We may update this Website Privacy Policy as our studio portfolio evolves. Any revisions will be posted directly on this page with an updated effective date.'
        ]
      },
      {
        id: 'contact',
        title: '12. Contact',
        body: [
          'Questions about website privacy or data practices can be sent directly to support.pbandroidapps@gmail.com. We read and reply to every email personally.'
        ]
      }
    ]
  },

  finly: {
    key: 'finly',
    routeLabel: '/privacy/finly/',
    eyebrow: 'APP PRIVACY POLICY · FINLY',
    title: 'FINLY Privacy Policy',
    effectiveDate: '26 November 2026',
    subtitle:
      'FINLY is designed as a calm, private, offline-first personal finance tracker. Your financial records belong strictly on your device.',
    bannerPills: ['NO FINLY ACCOUNT', 'LOCAL-FIRST STORAGE', 'OPTIONAL DRIVE BACKUP'],
    glanceSummary:
      'FINLY requires no account sign-up, displays zero advertisements, includes no third-party analytics SDKs, and keeps all transactions, budgets, accounts, and receipts locally on your Android device unless you explicitly initiate an optional backup or export.',
    summaryStrip: [
      { label: 'Account', value: 'None Required' },
      { label: 'Storage', value: '100% Local on Device' },
      { label: 'Backup', value: 'Optional User-Initiated Backup' }
    ],
    sections: [
      {
        id: 'overview',
        title: '1. Overview',
        body: [
          'FINLY: Daily Expense Manager (package com.prithveeshbhat.finly) is developed by Lakebird Software. We built FINLY around a strict local-first privacy architecture so you can track expenses, income, budgets, and accounts without exposing sensitive financial data to remote servers.'
        ]
      },
      {
        id: 'info-in-finly',
        title: '2. Information in FINLY',
        body: [
          'All entries you record inside FINLY — including transaction amounts, notes, custom tags, categories, account balances (Cash, Bank, Credit Card, UPI), monthly budgets, and optional receipt attachments — are created and stored solely for your personal use on your device.'
        ]
      },
      {
        id: 'local-storage',
        title: '3. Local Storage',
        body: [
          'Your database and settings remain inside private application storage on your Android phone. FINLY works completely offline and does not automatically upload, sync, or mirror your transactions to Lakebird Software servers.'
        ]
      },
      {
        id: 'drive-backup',
        title: '4. Optional Google Drive Backup & Local Exports',
        body: [
          'FINLY lets you manually export reports (CSV, PDF) or create full backups (.json) to move your records to a new device. If you choose to save a backup to your personal Google Drive or share an exported file via Android’s native share sheet, that transfer happens strictly at your explicit command under your own Google account permissions.'
        ]
      },
      {
        id: 'no-ads',
        title: '5. No Ads or Analytics SDKs',
        body: [
          'FINLY contains zero advertising networks, zero behavioral tracking pixels, and zero third-party analytics SDKs. We do not profile your spending habits or monetize your financial activity.'
        ]
      },
      {
        id: 'sharing',
        title: '6. Sharing',
        body: [
          'Because Lakebird Software never receives or hosts your financial records, we cannot view, sell, or share your FINLY data with any third party.'
        ]
      },
      {
        id: 'retention',
        title: '7. Retention & Deletion',
        body: [
          'Your data remains on your device for as long as you keep it. You can edit or delete individual transactions anytime, use “Clear All Data” inside FINLY Settings to wipe the local database immediately, or uninstall the app to remove local app storage.'
        ]
      },
      {
        id: 'security',
        title: '8. Security',
        body: [
          'FINLY relies on Android’s sandboxed app storage along with optional in-app lock protection where enabled. You are responsible for keeping any exported CSV, PDF, or JSON backup files stored securely.'
        ]
      },
      {
        id: 'rights',
        title: '9. Your Choices & Rights',
        body: [
          'You retain complete ownership and portability over your records at all times — including full JSON export/import and complete local erasure without needing to submit a support ticket.'
        ]
      },
      {
        id: 'changes',
        title: '10. Policy Changes',
        body: [
          'If future FINLY updates introduce optional features that affect data handling, we will update this dedicated Privacy Policy transparently before those changes take effect.'
        ]
      },
      {
        id: 'contact',
        title: '11. Contact',
        body: [
          'For any FINLY privacy questions or support requests, email Lakebird Software at support.pbandroidapps@gmail.com.'
        ]
      }
    ]
  },

  'gps-camera': {
    key: 'gps-camera',
    routeLabel: '/privacy/gps-camera/',
    eyebrow: 'APP PRIVACY POLICY · GPS CAMERA',
    title: 'GPS Camera Privacy Policy',
    effectiveDate: '26 November 2026',
    subtitle:
      'How GPS Camera handles camera, location, and microphone permissions locally on your device, plus transparent disclosures for Google AdMob advertising.',
    bannerPills: ['NO APP ACCOUNT', 'CAPTURES STORED LOCALLY', 'GOOGLE ADMOB ADS'],
    glanceSummary:
      'GPS Camera stores all photos, geotagged videos, project folders, notes, and PDF reports locally on your device and requires no account. To keep the app free, GPS Camera displays ads served by Google AdMob, which processes standard advertising telemetry over encrypted TLS.',
    summaryStrip: [
      { label: 'Account', value: 'No Account Required' },
      { label: 'Captures', value: 'Stored Locally on Device' },
      { label: 'Advertising', value: 'Google AdMob (TLS Encrypted)' }
    ],
    sections: [
      {
        id: 'overview',
        title: '1. Overview',
        body: [
          'GPS Camera: Geo Tagging (package com.prithveeshbhat.gpscamera) is developed by Lakebird Software. This policy explains what permissions the app requests to stamp location context onto your media and how third-party Google AdMob ads operate.'
        ]
      },
      {
        id: 'permissions',
        title: '2. Permissions & App Data',
        body: [
          'Camera & Microphone: Used exclusively when you actively capture photos or record geotagged videos inside the app.',
          'Location (Precise / Coarse GPS): Used on-device to read live latitude, longitude, altitude, compass heading, and reverse-geocoded address/map overlays stamped onto your captures.',
          'Media / Storage Access: Used to save your photos, videos, albums, project folders, and exported PDF site reports to your device storage.'
        ]
      },
      {
        id: 'local-storage',
        title: '3. Local Storage',
        body: [
          'Lakebird Software does not operate a cloud photo gallery or upload your photos, videos, custom notes, project folders, or PDF reports to our servers. Every capture stays under your control on your Android device unless you manually share it.'
        ]
      },
      {
        id: 'admob',
        title: '4. Google AdMob Advertising',
        body: [
          'GPS Camera integrates Google AdMob (Google LLC) to serve in-app advertisements. To deliver, measure, and prevent fraud on ads, the Google Mobile Ads SDK may automatically collect and transmit device and diagnostic signals — including IP address, approximate location inferred from IP, app interactions, crash/performance diagnostics, and device identifiers such as Android Advertising ID or App Set ID.',
          'All data transmitted by the Google Mobile Ads SDK is encrypted in transit using HTTPS / TLS.'
        ]
      },
      {
        id: 'ad-choices',
        title: '5. Ad Choices & Settings',
        body: [
          'You can limit ad personalization, reset your Android Advertising ID, or opt out of personalized ads anytime through your Android device settings (Settings → Google → Ads) and Google Ad Settings.'
        ]
      },
      {
        id: 'sharing',
        title: '6. Sharing',
        body: [
          'We do not sell your personal photos or GPS logs. Third-party data handling is limited to Google AdMob advertising infrastructure and system map/geocoding services used to render map stamps.'
        ]
      },
      {
        id: 'retention',
        title: '7. Retention',
        body: [
          'Your photos, videos, project metadata, and PDF reports remain on your device until you delete them from the app, your gallery, or by uninstalling GPS Camera. Advertising telemetry retention is governed by Google’s Privacy Policy.'
        ]
      },
      {
        id: 'security',
        title: '8. Security',
        body: [
          'Media captures stay locally within Android storage controls, and network calls made by embedded map tiles or the Google Mobile Ads SDK use TLS encryption.'
        ]
      },
      {
        id: 'choices',
        title: '9. Your Choices',
        body: [
          'You may revoke Camera, Microphone, or Location permissions anytime in Android App Settings (note that core geotagging requires Location and Camera access to function).'
        ]
      },
      {
        id: 'children',
        title: '10. Children’s Privacy',
        body: [
          'GPS Camera is a general-utility field documentation and photography tool and is not directed to children under 13.'
        ]
      },
      {
        id: 'changes',
        title: '11. Policy Changes',
        body: [
          'We may update this GPS Camera Privacy Policy when features or SDK compliance requirements change. Updated versions are published immediately at /privacy/gps-camera/.'
        ]
      },
      {
        id: 'contact',
        title: '12. Contact',
        body: [
          'If you have questions about GPS Camera or its privacy practices, contact Lakebird Software at support.pbandroidapps@gmail.com.'
        ]
      }
    ]
  },

  filtra: {
    key: 'filtra',
    routeLabel: '/privacy/filtra/',
    eyebrow: 'APP PRIVACY POLICY · FILTRA',
    title: 'Filtra Privacy Policy',
    effectiveDate: '26 November 2026',
    subtitle:
      'Filtra processes every notification 100% on-device. No notification text, OTP code, sender name, or rule ever leaves your Android phone.',
    bannerPills: ['100% ON-DEVICE', 'ZERO CLOUD OR LOGIN', '1 REQUIRED PERMISSION'],
    glanceSummary:
      'Filtra runs its entire 10-layer Rules Engine, Filter Box vault, OTP auto-copy, and Category Analytics locally inside your device’s private SQLite storage. There are no cloud servers, no user accounts, no ads, and no third-party analytics SDKs.',
    summaryStrip: [
      { label: 'Processing', value: '100% On-Device Rules Engine' },
      { label: 'Account / Cloud', value: 'None — Zero Server Uploads' },
      { label: 'Purchases', value: 'One-Time Google Play Billing' }
    ],
    sections: [
      {
        id: 'overview',
        title: '1. Overview',
        body: [
          'Filtra is an Android smart notification filter built by Lakebird Software. Because notifications contain highly personal information — including private messages, banking alerts, and one-time passwords — Filtra is architected from the ground up so that notification content is never transmitted off your device.'
        ]
      },
      {
        id: 'on-device-processing',
        title: '2. 100% On-Device Processing',
        body: [
          'Every incoming notification is evaluated locally through Filtra’s 10-layer pipeline (OTP Detection, VIP Contacts, Priority Apps, Focus Mode, Keyword Rules, App Rules, Time Rules, Spam Detection, Daily Limits, and Default Pass-Through) entirely in device memory and local SQLite storage.'
        ]
      },
      {
        id: 'permissions-breakdown',
        title: '3. Permissions: 1 Required, 5 Strictly Optional',
        body: [
          'Required — Notification Listener Access: Necessary for Android to allow Filtra to read, categorize, silence, snooze, or hold incoming notifications in your Filter Box locally.',
          'Optional — Alarms & Reminders: Used only if you enable scheduled notification digests or Boomerang follow-up reminders.',
          'Optional — Contacts: Used strictly on-device to match your selected VIP Contacts or identify unknown senders.',
          'Optional — Calendar: Used strictly on-device if you turn on automatic Meeting Mode during calendar events.',
          'Optional — Activity Recognition: Used strictly on-device if you enable automatic hands-free Drive Mode.',
          'Optional — Do Not Disturb Access: Used only if you choose to synchronize Filtra Focus Modes with Android’s system Do Not Disturb state.'
        ]
      },
      {
        id: 'otp-stealth',
        title: '4. OTP Auto-Copy & Stealth Mode',
        body: [
          'When Auto-copy OTP is enabled, Filtra extracts verification codes locally and places them onto your Android clipboard for convenient pasting. Stealth Mode masks previews on your lock screen and blurs message bodies inside Filtra until you tap to reveal.'
        ]
      },
      {
        id: 'local-storage',
        title: '5. Local Vault & History Retention',
        body: [
          'Timeline logs, Smart Inbox buckets, Held Filter Box items, custom rules, and category statistics remain inside Android’s private app sandbox. You can purge history or clear all stored notifications anytime inside Filtra Settings.'
        ]
      },
      {
        id: 'exports',
        title: '6. User-Initiated Analytics Exports',
        body: [
          'If you export your Analytics summary as CSV or PDF, Filtra generates the file locally and hands it to Android’s native share sheet so you decide where to save or send it.'
        ]
      },
      {
        id: 'billing',
        title: '7. Google Play Billing (One-Time Pro Unlock)',
        body: [
          'Filtra offers an optional one-time Filtra Pro lifetime upgrade processed exclusively through Google Play Billing. Lakebird Software does not collect or store your payment card details; Google Play provides only anonymous entitlement status to unlock Pro features and support purchase restoration.'
        ]
      },
      {
        id: 'no-ads-no-cloud',
        title: '8. Zero Ads, Zero Tracking SDKs',
        body: [
          'Filtra contains no advertising SDKs, no remote telemetry trackers, and no cloud synchronization of your notification contents.'
        ]
      },
      {
        id: 'security',
        title: '9. Security & Your Controls',
        body: [
          'You can pause filtering instantly with the Master Notification Filter switch, revoke any optional permission in Android settings without breaking core filtering, or uninstall Filtra to permanently erase its local database.'
        ]
      },
      {
        id: 'changes',
        title: '10. Policy Changes',
        body: [
          'Any updates to this policy prior to or after Filtra’s Google Play release will be published here with a clear effective date.'
        ]
      },
      {
        id: 'contact',
        title: '11. Contact',
        body: [
          'Questions about Filtra, closed beta testing, or on-device privacy? Write to Lakebird Software at support.pbandroidapps@gmail.com.'
        ]
      }
    ]
  }
};

// ============================================================================
// 3. LAKEBIRD SOFTWARE WORDMARK & AUTHENTIC GOOGLE PLAY BADGE BUTTON
// ============================================================================

const LakebirdWordmark = ({ size = 'md', isDark = true }) => {
  const sizes = {
    sm: { top: 'text-lg leading-none', bottom: 'text-[8.5px] mt-1' },
    md: { top: 'text-[1.35rem] leading-none', bottom: 'text-[10px] mt-1' },
    lg: { top: 'text-3xl sm:text-4xl leading-none', bottom: 'text-xs sm:text-sm mt-1.5' }
  };
  const s = sizes[size] || sizes.md;

  return (
    <div className="inline-flex flex-col select-none">
      <span
        className={`font-extrabold tracking-[-0.03em] ${s.top} ${
          isDark ? 'text-white' : 'text-slate-950'
        }`}
      >
        Lakebird
      </span>
      <span
        className={`w-full flex justify-between font-normal uppercase ${s.bottom} ${
          isDark ? 'text-slate-300/80' : 'text-slate-600'
        }`}
        aria-label="Software"
      >
        {'SOFTWARE'.split('').map((ch, i) => (
          <span key={i}>{ch}</span>
        ))}
      </span>
    </div>
  );
};

const GooglePlayBadge = ({ href, subtitle = 'GET IT ON', title = 'Google Play', className = '' }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    onClick={(e) => e.stopPropagation()}
    className={`group inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-[#090F1D] hover:bg-[#111C33] text-white border border-white/20 hover:border-white/35 shadow-lg shadow-black/30 transition-all hover:scale-[1.02] ${className}`}
  >
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M3.61 1.814L13.793 12 3.61 22.186a1.72 1.72 0 0 1-.61-1.32V3.134c0-.518.234-.996.61-1.32z"
      />
      <path
        fill="#34A853"
        d="M17.297 8.496L5.128 1.546a1.75 1.75 0 0 0-1.518.268L13.793 12l3.504-3.504z"
      />
      <path
        fill="#FBBC05"
        d="M20.43 10.287l-3.133-1.791L13.793 12l3.504 3.504 3.133-1.791c.76-.435.76-1.99 0-3.426z"
      />
      <path
        fill="#EA4335"
        d="M3.61 22.186a1.75 1.75 0 0 0 1.518.268l12.169-6.95L13.793 12 3.61 22.186z"
      />
    </svg>
    <div className="flex flex-col text-left leading-none">
      <span className="text-[8.5px] font-semibold uppercase tracking-[0.11em] text-slate-300">
        {subtitle}
      </span>
      <span className="text-[13.5px] font-bold tracking-tight text-white mt-0.5">
        {title}
      </span>
    </div>
  </a>
);

// ============================================================================
// 4. HIGH-CONTRAST CORNER-TO-CORNER 3D LUMINOUS RIBBON CANVAS (60FPS, z-0)
// - Full corner-to-corner diagonal S-curve (1 full screen height = 1 full sweep:
//   Top-Right -> Bottom-Left on Hero, then Left -> Right -> Left continuously)
// - Vertical bleed from -200% above header to +200% below footer (zero cut ends)
// - High-contrast neon bloom + incandescent white-hot core + sleek hairline threads
// - 92% high-brightness glowing light dust + 8% crisp haloed micro-sparks
// - App-reactive color morphing + cursor wake + Lakebird strike shockwaves
// ============================================================================

const LuminousRibbonCanvas = ({ isDark, activeSection }) => {
  const canvasRef = useRef(null);
  const sectionRef = useRef(activeSection);
  const darkRef = useRef(isDark);

  useEffect(() => {
    sectionRef.current = activeSection;
  }, [activeSection]);

  useEffect(() => {
    darkRef.current = isDark;
  }, [isDark]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const mouse = { x: width * 0.5, y: height * 0.5, nx: 0, ny: 0, active: false };
    const ripples = [];
    const sparks = [];

    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.nx = (e.clientX / Math.max(1, width) - 0.5) * 2;
      mouse.ny = (e.clientY / Math.max(1, height) - 0.5) * 2;
      mouse.active = true;
    };

    const onBirdImpact = (e) => {
      const { x, y } = e.detail || { x: mouse.x, y: mouse.y };
      ripples.push({ x, y, r: 12, maxR: 250, alpha: 0.95, color: '#00E5FF' });
      ripples.push({ x, y, r: 6, maxR: 165, alpha: 0.85, color: '#FFB800' });
      for (let i = 0; i < 24; i++) {
        const ang = (Math.PI * 2 * i) / 24 + Math.random() * 0.25;
        const spd = 2.4 + Math.random() * 4.5;
        sparks.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          life: 1,
          color: i % 2 === 0 ? '#00E5FF' : '#FFB800'
        });
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('lakebird:impact', onBirdImpact);

    const PARTICLE_PATHS = 28;
    const FILAMENTS = 24;
    const PARTICLE_COUNT = width < 768 ? 2400 : 4200;

    // 92% glowing atmospheric light dust (0.45px - 1.05px), 8% crisp micro-sparks (1.0px - 1.45px)
    const particles = Array.from({ length: PARTICLE_COUNT }, (_, i) => {
      const isDust = Math.random() < 0.92;
      const isCoreDust = isDust && Math.random() < 0.26;
      return {
        u: Math.random(),
        pathIdx: i % PARTICLE_PATHS,
        speed: isDust
          ? 0.00028 + Math.random() * 0.00062
          : 0.00058 + Math.random() * 0.0009,
        size: isDust
          ? 0.45 + Math.random() * 0.6 // vivid glowing dust (0.45 - 1.05px)
          : 1.0 + Math.random() * 0.45, // crisp pinpoint micro-sparks (1.0 - 1.45px)
        isDust,
        isCoreDust,
        drift: isDust ? (Math.random() - 0.5) * 0.58 : (Math.random() - 0.5) * 0.06,
        phase: Math.random() * Math.PI * 2
      };
    });

    // High-contrast, luminous dual-tone app-reactive palettes
    const palettes = {
      hero: { c1: [0, 229, 255], c2: [0, 255, 163], core: [248, 255, 254] },
      finly: { c1: [0, 212, 255], c2: [255, 184, 0], core: [255, 252, 232] },
      gps: { c1: [0, 200, 255], c2: [255, 149, 0], core: [242, 250, 255] },
      filtra: { c1: [147, 107, 255], c2: [255, 183, 3], core: [248, 245, 255] },
      footer: { c1: [0, 229, 255], c2: [0, 255, 163], core: [255, 252, 235] }
    };

    const curC1 = [...palettes.hero.c1];
    const curC2 = [...palettes.hero.c2];
    const curCore = [...palettes.hero.core];
    let smoothScrollVh = 0;

    // Continuous corner-to-corner 3D S-curve locked in viewport-height units:
    // Every 1.0 screen height sweeps completely from one corner to the opposite corner
    // (Hero: Top-Right -> Bottom-Left; next screen: Left -> Right -> Left continuously).
    const projectRibbonPoint = (u, strandNorm, scrollVh, time) => {
      const isMobile = width < 640;

      // Span bleeds -200% above top header to +200% below bottom footer (zero clipped ends)
      const screenYNorm = -2.0 + u * 4.0;
      const worldScreenY = (screenYNorm + 1) * 0.5 + scrollVh;

      // Full-width diagonal sweep: cos(0)=+1 (Right), cos(PI)=-1 (Left), cos(2*PI)=+1 (Right)
      const breath = Math.sin(time * 0.45) * 0.045;
      const sweepPhase = worldScreenY * Math.PI + breath;
      const ampX = isMobile ? 0.86 : 0.78;
      const spineX =
        Math.cos(sweepPhase) * ampX +
        Math.sin(sweepPhase * 0.5) * 0.07 +
        mouse.nx * 0.032;
      const spineZ = Math.sin(sweepPhase) * 0.28;

      // One uniform, graceful 3D twist fold per diagonal sweep (zero abrupt spins on FINLY)
      const twist = worldScreenY * Math.PI * 1.08 + 0.52 + Math.sin(time * 0.32) * 0.12;
      const halfW = (isMobile ? 0.44 : 0.36) * (0.88 + 0.2 * Math.sin(sweepPhase * 1.0 + 0.6));

      const offset = strandNorm * halfW;
      const x3 = spineX + Math.cos(twist) * offset;
      const z3 = spineZ + Math.sin(twist) * offset;
      const y3 = screenYNorm + Math.sin(twist * 0.5) * offset * 0.14 + mouse.ny * 0.018;

      const fov = 2.75;
      const depth = Math.max(0.95, fov + z3 + 0.25);
      const scale = fov / depth;

      let sx = width * 0.5 + x3 * width * 0.5 * scale;
      let sy = height * 0.5 + y3 * height * 0.5 * scale;

      if (mouse.active) {
        const dx = sx - mouse.x;
        const dy = sy - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 25000 && d2 > 1) {
          const d = Math.sqrt(d2);
          const push = (1 - d / 158) * 15;
          sx += (dx / d) * push;
          sy += (dy / d) * push;
        }
      }

      const edgeOn = 1 - Math.min(1, Math.abs(Math.cos(twist)));
      return { sx, sy, scale, edgeOn };
    };

    let t = 0;
    const render = () => {
      t += 0.016;
      const dark = darkRef.current;
      const mode = sectionRef.current || 'hero';
      const targetPal = palettes[mode] || palettes.hero;

      for (let i = 0; i < 3; i++) {
        curC1[i] += (targetPal.c1[i] - curC1[i]) * 0.05;
        curC2[i] += (targetPal.c2[i] - curC2[i]) * 0.05;
        curCore[i] += (targetPal.core[i] - curCore[i]) * 0.05;
      }

      const targetScrollVh = window.scrollY / Math.max(1, height);
      smoothScrollVh += (targetScrollVh - smoothScrollVh) * 0.085;

      ctx.clearRect(0, 0, width, height);
      ctx.save();
      ctx.globalCompositeOperation = dark ? 'lighter' : 'source-over';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      const r1 = curC1[0] | 0;
      const g1 = curC1[1] | 0;
      const b1 = curC1[2] | 0;
      const r2 = curC2[0] | 0;
      const g2 = curC2[1] | 0;
      const b2 = curC2[2] | 0;
      const rc = curCore[0] | 0;
      const gc = curCore[1] | 0;
      const bc = curCore[2] | 0;

      // PASS A: Multi-layer high-luminosity volumetric aura + incandescent spine core
      const glowLayers = [
        { norm: -0.42, lw: 42, col: `${r2},${g2},${b2}`, aDark: 0.095, aLight: 0.06 },
        { norm: 0.42, lw: 42, col: `${r1},${g1},${b1}`, aDark: 0.1, aLight: 0.065 },
        { norm: 0, lw: 72, col: `${r1},${g1},${b1}`, aDark: 0.115, aLight: 0.075 },
        { norm: 0, lw: 26, col: `${r2},${g2},${b2}`, aDark: 0.14, aLight: 0.08 },
        { norm: 0, lw: 7, col: `${rc},${gc},${bc}`, aDark: 0.24, aLight: 0.09 }
      ];

      for (let gIdx = 0; gIdx < glowLayers.length; gIdx++) {
        const gl = glowLayers[gIdx];
        const segs = 56;
        ctx.beginPath();
        for (let k = 0; k <= segs; k++) {
          const u = k / segs;
          const pt = projectRibbonPoint(u, gl.norm, smoothScrollVh, t);
          if (k === 0) ctx.moveTo(pt.sx, pt.sy);
          else ctx.lineTo(pt.sx, pt.sy);
        }
        ctx.lineWidth = gl.lw;
        ctx.strokeStyle = `rgba(${gl.col}, ${dark ? gl.aDark : gl.aLight})`;
        ctx.stroke();
      }

      // Radiant white-hot pinch-crease bloom halos
      const bloomSteps = 34;
      for (let s = 0; s < bloomSteps; s++) {
        const u = s / (bloomSteps - 1);
        const pt = projectRibbonPoint(u, 0, smoothScrollVh, t);
        if (pt.edgeOn > 0.56 && pt.sy > -140 && pt.sy < height + 140) {
          const strength = (pt.edgeOn - 0.56) / 0.44;
          const rad = 76 * pt.scale;
          const grad = ctx.createRadialGradient(pt.sx, pt.sy, 0, pt.sx, pt.sy, rad);
          const a = (dark ? 0.38 : 0.16) * strength;
          grad.addColorStop(0, `rgba(${rc}, ${gc}, ${bc}, ${a})`);
          grad.addColorStop(0.35, `rgba(${r1}, ${g1}, ${b1}, ${a * 0.72})`);
          grad.addColorStop(0.7, `rgba(${r2}, ${g2}, ${b2}, ${a * 0.35})`);
          grad.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, rad, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // PASS B: 24 Sleek Bright Hairline Silk Threads (0.55px - 0.85px)
      for (let f = 0; f < FILAMENTS; f++) {
        const fNorm = (f / (FILAMENTS - 1)) * 2 - 1;
        const isCore = Math.abs(fNorm) < 0.16;
        const isAlt = f % 3 === 0;
        const segs = 56;

        ctx.beginPath();
        for (let k = 0; k <= segs; k++) {
          const u = k / segs;
          const pt = projectRibbonPoint(u, fNorm, smoothScrollVh, t);
          if (k === 0) ctx.moveTo(pt.sx, pt.sy);
          else ctx.lineTo(pt.sx, pt.sy);
        }

        const edgeFade = 1 - Math.abs(fNorm) * 0.3;
        const baseAlpha = (dark ? 0.46 : 0.28) * edgeFade;
        if (isCore && dark) {
          ctx.strokeStyle = `rgba(${rc}, ${gc}, ${bc}, ${Math.min(0.82, baseAlpha * 1.45)})`;
          ctx.lineWidth = 0.84;
        } else if (isAlt) {
          ctx.strokeStyle = `rgba(${r2}, ${g2}, ${b2}, ${baseAlpha * 1.05})`;
          ctx.lineWidth = 0.56;
        } else {
          ctx.strokeStyle = `rgba(${r1}, ${g1}, ${b1}, ${baseAlpha * 1.1})`;
          ctx.lineWidth = 0.64;
        }
        ctx.stroke();
      }

      // PASS C: 92% Vivid Glowing Light Dust + 8% Crisp Micro-Sparks
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.u += p.speed;
        if (p.u > 1) p.u -= 1;

        const baseNorm = (p.pathIdx / (PARTICLE_PATHS - 1)) * 2 - 1;
        const driftWave = p.isDust ? Math.sin(t * 1.05 + p.phase) * 0.09 : 0;
        const pathNorm = baseNorm + p.drift + driftWave;
        const pt = projectRibbonPoint(p.u, pathNorm, smoothScrollVh, t);

        if (pt.sx < -16 || pt.sx > width + 16 || pt.sy < -16 || pt.sy > height + 16) continue;

        let px = pt.sx;
        let py = pt.sy;
        for (let r = 0; r < ripples.length; r++) {
          const rp = ripples[r];
          const dx = px - rp.x;
          const dy = py - rp.y;
          const dist = Math.hypot(dx, dy);
          if (Math.abs(dist - rp.r) < 28 && dist > 1) {
            const wave = (1 - Math.abs(dist - rp.r) / 28) * 14 * rp.alpha;
            px += (dx / dist) * wave;
            py += (dy / dist) * wave;
          }
        }

        const twinkle = 0.68 + 0.32 * Math.sin(t * 2.8 + p.phase);
        const dotR = Math.max(0.42, p.size * pt.scale);

        if (p.isDust) {
          // High-brightness glowing dust (92%) rendered with ultra-fast fillRect for locked 60fps
          const dustAlpha = Math.min(
            0.96,
            (dark ? 0.72 : 0.44) * twinkle * (0.72 + pt.edgeOn * 0.48)
          );
          if (p.isCoreDust || (pt.edgeOn > 0.58 && Math.abs(baseNorm) < 0.34)) {
            ctx.fillStyle = dark
              ? `rgba(${rc}, ${gc}, ${bc}, ${Math.min(0.98, dustAlpha * 1.25)})`
              : `rgba(${r1}, ${g1}, ${b1}, ${dustAlpha * 1.15})`;
          } else if (p.pathIdx % 3 === 0) {
            ctx.fillStyle = `rgba(${r2}, ${g2}, ${b2}, ${dustAlpha})`;
          } else {
            ctx.fillStyle = `rgba(${r1}, ${g1}, ${b1}, ${dustAlpha})`;
          }
          const dSize = dotR * 2;
          ctx.fillRect(px - dotR, py - dotR, dSize, dSize);
        } else {
          // Sparse crisp haloed pinpoint sparks (8%)
          const sparkAlpha = Math.min(0.98, (dark ? 0.94 : 0.72) * twinkle);
          if (dark) {
            ctx.fillStyle =
              p.pathIdx % 3 === 0
                ? `rgba(${r2}, ${g2}, ${b2}, ${sparkAlpha * 0.32})`
                : `rgba(${r1}, ${g1}, ${b1}, ${sparkAlpha * 0.34})`;
            ctx.beginPath();
            ctx.arc(px, py, dotR * 2.7, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.fillStyle = dark
            ? `rgba(${rc}, ${gc}, ${bc}, ${sparkAlpha})`
            : `rgba(${r1}, ${g1}, ${b1}, ${sparkAlpha})`;
          ctx.beginPath();
          ctx.arc(px, py, dotR, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // PASS D: Lakebird Impact Shockwave Ripples & Sparks
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 4.0;
        rp.alpha *= 0.95;
        if (rp.r >= rp.maxR || rp.alpha < 0.02) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = rp.color;
        ctx.globalAlpha = rp.alpha * (dark ? 0.85 : 0.55);
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vx *= 0.94;
        sp.vy *= 0.94;
        sp.life -= 0.032;
        if (sp.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, 1.9 * sp.life, 0, Math.PI * 2);
        ctx.fillStyle = sp.color;
        ctx.globalAlpha = sp.life;
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      ctx.restore();
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('lakebird:impact', onBirdImpact);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      aria-hidden="true"
    />
  );
};

// ============================================================================
// 5. THE LIVING REALISTIC LAKEBIRD ENGINE (60FPS, z-40, pointer-events-none)
// - Active Mode: 1st touch attacks immediately, then alternates (2-touch gap,
//   2-touch gap, 1-touch gap, 2-touch gap) with varied arcs. Desktop perching,
//   head-tracking, crouch lock & swoops stay intact.
// - Calm Mode: Zero attacks ever, plus brief ~1-second perch rests mid-patrol.
// ============================================================================

const LakebirdCanvas = ({ birdActive }) => {
  const canvasRef = useRef(null);
  const activeRef = useRef(birdActive);

  useEffect(() => {
    activeRef.current = birdActive;
  }, [birdActive]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const pointer = { x: width * 0.6, y: height * 0.45, active: false, lastMove: 0 };
    const trail = [];

    // Alternating touch-attack cadence in Active mode:
    // 1st touch attacks immediately (gap = 0), then cycles [2, 2, 1, 2] touch gaps
    const touchGapCycle = [2, 2, 1, 2];
    let touchGapRemaining = 0;
    let touchCycleIdx = 0;

    const bird = {
      x: -40,
      y: height * 0.24,
      vx: 3.4,
      vy: 0.4,
      angle: 0,
      facing: 1,
      wingPhase: 0,
      state: 'PATROL',
      stateTimer: 0,
      patrolTarget: { x: width * 0.72, y: height * 0.26 },
      perchEl: null,
      perchOffsetX: 0.5,
      perchDuration: 220,
      attackTarget: { x: width * 0.5, y: height * 0.5 },
      attackCooldown: 120,
      headAngle: 0
    };

    const onMouseMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      pointer.lastMove = performance.now();
    };

    const onTouchStart = (e) => {
      const touch = e.touches?.[0];
      if (!touch) return;
      pointer.x = touch.clientX;
      pointer.y = touch.clientY;
      pointer.active = true;
      pointer.lastMove = performance.now();

      if (!activeRef.current) return; // Calm mode never attacks

      if (bird.state === 'ATTACK') return;

      if (touchGapRemaining <= 0) {
        const dx = touch.clientX - bird.x;
        const dy = touch.clientY - bird.y;
        const dist = Math.max(1, Math.hypot(dx, dy));
        // Slight alternating arc impulse for organic swoop variety
        const arcDir = touchCycleIdx % 2 === 0 ? -1 : 1;
        bird.state = 'ATTACK';
        bird.stateTimer = 0;
        bird.attackTarget = { x: touch.clientX, y: touch.clientY };
        bird.vx = (dx / dist) * 10.5 - (dy / dist) * 2.4 * arcDir;
        bird.vy = (dy / dist) * 10.5 + (dx / dist) * 2.4 * arcDir;

        touchGapRemaining = touchGapCycle[touchCycleIdx % touchGapCycle.length];
        touchCycleIdx += 1;
      } else {
        touchGapRemaining -= 1;
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });

    const pickPerch = () => {
      const candidates = Array.from(document.querySelectorAll('[data-bird-perch]')).filter((el) => {
        const r = el.getBoundingClientRect();
        return r.width > 120 && r.top > 90 && r.top < height - 120;
      });
      if (candidates.length === 0) return null;
      const el = candidates[Math.floor(Math.random() * candidates.length)];
      return {
        el,
        offsetX: 0.2 + Math.random() * 0.6
      };
    };

    const pickPatrolPoint = () => ({
      x: width * (0.14 + Math.random() * 0.72),
      y: height * (0.14 + Math.random() * 0.44)
    });

    const drawLakebird = (b, time) => {
      ctx.save();
      ctx.translate(b.x, b.y);

      const isPerched = b.state === 'PERCHED' || b.state === 'TRACK_LOCK';
      const isAttack = b.state === 'ATTACK';
      const flap = Math.sin(b.wingPhase);
      const scale = width < 640 ? 0.86 : 1.04;
      ctx.scale(scale, scale);

      if (isPerched) {
        const crouch = b.state === 'TRACK_LOCK' ? 3.5 : Math.sin(time * 3.2) * 1.1;
        ctx.translate(0, -10 + crouch);
        ctx.scale(b.facing, 1);

        if (b.state === 'TRACK_LOCK') {
          const pulse = (Math.sin(time * 18) + 1) * 0.5;
          ctx.beginPath();
          ctx.arc(10, -7, 10 + pulse * 8, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(245, 158, 11, ${0.45 - pulse * 0.25})`;
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }

        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-2, 4);
        ctx.lineTo(-4, 11);
        ctx.moveTo(3, 4);
        ctx.lineTo(2, 11);
        ctx.stroke();

        ctx.fillStyle = '#0F172A';
        ctx.beginPath();
        ctx.moveTo(-8, 2);
        ctx.lineTo(-26, 13);
        ctx.lineTo(-19, 8);
        ctx.lineTo(-28, 16);
        ctx.lineTo(-10, 6);
        ctx.closePath();
        ctx.fill();

        const bodyGrad = ctx.createLinearGradient(-12, -10, 12, 6);
        bodyGrad.addColorStop(0, '#0B1324');
        bodyGrad.addColorStop(0.55, '#1E3A5F');
        bodyGrad.addColorStop(1, '#38BDF8');
        ctx.fillStyle = bodyGrad;
        ctx.beginPath();
        ctx.ellipse(0, -1, 13, 6.8, -0.25, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = 'rgba(226, 232, 240, 0.82)';
        ctx.beginPath();
        ctx.ellipse(3.5, 1.8, 7.5, 3.6, -0.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#0E1C36';
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.65)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-2, -6);
        ctx.quadraticCurveTo(-12, -2, -16, 4);
        ctx.quadraticCurveTo(-5, 4, 4, -2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.save();
        ctx.translate(10, -7);
        ctx.rotate(b.headAngle * 0.35);
        ctx.fillStyle = '#0F1E3A';
        ctx.beginPath();
        ctx.arc(0, 0, 5.4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = 'rgba(56, 189, 248, 0.7)';
        ctx.beginPath();
        ctx.arc(-1, -2.5, 2.6, Math.PI, 0);
        ctx.fill();

        ctx.fillStyle = b.state === 'TRACK_LOCK' ? '#F59E0B' : '#CBD5E1';
        ctx.beginPath();
        ctx.moveTo(4.5, -1.3);
        ctx.lineTo(13.5, 0.6);
        ctx.lineTo(4.2, 1.8);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = b.state === 'TRACK_LOCK' ? '#FBBF24' : '#38BDF8';
        ctx.beginPath();
        ctx.arc(2.1, -1.1, 1.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else {
        const flyAngle = Math.atan2(b.vy, b.vx);
        const flipY = Math.cos(flyAngle) < 0 ? -1 : 1;
        ctx.rotate(flyAngle);
        ctx.scale(1, flipY);

        const farTipY = -18 * flap - 6;
        ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
        ctx.beginPath();
        ctx.moveTo(2, -2);
        ctx.quadraticCurveTo(-4, farTipY * 0.7, -14, farTipY);
        ctx.quadraticCurveTo(-12, -3, -5, 0);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#0B1324';
        ctx.beginPath();
        ctx.moveTo(-10, 0);
        ctx.lineTo(-27, -6);
        ctx.lineTo(-19, 0);
        ctx.lineTo(-27, 6);
        ctx.closePath();
        ctx.fill();

        const bodyGrad = ctx.createLinearGradient(-12, -5, 14, 5);
        bodyGrad.addColorStop(0, '#0B1324');
        bodyGrad.addColorStop(0.55, '#1E3A5F');
        bodyGrad.addColorStop(1, isAttack ? '#F59E0B' : '#38BDF8');
        ctx.fillStyle = bodyGrad;
        ctx.beginPath();
        ctx.ellipse(0, 0, 14, 4.8, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = 'rgba(226, 232, 240, 0.85)';
        ctx.beginPath();
        ctx.ellipse(2, 2.2, 8.5, 2.2, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#0F1E3A';
        ctx.beginPath();
        ctx.arc(12, -1.2, 4.4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = isAttack ? '#FBBF24' : '#E2E8F0';
        ctx.beginPath();
        ctx.moveTo(15.5, -2.2);
        ctx.lineTo(24, -0.5);
        ctx.lineTo(15.5, 1.1);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = isAttack ? '#F59E0B' : '#38BDF8';
        ctx.beginPath();
        ctx.arc(13.5, -2, 1.15, 0, Math.PI * 2);
        ctx.fill();

        const wingSweep = isAttack ? -0.35 : flap;
        const elbowX = -2;
        const elbowY = -12 * wingSweep - 2;
        const tipX = -15;
        const tipY = -27 * wingSweep - 3;

        const wingGrad = ctx.createLinearGradient(4, 0, tipX, tipY);
        wingGrad.addColorStop(0, '#102140');
        wingGrad.addColorStop(0.65, '#1D4ED8');
        wingGrad.addColorStop(1, isAttack ? '#F59E0B' : '#38BDF8');

        ctx.fillStyle = wingGrad;
        ctx.beginPath();
        ctx.moveTo(5, -1.5);
        ctx.quadraticCurveTo(elbowX + 4, elbowY, tipX, tipY);
        ctx.quadraticCurveTo(-13, elbowY * 0.45, -7, 1.5);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = isAttack ? 'rgba(251, 191, 36, 0.9)' : 'rgba(125, 211, 252, 0.85)';
        ctx.lineWidth = 1.15;
        ctx.beginPath();
        ctx.moveTo(5, -1.5);
        ctx.quadraticCurveTo(elbowX + 4, elbowY, tipX, tipY);
        ctx.stroke();
      }

      ctx.restore();
    };

    let t = 0;
    const step = () => {
      t += 0.016;
      bird.stateTimer += 1;
      if (bird.attackCooldown > 0) bird.attackCooldown -= 1;

      const isActiveMode = activeRef.current;

      if (!isActiveMode && (bird.state === 'TRACK_LOCK' || bird.state === 'ATTACK')) {
        bird.state = 'PATROL';
        bird.stateTimer = 0;
        bird.patrolTarget = { x: width * 0.78, y: height * 0.16 };
      }

      if (bird.state === 'PATROL') {
        const dx = bird.patrolTarget.x - bird.x;
        const dy = bird.patrolTarget.y - bird.y;
        const dist = Math.hypot(dx, dy);

        const desiredVx = (dx / Math.max(1, dist)) * (isActiveMode ? 3.8 : 3.2);
        const desiredVy =
          (dy / Math.max(1, dist)) * (isActiveMode ? 3.4 : 2.8) + Math.sin(t * 2.5) * 0.45;
        bird.vx += (desiredVx - bird.vx) * 0.045;
        bird.vy += (desiredVy - bird.vy) * 0.045;
        bird.x += bird.vx;
        bird.y += bird.vy;

        const glideCycle = Math.sin(t * 1.4);
        bird.wingPhase += glideCycle > -0.25 ? 0.34 : 0.06;

        // Both Active and Calm modes perch naturally on visible DOM edges
        if (dist < 42 || bird.stateTimer > (isActiveMode ? 220 : 190)) {
          const perchChance = isActiveMode ? 0.65 : 0.58;
          if (Math.random() < perchChance) {
            const p = pickPerch();
            if (p) {
              bird.perchEl = p.el;
              bird.perchOffsetX = p.offsetX;
              bird.state = 'APPROACH_PERCH';
              bird.stateTimer = 0;
            } else {
              bird.patrolTarget = pickPatrolPoint();
              bird.stateTimer = 0;
            }
          } else {
            bird.patrolTarget = pickPatrolPoint();
            bird.stateTimer = 0;
          }
        }

        if (isActiveMode && pointer.active && bird.attackCooldown <= 0) {
          const pd = Math.hypot(pointer.x - bird.x, pointer.y - bird.y);
          if (pd < 240 && pd > 65 && Math.random() < 0.012) {
            bird.state = 'ATTACK';
            bird.stateTimer = 0;
            bird.attackTarget = { x: pointer.x, y: pointer.y };
          }
        }
      } else if (bird.state === 'APPROACH_PERCH') {
        const rect = bird.perchEl?.getBoundingClientRect();
        if (!rect || rect.top < 75 || rect.top > height - 70) {
          bird.state = 'PATROL';
          bird.patrolTarget = pickPatrolPoint();
          bird.stateTimer = 0;
        } else {
          const tx = rect.left + rect.width * bird.perchOffsetX;
          const ty = rect.top;
          const dx = tx - bird.x;
          const dy = ty - bird.y;
          const dist = Math.hypot(dx, dy);

          const speed = Math.min(4.6, Math.max(1.2, dist * 0.055));
          bird.vx += ((dx / Math.max(1, dist)) * speed - bird.vx) * 0.1;
          bird.vy += ((dy / Math.max(1, dist)) * speed - bird.vy) * 0.1;
          bird.x += bird.vx;
          bird.y += bird.vy;
          bird.wingPhase += dist < 90 ? 0.52 : 0.32;

          if (dist < 10) {
            bird.x = tx;
            bird.y = ty;
            bird.vx = 0;
            bird.vy = 0;
            bird.facing = isActiveMode ? (pointer.x >= bird.x ? 1 : -1) : bird.vx >= 0 ? 1 : -1;
            bird.state = 'PERCHED';
            bird.stateTimer = 0;
            // Calm mode rests calmly for ~1 second (58-72 frames at 60fps);
            // Active mode rests for 3-5 seconds while tracking and planning
            bird.perchDuration = isActiveMode
              ? 190 + Math.floor(Math.random() * 130)
              : 58 + Math.floor(Math.random() * 14);
          }
        }
      } else if (bird.state === 'PERCHED') {
        const rect = bird.perchEl?.getBoundingClientRect();
        if (!rect || rect.top < 60 || rect.top > height - 40) {
          bird.state = 'PATROL';
          bird.patrolTarget = pickPatrolPoint();
          bird.stateTimer = 0;
        } else {
          bird.x = rect.left + rect.width * bird.perchOffsetX;
          bird.y = rect.top;

          if (isActiveMode && pointer.active) {
            const dx = pointer.x - bird.x;
            const dy = pointer.y - bird.y;
            bird.facing = dx >= 0 ? 1 : -1;
            const localAngle = Math.atan2(dy, Math.abs(dx));
            bird.headAngle += (Math.max(-0.85, Math.min(0.85, localAngle)) - bird.headAngle) * 0.15;

            const dist = Math.hypot(dx, dy);
            if (bird.attackCooldown <= 0 && dist < 320 && bird.stateTimer > 55) {
              bird.state = 'TRACK_LOCK';
              bird.stateTimer = 0;
            }
          } else if (!isActiveMode) {
            // Peaceful gentle head tilt while resting for 1 second
            bird.headAngle += (Math.sin(t * 2.2) * 0.18 - bird.headAngle) * 0.1;
          }

          if (bird.stateTimer > bird.perchDuration) {
            bird.state = 'PATROL';
            bird.vx = bird.facing * (isActiveMode ? 3.5 : 2.9);
            bird.vy = isActiveMode ? -2.2 : -1.8;
            bird.patrolTarget = pickPatrolPoint();
            bird.stateTimer = 0;
          }
        }
      } else if (bird.state === 'TRACK_LOCK') {
        const rect = bird.perchEl?.getBoundingClientRect();
        if (rect) {
          bird.x = rect.left + rect.width * bird.perchOffsetX;
          bird.y = rect.top;
        }
        const dx = pointer.x - bird.x;
        const dy = pointer.y - bird.y;
        bird.facing = dx >= 0 ? 1 : -1;
        bird.headAngle = Math.max(-0.9, Math.min(0.9, Math.atan2(dy, Math.abs(dx))));

        if (bird.stateTimer > 36) {
          bird.state = 'ATTACK';
          bird.stateTimer = 0;
          bird.attackTarget = { x: pointer.x, y: pointer.y };
          const dist = Math.max(1, Math.hypot(dx, dy));
          bird.vx = (dx / dist) * 11;
          bird.vy = (dy / dist) * 11;
        }
      } else if (bird.state === 'ATTACK') {
        if (pointer.active && bird.stateTimer < 26) {
          bird.attackTarget.x += (pointer.x - bird.attackTarget.x) * 0.22;
          bird.attackTarget.y += (pointer.y - bird.attackTarget.y) * 0.22;
        }
        const dx = bird.attackTarget.x - bird.x;
        const dy = bird.attackTarget.y - bird.y;
        const dist = Math.hypot(dx, dy);
        const diveSpeed = 12.5;
        bird.vx += ((dx / Math.max(1, dist)) * diveSpeed - bird.vx) * 0.24;
        bird.vy += ((dy / Math.max(1, dist)) * diveSpeed - bird.vy) * 0.24;
        bird.x += bird.vx;
        bird.y += bird.vy;
        bird.wingPhase += 0.5;

        if (dist < 26 || bird.stateTimer > 55) {
          window.dispatchEvent(
            new CustomEvent('lakebird:impact', {
              detail: {
                x: bird.attackTarget.x,
                y: bird.attackTarget.y,
                vx: bird.vx,
                vy: bird.vy
              }
            })
          );
          bird.attackCooldown = 260;
          bird.state = 'PATROL';
          bird.stateTimer = 0;
          bird.vx = (bird.vx >= 0 ? 1 : -1) * 5.2;
          bird.vy = -5.6;
          bird.patrolTarget = {
            x: bird.x > width * 0.5 ? width * 0.2 : width * 0.8,
            y: height * 0.18
          };
        }
      }

      if (bird.state !== 'PERCHED' && bird.state !== 'TRACK_LOCK') {
        trail.push({
          x: bird.x,
          y: bird.y,
          life: 1,
          hot: bird.state === 'ATTACK'
        });
        if (trail.length > 26) trail.shift();
      }

      ctx.clearRect(0, 0, width, height);

      for (let i = trail.length - 1; i >= 0; i--) {
        const pt = trail[i];
        pt.life -= 0.045;
        if (pt.life <= 0) {
          trail.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.hot ? 2.4 * pt.life : 1.5 * pt.life, 0, Math.PI * 2);
        ctx.fillStyle = pt.hot
          ? `rgba(255, 184, 0, ${pt.life * 0.6})`
          : `rgba(0, 229, 255, ${pt.life * 0.36})`;
        ctx.fill();
      }

      drawLakebird(bird, t);
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchstart', onTouchStart);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-40 pointer-events-none"
      aria-hidden="true"
    />
  );
};

// ============================================================================
// 6. OPTICAL PORTAL CURSOR (z-50)
// ============================================================================

const OpticalCursor = ({ portalLabel }) => {
  const ringRef = useRef(null);
  const [intercepted, setIntercepted] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const pos = { x: -100, y: -100, tx: -100, ty: -100 };
    const knock = { x: 0, y: 0, vx: 0, vy: 0 };
    let rafId = 0;

    const onMove = (e) => {
      pos.tx = e.clientX;
      pos.ty = e.clientY;
      setVisible(true);
    };

    const onLeave = () => setVisible(false);

    const onImpact = (e) => {
      const { vx = 8, vy = -4 } = e.detail || {};
      const norm = Math.max(1, Math.hypot(vx, vy));
      knock.vx = (vx / norm) * 26;
      knock.vy = (vy / norm) * 26;
      setIntercepted(true);
      setTimeout(() => setIntercepted(false), 1150);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    window.addEventListener('lakebird:impact', onImpact);

    const loop = () => {
      pos.x += (pos.tx - pos.x) * 0.22;
      pos.y += (pos.ty - pos.y) * 0.22;

      knock.vx += -knock.x * 0.16;
      knock.vy += -knock.y * 0.16;
      knock.vx *= 0.78;
      knock.vy *= 0.78;
      knock.x += knock.vx;
      knock.y += knock.vy;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${pos.x + knock.x}px, ${
          pos.y + knock.y
        }px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('lakebird:impact', onImpact);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={ringRef}
      className="fixed top-0 left-0 z-50 pointer-events-none hidden md:flex items-center justify-center transition-opacity duration-200"
      aria-hidden="true"
    >
      {portalLabel ? (
        <div className="px-4 py-2 rounded-full bg-slate-950/75 text-white border border-white/25 backdrop-blur-md shadow-2xl text-[11px] font-bold tracking-[0.14em] uppercase whitespace-nowrap">
          {portalLabel}
        </div>
      ) : (
        <div
          className={`relative rounded-full border transition-all duration-150 ${
            intercepted
              ? 'w-11 h-11 border-amber-400 bg-amber-400/15 shadow-[0_0_24px_rgba(245,158,11,0.5)]'
              : 'w-7 h-7 border-sky-400/60 bg-sky-400/5'
          }`}
        >
          <span className="absolute inset-0 m-auto w-1.5 h-1.5 rounded-full bg-sky-300" />
          {intercepted && (
            <span className="absolute -top-6 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded bg-amber-400 text-slate-950 text-[9px] font-black tracking-widest uppercase whitespace-nowrap">
              INTERCEPTED
            </span>
          )}
        </div>
      )}
    </div>
  );
};

// ============================================================================
// 7. AUTHENTIC APP EMBLEMS & 3D Z-DEPTH GLASS SCREEN PREVIEWS
// ============================================================================

const FinlyOriginalLogo = ({ size = 48, className = '' }) => {
  const uid = useMemo(() => `finly-${Math.random().toString(36).slice(2, 8)}`, []);
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-label="FINLY Original Logo"
    >
      <defs>
        <radialGradient id={`${uid}-bg`} cx="35%" cy="18%" r="85%">
          <stop offset="0%" stopColor="#1B5568" />
          <stop offset="52%" stopColor="#0D3443" />
          <stop offset="100%" stopColor="#071E28" />
        </radialGradient>
        <linearGradient id={`${uid}-card1`} x1="25" y1="30" x2="88" y2="55" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF7A00" />
          <stop offset="55%" stopColor="#FFA200" />
          <stop offset="100%" stopColor="#FFC700" />
        </linearGradient>
        <linearGradient id={`${uid}-card2`} x1="28" y1="42" x2="92" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5DFB8" />
          <stop offset="55%" stopColor="#FFF3DF" />
          <stop offset="100%" stopColor="#E9CDA1" />
        </linearGradient>
        <linearGradient id={`${uid}-card3`} x1="32" y1="48" x2="92" y2="66" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0284C7" />
          <stop offset="50%" stopColor="#0EA5E9" />
          <stop offset="100%" stopColor="#00C4F0" />
        </linearGradient>
        <linearGradient id={`${uid}-glass`} x1="22" y1="48" x2="98" y2="82" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D6F1F8" stopOpacity="0.62" />
          <stop offset="48%" stopColor="#65AFC5" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#1E5569" stopOpacity="0.38" />
        </linearGradient>
        <linearGradient id={`${uid}-gold`} x1="22" y1="60" x2="98" y2="85" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D97706" />
          <stop offset="28%" stopColor="#FDE08D" />
          <stop offset="56%" stopColor="#EAB308" />
          <stop offset="82%" stopColor="#B45309" />
          <stop offset="100%" stopColor="#FDE68A" />
        </linearGradient>
        <linearGradient id={`${uid}-body`} x1="60" y1="58" x2="60" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#144A5C" />
          <stop offset="65%" stopColor="#0C3544" />
          <stop offset="100%" stopColor="#07222D" />
        </linearGradient>
      </defs>

      {/* Outer Deep Teal Squircle */}
      <rect x="4" y="4" width="112" height="112" rx="28" fill={`url(#${uid}-bg)`} />
      <rect x="4.75" y="4.75" width="110.5" height="110.5" rx="27.25" stroke="#67E8F9" strokeOpacity="0.16" strokeWidth="1.5" />

      {/* Inner Wallet Rim */}
      <rect x="22" y="39" width="76" height="58" rx="11" fill="#06212C" stroke="#5EA9BD" strokeOpacity="0.4" strokeWidth="1.6" />

      {/* Card 1: Amber-Gold Top Card */}
      <g transform="rotate(-17 56 44)">
        <rect x="25" y="31" width="60" height="24" rx="5.5" fill={`url(#${uid}-card1)`} />
        <rect x="25" y="35" width="60" height="4.5" fill="#FFF7CC" fillOpacity="0.32" />
      </g>

      {/* Card 2: Warm Champagne Cream Card */}
      <g transform="rotate(-8.5 58 50)">
        <rect x="28" y="40" width="62" height="24" rx="5.5" fill={`url(#${uid}-card2)`} />
        <rect x="28" y="44" width="62" height="4.5" fill="#FFFFFF" fillOpacity="0.45" />
      </g>

      {/* Card 3: Electric Aqua Front Card */}
      <rect x="33" y="48" width="61" height="24" rx="5.5" fill={`url(#${uid}-card3)`} />
      <rect x="33" y="53.5" width="61" height="5" fill="#0369A1" fillOpacity="0.45" />
      <rect x="38" y="48.5" width="44" height="1.8" rx="1" fill="#E0F7FF" fillOpacity="0.7" />

      {/* Frosted Glass Pocket Wave */}
      <path
        d="M22.5 50.5C22.5 53 24.5 55 28 55H46.5C53 55 57.5 59.5 63.5 66C68.8 71.8 73.5 74.5 81.5 74.5H97.5V84H22.5V50.5Z"
        fill={`url(#${uid}-glass)`}
        stroke="#B8E7F4"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />

      {/* Metallic Gold S-Wave Trim */}
      <path
        d="M22.5 60.5C22.5 64 25.5 66 30 66H43.5C51.5 66 56.5 71 62.5 77.5C68 83.2 73 86 81.5 86H97.5V91.2H81.5C71.8 91.2 66 88 59.8 81.4C54.3 75.5 50 71.2 43.2 71.2H30C25.2 71.2 22.5 69.2 22.5 65.8V60.5Z"
        fill={`url(#${uid}-gold)`}
      />

      {/* Lower Sculpted Matte Teal Wallet Body */}
      <path
        d="M22.5 65.8C22.5 69.2 25.2 71.2 30 71.2H43.2C50 71.2 54.3 75.5 59.8 81.4C66 88 71.8 91.2 81.5 91.2H97.5V90C97.5 95.8 93 99.5 87 99.5H33C27 99.5 22.5 95.8 22.5 90V65.8Z"
        fill={`url(#${uid}-body)`}
      />
      <rect x="22.5" y="39.5" width="75" height="60" rx="11" stroke="#38BDF8" strokeOpacity="0.16" strokeWidth="1.1" />
    </svg>
  );
};

// Transparent GPS Camera Original Logo (Camera Body + Swirled Emerald-to-Blue Pin + Optical Lens)
const GpsCameraOriginalLogo = ({ size = 52, className = '' }) => {
  const uid = useMemo(() => `gpslogo-${Math.random().toString(36).slice(2, 8)}`, []);
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-label="GPS Camera Transparent Logo"
    >
      <defs>
        <linearGradient id={`${uid}-camBody`} x1="60" y1="20" x2="60" y2="94" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="68%" stopColor="#F1F5F9" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </linearGradient>
        <linearGradient id={`${uid}-pinLeft`} x1="28" y1="36" x2="64" y2="104" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="48%" stopColor="#06B6D4" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>
        <linearGradient id={`${uid}-pinRight`} x1="78" y1="34" x2="60" y2="106" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2DD4BF" />
          <stop offset="52%" stopColor="#1D4ED8" />
          <stop offset="100%" stopColor="#1E40AF" />
        </linearGradient>
        <radialGradient id={`${uid}-lensGlass`} cx="42%" cy="38%" r="60%">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.85" />
          <stop offset="32%" stopColor="#0F172A" />
          <stop offset="70%" stopColor="#1E1B4B" />
          <stop offset="100%" stopColor="#020617" />
        </radialGradient>
      </defs>

      {/* Shutter Button */}
      <rect x="24" y="25" width="13" height="6" rx="2.5" fill="#E2E8F0" />

      {/* White Sculpted Camera Silhouette */}
      <path
        d="M44 21C45.5 18.5 47.8 17.5 50.5 17.5H69.5C72.2 17.5 74.5 18.5 76 21L80 28H97C102.5 28 107 32.5 107 38V81C107 86.5 102.5 91 97 91H23C17.5 91 13 86.5 13 81V38C13 32.5 17.5 28 23 28H40L44 21Z"
        fill={`url(#${uid}-camBody)`}
      />
      {/* Subtle Camera Contour Grooves */}
      <line x1="13" y1="44" x2="107" y2="44" stroke="#CBD5E1" strokeOpacity="0.65" strokeWidth="1.2" />
      <line x1="13" y1="81" x2="107" y2="81" stroke="#CBD5E1" strokeOpacity="0.7" strokeWidth="1.2" />

      {/* Optical Viewfinder Window (Top Right) */}
      <rect x="88" y="33.5" width="11" height="8.5" rx="2.5" fill="#334155" stroke="#94A3B8" strokeWidth="1" />
      <rect x="90.5" y="35.5" width="4.5" height="3" rx="1" fill="#94A3B8" fillOpacity="0.65" />

      {/* Swirled GPS Pin Outer Drop Shape */}
      <path
        d="M60 28C43.5 28 31 41 31 57.5C31 74.5 48.5 92.5 57.4 103.6C58.7 105.2 61.3 105.2 62.6 103.6C71.5 92.5 89 74.5 89 57.5C89 41 76.5 28 60 28Z"
        fill={`url(#${uid}-pinLeft)`}
      />
      {/* Right-Side Ribbed Swirl Highlight */}
      <path
        d="M60 28C76.5 28 89 41 89 57.5C89 74.5 71.5 92.5 62.6 103.6C61.8 104.6 60.9 105 60 105V86C74 80 81 67 81 55C81 42.5 71.5 34 60 34V28Z"
        fill={`url(#${uid}-pinRight)`}
        fillOpacity="0.9"
      />
      {/* Top Emerald Specular Ribbon */}
      <path
        d="M35 52C36 39 46.5 31 60 31C71.5 31 80.5 37.5 84.5 47C79 39.5 70 35.5 60 35.5C47 35.5 38.5 42.5 35 52Z"
        fill="#6EE7B7"
        fillOpacity="0.72"
      />

      {/* White Lens Bezel Ring */}
      <circle cx="60" cy="58" r="20.5" fill="#FFFFFF" />
      <circle cx="60" cy="58" r="17.2" fill="#0F172A" stroke="#334155" strokeWidth="1.5" />

      {/* Multi-Ring Optical Glass Lens */}
      <circle cx="60" cy="58" r="13.8" fill={`url(#${uid}-lensGlass)`} />
      <circle cx="60" cy="58" r="10.2" stroke="#38BDF8" strokeOpacity="0.32" strokeWidth="1.1" />
      <circle cx="60" cy="58" r="6.4" fill="#020617" stroke="#6366F1" strokeOpacity="0.35" strokeWidth="1" />
      <circle cx="60" cy="58" r="2.8" fill="#0EA5E9" fillOpacity="0.65" />

      {/* Lens Glass Reflections */}
      <ellipse cx="55.5" cy="53.5" rx="3.4" ry="2" transform="rotate(-32 55.5 53.5)" fill="#E0F2FE" fillOpacity="0.72" />
      <circle cx="65.2" cy="63" r="1.4" fill="#A78BFA" fillOpacity="0.75" />
    </svg>
  );
};

// Transparent Filtra Original Split Bell-Brain Logo (Left Glossy Purple Bell + Right Sculpted Amber-Orange Brain)
// Exact top split round hook eyelet sits centered at (50, 22) for pendulum thread attachment
const FiltraOriginalLogo = ({ size = 56, className = '' }) => {
  const uid = useMemo(() => `filtralogo-${Math.random().toString(36).slice(2, 8)}`, []);
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-label="Filtra Split Bell-Brain Logo"
    >
      <defs>
        <linearGradient id={`${uid}-purple`} x1="18" y1="18" x2="50" y2="82" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A5B4FC" />
          <stop offset="30%" stopColor="#7C6BFF" />
          <stop offset="72%" stopColor="#4F46E5" />
          <stop offset="100%" stopColor="#2E2A85" />
        </linearGradient>
        <linearGradient id={`${uid}-amber`} x1="50" y1="18" x2="86" y2="82" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="32%" stopColor="#FBBF24" />
          <stop offset="70%" stopColor="#F97316" />
          <stop offset="100%" stopColor="#C2410C" />
        </linearGradient>
        <radialGradient id={`${uid}-clapper`} cx="40%" cy="34%" r="62%">
          <stop offset="0%" stopColor="#FEF9C3" />
          <stop offset="48%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </radialGradient>
      </defs>

      {/* Signal Waves — Top Left (Purple) */}
      <path d="M35 23C37 16.5 41 12.5 46 11" stroke="#818CF8" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M28 26C30.5 16 36.5 9.5 44.5 7" stroke="#A5B4FC" strokeWidth="2.1" strokeLinecap="round" opacity="0.72" />

      {/* Signal Waves — Top Right (Amber-Orange) */}
      <path d="M65 23C63 16.5 59 12.5 54 11" stroke="#F59E0B" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M72 26C69.5 16 63.5 9.5 55.5 7" stroke="#FBBF24" strokeWidth="2.1" strokeLinecap="round" opacity="0.72" />

      {/* Top Split Round Hook / Eyelet (Hollow Center at x=50, y=22) */}
      <path
        d="M50 15.5C45.2 15.5 42.2 18.8 42.2 23.2C42.2 25.2 43 26.8 44.2 27.8H47.6C46.5 26.6 46 25.1 46 23.2C46 20.6 47.6 19.2 50 19.2V15.5Z"
        fill={`url(#${uid}-purple)`}
      />
      <path
        d="M50 15.5C54.8 15.5 57.8 18.8 57.8 23.2C57.8 25.2 57 26.8 55.8 27.8H52.4C53.5 26.6 54 25.1 54 23.2C54 20.6 52.4 19.2 50 19.2V15.5Z"
        fill={`url(#${uid}-amber)`}
      />

      {/* Left Half: Glossy 3D Purple Bell */}
      <path
        d="M49.2 26.5C34.8 26.5 27.2 37.2 27.2 51.8C27.2 63.2 22.8 69.2 18.2 73.2C16.2 74.9 17.5 78.2 20.6 78.2H49.2V26.5Z"
        fill={`url(#${uid}-purple)`}
      />
      {/* Bell Lower Rim */}
      <path
        d="M21 75.5H49.2V79.2C38 79.2 27 78.2 20.5 77.2C19.5 77 19.8 75.5 21 75.5Z"
        fill="#312E81"
        opacity="0.75"
      />
      {/* Specular Glass Highlight on Left Purple Bell */}
      <path
        d="M37 33.5C32.5 39.5 31.2 48.2 30.2 57.5"
        stroke="#E0E7FF"
        strokeWidth="3.2"
        strokeLinecap="round"
        opacity="0.52"
      />
      <path
        d="M45 31C42.5 36.5 41.8 47 41.8 67"
        stroke="#C7D2FE"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.28"
      />

      {/* Right Half: Sculpted Glossy Amber-Orange Brain with Bell Flare */}
      <path
        d="M50.8 26.5C58.8 26.5 64.5 29.8 66.8 35.2C71.8 36.8 74.8 41.8 73.2 47.4C77 50.8 77.4 56.8 74 61.2C76.2 65.5 77.8 69.6 81.8 73.2C83.8 74.9 82.5 78.2 79.4 78.2H50.8V26.5Z"
        fill={`url(#${uid}-amber)`}
      />
      {/* Sculpted Brain Sulci & Glossy Ridges */}
      <path
        d="M53.5 34.5C58.5 33.2 63.2 36.4 62.2 41.2C61.2 45.4 55.2 44.6 55.2 48.8C55.2 53.2 63.6 52 64.8 57.2C65.8 62 59.5 65.5 53.8 64.2"
        stroke="#9A3412"
        strokeWidth="2.3"
        strokeLinecap="round"
        opacity="0.62"
      />
      <path
        d="M62.5 41.5C67.2 42.2 70.5 45.8 69.2 50.5"
        stroke="#9A3412"
        strokeWidth="2.1"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M64.5 56.5C69.2 57.2 71.8 61 69.8 65.2"
        stroke="#9A3412"
        strokeWidth="2.1"
        strokeLinecap="round"
        opacity="0.52"
      />
      <path
        d="M54.5 31.2C58.8 29.6 63.2 31.2 65.8 34.8"
        stroke="#FEF9C3"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d="M66.2 45.5C69.2 47.2 71 50.2 70.2 53.8"
        stroke="#FEF9C3"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.55"
      />

      {/* Golden Clapper Sphere Orb */}
      <circle cx="50" cy="83.5" r="8.2" fill={`url(#${uid}-clapper)`} />
      <circle cx="47.4" cy="80.8" r="2.2" fill="#FFFFFF" opacity="0.65" />
    </svg>
  );
};

const AppEmblem = ({ slug, size = 44 }) => {
  if (slug === 'finly') {
    return <FinlyOriginalLogo size={size} className="shadow-lg shadow-cyan-950/50 rounded-2xl" />;
  }
  if (slug === 'gps-camera') {
    return (
      <GpsCameraOriginalLogo
        size={size}
        className="drop-shadow-[0_6px_16px_rgba(0,200,255,0.28)]"
      />
    );
  }
  return (
    <FiltraOriginalLogo
      size={size}
      className="drop-shadow-[0_6px_16px_rgba(124,107,255,0.38)]"
    />
  );
};

// ============================================================================
// 7B. HOMEPAGE 3D MONOLITH MINI SCREEN PREVIEWS
// ============================================================================

const AppScreenVisual = ({ slug, variant = 'center' }) => {
  if (slug === 'finly') {
    if (variant === 'left') {
      return (
        <div className="w-full h-full bg-[#031B26] text-white p-3 flex flex-col justify-between text-[8.5px]">
          <div className="font-extrabold text-[10px]">Transactions</div>
          <div className="space-y-1.5 my-auto">
            {[
              ['Personal Care', '-₹700', 'text-amber-400'],
              ['Food & Dining', '-₹600', 'text-amber-400'],
              ['Health Clinic', '-₹2,500', 'text-amber-400'],
              ['Monthly Salary', '+₹72,000', 'text-cyan-400']
            ].map(([name, amt, col]) => (
              <div key={name} className="rounded-lg bg-[#062C3D] px-2 py-1.5 flex items-center justify-between gap-1">
                <span className="truncate font-semibold">{name}</span>
                <span className={`font-black shrink-0 ${col}`}>{amt}</span>
              </div>
            ))}
          </div>
          <div className="text-[7.5px] font-mono text-cyan-300/75">Local SQLite Vault</div>
        </div>
      );
    }
    if (variant === 'right') {
      return (
        <div className="w-full h-full bg-[#031B26] text-white p-3 flex flex-col justify-between text-[8.5px]">
          <div className="font-extrabold text-[10px]">Analytics</div>
          <div className="flex items-end justify-between gap-1 h-20 px-1 my-auto">
            {[38, 72, 24, 90, 56, 44, 65].map((h, i) => (
              <div key={i} style={{ height: `${h}%` }} className="flex-1 rounded-t bg-gradient-to-t from-amber-500 to-amber-300" />
            ))}
          </div>
          <div className="rounded-lg bg-[#062C3D] p-2 flex items-center justify-between">
            <span className="text-slate-300">Top Category</span>
            <span className="text-cyan-400 font-bold">Bills 35%</span>
          </div>
        </div>
      );
    }
    return (
      <div className="w-full h-full bg-[#041E2B] text-white p-3.5 flex flex-col justify-between text-[9px]">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[7.5px] text-slate-400">Cash Flow</div>
            <div className="font-black text-xs">FINLY Vault</div>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-cyan-400/20 text-cyan-300 text-[7.5px] font-bold">Dec 2026</span>
        </div>
        <div className="rounded-2xl bg-[#073044] p-2.5 space-y-1.5 border border-cyan-400/20">
          <div className="flex justify-between text-[7.5px] font-bold">
            <span className="text-amber-400">SPENDING</span>
            <span className="text-cyan-400">INCOME</span>
          </div>
          <div className="flex justify-between font-black text-xs">
            <span>₹8,100</span>
            <span>₹72,000</span>
          </div>
          <div className="rounded-lg bg-[#031B26] px-2 py-1 flex justify-between text-[8px]">
            <span className="text-slate-400">Net Balance</span>
            <span className="text-amber-300 font-bold">₹63,900</span>
          </div>
        </div>
        <div className="rounded-xl bg-[#073044] p-2.5 flex items-center justify-between">
          <div>
            <div className="text-[7px] text-slate-400">NET WORTH</div>
            <div className="font-black text-sm text-cyan-300">₹23,542</div>
          </div>
          <Landmark className="w-4 h-4 text-cyan-400" />
        </div>
        <div className="grid grid-cols-3 gap-1 text-center text-[7.5px] font-bold">
          <span className="py-1 rounded-lg bg-amber-500/20 text-amber-300">Expense</span>
          <span className="py-1 rounded-lg bg-cyan-500/20 text-cyan-300">Income</span>
          <span className="py-1 rounded-lg bg-emerald-500/20 text-emerald-300">Budget</span>
        </div>
      </div>
    );
  }

  if (slug === 'gps-camera') {
    if (variant === 'left') {
      return (
        <div className="w-full h-full bg-[#09121E] text-white p-3 flex flex-col justify-between text-[8.5px]">
          <div className="font-extrabold text-[10px]">Albums</div>
          <div className="grid grid-cols-2 gap-1.5 my-auto">
            {[
              ['Project A', 'from-amber-700 to-slate-800'],
              ['Project B', 'from-sky-600 to-cyan-900'],
              ['Default', 'from-emerald-700 to-slate-800'],
              ['Travel', 'from-orange-600 to-amber-950']
            ].map(([n, g]) => (
              <div key={n} className={`h-16 rounded-lg bg-gradient-to-b ${g} p-1.5 flex items-end font-bold text-[7.5px]`}>
                {n}
              </div>
            ))}
          </div>
          <div className="text-[7.5px] font-mono text-sky-300">Organized by Site</div>
        </div>
      );
    }
    if (variant === 'right') {
      return (
        <div className="w-full h-full bg-[#081322] text-white p-3 flex flex-col justify-between text-[8.5px]">
          <div className="font-extrabold text-[10px]">A4 PDF Report</div>
          <div className="rounded-xl bg-white text-slate-900 p-2 space-y-1.5 my-auto">
            <div className="font-black text-[8px]">SITE INSPECTION</div>
            <div className="grid grid-cols-2 gap-1">
              <div className="h-8 rounded bg-gradient-to-br from-sky-300 to-amber-700" />
              <div className="h-8 rounded bg-gradient-to-br from-cyan-300 to-slate-700" />
            </div>
            <div className="font-mono text-[6.5px] text-slate-500">12.8957° N, 77.6172° E</div>
          </div>
          <div className="py-1 rounded-lg bg-sky-400 text-slate-950 font-black text-center text-[8px]">EXPORT PDF</div>
        </div>
      );
    }
    return (
      <div className="w-full h-full bg-gradient-to-b from-sky-500 via-sky-200 to-slate-800 text-white p-3 flex flex-col justify-between text-[8.5px]">
        <div className="flex items-center justify-between">
          <span className="px-2 py-0.5 rounded bg-black/60 font-mono text-[7.5px] text-emerald-300 font-bold">GPS LOCK</span>
          <span className="px-2 py-0.5 rounded bg-black/60 font-mono text-[7.5px]">1080P</span>
        </div>
        <div className="rounded-xl bg-[#0B1726]/85 backdrop-blur-md p-2.5 border border-white/15 space-y-1 mt-auto">
          <div className="text-[7.5px] text-amber-300 font-bold">SITE SURVEY</div>
          <div className="font-extrabold text-[9.5px] leading-tight">Bommanahalli, Bengaluru</div>
          <div className="font-mono text-[7.5px] text-sky-300">12.895760, 77.617272</div>
          <div className="font-mono text-[7px] text-slate-300">ALT 920m · 14° N</div>
        </div>
      </div>
    );
  }

  // Filtra
  if (variant === 'left') {
    return (
      <div className="w-full h-full bg-[#0A0F1E] text-white p-3 flex flex-col justify-between text-[8.5px]">
        <div className="font-extrabold text-[10px]">Filter Box</div>
        <div className="rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950 p-2.5 text-center my-auto">
          <div className="text-2xl font-black">3</div>
          <div className="text-[8px] font-bold">Spam Held Safely</div>
        </div>
        <div className="rounded-lg bg-[#162036] p-2 text-[7.5px] text-slate-300 truncate">
          JK-AXISMR-P · Quarantined
        </div>
      </div>
    );
  }
  if (variant === 'right') {
    return (
      <div className="w-full h-full bg-[#0A0F1E] text-white p-3 flex flex-col justify-between text-[8.5px]">
        <div className="font-extrabold text-[10px]">10-Layer Engine</div>
        <div className="space-y-1.5 my-auto">
          {[
            ['01 OTP Copy', 'bg-amber-500/20 text-amber-300'],
            ['02 VIP Bypass', 'bg-indigo-500/20 text-indigo-300'],
            ['08 Spam Wall', 'bg-rose-500/20 text-rose-300']
          ].map(([t, cls]) => (
            <div key={t} className={`rounded-lg px-2 py-1.5 font-bold text-[8px] ${cls}`}>
              {t}
            </div>
          ))}
        </div>
        <div className="text-[7.5px] font-mono text-indigo-300">100% On-Device</div>
      </div>
    );
  }
  return (
    <div className="w-full h-full bg-[#0A0F1E] text-white p-3.5 flex flex-col justify-between text-[9px]">
      <div className="flex items-center justify-between">
        <span className="font-black text-xs">Filtra</span>
        <span className="px-2 py-0.5 rounded-full bg-indigo-500/25 text-indigo-300 text-[7.5px] font-bold">Shield ON</span>
      </div>
      <div className="rounded-2xl bg-[#162036] p-3 border border-indigo-400/25">
        <div className="text-[8px] text-slate-400">Focus Score</div>
        <div className="text-2xl font-black mt-0.5">
          84<span className="text-xs text-slate-400">/100</span>
        </div>
        <div className="mt-2 h-1.5 rounded-full bg-slate-800 overflow-hidden">
          <div className="w-[84%] h-full bg-gradient-to-r from-indigo-400 to-amber-400" />
        </div>
      </div>
      <div className="rounded-xl bg-[#162036]/90 border border-slate-700/50 p-2.5 text-[8.5px] text-slate-300">
        <span className="text-amber-400 font-bold">Layer 1:</span> Bank OTP auto-copied &amp; elevated to Priority.
      </div>
    </div>
  );
};

// ============================================================================
// 7C. GPS CAMERA DATA CONSTANTS & 7-CONTINENT HOLOGRAPHIC 3D EARTH CANVAS
// ============================================================================

const GPS_LOCATIONS = [
  {
    id: 'bengaluru',
    name: 'Bengaluru Site Survey',
    shortName: 'Bengaluru, IN',
    address: '18/A/1, Kodichikkanahalli, Bommanahalli, Bengaluru',
    lat: 12.89576,
    lng: 77.617272,
    alt: '920m',
    compass: '14° N',
    note: 'North Block Foundation Check',
    sky: 'from-sky-600 via-sky-300 to-amber-200',
    earth: 'from-slate-900 via-slate-700 to-amber-900'
  },
  {
    id: 'bigsur',
    name: 'Pacific Coast Highway',
    shortName: 'Big Sur, CA',
    address: 'Highway 1, Bixby Creek Bridge, Big Sur, CA, USA',
    lat: 36.2704,
    lng: -121.8081,
    alt: '84m',
    compass: '312° NW',
    note: 'Coastal Highway Milepost 44',
    sky: 'from-blue-600 via-sky-300 to-cyan-100',
    earth: 'from-slate-800 via-stone-600 to-emerald-900'
  },
  {
    id: 'denver',
    name: 'Denver Infrastructure Audit',
    shortName: 'Denver, CO',
    address: 'Sector 4 Drainage Corridor, Denver, CO, USA',
    lat: 39.7392,
    lng: -104.9903,
    alt: '1609m',
    compass: '88° E',
    note: 'Excavation Grade Inspection #12',
    sky: 'from-sky-500 via-blue-200 to-amber-100',
    earth: 'from-amber-950 via-amber-800 to-stone-700'
  },
  {
    id: 'coorg',
    name: 'Western Ghats Trail Log',
    shortName: 'Coorg, IN',
    address: 'Mandalpatti Ridge Trail, Kodagu, Karnataka',
    lat: 12.5481,
    lng: 75.7029,
    alt: '1480m',
    compass: '204° SW',
    note: 'Ridge Elevation Waypoint 03',
    sky: 'from-slate-500 via-sky-200 to-emerald-100',
    earth: 'from-emerald-950 via-emerald-800 to-slate-900'
  }
];

const GPS_TEMPLATES = [
  { id: 'executive', name: 'Executive', badge: 'Dark Slate Card' },
  { id: 'travel', name: 'Travel Map', badge: 'Map + Coords' },
  { id: 'adventure', name: 'Adventure', badge: 'Compass Ring' },
  { id: 'cinematic', name: 'Cinematic', badge: 'Film Timecode' },
  { id: 'professional', name: 'Professional', badge: 'Field Grid' },
  { id: 'neon', name: 'Neon', badge: 'Cyber Telemetry' }
];

const GPS_MOMENTUM_CARDS = [
  {
    id: 'm-1',
    folder: 'Custom Project A',
    title: 'North Block Foundation Check',
    address: '18/A/1, Kodichikkanahalli, Bommanahalli, Bengaluru',
    coords: '12.895760, 77.617272',
    alt: '920m',
    compass: '14° N',
    time: '01/12/2026 · 10:09 PM',
    note: 'Verified concrete footing depth & rebar spacing',
    sky: 'from-sky-700 via-cyan-500 to-amber-200',
    earth: 'from-slate-950 via-slate-800 to-amber-950'
  },
  {
    id: 'm-2',
    folder: 'Travel Log',
    title: 'Pacific Coast Highway',
    address: 'Bixby Creek Bridge, Big Sur, CA, USA',
    coords: '36.270400, -121.808100',
    alt: '84m',
    compass: '312° NW',
    time: '12/01/2026 · 10:18 PM',
    note: '1080p 30FPS Live GPS Video keyframe',
    sky: 'from-blue-600 via-sky-400 to-cyan-100',
    earth: 'from-slate-900 via-cyan-950 to-emerald-950'
  },
  {
    id: 'm-3',
    folder: 'Site Survey — Denver',
    title: 'Excavation Corridor Sector 4',
    address: 'Denver Infrastructure Zone, CO, USA',
    coords: '39.739200, -104.990300',
    alt: '1609m',
    compass: '88° E',
    time: '01/12/2026 · 03:42 PM',
    note: 'Bundled into A4 Site Inspection PDF Report',
    sky: 'from-sky-600 via-blue-300 to-amber-100',
    earth: 'from-amber-950 via-stone-800 to-slate-950'
  },
  {
    id: 'm-4',
    folder: 'Default',
    title: 'Western Ghats Ridge Survey',
    address: 'Mandalpatti Ridge, Kodagu, Karnataka',
    coords: '12.548100, 75.702900',
    alt: '1480m',
    compass: '204° SW',
    time: '05/12/2026 · 07:15 AM',
    note: 'Offline GPS satellite lock without cellular data',
    sky: 'from-slate-600 via-sky-300 to-emerald-100',
    earth: 'from-emerald-950 via-teal-900 to-slate-950'
  }
];

const GPS_SPOTLIGHT_SCREENS = [
  { id: 'home-hub', badge: '01 · QUICK LAUNCH HUB', title: 'Camera, Video, Gallery & Templates', desc: 'Clean 6-tile dashboard launches directly into Photo, Geo-Video, Albums, Stamp Templates, Profile, or Settings.', view: 'hub' },
  { id: 'executive-cam', badge: '02 · EXECUTIVE PHOTO STAMP', title: 'Live Address, Coordinates & Custom Notes', desc: 'Real-time GPS lock indicator, editable field note, full street address, and decimal coordinates stamped cleanly onto every photo.', view: 'camera', tpl: 'executive', mode: 'photo' },
  { id: 'live-video', badge: '03 · LIVE GPS VIDEO (1080P)', title: 'Burn Real-Time Maps & Location Into Video', desc: 'Record 1080p 30FPS site walkthroughs or road trips with live-updating map thumbnails and coordinates burned directly into the footage.', view: 'camera', tpl: 'travel', mode: 'video' },
  { id: 'templates', badge: '04 · 6 STAMP STYLES', title: 'Neon, Elegant, Adventure, Cinematic, Pro & Executive', desc: 'Switch between tailored stamp designs for engineering surveys, travel diaries, outdoor adventures, and executive site inspections.', view: 'templates' },
  { id: 'albums', badge: '05 · ORGANIZE BY PROJECT', title: 'Dedicated Project Folders & Albums', desc: 'Keep site surveys, deliveries, and travel logs separated into Custom Project folders so nothing mixes with personal gallery photos.', view: 'albums' },
  { id: 'telemetry', badge: '06 · COMPLETE FIELD DATA', title: 'Compass Heading, Altitude & Precision Metrics', desc: 'Capture directional bearing (N/S/E/W), exact elevation in meters, custom site notes, and accurate timezone stamps in one shot.', view: 'camera', tpl: 'adventure', mode: 'photo' },
  { id: 'pdf-reports', badge: '07 · INSTANT A4 PDF REPORTS', title: 'Export Geotagged Photos Into Branded A4 PDFs', desc: 'Select site captures inside any project folder and generate a structured A4 Site Inspection Report with coordinates ready to share.', view: 'pdf' },
  { id: 'zero-lag', badge: '08 · ZERO SHUTTER LAG', title: 'Lightweight Pro Camera Built for Field Work', desc: 'Instant capture with background stamping, 100% local on-device storage, and zero account login friction.', view: 'hub' }
];

const GPS_FAQS = [
  { q: 'Does GPS Camera record coordinates offline in remote sites?', a: 'Yes. Your phone’s built-in GPS receiver reads latitude, longitude, altitude, and compass bearing completely offline without mobile data. Street address lookup and map tiles refresh automatically whenever a connection is available.' },
  { q: 'Are my site photos, videos, or PDF reports uploaded to any server?', a: 'Never. Every photo, geotagged video, project album, custom note, and exported A4 PDF report is stored strictly locally on your Android device.' },
  { q: 'Can I customize which stamp fields appear on my captures?', a: 'Yes. Choose from 6 built-in templates (Executive, Travel Map, Adventure, Cinematic, Professional, Neon) and toggle coordinates, address, compass, altitude, timestamp, and custom project notes.' },
  { q: 'Why does GPS Camera show ads?', a: 'To keep all core features — including geotagged 1080p video, project folders, and A4 PDF reports — free to use, GPS Camera integrates Google AdMob over encrypted TLS, disclosed transparently in our Privacy Policy.' }
];

// High-resolution 7-continent geographic polygons (lon, lat) for the Holographic 3D Earth
const EARTH_CONTINENTS_7 = [
  // 1. North America + Central America
  [[-168,66],[-156,71],[-132,70],[-112,68],[-92,64],[-80,62],[-62,58],[-55,48],[-66,44],[-75,35],[-81,25],[-84,30],[-97,26],[-97,18],[-87,14],[-79,8],[-84,10],[-95,15],[-106,20],[-112,30],[-124,42],[-134,56],[-150,60],[-162,56]],
  // Greenland
  [[-52,60],[-40,65],[-22,72],[-18,81],[-38,83],[-58,78],[-56,68]],
  // 2. South America
  [[-80,9],[-70,12],[-58,7],[-48,0],[-35,-6],[-38,-14],[-42,-23],[-54,-35],[-65,-46],[-68,-55],[-74,-52],[-72,-35],[-71,-18],[-81,-4]],
  // 3. Europe (with Mediterranean coastline, Italy, Iberia, Scandinavia)
  [[-9,37],[-9,43],[-2,43],[2,51],[8,54],[10,58],[5,61],[14,68],[28,71],[42,68],[58,68],[60,55],[44,46],[32,46],[26,41],[22,37],[18,40],[14,43],[12,44],[8,44],[3,42],[-5,36]],
  // UK & Ireland
  [[-6,50],[2,51],[0,58],[-6,58],[-8,52]],
  // 4. Africa (crisp Mediterranean & Red Sea north edge)
  [[-17,15],[-12,28],[-6,36],[10,37],[12,33],[25,32],[33,31],[40,18],[51,12],[44,2],[40,-10],[35,-24],[26,-34],[18,-34],[14,-22],[12,-6],[8,4],[-4,5],[-15,10]],
  // Madagascar
  [[44,-25],[47,-25],[50,-14],[47,-13],[44,-19]],
  // 5. Asia (detailed India peninsula, Arabia, SE Asia, Siberia, East Asia)
  [[34,36],[44,42],[56,46],[60,56],[68,68],[86,74],[114,74],[140,72],[170,66],[162,56],[142,54],[136,44],[128,36],[122,38],[120,24],[108,21],[109,12],[102,13],[100,4],[104,1],[98,8],[92,22],[87,21],[83,17],[80,13],[77.5,8],[75,13],[72.5,20],[68,23.5],[62,25],[56,26],[59,22],[44,12],[36,27],[35,32]],
  // Sri Lanka
  [[79.7,9.6],[81.8,7.4],[80.5,5.9],[79.7,7.5]],
  // Japan
  [[130,31],[136,34],[141,38],[145,44],[140,42],[135,36],[131,33]],
  // Indonesia (Sumatra, Java, Borneo)
  [[95,5],[105,-6],[115,-8],[114,-7],[104,-2],[98,2]],
  [[109,1],[118,5],[118,-3],[111,-3]],
  // 6. Australia & New Zealand
  [[114,-22],[122,-17],[131,-12],[136,-12],[142,-11],[146,-19],[153,-28],[150,-37],[140,-38],[131,-32],[120,-34],[114,-34],[113,-26]],
  [[167,-46],[172,-43],[178,-37],[174,-36],[170,-42]],
  // 7. Antarctica
  [[-180,-71],[-135,-74],[-85,-72],[-60,-64],[-20,-71],[25,-70],[75,-68],[130,-67],[180,-71],[180,-88],[-180,-88]]
];

const pointInPoly = (lon, lat, poly) => {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0];
    const yi = poly[i][1];
    const xj = poly[j][0];
    const yj = poly[j][1];
    const intersect = yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
};

const HolographicEarthCanvas = ({ isDark, onTelemetryChange }) => {
  const canvasRef = useRef(null);
  const darkRef = useRef(isDark);
  const telemetryCbRef = useRef(onTelemetryChange);

  useEffect(() => {
    darkRef.current = isDark;
  }, [isDark]);

  useEffect(() => {
    telemetryCbRef.current = onTelemetryChange;
  }, [onTelemetryChange]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let w = canvas.clientWidth || 800;
    let h = canvas.clientHeight || 540;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(300, rect.width);
      h = Math.max(360, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    // Precompute dense Fibonacci-sphere interior micro-particles across all 7 continents
    const landDots = [];
    const totalSamples = w < 640 ? 6800 : 10200;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < totalSamples; i++) {
      const y = 1 - (i / (totalSamples - 1)) * 2;
      const rAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const lat = (Math.asin(y) * 180) / Math.PI;
      let lon = (((theta * 180) / Math.PI) % 360 + 540) % 360 - 180;

      let onLand = false;
      for (let p = 0; p < EARTH_CONTINENTS_7.length; p++) {
        if (pointInPoly(lon, lat, EARTH_CONTINENTS_7[p])) {
          onLand = true;
          break;
        }
      }
      if (onLand) {
        const latR = (lat * Math.PI) / 180;
        const lonR = (lon * Math.PI) / 180;
        landDots.push({
          x: Math.cos(latR) * Math.sin(lonR),
          y: Math.sin(latR),
          z: Math.cos(latR) * Math.cos(lonR),
          coast: false,
          size: 0.9 + (i % 3) * 0.22
        });
      }
    }

    // Add dense bright coastline boundary micro-particles tracing all 7 continents cleanly
    EARTH_CONTINENTS_7.forEach((poly) => {
      for (let i = 0; i < poly.length; i++) {
        const [lon1, lat1] = poly[i];
        const [lon2, lat2] = poly[(i + 1) % poly.length];
        const segLen = Math.hypot(lon2 - lon1, lat2 - lat1);
        const steps = Math.max(2, Math.min(28, Math.ceil(segLen / 1.5)));
        for (let s = 0; s < steps; s++) {
          const f = s / steps;
          const lon = lon1 + (lon2 - lon1) * f;
          const lat = lat1 + (lat2 - lat1) * f;
          if (Math.abs(lat) > 86) continue;
          const latR = (lat * Math.PI) / 180;
          const lonR = (lon * Math.PI) / 180;
          landDots.push({
            x: Math.cos(latR) * Math.sin(lonR),
            y: Math.sin(latR),
            z: Math.cos(latR) * Math.cos(lonR),
            coast: true,
            size: 1.35
          });
        }
      }
    });

    // Amber GPS Lock Pins (Bengaluru, Mediterranean/Rome, London, New York, Tokyo, Sydney)
    const lockPins = [
      { lat: 12.97, lon: 77.59 },
      { lat: 37.98, lon: 23.72 },
      { lat: 51.5, lon: -0.12 },
      { lat: 40.71, lon: -74.0 },
      { lat: 35.68, lon: 139.69 },
      { lat: -33.86, lon: 151.2 }
    ].map((p) => {
      const latR = (p.lat * Math.PI) / 180;
      const lonR = (p.lon * Math.PI) / 180;
      return {
        x: Math.cos(latR) * Math.sin(lonR),
        y: Math.sin(latR),
        z: Math.cos(latR) * Math.cos(lonR)
      };
    });

    // Start centered on India & Mediterranean line (lon ~77.6° E, base pitch = 16° N)
    const BASE_PITCH = (16 * Math.PI) / 180;
    const MAX_TILT_DELTA = (8.5 * Math.PI) / 180;
    const rot = {
      yaw: -(77.6 * Math.PI) / 180,
      pitch: BASE_PITCH,
      vyaw: -0.0022,
      dragging: false,
      lastX: 0,
      lastY: 0
    };

    const startDrag = (cx, cy) => {
      rot.dragging = true;
      rot.lastX = cx;
      rot.lastY = cy;
    };
    const moveDrag = (cx, cy) => {
      if (!rot.dragging) return;
      const dx = cx - rot.lastX;
      const dy = cy - rot.lastY;
      rot.lastX = cx;
      rot.lastY = cy;
      rot.yaw += dx * 0.0065;
      // Gently clamped small vertical tilt only
      rot.pitch = Math.max(
        BASE_PITCH - MAX_TILT_DELTA,
        Math.min(BASE_PITCH + MAX_TILT_DELTA, rot.pitch + dy * 0.0025)
      );
      rot.vyaw = dx * 0.0007;
    };
    const endDrag = () => {
      rot.dragging = false;
    };

    const onMouseDown = (e) => startDrag(e.clientX, e.clientY);
    const onMouseMove = (e) => moveDrag(e.clientX, e.clientY);
    const onTouchStart = (e) => e.touches[0] && startDrag(e.touches[0].clientX, e.touches[0].clientY);
    const onTouchMove = (e) => e.touches[0] && moveDrag(e.touches[0].clientX, e.touches[0].clientY);

    canvas.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseup', endDrag);
    canvas.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', endDrag);

    let t = 0;
    let frame = 0;

    const render = () => {
      t += 0.016;
      frame += 1;
      const dark = darkRef.current;

      if (!rot.dragging) {
        rot.yaw += rot.vyaw;
        rot.vyaw += (-0.0022 - rot.vyaw) * 0.03;
        // Gently settle back toward India-Mediterranean latitude alignment
        rot.pitch += (BASE_PITCH - rot.pitch) * 0.035;
      }

      ctx.clearRect(0, 0, w, h);

      const cx = w >= 768 ? w * 0.72 : w * 0.56;
      const cy = h * 0.52;
      const radius = Math.min(w * (w >= 768 ? 0.34 : 0.44), h * 0.43);

      // Soft planetary atmospheric halo
      const halo = ctx.createRadialGradient(cx, cy, radius * 0.55, cx, cy, radius * 1.24);
      halo.addColorStop(0, dark ? 'rgba(0, 200, 255, 0.14)' : 'rgba(2, 132, 199, 0.12)');
      halo.addColorStop(0.65, dark ? 'rgba(0, 145, 255, 0.07)' : 'rgba(14, 165, 233, 0.05)');
      halo.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.24, 0, Math.PI * 2);
      ctx.fill();

      // Subtle wireframe globe sphere outline + Mediterranean/Equatorial latitude rings
      ctx.strokeStyle = dark ? 'rgba(56, 189, 248, 0.14)' : 'rgba(2, 132, 199, 0.16)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      const cosY = Math.cos(rot.yaw);
      const sinY = Math.sin(rot.yaw);
      const cosP = Math.cos(rot.pitch);
      const sinP = Math.sin(rot.pitch);

      const project = (px, py, pz) => {
        const x1 = px * cosY + pz * sinY;
        const z1 = -px * sinY + pz * cosY;
        const y2 = py * cosP - z1 * sinP;
        const z2 = py * sinP + z1 * cosP;
        return { sx: cx + x1 * radius, sy: cy - y2 * radius, z: z2 };
      };

      // Draw subtle latitude rings (-30, 0, +23.5 India Tropic, +35 Mediterranean)
      [-30, 0, 23.5, 35].forEach((latDeg, idx) => {
        const latR = (latDeg * Math.PI) / 180;
        const ry = Math.sin(latR);
        const rr = Math.cos(latR);
        ctx.beginPath();
        let started = false;
        for (let a = 0; a <= 72; a++) {
          const lonR = (a / 72) * Math.PI * 2;
          const pt = project(rr * Math.sin(lonR), ry, rr * Math.cos(lonR));
          if (pt.z > -0.05) {
            if (!started) {
              ctx.moveTo(pt.sx, pt.sy);
              started = true;
            } else {
              ctx.lineTo(pt.sx, pt.sy);
            }
          } else {
            started = false;
          }
        }
        ctx.strokeStyle =
          idx === 2
            ? dark
              ? 'rgba(251, 191, 36, 0.22)'
              : 'rgba(217, 119, 6, 0.22)'
            : dark
            ? 'rgba(56, 189, 248, 0.12)'
            : 'rgba(2, 132, 199, 0.14)';
        ctx.lineWidth = idx === 2 ? 1.1 : 0.75;
        ctx.stroke();
      });

      // Draw dense 7-continent micro-particles + glowing coastline rim
      for (let i = 0; i < landDots.length; i++) {
        const d = landDots[i];
        const pt = project(d.x, d.y, d.z);
        if (pt.z < -0.18) continue;

        const depthAlpha = Math.max(0.08, Math.min(1, (pt.z + 0.18) / 1.12));
        if (d.coast) {
          ctx.fillStyle = dark
            ? `rgba(125, 249, 255, ${(0.88 * depthAlpha).toFixed(2)})`
            : `rgba(2, 132, 199, ${(0.82 * depthAlpha).toFixed(2)})`;
        } else {
          ctx.fillStyle = dark
            ? `rgba(0, 200, 255, ${(0.58 * depthAlpha).toFixed(2)})`
            : `rgba(14, 116, 144, ${(0.52 * depthAlpha).toFixed(2)})`;
        }
        const sz = d.size * (0.75 + depthAlpha * 0.35);
        ctx.fillRect(pt.sx - sz * 0.5, pt.sy - sz * 0.5, sz, sz);
      }

      // Pulsing Amber GPS Lock Pins on front hemisphere
      lockPins.forEach((pin, idx) => {
        const pt = project(pin.x, pin.y, pin.z);
        if (pt.z <= 0.12) return;
        const pulse = (t * 0.8 + idx * 0.35) % 1;
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, 3 + pulse * 10, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 165, 0, ${(1 - pulse) * 0.75})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, 2.6, 0, Math.PI * 2);
        ctx.fillStyle = '#FFB800';
        ctx.fill();
      });

      // 3 Orbiting GPS Satellites
      [
        { rMul: 1.14, tilt: 0.42, spd: 0.55, phase: 0.4, col: '#38BDF8' },
        { rMul: 1.22, tilt: -0.58, spd: 0.4, phase: 2.6, col: '#FBBF24' },
        { rMul: 1.18, tilt: 0.85, spd: 0.48, phase: 4.9, col: '#67E8F9' }
      ].forEach((sat) => {
        const ang = t * sat.spd + sat.phase;
        const sx = cx + Math.cos(ang) * radius * sat.rMul;
        const sy = cy + Math.sin(ang) * Math.sin(sat.tilt) * radius * sat.rMul * 0.7;
        const sz = Math.sin(ang) * Math.cos(sat.tilt);
        if (sz > -0.35) {
          ctx.beginPath();
          ctx.arc(sx, sy, 2.8, 0, Math.PI * 2);
          ctx.fillStyle = sat.col;
          ctx.fill();
          ctx.beginPath();
          ctx.arc(sx, sy, 6.5, 0, Math.PI * 2);
          ctx.fillStyle = sat.col === '#FBBF24' ? 'rgba(251,191,36,0.22)' : 'rgba(56,189,248,0.22)';
          ctx.fill();
        }
      });

      if (frame % 12 === 0 && telemetryCbRef.current) {
        let lon = ((-rot.yaw * 180) / Math.PI) % 360;
        if (lon > 180) lon -= 360;
        if (lon < -180) lon += 360;
        const lat = (rot.pitch * 180) / Math.PI;
        telemetryCbRef.current({
          lat: `${Math.abs(lat).toFixed(4)}° ${lat >= 0 ? 'N' : 'S'}`,
          lng: `${Math.abs(lon).toFixed(4)}° ${lon >= 0 ? 'E' : 'W'}`
        });
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', endDrag);
      canvas.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', endDrag);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing"
      aria-label="Interactive 7-Continent Holographic 3D Earth"
    />
  );
};

// ============================================================================
// TACTILE GEO-STAMPED FIELD DECK (OBJECT CLICK MOMENTUM)
// ============================================================================

const GeoStampedMomentumDeck = ({ isDark }) => {
  const [order, setOrder] = useState([0, 1, 2, 3]);
  const [drag, setDrag] = useState({ active: false, x: 0, y: 0, startX: 0, startY: 0 });
  const [fleeing, setFleeing] = useState(null);

  const triggerFlick = useCallback(
    (dir = 1) => {
      if (fleeing) return;
      setFleeing({ dir, rot: dir * 18 });
      window.setTimeout(() => {
        setOrder((prev) => [...prev.slice(1), prev[0]]);
        setFleeing(null);
        setDrag({ active: false, x: 0, y: 0, startX: 0, startY: 0 });
      }, 320);
    },
    [fleeing]
  );

  const cyclePrev = useCallback(() => {
    if (fleeing) return;
    setOrder((prev) => [prev[prev.length - 1], ...prev.slice(0, prev.length - 1)]);
  }, [fleeing]);

  const topCard = GPS_MOMENTUM_CARDS[order[0]];
  const surface = isDark
    ? 'bg-[#071422]/85 border-sky-500/20 text-slate-100'
    : 'bg-white/90 border-slate-200 text-slate-900 shadow-lg shadow-slate-900/5';
  const muted = isDark ? 'text-slate-300' : 'text-slate-600';

  const onPointerDown = (e) => {
    if (fleeing) return;
    const pt = e.touches ? e.touches[0] : e;
    setDrag({ active: true, x: 0, y: 0, startX: pt.clientX, startY: pt.clientY });
  };

  const onPointerMove = (e) => {
    if (!drag.active || fleeing) return;
    const pt = e.touches ? e.touches[0] : e;
    setDrag((prev) => ({
      ...prev,
      x: pt.clientX - prev.startX,
      y: (pt.clientY - prev.startY) * 0.35
    }));
  };

  const onPointerUp = () => {
    if (!drag.active || fleeing) return;
    if (Math.abs(drag.x) > 55) {
      triggerFlick(drag.x >= 0 ? 1 : -1);
    } else if (Math.abs(drag.x) < 8 && Math.abs(drag.y) < 8) {
      triggerFlick(1);
    } else {
      setDrag({ active: false, x: 0, y: 0, startX: 0, startY: 0 });
    }
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5 space-y-5 min-w-0">
          <div className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-amber-400">
            VERIFIED FIELD CAPTURES
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08]">
            Every shot carries its own proof.
          </h2>
          <p className={`text-sm sm:text-base leading-relaxed ${muted}`}>
            Click, drag, or flick the top field card to cycle through real-world site inspections,
            highway video keyframes, and elevation logs — each stamped on-device with exact
            coordinates, altitude, and bearing.
          </p>

          <div className={`rounded-2xl p-4 border space-y-2 ${surface}`}>
            <div className="text-[10px] font-mono uppercase tracking-widest text-sky-400">
              ACTIVE CAPTURE · {topCard.folder}
            </div>
            <div className="text-base font-extrabold">{topCard.title}</div>
            <div className="text-xs font-mono text-amber-400">
              {topCard.coords} · ALT {topCard.alt} · {topCard.compass}
            </div>
            <div className={`text-xs ${muted}`}>{topCard.note}</div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={cyclePrev}
              className={`px-4 py-2.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 transition-colors ${surface} hover:border-sky-400`}
            >
              <ChevronLeft className="w-4 h-4" /> Previous
            </button>
            <button
              type="button"
              onClick={() => triggerFlick(1)}
              className="px-5 py-2.5 rounded-xl text-xs font-extrabold bg-gradient-to-r from-sky-400 to-amber-300 text-slate-950 inline-flex items-center gap-1.5 hover:scale-[1.02] transition-transform"
            >
              Flick Next Capture <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col items-center justify-center min-w-0">
          <div
            onMouseDown={onPointerDown}
            onMouseMove={onPointerMove}
            onMouseUp={onPointerUp}
            onMouseLeave={() => drag.active && onPointerUp()}
            onTouchStart={onPointerDown}
            onTouchMove={onPointerMove}
            onTouchEnd={onPointerUp}
            className="relative w-full max-w-[340px] sm:max-w-[400px] h-[390px] sm:h-[420px] select-none cursor-grab active:cursor-grabbing touch-pan-y"
          >
            {[...order].reverse().map((cardIdx, revPos) => {
              const stackPos = order.length - 1 - revPos;
              const card = GPS_MOMENTUM_CARDS[cardIdx];
              const isTop = stackPos === 0;

              let tx = stackPos * 10;
              let ty = stackPos * 10;
              let rotDeg = stackPos === 0 ? 0 : stackPos % 2 === 1 ? 3.5 : -3.2;
              let scale = 1 - stackPos * 0.045;
              let opacity = 1 - stackPos * 0.14;

              if (isTop && fleeing) {
                tx = fleeing.dir * 290;
                ty = -26;
                rotDeg = fleeing.rot;
                opacity = 0;
              } else if (isTop && drag.active) {
                tx = drag.x;
                ty = drag.y;
                rotDeg = drag.x * 0.06;
              }

              return (
                <div
                  key={card.id}
                  style={{
                    transform: `translate3d(${tx}px, ${ty}px, 0) rotate(${rotDeg}deg) scale(${scale})`,
                    opacity,
                    zIndex: 20 - stackPos,
                    transition:
                      isTop && drag.active
                        ? 'none'
                        : 'transform 340ms cubic-bezier(0.22, 1, 0.36, 1), opacity 300ms ease'
                  }}
                  className="absolute inset-0 rounded-[2rem] overflow-hidden border border-white/20 bg-[#071320] shadow-2xl shadow-black/60 flex flex-col justify-between"
                >
                  <div className={`relative flex-1 bg-gradient-to-b ${card.sky} p-4 flex flex-col justify-between overflow-hidden`}>
                    <div
                      className={`absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t ${card.earth}`}
                      style={{
                        clipPath: 'polygon(0% 35%, 24% 12%, 48% 30%, 74% 8%, 100% 28%, 100% 100%, 0% 100%)'
                      }}
                    />

                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md text-[9.5px] font-mono font-bold text-white border border-white/15">
                        {card.folder}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/25 border border-emerald-400/40 text-emerald-200 text-[9px] font-mono font-bold">
                        GPS LOCK
                      </span>
                    </div>

                    <div className="relative z-10 rounded-2xl bg-[#0B1726]/85 backdrop-blur-md border border-white/15 p-3.5 text-white space-y-1.5">
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="font-mono font-bold text-sky-300">{card.time}</span>
                        <span className="w-2 h-2 rounded-full bg-emerald-400" />
                      </div>
                      <div className="text-xs font-extrabold text-amber-400">{card.title}</div>
                      <div className="text-[11px] text-slate-200 leading-snug">{card.address}</div>
                      <div className="pt-1 border-t border-white/10 flex items-center justify-between font-mono text-[10px] text-sky-300">
                        <span>{card.coords}</span>
                        <span className="text-amber-300">ALT {card.alt}</span>
                      </div>
                    </div>
                  </div>

                  <div className="px-4 py-3 bg-[#050D18] text-white flex items-center justify-between text-[10px] font-mono border-t border-white/10">
                    <span className="text-slate-400 truncate">{card.note}</span>
                    <span className="text-sky-400 font-bold shrink-0 ml-2">{card.compass}</span>
                  </div>
                </div>
              );
            })}
          </div>
          <div className={`mt-5 text-[11px] font-mono ${muted}`}>
            Tap or flick card · {String(order[0] + 1).padStart(2, '0')} / 04
          </div>
        </div>
      </div>
    </section>
  );
};

const GpsSpotlightScreenPreview = ({ screenId }) => {
  if (screenId === 'home-hub' || screenId === 'zero-lag') {
    return (
      <div className="w-full h-full bg-[#EDF3FD] text-slate-900 p-4 flex flex-col justify-between">
        <div className="text-center font-black text-sm tracking-tight pt-1">GPS Camera</div>
        <div className="grid grid-cols-2 gap-2.5 my-auto">
          {[
            ['Camera', '📷', 'bg-purple-100'],
            ['Video', '🎥', 'bg-sky-100'],
            ['Gallery', '🖼️', 'bg-emerald-100'],
            ['Templates', '🧩', 'bg-blue-100'],
            ['Profile', '👤', 'bg-rose-100'],
            ['Settings', '⚙️', 'bg-amber-100']
          ].map(([label, icon, bg]) => (
            <div key={label} className="rounded-2xl bg-white p-3 text-center shadow-sm border border-slate-100">
              <div className={`w-9 h-9 mx-auto rounded-full ${bg} flex items-center justify-center text-base`}>
                {icon}
              </div>
              <div className="text-[10px] font-extrabold mt-1.5">{label}</div>
            </div>
          ))}
        </div>
        <div className="text-center text-[8.5px] font-semibold text-slate-400">
          Zero Shutter Lag · 100% Local Storage
        </div>
      </div>
    );
  }

  if (screenId === 'executive-cam') {
    return (
      <div className="w-full h-full bg-[#03070D] text-white p-3.5 flex flex-col justify-between text-[9.5px]">
        <div className="flex items-center justify-between text-slate-300 px-1">
          <Zap className="w-3.5 h-3.5" />
          <Grid className="w-3.5 h-3.5" />
          <span className="font-mono font-black text-emerald-400 text-[10px]">GPS</span>
          <FolderOpen className="w-3.5 h-3.5" />
          <Pencil className="w-3.5 h-3.5 text-amber-400" />
        </div>
        <div className="my-auto rounded-2xl bg-[#1F2D3A]/95 border border-white/15 p-3 space-y-1.5">
          <div className="flex items-center justify-between text-[9px]">
            <div>
              <div className="text-sky-400 font-bold">01/12/2026</div>
              <div className="text-slate-300 text-[8.5px]">10:09 PM</div>
            </div>
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
          </div>
          <div className="h-px bg-white/10" />
          <div className="text-amber-400 font-extrabold text-[10px]">Custom Note</div>
          <div className="font-bold text-[9.5px] leading-snug">
            18/A/1, Kodichikkanahalli, Bommanahalli, Bengaluru
          </div>
          <div className="font-mono text-[8.5px] text-sky-400">GPS: 12.895760, 77.617272</div>
        </div>
        <div className="space-y-2.5">
          <div className="flex items-center justify-center gap-4 text-[9px]">
            <span className="text-slate-400">Video</span>
            <span className="font-bold text-white">Photo</span>
            <span className="px-2 py-0.5 rounded-full bg-white/10 text-[8px]">1x</span>
          </div>
          <div className="flex items-center justify-around">
            <span className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center"><Image className="w-3.5 h-3.5" /></span>
            <span className="w-11 h-11 rounded-full border-2 border-white p-0.5 flex items-center justify-center"><span className="w-full h-full rounded-full bg-white" /></span>
            <span className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center"><RefreshCw className="w-3.5 h-3.5" /></span>
          </div>
        </div>
      </div>
    );
  }

  if (screenId === 'live-video') {
    return (
      <div className="w-full h-full bg-[#050A12] text-white p-3 flex flex-col justify-between text-[9px]">
        <div className="flex items-center justify-between">
          <span className="px-2 py-0.5 rounded bg-black/70 border border-rose-500/40 font-mono font-bold text-rose-400 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500" /> REC 00:18
          </span>
          <span className="px-2 py-0.5 rounded bg-black/60 font-mono text-[8px]">1080P · 30FPS</span>
        </div>
        <div className="flex-1 my-2 rounded-xl bg-gradient-to-b from-sky-400 via-sky-200 to-slate-700 relative overflow-hidden p-2 flex flex-col justify-end">
          <div className="rounded-xl bg-black/70 backdrop-blur-md p-2 flex items-center gap-2 border border-white/15">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-300 via-sky-300 to-blue-500 shrink-0 relative">
              <span className="w-2 h-2 rounded-full bg-rose-500 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            </div>
            <div className="min-w-0">
              <div className="text-[7px] text-amber-300 font-bold">TRAVEL LOG</div>
              <div className="font-extrabold text-[8.5px] truncate">Pacific Coast Highway</div>
              <div className="text-[7.5px] text-slate-300 truncate">Big Sur, CA, USA</div>
              <div className="text-[7px] font-mono text-sky-300">36.2704, -121.8081</div>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-center">
          <span className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center bg-rose-500">
            <span className="w-3.5 h-3.5 rounded-xs bg-white" />
          </span>
        </div>
      </div>
    );
  }

  if (screenId === 'templates') {
    return (
      <div className="w-full h-full bg-[#12161E] text-white p-3.5 flex flex-col justify-between text-[9px]">
        <div className="font-extrabold text-xs">Select Template</div>
        <div className="grid grid-cols-2 gap-2 my-auto">
          {[
            ['Neon', 'border-fuchsia-500/60', 'text-cyan-300'],
            ['Elegant', 'border-amber-400/50', 'text-amber-300'],
            ['Adventure', 'border-emerald-500/60', 'text-emerald-300'],
            ['Cinematic', 'border-rose-500/50', 'text-rose-300'],
            ['Professional', 'border-sky-400/50', 'text-sky-300'],
            ['Executive', 'border-violet-500 ring-2 ring-violet-500/60', 'text-white']
          ].map(([name, brd, col]) => (
            <div key={name} className={`rounded-xl bg-[#1D2430] border p-2.5 text-center ${brd}`}>
              <div className={`font-mono text-[8px] ${col}`}>LAT · LNG</div>
              <div className="font-extrabold text-[9.5px] mt-1">{name}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (screenId === 'albums') {
    return (
      <div className="w-full h-full bg-[#0D131D] text-white p-3.5 flex flex-col justify-between text-[9px]">
        <div className="flex items-center justify-between">
          <span className="font-extrabold text-xs">Albums</span>
          <Plus className="w-3.5 h-3.5 text-sky-400" />
        </div>
        <div className="grid grid-cols-2 gap-2 my-auto">
          {[
            ['Custom Project A', '14 items', 'from-amber-700 to-slate-800'],
            ['Custom Project B', '28 items', 'from-sky-600 to-cyan-900'],
            ['Default', '48 items', 'from-emerald-700 to-slate-800'],
            ['Travel', '32 items', 'from-orange-600 to-amber-950']
          ].map(([name, count, grad]) => (
            <div key={name} className={`rounded-xl h-28 bg-gradient-to-b ${grad} p-2 flex flex-col justify-end border border-white/10`}>
              <div className="font-extrabold text-[9px] truncate">{name}</div>
              <div className="text-[7.5px] text-slate-300">{count}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (screenId === 'telemetry') {
    return (
      <div className="w-full h-full bg-[#081322] text-white p-3.5 flex flex-col justify-between text-[9px]">
        <div className="text-center">
          <div className="text-[8px] font-mono text-sky-400">PRO TELEMETRY</div>
          <div className="font-black text-xs mt-0.5">Complete Field Data</div>
        </div>
        <div className="grid grid-cols-2 gap-2 my-auto">
          {[
            ['Compass', '12° N', 'text-sky-400'],
            ['Altitude', '142m', 'text-emerald-400'],
            ['Custom Notes', 'Site A', 'text-amber-400'],
            ['Timestamps', 'IST / UTC', 'text-violet-400']
          ].map(([t, v, c]) => (
            <div key={t} className="rounded-xl bg-[#102236] border border-white/10 p-2.5 text-center">
              <div className={`font-black text-xs ${c}`}>{v}</div>
              <div className="text-[8px] text-slate-300 mt-1">{t}</div>
            </div>
          ))}
        </div>
        <div className="rounded-xl bg-[#0F2438] border border-sky-400/25 p-2 font-mono text-[8px] text-sky-200">
          Altitude: 142m · Compass: 12° N · Note: Site A
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#09121E] text-white p-3.5 flex flex-col justify-between text-[9px]">
      <div className="font-extrabold text-xs">Site Survey — Denver, CO</div>
      <div className="rounded-xl bg-white text-slate-900 p-2.5 space-y-2 shadow-lg my-auto">
        <div>
          <div className="font-black text-[9.5px] tracking-tight">SITE INSPECTION REPORT</div>
          <div className="text-[7px] text-slate-500">Dec 1, 2026 · Denver, CO, USA</div>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="space-y-0.5">
              <div className="h-9 rounded bg-gradient-to-br from-sky-300 via-amber-200 to-amber-800" />
              <div className="text-[6.5px] font-mono text-slate-600 truncate">39.7392° N, 104.99° W</div>
            </div>
          ))}
        </div>
      </div>
      <div className="py-2 rounded-xl bg-cyan-400 text-slate-950 font-black text-center text-[9.5px]">
        EXPORT A4 PDF
      </div>
    </div>
  );
};

// ============================================================================
// MAIN DEDICATED GPS CAMERA PAGE COMPONENT
// ============================================================================

const GpsCameraDedicatedPage = ({ isDark, onNavigate }) => {
  const gpsApp = APPS_REGISTRY.find((a) => a.slug === 'gps-camera') || APPS_REGISTRY[1];
  const phoneRef = useRef(null);
  const carouselTrackRef = useRef(null);
  const slideRefs = useRef([]);
  const isProgrammaticScrollRef = useRef(false);

  const [globeTelemetry, setGlobeTelemetry] = useState({ lat: '16.0000° N', lng: '77.6000° E' });
  const [phoneView, setPhoneView] = useState('camera');
  const [captureMode, setCaptureMode] = useState('photo');
  const [isRecording, setIsRecording] = useState(false);
  const [recSeconds, setRecSeconds] = useState(18);
  const [shutterFlash, setShutterFlash] = useState(false);
  const [zoomLevel, setZoomLevel] = useState('1x');
  const [showGrid, setShowGrid] = useState(true);

  const [locIdx, setLocIdx] = useState(0);
  const [templateId, setTemplateId] = useState('executive');
  const [customNote, setCustomNote] = useState('North Block Foundation Check');
  const [stamps, setStamps] = useState({
    coords: true,
    address: true,
    altCompass: true,
    mapThumb: true,
    timestamp: true
  });

  const [captures, setCaptures] = useState([
    {
      id: 'cap-1',
      folder: 'Custom Project A',
      location: 'Bengaluru, IN',
      coords: '12.895760, 77.617272',
      note: 'North Block Foundation Check',
      template: 'Executive',
      mode: 'Photo',
      time: '10:09 PM'
    },
    {
      id: 'cap-2',
      folder: 'Travel',
      location: 'Big Sur, CA',
      coords: '36.270400, -121.808100',
      note: 'Coastal Highway Milepost 44',
      template: 'Travel Map',
      mode: 'Video',
      time: '10:18 PM'
    }
  ]);

  const [simToast, setSimToast] = useState('GPS Lock Active (±2.8m) · Customize stamps or press shutter');
  const [spotlightIdx, setSpotlightIdx] = useState(1);
  const [openFaq, setOpenFaq] = useState(0);

  const activeLocation = GPS_LOCATIONS[locIdx];

  useEffect(() => {
    if (!isRecording) return undefined;
    const id = window.setInterval(() => setRecSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [isRecording]);

  const selectLocation = (idx) => {
    setLocIdx(idx);
    setCustomNote(GPS_LOCATIONS[idx].note);
    setSimToast(`Relocated viewfinder to ${GPS_LOCATIONS[idx].name} (${GPS_LOCATIONS[idx].alt})`);
  };

  const handleShutterPress = () => {
    if (captureMode === 'video') {
      if (isRecording) {
        setIsRecording(false);
        const entry = {
          id: `cap-${Date.now()}`,
          folder: 'Custom Project A',
          location: activeLocation.shortName,
          coords: `${activeLocation.lat.toFixed(6)}, ${activeLocation.lng.toFixed(6)}`,
          note: customNote || activeLocation.note,
          template: GPS_TEMPLATES.find((t) => t.id === templateId)?.name || 'Executive',
          mode: `Video (${String(Math.floor(recSeconds / 60)).padStart(2, '0')}:${String(recSeconds % 60).padStart(2, '0')})`,
          time: 'Just now'
        };
        setCaptures((prev) => [entry, ...prev]);
        setSimToast('Saved geo-stamped 1080p video to Custom Project A');
      } else {
        setRecSeconds(0);
        setIsRecording(true);
        setSimToast('Recording 1080p 30FPS Live GPS Video...');
      }
      return;
    }

    setShutterFlash(true);
    window.setTimeout(() => setShutterFlash(false), 180);
    const entry = {
      id: `cap-${Date.now()}`,
      folder: 'Custom Project A',
      location: activeLocation.shortName,
      coords: `${activeLocation.lat.toFixed(6)}, ${activeLocation.lng.toFixed(6)}`,
      note: customNote || activeLocation.note,
      template: GPS_TEMPLATES.find((t) => t.id === templateId)?.name || 'Executive',
      mode: 'Photo',
      time: 'Just now'
    };
    setCaptures((prev) => [entry, ...prev]);
    setSimToast(`Stamped photo saved locally to Custom Project A (${activeLocation.shortName})`);
  };

  const handleExportPdfDemo = () => {
    const reportLines = [
      'LAKEBIRD GPS CAMERA — SITE INSPECTION REPORT (A4)',
      'Generated: 13 Dec 2026',
      `Total Captures: ${captures.length}`,
      '--------------------------------------------------',
      ...captures.map(
        (c, i) =>
          `${i + 1}. [${c.folder}] ${c.location} | GPS: ${c.coords} | ${c.mode} | Note: ${c.note}`
      )
    ];
    const blob = new Blob([reportLines.join('\n')], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'gps-camera-site-inspection-report.txt';
    a.click();
    URL.revokeObjectURL(url);
    setSimToast('Exported A4 Site Inspection Report summary locally');
  };

  const scrollToSpotlight = useCallback((targetIdx) => {
    const wrapped =
      ((targetIdx % GPS_SPOTLIGHT_SCREENS.length) + GPS_SPOTLIGHT_SCREENS.length) %
      GPS_SPOTLIGHT_SCREENS.length;
    setSpotlightIdx(wrapped);
    const track = carouselTrackRef.current;
    const slide = slideRefs.current[wrapped];
    if (track && slide) {
      isProgrammaticScrollRef.current = true;
      const targetLeft = slide.offsetLeft - (track.clientWidth - slide.clientWidth) / 2;
      track.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
      window.setTimeout(() => {
        isProgrammaticScrollRef.current = false;
      }, 450);
    }
  }, []);

  const handleCarouselScroll = useCallback(() => {
    if (isProgrammaticScrollRef.current) return;
    const track = carouselTrackRef.current;
    if (!track) return;
    const center = track.scrollLeft + track.clientWidth * 0.5;
    let closestIdx = 0;
    let closestDist = Infinity;
    slideRefs.current.forEach((slide, idx) => {
      if (!slide) return;
      const slideCenter = slide.offsetLeft + slide.clientWidth * 0.5;
      const d = Math.abs(slideCenter - center);
      if (d < closestDist) {
        closestDist = d;
        closestIdx = idx;
      }
    });
    setSpotlightIdx(closestIdx);
  }, []);

  const jumpToPhone = (view, tpl = null, mode = null) => {
    setPhoneView(view);
    if (tpl) setTemplateId(tpl);
    if (mode) setCaptureMode(mode);
    phoneRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const pageSurface = isDark
    ? 'bg-[#071321]/85 border-sky-500/20 text-slate-100'
    : 'bg-white/90 border-slate-200 text-slate-900 shadow-lg shadow-slate-900/5';
  const pageMuted = isDark ? 'text-slate-300' : 'text-slate-600';
  const currentSpotlight = GPS_SPOTLIGHT_SCREENS[spotlightIdx];

  return (
    <main className="relative z-10 pt-24 sm:pt-28 pb-16 overflow-x-clip">
      <div
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background: isDark
            ? 'radial-gradient(circle at 72% 16%, rgba(0,200,255,0.12), transparent 46%), radial-gradient(circle at 18% 60%, rgba(255,149,0,0.07), transparent 48%)'
            : 'radial-gradient(circle at 72% 16%, rgba(2,132,199,0.11), transparent 46%), radial-gradient(circle at 18% 60%, rgba(245,158,11,0.07), transparent 48%)'
        }}
      />

      {/* 1. CLEAN HERO STAGE + INTERACTIVE 7-CONTINENT 3D EARTH */}
      <section className="relative max-w-6xl mx-auto px-4 sm:px-6 pb-16 sm:pb-24">
        <div className="relative z-20 mb-8 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => onNavigate('home')}
            className={`inline-flex items-center gap-2 text-xs font-bold px-3.5 py-2 rounded-xl border transition-colors ${
              isDark
                ? 'bg-[#071524]/90 border-white/15 hover:border-sky-400/50 text-slate-200'
                : 'bg-white/90 border-slate-200 hover:border-sky-500 text-slate-800'
            }`}
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Lakebird Studio
          </button>

          <span className="font-mono text-[10.5px] sm:text-[11px] font-bold uppercase tracking-widest text-sky-400">
            02 · PRODUCT COLLECTION · GPS CAMERA
          </span>
        </div>

        <div
          className={`relative rounded-[2.2rem] sm:rounded-[2.6rem] border overflow-hidden px-6 py-10 sm:px-12 sm:py-16 min-h-[520px] sm:min-h-[560px] flex flex-col justify-between ${
            isDark
              ? 'bg-[#050C17]/80 border-sky-500/20 shadow-2xl shadow-black/50'
              : 'bg-gradient-to-br from-sky-50 via-white to-slate-100 border-slate-200 shadow-xl'
          }`}
        >
          <HolographicEarthCanvas isDark={isDark} onTelemetryChange={setGlobeTelemetry} />

          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background: isDark
                ? 'linear-gradient(95deg, rgba(5,12,23,0.92) 0%, rgba(5,12,23,0.68) 46%, rgba(5,12,23,0.12) 100%)'
                : 'linear-gradient(95deg, rgba(248,250,252,0.94) 0%, rgba(248,250,252,0.72) 48%, rgba(248,250,252,0.1) 100%)'
            }}
          />

          <div className="relative z-10 max-w-xl space-y-6 pointer-events-none">
            <div className="flex items-start sm:items-center gap-3.5 min-w-0">
              <GpsCameraOriginalLogo size={60} className="drop-shadow-[0_10px_24px_rgba(0,200,255,0.35)]" />
              <div className="space-y-1.5 min-w-0">
                <div className="inline-flex flex-wrap items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase bg-sky-500/15 text-sky-300 border border-sky-400/30 max-w-full">
                  <Globe className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>LIVE ON GOOGLE PLAY · PHOTOS, VIDEO &amp; PDF REPORTS</span>
                </div>
                <div className={`text-xs font-semibold ${pageMuted}`}>
                  GPS Camera: Geo Tagging by Lakebird Software
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl sm:text-6xl font-black tracking-[-0.03em] leading-[1.06] break-words">
                Keep the details{' '}
                <span className="bg-gradient-to-r from-sky-400 via-cyan-300 to-amber-300 bg-clip-text text-transparent">
                  that matter.
                </span>
              </h1>
              <p className={`text-sm sm:text-lg leading-relaxed ${pageMuted}`}>
                Stamp exact GPS coordinates, compass heading, elevation, live maps, and custom
                field notes directly onto photos and 1080p videos — organized by project folders
                and ready for instant A4 PDF site reports.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-1 pointer-events-auto">
              <GooglePlayBadge href={gpsApp.playStoreUrl} />
              <button
                onClick={() => onNavigate('privacy', 'gps-camera')}
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold border transition-colors ${
                  isDark
                    ? 'border-white/15 bg-slate-950/60 hover:bg-white/10 text-white backdrop-blur-md'
                    : 'border-slate-300 bg-white/90 hover:bg-slate-50 text-slate-900'
                }`}
              >
                <Shield className="w-4 h-4 text-sky-400" /> GPS Camera Privacy Policy
              </button>
            </div>
          </div>

          <div className="relative z-10 mt-10 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
            <span
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-mono font-bold border backdrop-blur-md ${
                isDark
                  ? 'bg-slate-950/70 border-sky-400/30 text-sky-300'
                  : 'bg-white/85 border-slate-300 text-sky-800'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              DRAG GLOBE TO SPIN · SAT LOCK ±2.8m
            </span>
            <span
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-mono font-bold border backdrop-blur-md ${
                isDark
                  ? 'bg-slate-950/70 border-amber-400/30 text-amber-300'
                  : 'bg-white/85 border-slate-300 text-amber-800'
              }`}
            >
              {globeTelemetry.lat} · {globeTelemetry.lng}
            </span>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE GPS CAMERA FIELD SIMULATOR */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Field Stamp Studio Controls: Top on Mobile, Right on PC */}
          <div className="order-1 lg:order-2 lg:col-span-7 min-w-0">
            <div className={`rounded-3xl p-5 sm:p-7 border space-y-5 ${pageSurface}`}>
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <Compass className="w-4 h-4 text-sky-400 shrink-0" />
                  <span className="text-xs font-extrabold uppercase tracking-wider">
                    Live Field Stamp &amp; Telemetry Studio
                  </span>
                </div>
                <span className="text-[10.5px] font-mono text-amber-400 font-bold">
                  {activeLocation.alt} · {activeLocation.compass}
                </span>
              </div>

              <div className="space-y-2">
                <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-sky-400">
                  1. Switch Field Location
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {GPS_LOCATIONS.map((loc, idx) => (
                    <button
                      key={loc.id}
                      type="button"
                      onClick={() => selectLocation(idx)}
                      className={`px-3.5 py-2.5 rounded-xl text-left text-xs font-bold border transition-colors ${
                        locIdx === idx
                          ? 'bg-sky-500/20 border-sky-400 text-sky-300'
                          : isDark
                          ? 'bg-white/5 border-white/10 text-slate-300 hover:border-sky-400/40'
                          : 'bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    >
                      <div>{loc.name}</div>
                      <div className="text-[10px] font-mono opacity-70">{loc.shortName} · {loc.alt}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-amber-400">
                  2. Select Stamp Template
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {GPS_TEMPLATES.map((tpl) => (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => { setTemplateId(tpl.id); setPhoneView('camera'); }}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-bold border transition-colors ${
                        templateId === tpl.id
                          ? 'bg-gradient-to-r from-sky-400 to-amber-300 text-slate-950 border-transparent'
                          : isDark
                          ? 'bg-white/5 border-white/10 text-slate-300'
                          : 'bg-slate-100 border-slate-200 text-slate-700'
                      }`}
                    >
                      {tpl.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-sky-400">
                  3. Custom Field Note &amp; Overlay Toggles
                </div>
                <input
                  type="text"
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  placeholder="Enter custom site note..."
                  className={`w-full rounded-xl px-3.5 py-2.5 text-xs font-semibold outline-none border ${
                    isDark ? 'bg-[#040C17] border-sky-500/25 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                  }`}
                />
                <div className="flex flex-wrap gap-1.5">
                  {[
                    ['coords', 'Lat/Long'],
                    ['address', 'Address'],
                    ['altCompass', 'Alt & Compass'],
                    ['mapThumb', 'Map Card'],
                    ['timestamp', 'Timestamp']
                  ].map(([k, lbl]) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setStamps((s) => ({ ...s, [k]: !s[k] }))}
                      className={`px-2.5 py-1 rounded-lg text-[10.5px] font-bold border ${
                        stamps[k] ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-300' : 'bg-white/5 border-white/10 text-slate-400'
                      }`}
                    >
                      {stamps[k] ? '✓ ' : ''}{lbl}
                    </button>
                  ))}
                </div>
              </div>

              <div className={`rounded-xl px-3.5 py-2.5 text-[11px] font-mono flex items-center gap-2 border min-w-0 ${isDark ? 'bg-[#040B15] border-sky-500/25 text-sky-300' : 'bg-slate-100 border-slate-200 text-sky-900'}`}>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                <span className="truncate">{simToast}</span>
              </div>
            </div>
          </div>

          {/* Interactive GPS Camera Android Phone: Bottom Centered on Mobile, Left on PC */}
          <div ref={phoneRef} className="order-2 lg:order-1 lg:col-span-5 flex flex-col items-center min-w-0 w-full">
            <div className="relative w-full max-w-[336px] sm:max-w-[360px] mx-auto">
              <div className="relative rounded-[2.6rem] p-2.5 border-[6px] border-slate-800 bg-[#040912] shadow-2xl overflow-hidden text-white">
                <div className="px-4 pt-1 pb-2 flex items-center justify-between text-[10px] font-bold opacity-85">
                  <span>10:09</span>
                  <div className="w-16 h-3.5 rounded-full bg-black" />
                  <span>GPS · 5G</span>
                </div>

                {/* Top View Switcher Inside Phone */}
                <div className="px-2 pb-2 grid grid-cols-4 gap-1 text-[9.5px] font-bold">
                  {[
                    ['camera', 'Camera'],
                    ['templates', 'Styles'],
                    ['albums', `Albums (${captures.length})`],
                    ['pdf', 'A4 PDF']
                  ].map(([v, lbl]) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setPhoneView(v)}
                      className={`py-1.5 rounded-lg transition-colors ${
                        phoneView === v ? 'bg-sky-400 text-slate-950 font-black' : 'bg-white/10 text-slate-300'
                      }`}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>

                <div className="finly-no-scrollbar h-[505px] overflow-y-auto rounded-[1.8rem] bg-[#060E1A] relative">
                  {phoneView === 'camera' && (
                    <div className={`w-full h-full flex flex-col justify-between p-3 bg-gradient-to-b ${activeLocation.sky} relative overflow-hidden`}>
                      {shutterFlash && <div className="absolute inset-0 bg-white/80 z-30 pointer-events-none" />}
                      <div
                        className={`absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t ${activeLocation.earth}`}
                        style={{ clipPath: 'polygon(0% 42%, 28% 18%, 55% 36%, 80% 14%, 100% 34%, 100% 100%, 0% 100%)' }}
                      />
                      {showGrid && (
                        <div className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3 opacity-20">
                          {Array.from({ length: 9 }).map((_, i) => (
                            <div key={i} className="border border-white/50" />
                          ))}
                        </div>
                      )}

                      {/* Viewfinder Top Bar */}
                      <div className="relative z-10 flex items-center justify-between text-[10px]">
                        <button type="button" onClick={() => setShowGrid((g) => !g)} className="px-2 py-1 rounded-lg bg-black/55 backdrop-blur-md font-bold">
                          Grid: {showGrid ? 'ON' : 'OFF'}
                        </button>
                        {captureMode === 'video' ? (
                          <span className="px-2.5 py-1 rounded-lg bg-black/70 border border-rose-500/50 text-rose-400 font-mono font-bold">
                            ● {isRecording ? `REC 00:${String(recSeconds).padStart(2, '0')}` : '1080P 30FPS'}
                          </span>
                        ) : (
                          <span className="px-2.5 py-1 rounded-lg bg-black/60 text-emerald-300 font-mono font-bold">GPS LOCK</span>
                        )}
                        <button
                          type="button"
                          onClick={() => setZoomLevel((z) => (z === '1x' ? '2x' : '1x'))}
                          className="px-2 py-1 rounded-lg bg-black/55 font-mono font-bold"
                        >
                          {zoomLevel}
                        </button>
                      </div>

                      {/* Live Geo-Stamp Card */}
                      <div className="relative z-10 mt-auto mb-3 rounded-2xl bg-[#0B1726]/88 backdrop-blur-md border border-white/20 p-3 space-y-1.5">
                        <div className="flex items-center justify-between text-[9.5px]">
                          <span className="font-mono font-bold text-sky-300 uppercase">
                            {templateId} {stamps.timestamp ? '· 13/12/2026 10:09 PM' : ''}
                          </span>
                          <span className="w-2 h-2 rounded-full bg-emerald-400" />
                        </div>
                        <div className="flex gap-2.5 items-center">
                          {stamps.mapThumb && (
                            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-300 via-sky-400 to-blue-600 shrink-0 relative border border-white/30">
                              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 border border-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                            </div>
                          )}
                          <div className="min-w-0 space-y-0.5">
                            <div className="text-[11px] font-extrabold text-amber-400 truncate">{customNote}</div>
                            {stamps.address && <div className="text-[9.5px] text-slate-200 leading-snug line-clamp-2">{activeLocation.address}</div>}
                            {stamps.coords && (
                              <div className="font-mono text-[9px] text-sky-300">
                                {activeLocation.lat.toFixed(6)}, {activeLocation.lng.toFixed(6)}
                              </div>
                            )}
                            {stamps.altCompass && (
                              <div className="font-mono text-[8.5px] text-slate-300">
                                ALT {activeLocation.alt} · {activeLocation.compass}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Shutter Controls */}
                      <div className="relative z-10 space-y-2.5 bg-black/55 -mx-3 -mb-3 px-4 py-3 backdrop-blur-md">
                        <div className="flex justify-center gap-5 text-[11px] font-bold">
                          <button type="button" onClick={() => { setCaptureMode('video'); setIsRecording(false); }} className={captureMode === 'video' ? 'text-amber-400' : 'text-slate-400'}>
                            Video
                          </button>
                          <button type="button" onClick={() => { setCaptureMode('photo'); setIsRecording(false); }} className={captureMode === 'photo' ? 'text-white' : 'text-slate-400'}>
                            Photo
                          </button>
                        </div>
                        <div className="flex items-center justify-around">
                          <button type="button" onClick={() => setPhoneView('albums')} className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center">
                            <FolderOpen className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={handleShutterPress}
                            aria-label="Capture Geo-Stamped Media"
                            className={`w-14 h-14 rounded-full border-4 border-white flex items-center justify-center transition-transform active:scale-90 ${
                              captureMode === 'video' ? 'bg-rose-500' : 'bg-white/20'
                            }`}
                          >
                            {captureMode === 'video' ? (
                              <span className={isRecording ? 'w-4 h-4 rounded-xs bg-white' : 'w-5 h-5 rounded-full bg-white'} />
                            ) : (
                              <span className="w-10 h-10 rounded-full bg-white" />
                            )}
                          </button>
                          <button type="button" onClick={() => setPhoneView('pdf')} className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center">
                            <FileText className="w-4 h-4 text-sky-300" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {phoneView === 'templates' && (
                    <div className="p-3.5 space-y-3">
                      <div className="text-sm font-extrabold">Select Stamp Style</div>
                      <div className="grid grid-cols-2 gap-2.5">
                        {GPS_TEMPLATES.map((tpl) => (
                          <button
                            key={tpl.id}
                            type="button"
                            onClick={() => { setTemplateId(tpl.id); setPhoneView('camera'); }}
                            className={`rounded-2xl p-3.5 text-left border transition-all ${
                              templateId === tpl.id ? 'bg-sky-500/20 border-sky-400' : 'bg-white/5 border-white/10'
                            }`}
                          >
                            <div className="text-xs font-extrabold">{tpl.name}</div>
                            <div className="text-[10px] text-slate-400 mt-1">{tpl.badge}</div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {phoneView === 'albums' && (
                    <div className="p-3.5 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-extrabold">Project Albums</span>
                        <span className="text-[10px] text-sky-400 font-mono">{captures.length} local items</span>
                      </div>
                      {captures.map((c) => (
                        <div key={c.id} className="rounded-xl p-3 bg-white/5 border border-white/10 space-y-1">
                          <div className="flex items-center justify-between text-[10px]">
                            <span className="font-bold text-amber-400">{c.folder}</span>
                            <span className="text-slate-400">{c.mode}</span>
                          </div>
                          <div className="text-xs font-bold">{c.note}</div>
                          <div className="font-mono text-[9.5px] text-sky-300">{c.location} · {c.coords}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  {phoneView === 'pdf' && (
                    <div className="p-3.5 space-y-3">
                      <div className="text-sm font-extrabold">A4 Site Inspection PDF</div>
                      <div className="rounded-2xl bg-white text-slate-900 p-3.5 space-y-2.5">
                        <div>
                          <div className="text-xs font-black">SITE INSPECTION REPORT</div>
                          <div className="text-[9.5px] text-slate-500">13 Dec 2026 · {captures.length} Geo-Stamped Captures</div>
                        </div>
                        {captures.slice(0, 3).map((c) => (
                          <div key={c.id} className="p-2 rounded-lg bg-slate-100 text-[10px]">
                            <div className="font-bold">{c.note}</div>
                            <div className="font-mono text-[9px] text-slate-600">{c.coords} · {c.location}</div>
                          </div>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={handleExportPdfDemo}
                        className="w-full py-2.5 rounded-xl bg-gradient-to-r from-sky-400 to-amber-300 text-slate-950 font-black text-xs"
                      >
                        EXPORT A4 REPORT
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SMOOTH 8-SCREEN REAL INTERFACE CAROUSEL */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="space-y-2">
            <div className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-sky-400">
              REAL INTERFACE SHOWCASE · 08 SCREENS
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">Built for real field work.</h2>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => scrollToSpotlight(spotlightIdx - 1)} className={`p-3 rounded-xl border ${pageSurface}`}>
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button type="button" onClick={() => scrollToSpotlight(spotlightIdx + 1)} className={`p-3 rounded-xl border ${pageSurface}`}>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className={`rounded-[2.2rem] p-6 sm:p-10 border overflow-hidden ${pageSurface}`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4 min-w-0">
              <span className="inline-block font-mono text-[10.5px] font-bold px-3 py-1 rounded-full bg-sky-500/15 text-sky-400 border border-sky-400/30">
                {currentSpotlight.badge}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold">{currentSpotlight.title}</h3>
              <p className={`text-sm leading-relaxed ${pageMuted}`}>{currentSpotlight.desc}</p>
              <button
                type="button"
                onClick={() => jumpToPhone(currentSpotlight.view === 'hub' ? 'camera' : currentSpotlight.view, currentSpotlight.tpl, currentSpotlight.mode)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:text-amber-300"
              >
                Open in live simulator <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
              <div className="flex flex-wrap gap-1.5 pt-2">
                {GPS_SPOTLIGHT_SCREENS.map((sc, idx) => (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => scrollToSpotlight(idx)}
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border ${
                      spotlightIdx === idx ? 'bg-sky-400 text-slate-950 border-sky-400' : isDark ? 'bg-white/5 border-white/10 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-700'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 min-w-0">
              <div
                ref={carouselTrackRef}
                onScroll={handleCarouselScroll}
                className="finly-no-scrollbar flex items-center gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth py-3 px-4"
              >
                {GPS_SPOTLIGHT_SCREENS.map((sc, idx) => (
                  <button
                    key={sc.id}
                    type="button"
                    ref={(el) => { slideRefs.current[idx] = el; }}
                    onClick={() => scrollToSpotlight(idx)}
                    className={`snap-center shrink-0 rounded-[2rem] p-1.5 border transition-all duration-300 ${
                      spotlightIdx === idx ? 'w-[232px] h-[360px] border-sky-400 scale-100 opacity-100' : 'w-[208px] h-[330px] border-white/15 opacity-60'
                    }`}
                  >
                    <div className="w-full h-full rounded-[1.6rem] overflow-hidden">
                      <GpsSpotlightScreenPreview screenId={sc.id} />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. TACTILE GEO-STAMPED FIELD DECK (OBJECT CLICK MOMENTUM) */}
      <GeoStampedMomentumDeck isDark={isDark} />

      {/* 5. FAQ & NEXT APP HANDOFF (FILTRA) */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-10">
        <div className="space-y-3">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-center mb-6">Frequently Asked Questions</h2>
          {GPS_FAQS.map((f, idx) => (
            <div key={f.q} className={`rounded-2xl border overflow-hidden ${pageSurface}`}>
              <button type="button" onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)} className="w-full p-5 flex items-center justify-between text-left text-sm font-bold gap-4">
                <span>{f.q}</span>
                <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${openFaq === idx ? 'rotate-180 text-sky-400' : ''}`} />
              </button>
              {openFaq === idx && <div className={`px-5 pb-5 text-xs sm:text-sm leading-relaxed ${pageMuted}`}>{f.a}</div>}
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onNavigate('app', 'filtra')}
          className={`w-full text-left rounded-3xl p-7 border flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-indigo-400/60 transition-colors ${pageSurface}`}
        >
          <div className="flex items-center gap-4">
            <FiltraOriginalLogo size={50} />
            <div>
              <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-indigo-400">NEXT IN THE COLLECTION · 03</div>
              <div className="text-xl font-extrabold">Filtra</div>
              <div className={`text-xs ${pageMuted}`}>10-layer on-device notification firewall, OTP auto-copy &amp; Filter Box.</div>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400">Experience Filtra <ArrowRight className="w-4 h-4" /></span>
        </button>
      </section>
    </main>
  );
};

// ============================================================================
// 8. HOMEPAGE SPATIAL APP MONOLITH & GUIDING PILLAR CARDS
// ============================================================================

const AppMonolith = ({ app, isDark, onEnter, onHoverPortal }) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, hover: false });

  const handleMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ rx: -ny * 7, ry: nx * 9, hover: true });
  };

  return (
    <article
      data-section-id={app.choreography}
      data-bird-perch
      onClick={() => onEnter(app.slug)}
      onMouseEnter={() => onHoverPortal?.(app.portalLabel)}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        onHoverPortal?.(null);
        setTilt({ rx: 0, ry: 0, hover: false });
      }}
      className={`group relative my-8 rounded-[2.2rem] sm:rounded-[2.6rem] p-6 sm:p-10 lg:p-12 border backdrop-blur-xl cursor-pointer transition-all duration-500 overflow-hidden ${
        isDark
          ? 'bg-[#070D1A]/58 border-white/15 hover:border-white/30 shadow-2xl shadow-black/40'
          : 'bg-white/84 border-slate-200 hover:border-sky-400/50 shadow-xl shadow-slate-900/5'
      }`}
    >
      <div
        className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full blur-3xl opacity-20 group-hover:opacity-35 transition-opacity duration-500"
        style={{ background: `radial-gradient(circle, ${app.accentPrimary}, ${app.accentSecondary}, transparent 70%)` }}
      />

      <div className="relative z-10 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <div className="lg:col-span-6 space-y-5 min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <AppEmblem slug={app.slug} size={50} />
            <div className="min-w-0">
              <div className="font-mono text-[11px] font-bold uppercase tracking-widest" style={{ color: app.accentPrimary }}>
                {app.index} · {app.subtitle}
              </div>
              <span className={`inline-block mt-1 px-2.5 py-0.5 rounded-full text-[9.5px] font-mono font-bold border ${app.accentBadge}`}>
                {app.status}
              </span>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-3xl sm:text-5xl font-black tracking-tight">{app.name}</h3>
            <p className="text-base sm:text-lg font-bold" style={{ color: app.accentSecondary }}>
              {app.tagline}
            </p>
            <p className={`text-sm sm:text-base leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              {app.description}
            </p>
          </div>

          <ul className="grid sm:grid-cols-2 gap-2 text-xs">
            {app.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2">
                <Check className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: app.accentPrimary }} />
                <span className={isDark ? 'text-slate-300' : 'text-slate-700'}>{h}</span>
              </li>
            ))}
          </ul>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onEnter(app.slug);
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-extrabold text-slate-950 transition-transform hover:scale-[1.02]"
              style={{ background: `linear-gradient(135deg, ${app.accentPrimary}, ${app.accentSecondary})` }}
            >
              Explore {app.name} <ArrowUpRight className="w-4 h-4" />
            </button>
            {app.isLive && app.playStoreUrl && <GooglePlayBadge href={app.playStoreUrl} />}
          </div>
        </div>

        <div className="lg:col-span-6 flex items-center justify-center min-w-0">
          <div
            style={{
              transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transition: tilt.hover ? 'transform 120ms ease-out' : 'transform 500ms ease-out'
            }}
            className="grid grid-cols-3 gap-2.5 sm:gap-3 items-center w-full max-w-[460px]"
          >
            {['left', 'center', 'right'].map((v) => (
              <div
                key={v}
                className={`rounded-2xl sm:rounded-3xl overflow-hidden border border-white/20 shadow-2xl transition-transform duration-500 ${
                  v === 'center'
                    ? 'h-[260px] sm:h-[315px] scale-105 z-10'
                    : 'h-[215px] sm:h-[260px] opacity-85 group-hover:opacity-100'
                }`}
              >
                <AppScreenVisual slug={app.slug} variant={v} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
};

const GuidingPillarCard = ({ pillar, isDark }) => (
  <div
    className={`rounded-3xl p-7 border backdrop-blur-xl space-y-4 transition-transform hover:-translate-y-1 ${
      isDark ? 'bg-[#070D1A]/52 border-white/15' : 'bg-white/82 border-slate-200 shadow-sm'
    }`}
  >
    <div className="font-mono text-xs font-black tracking-widest" style={{ color: pillar.accent }}>
      {pillar.num}
    </div>
    <h3 className="text-xl font-extrabold tracking-tight">{pillar.title}</h3>
    <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
      {pillar.description}
    </p>
  </div>
);

// ============================================================================
// 9. DEDICATED PRIVACY POLICY VIEW (WEBSITE, FINLY, GPS CAMERA, FILTRA)
// ============================================================================

const PrivacyPolicyView = ({ policyKey, isDark, onNavigate, onOpenCookies }) => {
  const policy = PRIVACY_POLICIES[policyKey] || PRIVACY_POLICIES.website;
  const surface = isDark
    ? 'bg-[#07101E]/85 border-white/15 text-slate-100'
    : 'bg-white/92 border-slate-200 text-slate-900 shadow-lg shadow-slate-900/5';
  const muted = isDark ? 'text-slate-300' : 'text-slate-600';

  return (
    <main className="relative z-10 pt-24 sm:pt-28 pb-20 max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() => onNavigate('home')}
          className={`inline-flex items-center gap-2 text-xs font-bold px-3.5 py-2 rounded-xl border transition-colors ${
            isDark
              ? 'bg-[#071222]/90 border-white/15 hover:border-sky-400/50 text-slate-200'
              : 'bg-white/90 border-slate-200 hover:border-sky-500 text-slate-800'
          }`}
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Lakebird Studio
        </button>

        <div className="flex flex-wrap gap-1.5">
          {Object.values(PRIVACY_POLICIES).map((p) => (
            <button
              key={p.key}
              onClick={() => onNavigate('privacy', p.key)}
              className={`px-3 py-1.5 rounded-lg text-[11px] font-bold border transition-colors ${
                policy.key === p.key
                  ? 'bg-sky-400 text-slate-950 border-sky-400'
                  : isDark
                  ? 'bg-white/5 border-white/10 text-slate-300 hover:border-sky-400/50'
                  : 'bg-white border-slate-200 text-slate-700 hover:border-sky-500'
              }`}
            >
              {p.key === 'website' ? 'Website' : p.title.replace(' Privacy Policy', '')}
            </button>
          ))}
        </div>
      </div>

      {/* Policy Header Banner */}
      <div className={`rounded-[2.2rem] p-7 sm:p-11 border space-y-5 ${surface}`}>
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-sky-400">
            {policy.eyebrow}
          </span>
          <span className="text-xs opacity-40">·</span>
          <span className={`font-mono text-[11px] ${muted}`}>Effective: {policy.effectiveDate}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black tracking-tight">{policy.title}</h1>
        <p className={`text-sm sm:text-base max-w-3xl leading-relaxed ${muted}`}>{policy.subtitle}</p>

        <div className="flex flex-wrap gap-2 pt-1">
          {policy.bannerPills.map((pill) => (
            <span
              key={pill}
              className="px-3 py-1 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase bg-sky-500/15 text-sky-300 border border-sky-400/30"
            >
              {pill}
            </span>
          ))}
        </div>

        <div className={`rounded-2xl p-5 border ${isDark ? 'bg-[#040B16] border-white/10' : 'bg-slate-50 border-slate-200'}`}>
          <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-emerald-400 mb-1.5">
            At a Glance
          </div>
          <p className={`text-xs sm:text-sm leading-relaxed ${muted}`}>{policy.glanceSummary}</p>
        </div>

        <div className="grid sm:grid-cols-3 gap-3">
          {policy.summaryStrip.map((item) => (
            <div
              key={item.label}
              className={`rounded-xl p-4 border ${isDark ? 'bg-[#040B16] border-white/10' : 'bg-slate-50 border-slate-200'}`}
            >
              <div className="text-[10px] font-mono uppercase tracking-wider text-sky-400">{item.label}</div>
              <div className="text-xs sm:text-sm font-extrabold mt-1">{item.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Policy Body + Sticky TOC */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <aside className={`lg:col-span-4 lg:sticky lg:top-24 rounded-3xl p-6 border space-y-3 ${surface}`}>
          <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-sky-400">
            Contents
          </div>
          <nav className="space-y-1.5">
            {policy.sections.map((sec) => (
              <a
                key={sec.id}
                href={`#sec-${sec.id}`}
                className={`block text-xs font-semibold py-1 hover:text-sky-400 transition-colors ${muted}`}
              >
                {sec.title}
              </a>
            ))}
          </nav>
          {policy.key === 'website' && (
            <button
              onClick={onOpenCookies}
              className="w-full mt-3 py-2.5 rounded-xl bg-sky-500/15 text-sky-300 border border-sky-400/30 text-xs font-bold hover:bg-sky-500/25"
            >
              Open Cookie Preferences
            </button>
          )}
        </aside>

        <div className="lg:col-span-8 space-y-5">
          {policy.sections.map((sec) => (
            <section
              key={sec.id}
              id={`sec-${sec.id}`}
              className={`rounded-3xl p-6 sm:p-8 border space-y-3 scroll-mt-28 ${surface}`}
            >
              <h2 className="text-lg sm:text-xl font-extrabold tracking-tight">{sec.title}</h2>
              {sec.body.map((para, i) => (
                <p key={i} className={`text-xs sm:text-sm leading-relaxed ${muted}`}>
                  {para}
                </p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </main>
  );
};

// ============================================================================
// 10. DEDICATED FINLY FLAGSHIP PAGE (/apps/finly/)
// ============================================================================

const FINLY_CURRENCIES = {
  INR: { symbol: '₹', rate: 1, locale: 'en-IN' },
  USD: { symbol: '$', rate: 0.012, locale: 'en-US' },
  EUR: { symbol: '€', rate: 0.011, locale: 'de-DE' }
};

const formatFinlyMoney = (inrAmount, currencyKey = 'INR') => {
  const cfg = FINLY_CURRENCIES[currencyKey] || FINLY_CURRENCIES.INR;
  const converted = Math.abs(inrAmount) * cfg.rate;
  return `${cfg.symbol}${converted.toLocaleString(cfg.locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;
};

const FINLY_INITIAL_TXNS = [
  { id: 't-1', type: 'expense', amount: 700, category: 'Personal Care', account: 'UPI', date: '10 Dec 2026', note: 'Salon & essentials', tags: ['personal'] },
  { id: 't-2', type: 'expense', amount: 600, category: 'Food & Dining', account: 'UPI', date: '09 Dec 2026', note: 'Dinner with friends', tags: ['food'] },
  { id: 't-3', type: 'expense', amount: 2500, category: 'Health', account: 'UPI', date: '08 Dec 2026', note: 'Clinic & pharmacy', tags: ['family'] },
  { id: 't-4', type: 'expense', amount: 1000, category: 'Travel', account: 'UPI', date: '07 Dec 2026', note: 'Train ticket', tags: ['vacation'] },
  { id: 't-5', type: 'expense', amount: 2900, category: 'Bills & Utilities', account: 'UPI', date: '04 Dec 2026', note: 'Water & utility bill', tags: ['home'] },
  { id: 't-6', type: 'expense', amount: 400, category: 'Groceries', account: 'UPI', date: '04 Dec 2026', note: 'Fresh vegetables', tags: ['food'] },
  { id: 't-7', type: 'income', amount: 72000, category: 'Salary', account: 'UPI', date: '02 Dec 2026', note: 'Monthly salary credit', tags: ['business'] }
];

const FINLY_CATEGORY_COLORS = {
  'Bills & Utilities': '#38BDF8',
  Health: '#F43F5E',
  Travel: '#F97316',
  'Personal Care': '#D8B4FE',
  'Food & Dining': '#FB923C',
  Groceries: '#0EA5E9',
  Shopping: '#FACC15',
  Others: '#94A3B8'
};

const FINLY_CATEGORY_TILES = [
  { name: 'Food & Dining', icon: '🍽️' },
  { name: 'Transport', icon: '🚗' },
  { name: 'Shopping', icon: '🛍️' },
  { name: 'Bills & Utilities', icon: '🧾' },
  { name: 'Health', icon: '❤️' },
  { name: 'Entertainment', icon: '🎮' },
  { name: 'Education', icon: '📚' },
  { name: 'Travel', icon: '✈️' },
  { name: 'Groceries', icon: '🛒' },
  { name: 'Rent', icon: '🏠' },
  { name: 'Personal Care', icon: '💆' },
  { name: 'Others', icon: '📌' }
];

const FINLY_TAG_CHIPS = [
  { id: 'amazon', label: '📦 amazon' },
  { id: 'business', label: '💼 business' },
  { id: 'family', label: '👨‍👩‍👧 family' },
  { id: 'food', label: '🍕 food' },
  { id: 'netflix', label: '🎬 netflix' },
  { id: 'vacation', label: '🌴 vacation' }
];

const FINLY_SPOTLIGHT_SCREENS = [
  { id: 'home-dark', badge: '01 · HOME DASHBOARD (DARK)', title: 'Calm Cash Flow & Spending Insights', desc: 'Track monthly Spending, Income, Net Balance, Net Worth, and proactive anomaly alerts in one serene obsidian screen.', tab: 'home', theme: 'dark' },
  { id: 'home-light', badge: '02 · HOME DASHBOARD (LIGHT)', title: 'Crisp Daylight Clarity Mode', desc: 'Switch smoothly between Deep Teal Dark Mode and Bright Daylight Mode with clear visual contrast across every balance.', tab: 'home', theme: 'light' },
  { id: 'txns', badge: '03 · TRANSACTIONS LEDGER', title: 'Instant Search & Monthly Summaries', desc: 'Search any entry by name, note, or amount while viewing live Spent, Earned, and Balance cards for every month.', tab: 'txns', theme: 'dark' },
  { id: 'add', badge: '04 · 3-SECOND QUICK ADD', title: 'Expense, Income, Transfers & Tags', desc: 'Record transactions with custom emoji tags, account selectors, date/time pickers, notes, and receipt attachments.', tab: 'add', theme: 'dark' },
  { id: 'analytics', badge: '05 · VISUAL ANALYTICS', title: 'Daily Cash Flow & Category Donut', desc: 'Inspect Week, Month, Quarter, or Year cashflow bars alongside an interactive Spending by Category donut breakdown.', tab: 'analytics', theme: 'dark' },
  { id: 'accounts', badge: '06 · MULTI-ACCOUNT BALANCES', title: 'Cash, Bank, Credit Card & UPI', desc: 'Color-coded wallet cards unify every account balance and transfer side-by-side without ever linking bank logins.', tab: 'accounts', theme: 'dark' },
  { id: 'budgets', badge: '07 · BUDGET MANAGER', title: 'Smart Category Caps & Alert Sliders', desc: 'Set overall or category spending limits with custom warning thresholds (e.g. 80%) so surprises never sneak up.', tab: 'budgets', theme: 'dark' },
  { id: 'categories', badge: '08 · CUSTOM CATEGORIES', title: '25+ Organized Expense & Income Tiles', desc: 'Tailor categories with emoji badges across both Expense and Income tabs, or create custom categories in seconds.', tab: 'categories', theme: 'dark' },
  { id: 'export', badge: '09 · EXPORT & BACKUP', title: 'PDF, CSV & Full JSON Backups', desc: 'Generate formatted monthly PDF reports, spreadsheet-ready CSV ledgers, or complete JSON backups offline or to Google Drive.', tab: 'export', theme: 'dark' }
];

const FINLY_FAQS = [
  { q: 'Is FINLY really 100% ad-free and offline?', a: 'Yes. FINLY contains zero ads, zero third-party tracking SDKs, and runs completely offline using local on-device SQLite storage.' },
  { q: 'Do I need to link my bank account or create a FINLY login?', a: 'Never. FINLY requires no account sign-up and never asks for banking credentials or SMS permissions.' },
  { q: 'How do PDF, CSV, and JSON backups work?', a: 'You can export formatted monthly PDF summaries, spreadsheet-ready CSV files, or full portable .json backups anytime locally or to your personal Google Drive.' },
  { q: 'Can I track Cash, Bank, Credit Card, and UPI separately?', a: 'Yes. FINLY includes dedicated color-coded account wallets with instant inter-account transfers and a combined Net Worth view.' }
];

const FINLY_INCOME_TILES = [
  { name: 'Salary', icon: '💼' },
  { name: 'Freelance', icon: '💻' },
  { name: 'Investments', icon: '📈' },
  { name: 'Bonus', icon: '🎁' },
  { name: 'Refund', icon: '↩️' },
  { name: 'Other Income', icon: '✨' }
];

const FINLY_ACCOUNT_META = [
  { name: 'Cash', base: 1450, bg: 'from-emerald-600 to-teal-700', accent: 'text-emerald-300', icon: '💵' },
  { name: 'Bank', base: 12400, bg: 'from-sky-600 to-blue-700', accent: 'text-sky-300', icon: '🏦' },
  { name: 'Credit Card', base: 3200, bg: 'from-orange-500 to-amber-600', accent: 'text-amber-300', icon: '💳' },
  { name: 'UPI', base: 23542, bg: 'from-violet-600 to-indigo-700', accent: 'text-violet-300', icon: '⚡' }
];

const getFinlyCategoryIcon = (name) => {
  const found = [...FINLY_CATEGORY_TILES, ...FINLY_INCOME_TILES].find((c) => c.name === name);
  return found ? found.icon : '💸';
};

// ============================================================================
// FINLY HERO-TO-FOOTER LIVING CASHFLOW RIBBONS CANVAS (60FPS, z-0)
// - Continuous Teal (₹) & Gold ($) silk splines from Hero down to Footer
// - Radiant glowing ₹ and $ symbols riding the ribbon curves left-to-right
// - Longer-lingering floating currency dust (₹, $, €) with gentle fade plateau
// ============================================================================

const FinlyCashflowRibbonsCanvas = ({ isDark }) => {
  const canvasRef = useRef(null);
  const darkRef = useRef(isDark);

  useEffect(() => {
    darkRef.current = isDark;
  }, [isDark]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let w = window.innerWidth;
    let h = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const pointer = { ny: 0 };
    const onMove = (e) => {
      pointer.ny = (e.clientY / Math.max(1, h) - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMove, { passive: true });

    // Longer-lingering floating currency dust (slower drift + smooth broad fade plateau)
    const symbols = ['₹', '$', '€', '₹', '₹'];
    const glyphCount = w < 640 ? 16 : 24;
    const glyphs = Array.from({ length: glyphCount }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      vy: 0.00008 + Math.random() * 0.00014,
      vx: (Math.random() - 0.5) * 0.00007,
      char: symbols[i % symbols.length],
      size: 11 + Math.random() * 9,
      phase: Math.random() * Math.PI * 2,
      gold: i % 3 === 0
    }));

    const bundles = [
      { type: 'teal', symbol: '₹', strands: 9, yBase: 0.56, slope: -0.2, amp: 50, freq: 1.55, speed: 0.62 },
      { type: 'gold', symbol: '$', strands: 7, yBase: 0.69, slope: -0.11, amp: 42, freq: 1.25, speed: 0.5 }
    ];

    let smoothScroll = 0;
    let t = 0;

    const animate = () => {
      t += 0.015;
      const isLight = !darkRef.current;
      const targetScroll = (window.scrollY || 0) / Math.max(1, h);
      smoothScroll += (targetScroll - smoothScroll) * 0.08;
      ctx.clearRect(0, 0, w, h);

      // Calm Teal & Warm Gold Ambient Corner Glow
      const g1 = ctx.createRadialGradient(w * 0.78, h * 0.22, 10, w * 0.78, h * 0.22, w * 0.52);
      g1.addColorStop(0, isLight ? 'rgba(2, 132, 199, 0.13)' : 'rgba(0, 212, 255, 0.14)');
      g1.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, w, h);

      const g2 = ctx.createRadialGradient(w * 0.22, h * 0.78, 10, w * 0.22, h * 0.78, w * 0.48);
      g2.addColorStop(0, isLight ? 'rgba(217, 119, 6, 0.09)' : 'rgba(255, 184, 0, 0.10)');
      g2.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, w, h);

      ctx.save();
      ctx.globalCompositeOperation = isLight ? 'source-over' : 'lighter';

      bundles.forEach((b) => {
        const isGold = b.type === 'gold';
        const scrollWaveOffset = Math.sin(smoothScroll * 1.35 + (isGold ? 1.2 : 0)) * 26;

        // Wide volumetric ribbon sheen
        ctx.beginPath();
        for (let x = -20; x <= w + 20; x += 22) {
          const p = x / Math.max(1, w);
          const y =
            h * b.yBase +
            scrollWaveOffset +
            (p - 0.5) * h * b.slope +
            Math.sin(p * Math.PI * b.freq + t * b.speed) * b.amp +
            pointer.ny * 16;
          if (x === -20) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = isGold
          ? isLight ? 'rgba(217, 119, 6, 0.07)' : 'rgba(255, 184, 0, 0.09)'
          : isLight ? 'rgba(2, 132, 199, 0.08)' : 'rgba(0, 212, 255, 0.11)';
        ctx.lineWidth = 42;
        ctx.stroke();

        // Crisp silk filaments inside each ribbon
        for (let s = 0; s < b.strands; s++) {
          const norm = (s / (b.strands - 1)) * 2 - 1;
          ctx.beginPath();
          for (let x = -20; x <= w + 20; x += 18) {
            const p = x / Math.max(1, w);
            const waveA = Math.sin(p * Math.PI * b.freq + t * b.speed + norm * 0.42) * b.amp;
            const waveB = Math.cos(p * Math.PI * 2.1 - t * 0.4 + s) * 13;
            const y =
              h * b.yBase +
              scrollWaveOffset +
              (p - 0.5) * h * b.slope +
              waveA +
              waveB +
              norm * 24 +
              pointer.ny * (14 + norm * 7);
            if (x === -20) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          const centerBoost = 1 - Math.abs(norm) * 0.55;
          const alpha = (isLight ? 0.30 : 0.38) * centerBoost;
          ctx.strokeStyle = isGold
            ? isLight ? `rgba(217, 119, 6, ${alpha})` : `rgba(255, 196, 46, ${alpha})`
            : isLight ? `rgba(2, 132, 199, ${alpha})` : `rgba(0, 224, 255, ${alpha})`;
          ctx.lineWidth = Math.abs(norm) < 0.25 ? 1.5 : 0.8;
          ctx.stroke();
        }

        // Flowing luminous currency symbol (₹ on Teal, $ on Gold) with radiant shine
        const beadP = ((t * (isGold ? 0.105 : 0.135)) % 1.2) - 0.1;
        const bx = beadP * w;
        const spineY = (pVal) =>
          h * b.yBase +
          scrollWaveOffset +
          (pVal - 0.5) * h * b.slope +
          Math.sin(pVal * Math.PI * b.freq + t * b.speed) * b.amp +
          pointer.ny * 16;
        const by = spineY(beadP);
        const nextBy = spineY(beadP + 0.01);
        const slopeAngle = Math.max(-0.28, Math.min(0.28, Math.atan2(nextBy - by, w * 0.01)));

        const rad = ctx.createRadialGradient(bx, by, 2, bx, by, 30);
        rad.addColorStop(0, isGold ? 'rgba(255, 225, 125, 0.58)' : 'rgba(155, 245, 255, 0.58)');
        rad.addColorStop(0.42, isGold ? 'rgba(255, 184, 0, 0.28)' : 'rgba(0, 212, 255, 0.28)');
        rad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = rad;
        ctx.beginPath();
        ctx.arc(bx, by, 30, 0, Math.PI * 2);
        ctx.fill();

        ctx.save();
        ctx.translate(bx, by);
        ctx.rotate(slopeAngle);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '900 18px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.shadowColor = isGold ? '#ffb800' : '#00d4ff';
        ctx.shadowBlur = 16;
        ctx.fillStyle = isLight
          ? (isGold ? '#b45309' : '#0369a1')
          : (isGold ? '#fff3c4' : '#e0fbff');
        ctx.fillText(b.symbol, 0, 0);
        ctx.restore();
      });

      ctx.restore();

      // Longer-lingering floating currency dust (broad slow fade plateau + smooth edge fade)
      glyphs.forEach((g) => {
        g.y -= g.vy;
        g.x += g.vx;
        if (g.y < -0.06) {
          g.y = 1.06;
          g.x = Math.random();
        }
        if (g.x < -0.05) g.x = 1.05;
        if (g.x > 1.05) g.x = -0.05;

        const slowWave = 0.5 + 0.5 * Math.sin(t * 0.42 + g.phase);
        const lingerPulse = 0.38 + 0.62 * Math.pow(slowWave, 0.55);
        const edgeFade = Math.min(1, Math.min((g.y + 0.05) / 0.12, (1.05 - g.y) / 0.12));
        const alpha = (isLight ? 0.22 : 0.27) * lingerPulse * Math.max(0, edgeFade);

        ctx.font = `800 ${g.size}px ui-monospace, SFMono-Regular, Menlo, monospace`;
        ctx.fillStyle = g.gold
          ? isLight ? `rgba(217, 119, 6, ${alpha})` : `rgba(255, 196, 46, ${alpha})`
          : isLight ? `rgba(2, 132, 199, ${alpha})` : `rgba(56, 224, 255, ${alpha})`;
        ctx.fillText(g.char, g.x * w, g.y * h);
      });

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      aria-hidden="true"
    />
  );
};

// ============================================================================
// ALL 9 UNIQUE FINLY REAL INTERFACE SHOWCASE CARDS (ZERO DUPLICATES)
// ============================================================================

const FinlySpotlightPreview = ({ screenId }) => {
  const isLight = screenId === 'home-light';

  // 01 & 02: Home Dashboard (Dark & Daylight)
  if (screenId === 'home-dark' || screenId === 'home-light') {
    return (
      <div className={`w-full h-full p-3.5 flex flex-col justify-between text-[9px] ${isLight ? 'bg-[#EDF5F9] text-slate-900' : 'bg-[#031B26] text-white'}`}>
        <div className="flex items-center justify-between">
          <div>
            <div className="opacity-65 text-[8px]">Good evening,</div>
            <div className="font-extrabold text-xs">FINLY User</div>
          </div>
          <span className="w-6 h-6 rounded-full bg-amber-400 text-slate-950 font-black flex items-center justify-center text-[8px]">FN</span>
        </div>
        <div className={`rounded-2xl p-2.5 space-y-1.5 ${isLight ? 'bg-white shadow-sm' : 'bg-[#062C3D]'}`}>
          <div className="flex justify-between font-bold text-[8px]">
            <span className="text-amber-500">SPENDING</span>
            <span className="text-cyan-400">INCOME</span>
          </div>
          <div className="flex justify-between font-black text-xs">
            <span>₹8,100</span>
            <span>₹72,000</span>
          </div>
          <div className={`rounded-lg px-2 py-1 flex justify-between text-[8px] ${isLight ? 'bg-slate-100' : 'bg-[#03202E]'}`}>
            <span>Net Balance</span>
            <span className="text-amber-400 font-bold">₹63,900.00</span>
          </div>
        </div>
        <div className={`rounded-xl p-2.5 flex items-center justify-between ${isLight ? 'bg-white shadow-sm' : 'bg-[#062C3D]'}`}>
          <div>
            <div className="text-[7.5px] opacity-65">NET WORTH</div>
            <div className="font-black text-sm text-cyan-400">₹40,592.00</div>
          </div>
          <Landmark className="w-4 h-4 text-cyan-400" />
        </div>
        <div className={`rounded-xl p-2 text-[8px] flex items-center gap-1.5 ${isLight ? 'bg-white' : 'bg-[#052635]'}`}>
          <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span className="truncate">Bills &amp; Utilities 35% of spend</span>
        </div>
      </div>
    );
  }

  // 03: Transactions Ledger
  if (screenId === 'txns') {
    return (
      <div className="w-full h-full bg-[#031B26] text-white p-3.5 flex flex-col justify-between text-[8.5px]">
        <div className="flex items-center justify-between">
          <span className="font-extrabold text-xs">Transactions</span>
          <span className="text-[7.5px] px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 font-bold">Dec 2026</span>
        </div>
        <div className="grid grid-cols-3 gap-1 text-center">
          <div className="rounded-lg bg-[#062C3D] py-1.5">
            <div className="text-[7px] text-amber-400 font-bold">SPENT</div>
            <div className="font-black text-[9px]">₹8,100</div>
          </div>
          <div className="rounded-lg bg-[#062C3D] py-1.5">
            <div className="text-[7px] text-cyan-400 font-bold">EARNED</div>
            <div className="font-black text-[9px]">₹72,000</div>
          </div>
          <div className="rounded-lg bg-[#062C3D] py-1.5">
            <div className="text-[7px] text-emerald-400 font-bold">NET</div>
            <div className="font-black text-[9px]">₹63.9k</div>
          </div>
        </div>
        <div className="space-y-1.5">
          {[
            ['💆 Personal Care', 'UPI · 10 Dec', '-₹700', 'text-amber-400'],
            ['🍽️ Food & Dining', 'UPI · 09 Dec', '-₹600', 'text-amber-400'],
            ['❤️ Health Clinic', 'UPI · 08 Dec', '-₹2,500', 'text-amber-400'],
            ['💼 Monthly Salary', 'Bank · 02 Dec', '+₹72,000', 'text-cyan-400']
          ].map(([t, s, a, c]) => (
            <div key={t} className="rounded-xl bg-[#062C3D] px-2.5 py-1.5 flex items-center justify-between gap-1">
              <div className="min-w-0">
                <div className="font-bold truncate">{t}</div>
                <div className="text-[7px] text-slate-400">{s}</div>
              </div>
              <span className={`font-black shrink-0 ${c}`}>{a}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 04: 3-Second Quick Add
  if (screenId === 'add') {
    return (
      <div className="w-full h-full bg-[#031B26] text-white p-3.5 flex flex-col justify-between text-[8.5px]">
        <div className="font-extrabold text-xs">Quick Add</div>
        <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#062C3D] text-center font-bold text-[8px]">
          <span className="py-1 rounded-lg bg-amber-400 text-slate-950">Expense</span>
          <span className="py-1 text-slate-300">Income</span>
          <span className="py-1 text-slate-300">Transfer</span>
        </div>
        <div className="rounded-xl bg-[#062C3D] p-2.5 text-center border border-cyan-400/25">
          <div className="text-[7.5px] text-slate-400">AMOUNT</div>
          <div className="text-xl font-black text-cyan-300">₹600.00</div>
        </div>
        <div className="grid grid-cols-3 gap-1.5 text-center">
          {[
            ['🍽️', 'Food', true],
            ['🛒', 'Grocery', false],
            ['🚗', 'Travel', false],
            ['🧾', 'Bills', false],
            ['❤️', 'Health', false],
            ['🛍️', 'Shop', false]
          ].map(([ico, lbl, sel]) => (
            <div key={lbl} className={`rounded-lg py-1.5 border ${sel ? 'bg-cyan-400/20 border-cyan-400 text-cyan-200' : 'bg-[#062C3D] border-white/5 text-slate-300'}`}>
              <div className="text-[11px]">{ico}</div>
              <div className="text-[7px] font-bold">{lbl}</div>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-1 text-[7.5px]">
          <span className="px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300 font-bold">🍕 food</span>
          <span className="px-2 py-0.5 rounded-full bg-cyan-400/20 text-cyan-300 font-bold">⚡ UPI</span>
        </div>
      </div>
    );
  }

  // 05: Visual Analytics
  if (screenId === 'analytics') {
    return (
      <div className="w-full h-full bg-[#031B26] text-white p-3.5 flex flex-col justify-between text-[8.5px]">
        <div className="flex items-center justify-between">
          <span className="font-extrabold text-xs">Analytics</span>
          <span className="text-[7.5px] px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300 font-bold">MONTH</span>
        </div>
        <div className="rounded-xl bg-[#062C3D] p-2.5">
          <div className="text-[7.5px] text-slate-400 mb-2">Daily Cash Flow</div>
          <div className="flex items-end justify-between gap-1 h-16">
            {[36, 70, 28, 92, 54, 42, 68].map((h, i) => (
              <div key={i} style={{ height: `${h}%` }} className={`flex-1 rounded-t ${i === 3 ? 'bg-cyan-400' : 'bg-gradient-to-t from-amber-500 to-amber-300'}`} />
            ))}
          </div>
        </div>
        <div className="rounded-xl bg-[#062C3D] p-2.5 flex items-center gap-2.5">
          <svg viewBox="0 0 64 64" className="w-14 h-14 -rotate-90 shrink-0">
            <circle cx="32" cy="32" r="22" fill="none" stroke="#0B3B50" strokeWidth="7" />
            <circle cx="32" cy="32" r="22" fill="none" stroke="#38BDF8" strokeWidth="7" strokeDasharray="50 138" />
            <circle cx="32" cy="32" r="22" fill="none" stroke="#F43F5E" strokeWidth="7" strokeDasharray="42 138" strokeDashoffset="-50" />
            <circle cx="32" cy="32" r="22" fill="none" stroke="#FBBF24" strokeWidth="7" strokeDasharray="30 138" strokeDashoffset="-92" />
          </svg>
          <div className="space-y-1 text-[7.5px] min-w-0">
            <div className="font-bold text-cyan-300">Bills 36%</div>
            <div className="font-bold text-rose-400">Health 31%</div>
            <div className="font-bold text-amber-300">Food 18%</div>
          </div>
        </div>
      </div>
    );
  }

  // 06: Multi-Account Balances
  if (screenId === 'accounts') {
    return (
      <div className="w-full h-full bg-[#031B26] text-white p-3.5 flex flex-col justify-between text-[9px]">
        <div className="flex items-center justify-between">
          <span className="font-extrabold text-xs">Accounts</span>
          <span className="text-[8px] font-bold text-cyan-300">₹40,592</span>
        </div>
        <div className="space-y-2 my-auto">
          {[
            ['💵 Cash', '₹1,450.00', 'bg-emerald-600'],
            ['🏦 Bank', '₹12,400.00', 'bg-sky-600'],
            ['💳 Credit Card', '₹3,200.00', 'bg-orange-500'],
            ['⚡ UPI', '₹23,542.00', 'bg-violet-600']
          ].map(([n, b, bg]) => (
            <div key={n} className={`rounded-xl ${bg} px-3 py-2 flex items-center justify-between font-bold shadow`}>
              <span>{n}</span>
              <span>{b}</span>
            </div>
          ))}
        </div>
        <div className="text-[7.5px] text-center text-cyan-300/80 font-semibold">Zero Bank Logins Required</div>
      </div>
    );
  }

  // 07: Budget Manager
  if (screenId === 'budgets') {
    return (
      <div className="w-full h-full bg-[#031B26] text-white p-3.5 flex flex-col justify-between text-[8.5px]">
        <div className="flex items-center justify-between">
          <span className="font-extrabold text-xs">Budget Manager</span>
          <span className="text-[7.5px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold">ON TRACK</span>
        </div>
        <div className="rounded-xl bg-[#062C3D] p-2.5 space-y-1.5 border border-cyan-400/20">
          <div className="flex justify-between font-bold">
            <span>Monthly Limit</span>
            <span className="text-cyan-300">45% used</span>
          </div>
          <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
            <div className="w-[45%] h-full bg-gradient-to-r from-cyan-400 to-emerald-400" />
          </div>
          <div className="text-[7.5px] text-amber-300">Alert slider set at 80%</div>
        </div>
        <div className="space-y-1.5">
          {[
            ['🧾 Bills & Utilities', 72, 'bg-cyan-400'],
            ['❤️ Health', 62, 'bg-amber-400'],
            ['🍽️ Food & Dining', 30, 'bg-emerald-400']
          ].map(([n, pct, bar]) => (
            <div key={n} className="rounded-lg bg-[#062C3D] p-2 space-y-1">
              <div className="flex justify-between font-bold text-[8px]">
                <span>{n}</span>
                <span>{pct}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                <div style={{ width: `${pct}%` }} className={`h-full ${bar}`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 08: Custom Categories
  if (screenId === 'categories') {
    return (
      <div className="w-full h-full bg-[#031B26] text-white p-3.5 flex flex-col justify-between text-[8.5px]">
        <div className="flex items-center justify-between">
          <span className="font-extrabold text-xs">Categories</span>
          <span className="text-[7.5px] text-amber-300 font-bold">25+ Built-in</span>
        </div>
        <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#062C3D] text-center font-bold text-[8px]">
          <span className="py-1 rounded-lg bg-cyan-400 text-slate-950">Expense</span>
          <span className="py-1 text-slate-300">Income</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5 my-auto text-center">
          {FINLY_CATEGORY_TILES.slice(0, 9).map((c) => (
            <div key={c.name} className="rounded-xl bg-[#062C3D] p-2 border border-white/5">
              <div className="text-sm">{c.icon}</div>
              <div className="text-[6.8px] font-bold truncate mt-0.5 text-slate-200">{c.name.split(' ')[0]}</div>
            </div>
          ))}
        </div>
        <div className="py-1.5 rounded-xl bg-amber-400/20 border border-amber-400/40 text-amber-300 font-bold text-center text-[8px]">
          + Create Custom Category
        </div>
      </div>
    );
  }

  // 09: Export & Backup
  return (
    <div className="w-full h-full bg-[#031B26] text-white p-3.5 flex flex-col justify-between text-[8.5px]">
      <div className="font-extrabold text-xs">Export &amp; Backup</div>
      <div className="space-y-2 my-auto">
        <div className="rounded-xl bg-[#062C3D] p-2.5 border border-cyan-400/25 flex items-center justify-between">
          <div>
            <div className="font-extrabold text-cyan-300">Monthly PDF Report</div>
            <div className="text-[7px] text-slate-400">Clean print-ready summary</div>
          </div>
          <FileText className="w-4 h-4 text-cyan-400 shrink-0" />
        </div>
        <div className="rounded-xl bg-[#062C3D] p-2.5 border border-emerald-400/25 flex items-center justify-between">
          <div>
            <div className="font-extrabold text-emerald-300">CSV Ledger Sheet</div>
            <div className="text-[7px] text-slate-400">Excel &amp; Sheets ready</div>
          </div>
          <FileSpreadsheet className="w-4 h-4 text-emerald-400 shrink-0" />
        </div>
        <div className="rounded-xl bg-[#062C3D] p-2.5 border border-amber-400/30 flex items-center justify-between">
          <div>
            <div className="font-extrabold text-amber-300">Full JSON Vault Backup</div>
            <div className="text-[7px] text-slate-400">Local file or Google Drive</div>
          </div>
          <HardDrive className="w-4 h-4 text-amber-400 shrink-0" />
        </div>
      </div>
      <div className="text-[7.5px] font-mono text-center text-slate-400">100% Portable · Offline Owned</div>
    </div>
  );
};

// ============================================================================
// UPGRADED "CHAOS TO CLARITY" OPTICAL REVEAL LENS
// - Dense scattered receipts, UPI debits, sticky bills, SMS pings underneath
// - Visible glowing cyan-to-gold optical ring following hover & touch-drag
// ============================================================================

const FinlyChaosToClarity = ({ isDark }) => {
  const containerRef = useRef(null);
  const [fullReveal, setFullReveal] = useState(false);
  const [lens, setLens] = useState({ x: 54, y: 50, px: 0, py: 0, active: false });

  const updatePos = useCallback((clientX, clientY) => {
    const r = containerRef.current?.getBoundingClientRect();
    if (!r) return;
    const clampedX = Math.max(24, Math.min(r.width - 24, clientX - r.left));
    const clampedY = Math.max(24, Math.min(r.height - 24, clientY - r.top));
    setLens({
      x: (clampedX / Math.max(1, r.width)) * 100,
      y: (clampedY / Math.max(1, r.height)) * 100,
      px: clampedX,
      py: clampedY,
      active: true
    });
  }, []);

  const chaosItems = [
    { head: 'UPI DEBIT · ₹320', body: 'Roast Coffee · Ref #88412 · 09:12 AM', tag: 'SMS', rot: -3.2, border: 'border-rose-500/35' },
    { head: 'BILL OVERDUE · ₹2,900', body: 'Municipal Water & Power Notice', tag: 'URGENT', rot: 2.6, border: 'border-amber-500/40' },
    { head: 'PAPER RECEIPT · ₹600', body: 'Dinner Split (Wait—who paid?)', tag: 'CRUMPLED', rot: -2.1, border: 'border-orange-500/35' },
    { head: 'CARD SWIPE · ₹2,500', body: 'Pharmacy + Lab Test · HDFC ****4102', tag: 'ALERT', rot: 3.4, border: 'border-rose-500/35' },
    { head: 'CASH SPENT · ₹400', body: 'Morning veggies — forgot to note', tag: 'LOST?', rot: -4.0, border: 'border-amber-400/30' },
    { head: 'IRCTC · ₹1,000', body: 'Weekend Train Ticket · Debited', tag: 'MAIL', rot: 1.9, border: 'border-rose-400/30' },
    { head: 'SALON · ₹700', body: 'Paid via QR · No category assigned', tag: 'UPI', rot: -1.8, border: 'border-orange-400/30' },
    { head: 'BUDGET CHECK??', body: 'How much is even left this month?', tag: 'CHAOS', rot: 2.8, border: 'border-rose-500/40' }
  ];

  const lensRadius = lens.active ? 148 : 112;

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div className="space-y-2 max-w-2xl">
          <div className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-amber-400">
            CHAOS TO CLARITY · INTERACTIVE OPTICAL LENS
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08]">
            Sweep away scattered spends.
          </h2>
          <p className={`text-sm sm:text-base ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            Hover with your cursor or drag your finger across raw UPI pings and crumpled receipts to illuminate FINLY&apos;s calm organized dashboard underneath.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setFullReveal((v) => !v)}
          className="self-start sm:self-end px-5 py-3 rounded-xl text-xs font-extrabold bg-gradient-to-r from-cyan-400 to-amber-300 text-slate-950 shadow-lg shadow-cyan-500/20 hover:scale-[1.02] transition-transform"
        >
          {fullReveal ? 'Reset Optical Lens' : 'Reveal Full Clarity'}
        </button>
      </div>

      <div
        ref={containerRef}
        onMouseMove={(e) => !fullReveal && updatePos(e.clientX, e.clientY)}
        onMouseEnter={(e) => !fullReveal && updatePos(e.clientX, e.clientY)}
        onMouseLeave={() => setLens((l) => ({ ...l, active: false }))}
        onTouchStart={(e) => {
          if (!fullReveal && e.touches[0]) updatePos(e.touches[0].clientX, e.touches[0].clientY);
        }}
        onTouchMove={(e) => {
          if (!fullReveal && e.touches[0]) updatePos(e.touches[0].clientX, e.touches[0].clientY);
        }}
        className="relative rounded-[2.2rem] border border-cyan-400/30 overflow-hidden min-h-[380px] sm:min-h-[410px] select-none bg-[#040E17] shadow-2xl cursor-crosshair touch-pan-y"
      >
        {/* Bottom Layer: Dense Scattered Financial Chaos */}
        <div className="p-5 sm:p-9 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 opacity-95">
          {chaosItems.map((it) => (
            <div
              key={it.head}
              style={{ transform: `rotate(${it.rot}deg)` }}
              className={`rounded-2xl p-3.5 sm:p-4 bg-[#0B1926]/95 border ${it.border} text-white shadow-lg`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="text-[9px] font-mono font-black px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300">
                  {it.tag}
                </span>
                <span className="text-[9px] font-mono text-slate-500">UNSORTED</span>
              </div>
              <div className="text-xs font-extrabold text-amber-300 mt-2">{it.head}</div>
              <div className="text-[10.5px] text-slate-400 mt-1 leading-snug">{it.body}</div>
            </div>
          ))}
        </div>

        {/* Top Revealed Layer: Serene Organized FINLY Dashboard */}
        <div
          style={{
            clipPath: fullReveal
              ? 'circle(150% at 50% 50%)'
              : `circle(${lensRadius}px at ${lens.x}% ${lens.y}%)`,
            transition: fullReveal ? 'clip-path 560ms cubic-bezier(0.22, 1, 0.36, 1)' : 'none'
          }}
          className="absolute inset-0 bg-gradient-to-br from-[#062C3E] via-[#041D2A] to-[#021119] p-6 sm:p-10 flex flex-col justify-between text-white pointer-events-none"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <FinlyOriginalLogo size={38} />
              <div>
                <div className="text-[10px] font-mono text-cyan-300 uppercase tracking-widest">FINLY CLARITY LENS</div>
                <div className="text-lg sm:text-xl font-extrabold">December 2026 · Fully Organized</div>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-400/35">
              100% Local SQLite Vault
            </span>
          </div>

          <div className="grid sm:grid-cols-3 gap-4 my-4">
            <div className="rounded-2xl bg-[#07364B]/90 border border-cyan-400/30 p-4">
              <div className="text-[10px] font-mono text-amber-300">TOTAL SPENDING</div>
              <div className="text-2xl font-black mt-1">₹8,100.00</div>
              <div className="text-[11px] text-slate-300 mt-1">6 tagged expenses · 0 guesswork</div>
            </div>
            <div className="rounded-2xl bg-[#07364B]/90 border border-cyan-400/30 p-4">
              <div className="text-[10px] font-mono text-cyan-300">NET BALANCE</div>
              <div className="text-2xl font-black mt-1 text-amber-300">₹63,900.00</div>
              <div className="text-[11px] text-slate-300 mt-1">Net Worth: ₹40,592 across 4 wallets</div>
            </div>
            <div className="rounded-2xl bg-[#07364B]/90 border border-emerald-400/30 p-4">
              <div className="text-[10px] font-mono text-emerald-300">MONTHLY BUDGET</div>
              <div className="text-2xl font-black mt-1 text-emerald-300">45% Used</div>
              <div className="h-2 rounded-full bg-slate-800 mt-2 overflow-hidden">
                <div className="w-[45%] h-full bg-gradient-to-r from-cyan-400 to-emerald-400" />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-cyan-200/85">
            <span>Cash · Bank · Credit Card · UPI unified offline</span>
            <span className="text-amber-300">PDF · CSV · Full JSON Backup Ready</span>
          </div>
        </div>

        {/* Visible Glowing Cyan-to-Gold Optical Lens Ring */}
        {!fullReveal && (
          <div
            aria-hidden="true"
            style={{
              left: `${lens.x}%`,
              top: `${lens.y}%`,
              width: `${lensRadius * 2}px`,
              height: `${lensRadius * 2}px`,
              transform: 'translate(-50%, -50%)'
            }}
            className="pointer-events-none absolute rounded-full border-2 border-cyan-300/80 shadow-[0_0_32px_rgba(0,212,255,0.45),inset_0_0_24px_rgba(255,184,0,0.22)] transition-[width,height] duration-200"
          >
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-[#041D2A]/95 border border-cyan-400/60 text-[9px] font-mono font-bold text-cyan-200 whitespace-nowrap shadow">
              {lens.active ? 'CLARITY LENS' : 'HOVER / DRAG'}
            </span>
          </div>
        )}
      </div>
    </section>
  );
};

const FinlyDedicatedPage = ({ isDark, onNavigate }) => {
  const finlyApp = APPS_REGISTRY.find((a) => a.slug === 'finly') || APPS_REGISTRY[0];
  const phoneRef = useRef(null);
  const carouselRef = useRef(null);
  const slideRefs = useRef([]);
  const isProgrammaticScrollRef = useRef(false);

  const [currency, setCurrency] = useState('INR');
  const [phoneTheme, setPhoneTheme] = useState('dark');
  const [phoneTab, setPhoneTab] = useState('home'); // 'home' | 'txns' | 'add' | 'analytics' | 'accounts' | 'budgets' | 'categories' | 'export'
  const [txns, setTxns] = useState(FINLY_INITIAL_TXNS);
  const [searchQ, setSearchQ] = useState('');
  const [txnFilter, setTxnFilter] = useState('all');
  const [analyticsRange, setAnalyticsRange] = useState('MONTH');
  const [hoveredCat, setHoveredCat] = useState(null);
  const [budgetLimit, setBudgetLimit] = useState(18000);
  const [budgetAlertPct, setBudgetAlertPct] = useState(80);
  const [catTab, setCatTab] = useState('expense');
  const [customCategories, setCustomCategories] = useState([]);
  const [newCatName, setNewCatName] = useState('');

  const [addForm, setAddForm] = useState({
    type: 'expense',
    amount: '',
    category: 'Food & Dining',
    account: 'UPI',
    toAccount: 'Bank',
    note: '',
    tags: ['food']
  });

  const [simToast, setSimToast] = useState('FINLY Local SQLite Vault Ready · Tap any quick-log preset');
  const [spotlightIdx, setSpotlightIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  // Live Account Balances & Totals calculated from transactions
  const accountBalances = useMemo(() => {
    const map = {};
    FINLY_ACCOUNT_META.forEach((a) => {
      map[a.name] = a.base;
    });
    txns.forEach((t) => {
      if (t.id.startsWith('t-')) return; // initial seed already reflected in base
      if (t.type === 'expense') {
        map[t.account] = (map[t.account] ?? 0) - t.amount;
      } else if (t.type === 'income') {
        map[t.account] = (map[t.account] ?? 0) + t.amount;
      } else if (t.type === 'transfer') {
        map[t.account] = (map[t.account] ?? 0) - t.amount;
        if (t.toAccount) map[t.toAccount] = (map[t.toAccount] ?? 0) + t.amount;
      }
    });
    return map;
  }, [txns]);

  const totals = useMemo(() => {
    const spent = txns.filter((t) => t.type === 'expense').reduce((a, b) => a + b.amount, 0);
    const earned = txns.filter((t) => t.type === 'income').reduce((a, b) => a + b.amount, 0);
    const netWorth = Object.values(accountBalances).reduce((a, b) => a + b, 0);
    return { spent, earned, net: earned - spent, netWorth };
  }, [txns, accountBalances]);

  // Live Spending by Category Breakdown for Analytics Donut & Proactive Insights
  const categoryBreakdown = useMemo(() => {
    const byCat = {};
    txns
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        byCat[t.category] = (byCat[t.category] || 0) + t.amount;
      });
    const totalSpent = Math.max(1, Object.values(byCat).reduce((a, b) => a + b, 0));
    return Object.entries(byCat)
      .map(([name, amount]) => ({
        name,
        amount,
        pct: Math.round((amount / totalSpent) * 100),
        color: FINLY_CATEGORY_COLORS[name] || '#38BDF8'
      }))
      .sort((a, b) => b.amount - a.amount);
  }, [txns]);

  const donutSegments = useMemo(() => {
    const r = 46;
    const circ = 2 * Math.PI * r;
    let offset = 0;
    return categoryBreakdown.map((c) => {
      const len = (c.pct / 100) * circ;
      const seg = { ...c, len, offset: -offset, circ };
      offset += len;
      return seg;
    });
  }, [categoryBreakdown]);

  const quickLog = (type, amount, category, account, note, tags = [], toAccount = null) => {
    setTxns((prev) => [
      {
        id: `live-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        type,
        amount,
        category,
        account,
        toAccount,
        date: '13 Dec 2026',
        note,
        tags
      },
      ...prev
    ]);
    setSimToast(
      type === 'transfer'
        ? `Transferred ${formatFinlyMoney(amount, currency)} (${account} → ${toAccount})`
        : `Logged ${type === 'income' ? '+' : '-'}${formatFinlyMoney(amount, currency)} (${category} · ${account})`
    );
  };

  const handleSaveForm = (e) => {
    e.preventDefault();
    const val = parseFloat(addForm.amount);
    if (!val || val <= 0) return;
    if (addForm.type === 'transfer') {
      quickLog('transfer', val, 'Account Transfer', addForm.account, addForm.note || `${addForm.account} to ${addForm.toAccount}`, addForm.tags, addForm.toAccount);
    } else {
      quickLog(addForm.type, val, addForm.category, addForm.account, addForm.note || addForm.category, addForm.tags);
    }
    setAddForm((f) => ({ ...f, amount: '', note: '' }));
    setPhoneTab('txns');
  };

  const toggleFormTag = (tagId) => {
    setAddForm((prev) => ({
      ...prev,
      tags: prev.tags.includes(tagId) ? prev.tags.filter((t) => t !== tagId) : [...prev.tags, tagId]
    }));
  };

  const handleFinlyExport = (kind) => {
    let content = '';
    let filename = '';
    let mime = 'text/plain;charset=utf-8;';
    if (kind === 'csv') {
      const rows = [
        ['Date', 'Type', 'Category', 'Account', 'Amount (INR)', 'Note'],
        ...txns.map((t) => [t.date, t.type, t.category, t.account, t.amount, `"${t.note}"`])
      ];
      content = rows.map((r) => r.join(',')).join('\n');
      filename = 'finly-dec-2026-ledger.csv';
      mime = 'text/csv;charset=utf-8;';
    } else if (kind === 'json') {
      content = JSON.stringify({ app: 'FINLY', exportedAt: '2026-12-13', budgetLimit, accounts: accountBalances, transactions: txns }, null, 2);
      filename = 'finly-full-vault-backup.json';
      mime = 'application/json;charset=utf-8;';
    } else {
      content = [
        'FINLY MONTHLY SUMMARY REPORT — DEC 2026',
        `Total Spending: ${formatFinlyMoney(totals.spent, currency)}`,
        `Total Income: ${formatFinlyMoney(totals.earned, currency)}`,
        `Net Balance: ${formatFinlyMoney(totals.net, currency)}`,
        `Combined Net Worth: ${formatFinlyMoney(totals.netWorth, currency)}`,
        '---------------------------------------------',
        ...txns.map((t) => `${t.date} | ${t.type.toUpperCase()} | ${t.category} | ${formatFinlyMoney(t.amount, currency)} | ${t.note}`)
      ].join('\n');
      filename = 'finly-dec-2026-summary.txt';
    }
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    setSimToast(`Downloaded ${filename} locally (100% offline)`);
  };

  const scrollSpotlight = useCallback((idx) => {
    const wrapped = ((idx % FINLY_SPOTLIGHT_SCREENS.length) + FINLY_SPOTLIGHT_SCREENS.length) % FINLY_SPOTLIGHT_SCREENS.length;
    setSpotlightIdx(wrapped);
    const track = carouselRef.current;
    const slide = slideRefs.current[wrapped];
    if (track && slide) {
      isProgrammaticScrollRef.current = true;
      track.scrollTo({ left: Math.max(0, slide.offsetLeft - (track.clientWidth - slide.clientWidth) / 2), behavior: 'smooth' });
      window.setTimeout(() => {
        isProgrammaticScrollRef.current = false;
      }, 440);
    }
  }, []);

  const handleCarouselScroll = useCallback(() => {
    if (isProgrammaticScrollRef.current) return;
    const track = carouselRef.current;
    if (!track) return;
    const center = track.scrollLeft + track.clientWidth * 0.5;
    let closestIdx = 0;
    let closestDist = Infinity;
    slideRefs.current.forEach((slide, idx) => {
      if (!slide) return;
      const d = Math.abs(slide.offsetLeft + slide.clientWidth * 0.5 - center);
      if (d < closestDist) {
        closestDist = d;
        closestIdx = idx;
      }
    });
    setSpotlightIdx(closestIdx);
  }, []);

  const openSpotlightInPhone = (sc) => {
    setPhoneTab(sc.tab);
    if (sc.theme) setPhoneTheme(sc.theme);
    phoneRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const pageSurface = isDark
    ? 'bg-[#061522]/82 border-cyan-500/20 text-slate-100 backdrop-blur-xl'
    : 'bg-white/90 border-slate-200 text-slate-900 shadow-lg shadow-slate-900/5 backdrop-blur-xl';
  const pageMuted = isDark ? 'text-slate-300' : 'text-slate-600';
  const pDark = phoneTheme === 'dark';
  const pCard = pDark ? 'bg-[#062C3D] border border-cyan-500/15' : 'bg-white border border-slate-200/80 shadow-sm';
  const currentSpot = FINLY_SPOTLIGHT_SCREENS[spotlightIdx];
  const budgetPct = Math.min(100, Math.round((totals.spent / Math.max(1, budgetLimit)) * 100));
  const isMoreSection = ['accounts', 'budgets', 'categories', 'export'].includes(phoneTab);
  const topCat = categoryBreakdown[0];

  const rangeScale = analyticsRange === 'WEEK' ? 0.35 : analyticsRange === 'QUARTER' ? 2.4 : analyticsRange === 'YEAR' ? 8.5 : 1;
  const barSeries = [
    { lbl: 'M', h: 36 },
    { lbl: 'T', h: 68 },
    { lbl: 'W', h: 28 },
    { lbl: 'T', h: 92 },
    { lbl: 'F', h: 54 },
    { lbl: 'S', h: 42 },
    { lbl: 'S', h: 64 }
  ];

  return (
    <>
      {/* Continuous Hero-to-Footer Living Dual-Tone Cashflow Ribbons (Teal ₹ + Gold $) */}
      <FinlyCashflowRibbonsCanvas isDark={isDark} />

      <main className="relative z-10 pt-24 sm:pt-28 pb-16 overflow-x-clip">
        {/* 1. CLEAN FINLY HERO */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16 sm:pb-20 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => onNavigate('home')}
              className={`inline-flex items-center gap-2 text-xs font-bold px-3.5 py-2 rounded-xl border backdrop-blur-md transition-colors ${
                isDark ? 'bg-[#071524]/85 border-white/15 hover:border-cyan-400/50 text-slate-200' : 'bg-white/90 border-slate-200 text-slate-800'
              }`}
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Lakebird Studio
            </button>
            <span className="font-mono text-[10.5px] sm:text-[11px] font-bold uppercase tracking-widest text-cyan-400">
              01 · PRODUCT COLLECTION · FINLY
            </span>
          </div>

          <div className="max-w-3xl space-y-6">
            <div className="flex items-start sm:items-center gap-4 min-w-0">
              <FinlyOriginalLogo size={62} className="rounded-2xl shadow-xl shadow-cyan-950/50" />
              <div className="space-y-1.5 min-w-0">
                <div className="inline-flex flex-wrap items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase bg-cyan-500/15 text-cyan-300 border border-cyan-400/30 backdrop-blur-md max-w-full">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>LIVE ON GOOGLE PLAY · 100% AD-FREE · OFFLINE-FIRST</span>
                </div>
                <div className={`text-xs font-semibold ${pageMuted}`}>
                  FINLY: Daily Expense Manager by Lakebird Software
                </div>
              </div>
            </div>

            <h1 className="text-4xl sm:text-6xl font-black tracking-[-0.03em] leading-[1.05]">
              See your money{' '}
              <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-amber-300 bg-clip-text text-transparent">
                more clearly.
              </span>
            </h1>

            <p className={`text-sm sm:text-lg leading-relaxed ${pageMuted}`}>
              Log expenses in three seconds, track Cash, Bank, Credit Card, and UPI balances in one
              calm view, stay ahead with category budgets, and export PDF, CSV, or full JSON backups —
              completely offline with zero ads or tracking.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <GooglePlayBadge href={finlyApp.playStoreUrl} />
              <button
                onClick={() => onNavigate('privacy', 'finly')}
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold border backdrop-blur-md transition-colors ${
                  isDark ? 'border-white/15 bg-[#061522]/75 hover:bg-white/10 text-white' : 'border-slate-300 bg-white/90 hover:bg-slate-50 text-slate-900'
                }`}
              >
                <Shield className="w-4 h-4 text-cyan-400" /> FINLY Privacy Policy
              </button>
            </div>
          </div>
        </section>

        {/* 2. INTERACTIVE PLAYGROUND (PC: PHONE LEFT, SANDBOX RIGHT / MOBILE: SANDBOX TOP, CENTERED PHONE) */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Quick-Log Sandbox */}
            <div className="order-1 lg:order-2 lg:col-span-7 min-w-0">
              <div className={`rounded-3xl p-5 sm:p-7 border space-y-5 ${pageSurface}`}>
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                    <span className="text-xs font-extrabold uppercase tracking-wider">
                      Test FINLY Live — Quick-Log Sandbox
                    </span>
                  </div>
                  <span className="text-[10.5px] font-mono text-cyan-400 font-bold">
                    {txns.length} LOCAL ENTRIES
                  </span>
                </div>

                <p className={`text-xs sm:text-sm ${pageMuted}`}>
                  Tap any preset below to fire a real transaction straight into the interactive FINLY phone — watch Spending, Net Balance, Net Worth, Category Donut, and Account Wallets update in real time.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[
                    { lbl: `- ${formatFinlyMoney(320, currency)}`, sub: 'Coffee · UPI', fn: () => quickLog('expense', 320, 'Food & Dining', 'UPI', 'Specialty Coffee', ['food']), style: 'border-amber-400/35 bg-amber-500/10 text-amber-300 hover:bg-amber-500/15' },
                    { lbl: `- ${formatFinlyMoney(2450, currency)}`, sub: 'Groceries · Credit Card', fn: () => quickLog('expense', 2450, 'Groceries', 'Credit Card', 'Weekly Groceries', ['family']), style: 'border-orange-400/35 bg-orange-500/10 text-orange-300 hover:bg-orange-500/15' },
                    { lbl: `- ${formatFinlyMoney(1200, currency)}`, sub: 'Fuel · Cash', fn: () => quickLog('expense', 1200, 'Transport', 'Cash', 'Highway Fuel', ['vacation']), style: 'border-rose-400/35 bg-rose-500/10 text-rose-300 hover:bg-rose-500/15' },
                    { lbl: `+ ${formatFinlyMoney(25000, currency)}`, sub: 'Freelance · Bank', fn: () => quickLog('income', 25000, 'Freelance', 'Bank', 'Design Milestone', ['business']), style: 'border-emerald-400/35 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/15' }
                  ].map((b) => (
                    <button
                      key={b.sub}
                      type="button"
                      onClick={b.fn}
                      className={`rounded-2xl p-3.5 border text-left transition-all active:scale-[0.98] ${b.style}`}
                    >
                      <div className="text-sm font-black">{b.lbl}</div>
                      <div className="text-[11px] opacity-80 mt-0.5">{b.sub}</div>
                    </button>
                  ))}
                </div>

                {/* Quick Jump Shortcuts to Every Restored Screen */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {[
                    ['home', 'Home'],
                    ['txns', 'Txns'],
                    ['add', '+ Quick Add'],
                    ['analytics', 'Analytics'],
                    ['accounts', 'Accounts'],
                    ['budgets', 'Budgets'],
                    ['categories', 'Categories'],
                    ['export', 'Export']
                  ].map(([id, lbl]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setPhoneTab(id)}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-bold border transition-colors ${
                        phoneTab === id
                          ? 'bg-cyan-400 text-slate-950 border-cyan-400'
                          : isDark
                          ? 'bg-white/5 border-white/10 text-slate-300 hover:border-cyan-400/50'
                          : 'bg-slate-100 border-slate-200 text-slate-700'
                      }`}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>

                <div className={`rounded-xl px-3.5 py-2.5 text-[11px] font-mono flex items-center gap-2 border min-w-0 ${isDark ? 'bg-[#03101A] border-cyan-500/25 text-cyan-300' : 'bg-slate-100 border-slate-200 text-cyan-800'}`}>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                  <span className="truncate">{simToast}</span>
                </div>
              </div>
            </div>

            {/* FULL RESTORED INTERACTIVE FINLY PHONE */}
            <div ref={phoneRef} className="order-2 lg:order-1 lg:col-span-5 flex flex-col items-center min-w-0 w-full">
              <div className="w-full max-w-[336px] sm:max-w-[360px] mx-auto mb-3 flex items-center justify-between gap-2">
                <div className="inline-flex p-1 rounded-xl bg-[#061826] border border-cyan-500/25 text-[11px] font-bold">
                  {Object.entries(FINLY_CURRENCIES).map(([k, v]) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setCurrency(k)}
                      className={`px-2.5 py-1 rounded-lg transition-colors ${currency === k ? 'bg-cyan-400 text-slate-950 font-black' : 'text-slate-300'}`}
                    >
                      {v.symbol}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setPhoneTheme(pDark ? 'light' : 'dark')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#061826] border border-cyan-500/25 text-[11px] font-bold text-amber-300"
                >
                  {pDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                  Phone: {pDark ? 'Dark' : 'Light'}
                </button>
              </div>

              <div className="relative w-full max-w-[336px] sm:max-w-[360px] mx-auto">
                <div className="pointer-events-none absolute -inset-3 rounded-[3rem] bg-gradient-to-tr from-cyan-500/25 via-sky-500/10 to-amber-500/20 blur-2xl" />
                <div className="relative rounded-[2.6rem] p-2.5 border-[6px] border-slate-800 bg-[#031620] shadow-2xl overflow-hidden">
                  <div className={`px-4 pt-1 pb-2 flex items-center justify-between text-[10px] font-bold rounded-t-[2rem] ${pDark ? 'bg-[#042434] text-white' : 'bg-[#05354B] text-white'}`}>
                    <span>8:20</span>
                    <div className="w-16 h-3.5 rounded-full bg-black/75" />
                    <span>5G · 87%</span>
                  </div>

                  {/* Scrollable Phone Viewport */}
                  <div className={`finly-no-scrollbar h-[545px] overflow-y-auto px-3.5 pt-3 pb-24 rounded-b-[2rem] ${pDark ? 'bg-[#031924] text-white' : 'bg-[#EDF5F9] text-slate-900'}`}>
                    {/* Sub-Nav Bar when inside More Tools (Accounts / Budgets / Categories / Export) */}
                    {isMoreSection && (
                      <div className="grid grid-cols-4 gap-1 mb-3 p-1 rounded-xl bg-[#042434]/80 text-[9.5px] font-bold text-slate-300">
                        {[
                          ['accounts', 'Accounts'],
                          ['budgets', 'Budgets'],
                          ['categories', 'Categories'],
                          ['export', 'Export']
                        ].map(([id, lbl]) => (
                          <button
                            key={id}
                            type="button"
                            onClick={() => setPhoneTab(id)}
                            className={`py-1.5 rounded-lg transition-colors ${phoneTab === id ? 'bg-cyan-400 text-slate-950 font-black' : ''}`}
                          >
                            {lbl}
                          </button>
                        ))}
                      </div>
                    )}

                    {/* TAB 1: HOME DASHBOARD */}
                    {phoneTab === 'home' && (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-[10px] opacity-70">Good evening,</div>
                            <div className="text-base font-extrabold">FINLY Vault</div>
                          </div>
                          <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-400 text-[10px] font-bold">Dec 2026</span>
                        </div>

                        <div className={`rounded-2xl p-3.5 space-y-2.5 ${pCard}`}>
                          <div className="flex justify-between text-[10px] font-bold">
                            <span className="text-amber-500">SPENDING</span>
                            <span className="text-cyan-400">INCOME</span>
                          </div>
                          <div className="flex justify-between text-base font-black">
                            <span>{formatFinlyMoney(totals.spent, currency)}</span>
                            <span>{formatFinlyMoney(totals.earned, currency)}</span>
                          </div>
                          <div className={`rounded-xl px-3 py-2 flex justify-between text-xs ${pDark ? 'bg-[#031F2C]' : 'bg-slate-100'}`}>
                            <span>Net Balance</span>
                            <span className="text-amber-400 font-extrabold">{formatFinlyMoney(totals.net, currency)}</span>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => setPhoneTab('accounts')}
                          className={`w-full text-left rounded-2xl p-3.5 flex items-center justify-between ${pCard}`}
                        >
                          <div>
                            <div className="text-[10px] opacity-70">NET WORTH (4 ACCOUNTS)</div>
                            <div className="text-lg font-black text-cyan-400">{formatFinlyMoney(totals.netWorth, currency)}</div>
                          </div>
                          <Landmark className="w-6 h-6 text-cyan-400" />
                        </button>

                        {/* Proactive Spending Insights Card */}
                        <div className={`rounded-2xl p-3 space-y-1.5 ${pDark ? 'bg-amber-500/10 border border-amber-400/25' : 'bg-amber-50 border border-amber-200'}`}>
                          <div className="flex items-center gap-1.5 text-[10.5px] font-extrabold text-amber-400">
                            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                            <span>PROACTIVE SPENDING INSIGHT</span>
                          </div>
                          <div className="text-[11px] leading-snug opacity-90">
                            {topCat
                              ? `${topCat.name} leads at ${topCat.pct}% (${formatFinlyMoney(topCat.amount, currency)}). Monthly budget is at ${budgetPct}%.`
                              : 'All categories are well within your monthly budget.'}
                          </div>
                        </div>

                        {/* Recent Transactions Preview */}
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-xs font-bold">
                            <span>Recent Transactions</span>
                            <button type="button" onClick={() => setPhoneTab('txns')} className="text-[10.5px] text-cyan-400">
                              See all →
                            </button>
                          </div>
                          {txns.slice(0, 3).map((t) => (
                            <div key={t.id} className={`rounded-xl p-2.5 flex items-center justify-between gap-2 ${pCard}`}>
                              <div className="flex items-center gap-2 min-w-0">
                                <span className="w-7 h-7 rounded-lg bg-cyan-500/15 flex items-center justify-center text-sm shrink-0">
                                  {getFinlyCategoryIcon(t.category)}
                                </span>
                                <div className="min-w-0">
                                  <div className="text-xs font-bold truncate">{t.category}</div>
                                  <div className="text-[9.5px] opacity-65 truncate">{t.account} · {t.note}</div>
                                </div>
                              </div>
                              <span className={`text-xs font-black shrink-0 ${t.type === 'income' ? 'text-cyan-400' : t.type === 'transfer' ? 'text-violet-400' : 'text-amber-400'}`}>
                                {t.type === 'income' ? '+' : t.type === 'transfer' ? '⇄ ' : '-'}{formatFinlyMoney(t.amount, currency)}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* TAB 2: TRANSACTIONS LEDGER */}
                    {phoneTab === 'txns' && (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="text-base font-extrabold">Transactions</div>
                          <span className="text-[10px] font-bold text-cyan-400">Dec 2026</span>
                        </div>

                        {/* Monthly Spent / Earned / Balance Strip */}
                        <div className="grid grid-cols-3 gap-1.5 text-center">
                          <div className={`rounded-xl py-2 px-1 ${pCard}`}>
                            <div className="text-[9px] font-bold text-amber-400">SPENT</div>
                            <div className="text-[11px] font-black truncate">{formatFinlyMoney(totals.spent, currency)}</div>
                          </div>
                          <div className={`rounded-xl py-2 px-1 ${pCard}`}>
                            <div className="text-[9px] font-bold text-cyan-400">EARNED</div>
                            <div className="text-[11px] font-black truncate">{formatFinlyMoney(totals.earned, currency)}</div>
                          </div>
                          <div className={`rounded-xl py-2 px-1 ${pCard}`}>
                            <div className="text-[9px] font-bold text-emerald-400">BALANCE</div>
                            <div className="text-[11px] font-black truncate">{formatFinlyMoney(totals.net, currency)}</div>
                          </div>
                        </div>

                        <div className={`flex items-center gap-2 rounded-xl px-3 py-2 ${pCard}`}>
                          <Search className="w-3.5 h-3.5 opacity-60 shrink-0" />
                          <input
                            type="text"
                            value={searchQ}
                            onChange={(e) => setSearchQ(e.target.value)}
                            placeholder="Search name, note, or amount..."
                            className="bg-transparent text-xs outline-none w-full"
                          />
                        </div>

                        <div className="flex gap-1.5 text-[10px] font-bold">
                          {['all', 'expense', 'income', 'transfer'].map((f) => (
                            <button
                              key={f}
                              type="button"
                              onClick={() => setTxnFilter(f)}
                              className={`px-2.5 py-1 rounded-full capitalize ${txnFilter === f ? 'bg-cyan-400 text-slate-950' : pCard}`}
                            >
                              {f}
                            </button>
                          ))}
                        </div>

                        <div className="space-y-2">
                          {txns
                            .filter((t) => (txnFilter === 'all' || t.type === txnFilter))
                            .filter((t) => !searchQ || t.category.toLowerCase().includes(searchQ.toLowerCase()) || t.note.toLowerCase().includes(searchQ.toLowerCase()) || String(t.amount).includes(searchQ))
                            .map((t) => (
                              <div key={t.id} className={`rounded-xl p-2.5 flex items-center justify-between gap-2 ${pCard}`}>
                                <div className="flex items-center gap-2 min-w-0">
                                  <span className="w-8 h-8 rounded-xl bg-cyan-500/15 flex items-center justify-center text-sm shrink-0">
                                    {t.type === 'transfer' ? '⇄' : getFinlyCategoryIcon(t.category)}
                                  </span>
                                  <div className="min-w-0">
                                    <div className="text-xs font-bold truncate">{t.category}</div>
                                    <div className="text-[9.5px] opacity-65 truncate">
                                      {t.date} · {t.account}{t.toAccount ? ` → ${t.toAccount}` : ''} · {t.note}
                                    </div>
                                    {t.tags && t.tags.length > 0 && (
                                      <div className="flex flex-wrap gap-1 mt-1">
                                        {t.tags.map((tg) => (
                                          <span key={tg} className="text-[8.5px] px-1.5 py-0.5 rounded bg-cyan-500/15 text-cyan-300 font-semibold">
                                            #{tg}
                                          </span>
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                </div>
                                <div className={`text-xs font-black shrink-0 ${t.type === 'income' ? 'text-cyan-400' : t.type === 'transfer' ? 'text-violet-400' : 'text-amber-400'}`}>
                                  {t.type === 'income' ? '+' : t.type === 'transfer' ? '⇄ ' : '-'}{formatFinlyMoney(t.amount, currency)}
                                </div>
                              </div>
                            ))}
                        </div>
                      </div>
                    )}

                    {/* TAB 3: 3-SECOND QUICK ADD (+ FAB) */}
                    {phoneTab === 'add' && (
                      <form onSubmit={handleSaveForm} className="space-y-3">
                        <div className="text-base font-extrabold">3-Second Quick Add</div>

                        {/* Expense / Income / Transfer 3-Way Switcher */}
                        <div className={`grid grid-cols-3 gap-1 p-1 rounded-xl text-[11px] font-bold ${pCard}`}>
                          {['expense', 'income', 'transfer'].map((tp) => (
                            <button
                              key={tp}
                              type="button"
                              onClick={() =>
                                setAddForm((f) => ({
                                  ...f,
                                  type: tp,
                                  category: tp === 'income' ? 'Salary' : tp === 'transfer' ? 'Account Transfer' : 'Food & Dining'
                                }))
                              }
                              className={`py-1.5 rounded-lg capitalize transition-colors ${
                                addForm.type === tp
                                  ? tp === 'income'
                                    ? 'bg-cyan-400 text-slate-950 font-black'
                                    : tp === 'transfer'
                                    ? 'bg-violet-400 text-slate-950 font-black'
                                    : 'bg-amber-400 text-slate-950 font-black'
                                  : 'opacity-70'
                              }`}
                            >
                              {tp}
                            </button>
                          ))}
                        </div>

                        {/* Amount Field */}
                        <div className={`rounded-xl px-3 py-2 flex items-center gap-2 ${pCard}`}>
                          <span className="text-base font-black text-cyan-400">{FINLY_CURRENCIES[currency].symbol}</span>
                          <input
                            type="number"
                            value={addForm.amount}
                            onChange={(e) => setAddForm({ ...addForm, amount: e.target.value })}
                            placeholder="0.00 (INR base)"
                            className="bg-transparent text-base font-black outline-none w-full"
                          />
                        </div>

                        {/* Account Picker */}
                        <div className="space-y-1.5">
                          <div className="text-[10px] font-bold uppercase tracking-wider opacity-70">
                            {addForm.type === 'transfer' ? 'From Account' : 'Account'}
                          </div>
                          <div className="grid grid-cols-4 gap-1.5 text-[9.5px] font-bold">
                            {FINLY_ACCOUNT_META.map((acc) => (
                              <button
                                key={acc.name}
                                type="button"
                                onClick={() => setAddForm({ ...addForm, account: acc.name })}
                                className={`py-1.5 rounded-lg border transition-colors ${
                                  addForm.account === acc.name
                                    ? 'bg-cyan-400 text-slate-950 border-cyan-400 font-black'
                                    : `${pCard} opacity-80`
                                }`}
                              >
                                {acc.name.split(' ')[0]}
                              </button>
                            ))}
                          </div>
                          {addForm.type === 'transfer' && (
                            <>
                              <div className="text-[10px] font-bold uppercase tracking-wider opacity-70 pt-1">To Account</div>
                              <div className="grid grid-cols-4 gap-1.5 text-[9.5px] font-bold">
                                {FINLY_ACCOUNT_META.map((acc) => (
                                  <button
                                    key={acc.name}
                                    type="button"
                                    onClick={() => setAddForm({ ...addForm, toAccount: acc.name })}
                                    className={`py-1.5 rounded-lg border transition-colors ${
                                      addForm.toAccount === acc.name
                                        ? 'bg-violet-400 text-slate-950 border-violet-400 font-black'
                                        : `${pCard} opacity-80`
                                    }`}
                                  >
                                    {acc.name.split(' ')[0]}
                                  </button>
                                ))}
                              </div>
                            </>
                          )}
                        </div>

                        {/* Category Tiles Grid */}
                        {addForm.type !== 'transfer' && (
                          <div className="space-y-1.5">
                            <div className="text-[10px] font-bold uppercase tracking-wider opacity-70">Category</div>
                            <div className="grid grid-cols-4 gap-1.5 text-center">
                              {(addForm.type === 'income' ? FINLY_INCOME_TILES : [...FINLY_CATEGORY_TILES.slice(0, 8), ...customCategories]).map((cat) => (
                                <button
                                  key={cat.name}
                                  type="button"
                                  onClick={() => setAddForm({ ...addForm, category: cat.name })}
                                  className={`rounded-xl py-1.5 px-1 border transition-colors ${
                                    addForm.category === cat.name
                                      ? 'bg-cyan-400/20 border-cyan-400 text-cyan-300'
                                      : `${pCard} opacity-85`
                                  }`}
                                >
                                  <div className="text-sm">{cat.icon}</div>
                                  <div className="text-[8.5px] font-bold truncate mt-0.5">{cat.name.split(' ')[0]}</div>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Emoji Tag Chips */}
                        <div className="space-y-1.5">
                          <div className="text-[10px] font-bold uppercase tracking-wider opacity-70">Tags</div>
                          <div className="flex flex-wrap gap-1.5">
                            {FINLY_TAG_CHIPS.map((tg) => {
                              const active = addForm.tags.includes(tg.id);
                              return (
                                <button
                                  key={tg.id}
                                  type="button"
                                  onClick={() => toggleFormTag(tg.id)}
                                  className={`px-2 py-1 rounded-full text-[9.5px] font-bold border ${
                                    active ? 'bg-amber-400/20 border-amber-400 text-amber-300' : `${pCard} opacity-75`
                                  }`}
                                >
                                  {tg.label}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <input
                          type="text"
                          value={addForm.note}
                          onChange={(e) => setAddForm({ ...addForm, note: e.target.value })}
                          placeholder="Add optional note..."
                          className={`w-full rounded-xl px-3 py-2 text-xs outline-none ${pCard}`}
                        />

                        <button
                          type="submit"
                          className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-amber-300 text-slate-950 font-black text-xs shadow-lg"
                        >
                          Save {addForm.type === 'transfer' ? 'Transfer' : 'Transaction'}
                        </button>
                      </form>
                    )}

                    {/* TAB 4: VISUAL ANALYTICS (DAILY BARS + INTERACTIVE DONUT) */}
                    {phoneTab === 'analytics' && (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-base font-extrabold">Analytics</span>
                          <span className="text-[10px] font-bold text-amber-400">LIVE DATA</span>
                        </div>

                        <div className={`grid grid-cols-4 p-1 rounded-full text-[9.5px] font-bold ${pCard}`}>
                          {['WEEK', 'MONTH', 'QUARTER', 'YEAR'].map((r) => (
                            <button
                              key={r}
                              type="button"
                              onClick={() => setAnalyticsRange(r)}
                              className={`py-1 rounded-full ${analyticsRange === r ? 'bg-cyan-400 text-slate-950 font-black' : 'opacity-70'}`}
                            >
                              {r}
                            </button>
                          ))}
                        </div>

                        {/* Daily Cash Flow Bar Chart */}
                        <div className={`rounded-2xl p-3.5 space-y-2.5 ${pCard}`}>
                          <div className="flex items-center justify-between text-[10.5px] font-bold">
                            <span>Cash Flow Bars</span>
                            <span className="text-cyan-400">{formatFinlyMoney(totals.spent * rangeScale, currency)}</span>
                          </div>
                          <div className="flex items-end justify-between gap-1.5 h-24 pt-2">
                            {barSeries.map((b, i) => (
                              <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                                <div
                                  style={{ height: `${b.h}%` }}
                                  className={`w-full rounded-t-md transition-all duration-300 ${
                                    i === 3 ? 'bg-gradient-to-t from-cyan-500 to-cyan-300' : 'bg-gradient-to-t from-amber-500 to-amber-300'
                                  }`}
                                />
                                <span className="text-[8.5px] opacity-60 font-bold">{b.lbl}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Interactive Spending by Category Donut */}
                        <div className={`rounded-2xl p-3.5 space-y-3 ${pCard}`}>
                          <div className="text-[10.5px] font-bold">Spending by Category</div>
                          <div className="relative w-32 h-32 mx-auto flex items-center justify-center">
                            <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
                              <circle cx="60" cy="60" r="46" fill="none" stroke={pDark ? '#0A3B52' : '#E2E8F0'} strokeWidth="11" />
                              {donutSegments.map((seg) => (
                                <circle
                                  key={seg.name}
                                  cx="60"
                                  cy="60"
                                  r="46"
                                  fill="none"
                                  stroke={seg.color}
                                  strokeWidth={hoveredCat?.name === seg.name ? '14' : '11'}
                                  strokeDasharray={`${seg.len} ${seg.circ}`}
                                  strokeDashoffset={seg.offset}
                                  onMouseEnter={() => setHoveredCat(seg)}
                                  onMouseLeave={() => setHoveredCat(null)}
                                  onClick={() => setHoveredCat(seg)}
                                  className="cursor-pointer transition-all"
                                />
                              ))}
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-2">
                              <span className="text-[8.5px] font-bold opacity-70 truncate max-w-[78px]">
                                {hoveredCat ? hoveredCat.name : 'TOTAL'}
                              </span>
                              <span className="text-xs font-black">
                                {formatFinlyMoney(hoveredCat ? hoveredCat.amount : totals.spent, currency)}
                              </span>
                            </div>
                          </div>
                          <div className="space-y-1">
                            {categoryBreakdown.slice(0, 5).map((cat) => (
                              <button
                                key={cat.name}
                                type="button"
                                onMouseEnter={() => setHoveredCat(cat)}
                                onMouseLeave={() => setHoveredCat(null)}
                                onClick={() => setHoveredCat(cat)}
                                className="w-full flex items-center justify-between text-[10px] py-0.5"
                              >
                                <span className="flex items-center gap-1.5 font-semibold truncate">
                                  <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ background: cat.color }} />
                                  {cat.name}
                                </span>
                                <span className="font-bold shrink-0">
                                  {cat.pct}% · {formatFinlyMoney(cat.amount, currency)}
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* TAB 5A: ACCOUNTS */}
                    {phoneTab === 'accounts' && (
                      <div className="space-y-3">
                        <div className={`rounded-2xl p-3.5 ${pCard}`}>
                          <div className="text-[10px] opacity-70">COMBINED NET WORTH</div>
                          <div className="text-xl font-black text-cyan-400">{formatFinlyMoney(totals.netWorth, currency)}</div>
                        </div>
                        <div className="space-y-2">
                          {FINLY_ACCOUNT_META.map((acc) => (
                            <div
                              key={acc.name}
                              className={`rounded-2xl p-3.5 bg-gradient-to-r ${acc.bg} text-white flex items-center justify-between shadow`}
                            >
                              <div className="flex items-center gap-2.5">
                                <span className="text-lg">{acc.icon}</span>
                                <div>
                                  <div className="text-xs font-extrabold">{acc.name}</div>
                                  <div className="text-[9.5px] text-white/80">Local Offline Wallet</div>
                                </div>
                              </div>
                              <div className="text-sm font-black">{formatFinlyMoney(accountBalances[acc.name] || 0, currency)}</div>
                            </div>
                          ))}
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setAddForm((f) => ({ ...f, type: 'transfer' }));
                            setPhoneTab('add');
                          }}
                          className="w-full py-2.5 rounded-xl bg-cyan-400/20 border border-cyan-400/40 text-cyan-300 font-extrabold text-xs flex items-center justify-center gap-1.5"
                        >
                          <ArrowLeftRight className="w-3.5 h-3.5" /> Transfer Between Accounts
                        </button>
                      </div>
                    )}

                    {/* TAB 5B: BUDGET MANAGER */}
                    {phoneTab === 'budgets' && (
                      <div className="space-y-3">
                        <div className={`rounded-2xl p-3.5 space-y-2.5 ${pCard}`}>
                          <div className="flex justify-between text-xs font-bold">
                            <span>Monthly Cap ({budgetPct}%)</span>
                            <span className="text-cyan-400">{formatFinlyMoney(budgetLimit, currency)}</span>
                          </div>
                          <div className="h-2 rounded-full bg-slate-700/35 overflow-hidden">
                            <div
                              style={{ width: `${budgetPct}%` }}
                              className={`h-full rounded-full transition-all ${
                                budgetPct >= 100 ? 'bg-rose-500' : budgetPct >= budgetAlertPct ? 'bg-amber-400' : 'bg-cyan-400'
                              }`}
                            />
                          </div>
                          <input
                            type="range"
                            min="5000"
                            max="60000"
                            step="1000"
                            value={budgetLimit}
                            onChange={(e) => setBudgetLimit(Number(e.target.value))}
                            className="w-full accent-cyan-400"
                          />
                          <div className="flex justify-between text-[10px] opacity-80">
                            <span>Warning alert at {budgetAlertPct}%</span>
                            <span>Spent: {formatFinlyMoney(totals.spent, currency)}</span>
                          </div>
                          <input
                            type="range"
                            min="50"
                            max="95"
                            step="5"
                            value={budgetAlertPct}
                            onChange={(e) => setBudgetAlertPct(Number(e.target.value))}
                            className="w-full accent-amber-400"
                          />
                        </div>

                        <div className="space-y-2">
                          <div className="text-xs font-bold">Category Limits</div>
                          {[
                            { name: 'Bills & Utilities', cap: 4000 },
                            { name: 'Health', cap: 4000 },
                            { name: 'Food & Dining', cap: 3000 },
                            { name: 'Travel', cap: 2500 }
                          ].map((cb) => {
                            const used = txns.filter((t) => t.type === 'expense' && t.category === cb.name).reduce((a, b) => a + b.amount, 0);
                            const p = Math.min(100, Math.round((used / cb.cap) * 100));
                            return (
                              <div key={cb.name} className={`rounded-xl p-2.5 space-y-1.5 ${pCard}`}>
                                <div className="flex justify-between text-[10.5px] font-bold">
                                  <span>{getFinlyCategoryIcon(cb.name)} {cb.name}</span>
                                  <span>{formatFinlyMoney(used, currency)} / {formatFinlyMoney(cb.cap, currency)}</span>
                                </div>
                                <div className="h-1.5 rounded-full bg-slate-700/35 overflow-hidden">
                                  <div style={{ width: `${p}%` }} className={`h-full rounded-full ${p >= budgetAlertPct ? 'bg-amber-400' : 'bg-cyan-400'}`} />
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* TAB 5C: CATEGORIES */}
                    {phoneTab === 'categories' && (
                      <div className="space-y-3">
                        <div className={`grid grid-cols-2 p-1 rounded-xl text-xs font-bold ${pCard}`}>
                          <button type="button" onClick={() => setCatTab('expense')} className={`py-1.5 rounded-lg ${catTab === 'expense' ? 'bg-amber-400 text-slate-950 font-black' : 'opacity-70'}`}>
                            Expense
                          </button>
                          <button type="button" onClick={() => setCatTab('income')} className={`py-1.5 rounded-lg ${catTab === 'income' ? 'bg-cyan-400 text-slate-950 font-black' : 'opacity-70'}`}>
                            Income
                          </button>
                        </div>

                        <div className="grid grid-cols-3 gap-2 text-center">
                          {(catTab === 'expense' ? [...FINLY_CATEGORY_TILES, ...customCategories] : FINLY_INCOME_TILES).map((cat) => (
                            <div key={cat.name} className={`rounded-xl p-2.5 ${pCard}`}>
                              <div className="text-lg">{cat.icon}</div>
                              <div className="text-[9.5px] font-bold truncate mt-1">{cat.name}</div>
                            </div>
                          ))}
                        </div>

                        <div className="flex gap-1.5">
                          <input
                            type="text"
                            value={newCatName}
                            onChange={(e) => setNewCatName(e.target.value)}
                            placeholder="New custom category..."
                            className={`flex-1 min-w-0 rounded-xl px-3 py-2 text-xs outline-none ${pCard}`}
                          />
                          <button
                            type="button"
                            onClick={() => {
                              if (!newCatName.trim()) return;
                              setCustomCategories((p) => [...p, { name: newCatName.trim(), icon: '⭐' }]);
                              setSimToast(`Added custom category "${newCatName.trim()}"`);
                              setNewCatName('');
                            }}
                            className="px-3 py-2 rounded-xl bg-amber-400 text-slate-950 font-black text-xs shrink-0"
                          >
                            + Add
                          </button>
                        </div>
                      </div>
                    )}

                    {/* TAB 5D: EXPORT & BACKUP */}
                    {phoneTab === 'export' && (
                      <div className="space-y-2.5">
                        <div className="text-sm font-extrabold">Export &amp; Offline Backup</div>
                        <button
                          type="button"
                          onClick={() => handleFinlyExport('pdf')}
                          className={`w-full text-left rounded-2xl p-3.5 flex items-center justify-between gap-2 hover:border-cyan-400 transition-colors ${pCard}`}
                        >
                          <div>
                            <div className="text-xs font-extrabold text-cyan-400">Monthly Summary Report</div>
                            <div className="text-[10px] opacity-70">Formatted Dec 2026 financial statement</div>
                          </div>
                          <Download className="w-4 h-4 text-cyan-400 shrink-0" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleFinlyExport('csv')}
                          className={`w-full text-left rounded-2xl p-3.5 flex items-center justify-between gap-2 hover:border-emerald-400 transition-colors ${pCard}`}
                        >
                          <div>
                            <div className="text-xs font-extrabold text-emerald-400">Export CSV Ledger</div>
                            <div className="text-[10px] opacity-70">{txns.length} transactions ready for Excel/Sheets</div>
                          </div>
                          <FileSpreadsheet className="w-4 h-4 text-emerald-400 shrink-0" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleFinlyExport('json')}
                          className={`w-full text-left rounded-2xl p-3.5 flex items-center justify-between gap-2 hover:border-amber-400 transition-colors ${pCard}`}
                        >
                          <div>
                            <div className="text-xs font-extrabold text-amber-400">Full JSON Vault Backup</div>
                            <div className="text-[10px] opacity-70">Portable offline or optional Google Drive copy</div>
                          </div>
                          <HardDrive className="w-4 h-4 text-amber-400 shrink-0" />
                        </button>
                      </div>
                    )}
                  </div>

                  {/* AUTHENTIC 5-SLOT ICON BOTTOM NAV WITH RAISED CENTER '+' FAB */}
                  <div className="absolute bottom-3 left-3 right-3 rounded-2xl bg-[#071F2C]/95 border border-cyan-400/25 px-2 py-1.5 grid grid-cols-5 items-center text-[9px] font-bold text-slate-300 shadow-xl">
                    <button
                      type="button"
                      onClick={() => setPhoneTab('home')}
                      className={`flex flex-col items-center gap-0.5 py-1 rounded-xl ${phoneTab === 'home' ? 'text-cyan-300' : 'opacity-70'}`}
                    >
                      <Home className="w-4 h-4" />
                      <span>Home</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPhoneTab('txns')}
                      className={`flex flex-col items-center gap-0.5 py-1 rounded-xl ${phoneTab === 'txns' ? 'text-cyan-300' : 'opacity-70'}`}
                    >
                      <Receipt className="w-4 h-4" />
                      <span>Txns</span>
                    </button>
                    <div className="flex justify-center">
                      <button
                        type="button"
                        onClick={() => setPhoneTab('add')}
                        aria-label="Quick Add Transaction"
                        className="-mt-5 w-11 h-11 rounded-2xl bg-gradient-to-br from-cyan-400 via-sky-400 to-amber-300 text-slate-950 shadow-lg shadow-cyan-500/40 flex items-center justify-center hover:scale-105 transition-transform"
                      >
                        <Plus className="w-5 h-5 stroke-[3]" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPhoneTab('analytics')}
                      className={`flex flex-col items-center gap-0.5 py-1 rounded-xl ${phoneTab === 'analytics' ? 'text-cyan-300' : 'opacity-70'}`}
                    >
                      <PieChart className="w-4 h-4" />
                      <span>Stats</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPhoneTab(isMoreSection ? 'accounts' : 'accounts')}
                      className={`flex flex-col items-center gap-0.5 py-1 rounded-xl ${isMoreSection ? 'text-amber-300' : 'opacity-70'}`}
                    >
                      <Grid className="w-4 h-4" />
                      <span>More</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. SMOOTH 9-SCREEN INTERFACE SHOWCASE (ALL 9 CARDS UNIQUE + LIVE SIMULATOR JUMP) */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="space-y-2">
              <div className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-cyan-400">
                REAL INTERFACE SHOWCASE · 09 SCREENS
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">Every screen, built for calm.</h2>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => scrollSpotlight(spotlightIdx - 1)} className={`p-3 rounded-xl border ${pageSurface}`}>
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button type="button" onClick={() => scrollSpotlight(spotlightIdx + 1)} className={`p-3 rounded-xl border ${pageSurface}`}>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className={`rounded-[2.2rem] p-6 sm:p-10 border overflow-hidden ${pageSurface}`}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-4 min-w-0">
                <span className="inline-block font-mono text-[10.5px] font-bold px-3 py-1 rounded-full bg-cyan-500/15 text-cyan-400 border border-cyan-400/30">
                  {currentSpot.badge}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold">{currentSpot.title}</h3>
                <p className={`text-sm leading-relaxed ${pageMuted}`}>{currentSpot.desc}</p>
                <button
                  type="button"
                  onClick={() => openSpotlightInPhone(currentSpot)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:text-amber-300"
                >
                  Open in live simulator <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {FINLY_SPOTLIGHT_SCREENS.map((sc, idx) => (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => scrollSpotlight(idx)}
                      className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border ${
                        spotlightIdx === idx ? 'bg-cyan-400 text-slate-950 border-cyan-400' : isDark ? 'bg-white/5 border-white/10 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-700'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </button>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7 min-w-0">
                <div
                  ref={carouselRef}
                  onScroll={handleCarouselScroll}
                  className="finly-no-scrollbar flex items-center gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth py-3 px-4"
                >
                  {FINLY_SPOTLIGHT_SCREENS.map((sc, idx) => (
                    <button
                      key={sc.id}
                      type="button"
                      ref={(el) => { slideRefs.current[idx] = el; }}
                      onClick={() => scrollSpotlight(idx)}
                      className={`snap-center shrink-0 rounded-[2rem] p-1.5 border transition-all duration-300 ${
                        spotlightIdx === idx ? 'w-[232px] h-[360px] border-cyan-400 scale-100 opacity-100 shadow-xl shadow-cyan-500/20' : 'w-[208px] h-[330px] border-white/15 opacity-60'
                      }`}
                    >
                      <div className="w-full h-full rounded-[1.6rem] overflow-hidden">
                        <FinlySpotlightPreview screenId={sc.id} />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. UPGRADED CHAOS TO CLARITY OPTICAL LENS */}
        <FinlyChaosToClarity isDark={isDark} />

        {/* 5. FAQ & NEXT APP HANDOFF */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-10">
          <div className="space-y-3">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-center mb-6">Frequently Asked Questions</h2>
            {FINLY_FAQS.map((f, idx) => (
              <div key={f.q} className={`rounded-2xl border overflow-hidden ${pageSurface}`}>
                <button type="button" onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)} className="w-full p-5 flex items-center justify-between text-left text-sm font-bold gap-4">
                  <span>{f.q}</span>
                  <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${openFaq === idx ? 'rotate-180 text-cyan-400' : ''}`} />
                </button>
                {openFaq === idx && <div className={`px-5 pb-5 text-xs sm:text-sm leading-relaxed ${pageMuted}`}>{f.a}</div>}
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onNavigate('app', 'gps-camera')}
            className={`w-full text-left rounded-3xl p-7 border flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-sky-400/60 transition-colors ${pageSurface}`}
          >
            <div className="flex items-center gap-4">
              <GpsCameraOriginalLogo size={48} />
              <div>
                <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-sky-400">NEXT IN THE COLLECTION · 02</div>
                <div className="text-xl font-extrabold">GPS Camera</div>
                <div className={`text-xs ${pageMuted}`}>Location photography, 1080p live GPS videos &amp; A4 PDF site reports.</div>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-400">Explore GPS Camera <ArrowRight className="w-4 h-4" /></span>
          </button>
        </section>
      </main>
    </>
  );
};

// ============================================================================
// 11C. DEDICATED FILTRA FLAGSHIP PAGE (/apps/filtra/)
// - Same Unified Lakebird Header & Footer (No Living Lakebird / No 3D Ribbon)
// - 1. Hero: Pure Filtra Bell Pendulum Text-Wipe (Thread emerges from behind header,
//      connects directly to center of the round hook of bare FiltraOriginalLogo,
//      Left-Purple incoming noise <-> Right-Amber Filtra intelligence, zero bg flash)
// - 2. Full-Width Horizontal Intro Card (Left headings, Right exact para + buttons)
// - 3. Interactive Playground (PC: Phone left, Chaos Simulator right / Mobile:
//      Simulator top, centered Phone below — zero horizontal overflow)
// - 4. Anatomy of Quiet & 10-Layer Rules Engine X-Ray (Purple scan -> Amber lock)
// - 5. Crafted for Speed, Clarity, Control — 6 Custom Animated Icons
// - 6. 100% On-Device Privacy Board — 3 Animated Privacy Badges + 1 Req / 5 Opt
// - 7. Free Forever vs One-Time Pro, FAQ Accordion & Collection Handoff (FINLY)
// ============================================================================

const FILTRA_PENDULUM_PAIRS = [
  { id: 'spam', short: '01 Spam', left: 'NOISE & SPAM?', right: 'FILTERED.', meta: 'Layer 08 · On-Device Spam Firewall' },
  { id: 'otp', short: '02 OTP', left: 'BANK OTPs?', right: 'AUTO-COPIED.', meta: 'Layer 01 · Instant Clipboard Copy' },
  { id: 'vip', short: '03 VIP', left: 'VIP CONTACTS?', right: 'PRIORITIZED.', meta: 'Layer 02 · Bypasses Focus Mode' },
  { id: 'loans', short: '04 Loans', left: 'LOAN OFFERS?', right: 'QUARANTINED.', meta: 'Filter Box · Held Safely Never Lost' },
  { id: 'unknown', short: '05 Unknown', left: 'UNKNOWN PINGS?', right: 'HELD SAFELY.', meta: 'Zero Shade Clutter · Review Anytime' }
];

const FILTRA_INITIAL_NOTIFS = [
  { id: 'fn-1', app: 'Messages', title: 'JK-AXISMR-P', body: 'Unlock lifetime free Axis Bank MY ZONE Visa Credit Card. Apply now.', time: '10:58 am', heldDuration: 'Held 24h 19m', category: 'Spam', subType: 'Promo', status: 'held', reason: 'Spam detector' },
  { id: 'fn-2', app: 'Axis Mobile', title: 'Bring home more this festive season', body: 'Get an Instant Personal Loan of Rs. 4,17,000 starting today.', time: '10:55 am', heldDuration: 'Held 52h 25m', category: 'Spam', subType: 'Promo', status: 'held', reason: 'Spam detector' },
  { id: 'fn-3', app: 'Messages', title: 'AD-AXISMR-P', body: 'Clock is ticking! Pre-approved 24x7 Loan Offer waiting for you.', time: '10:49 am', heldDuration: 'Held 78h 39m', category: 'Spam', subType: 'Unknown', status: 'held', reason: 'Spam detector' },
  { id: 'fn-4', app: 'Phone', title: 'Mom (VIP)', body: 'New voice message — Call me when you reach home!', time: '09:54 am', category: 'Priority', status: 'priority', reason: 'VIP Contact bypass' },
  { id: 'fn-5', app: 'Kotak811', title: 'Prepaid plan reminder', body: 'Your Airtel Prepaid recharge plan expires tonight.', time: '09:50 am', category: 'Banking', status: 'allowed', reason: 'No rule matched — allowed' }
];

const FILTRA_ROAST_QUIPS = [
  "I stopped Messages 4 times today. It's borderline restraining order territory.",
  'Axis Bank really thinks you need a 4th credit card. I politely disagreed.',
  'Your phone tried to buzz 19 times. I told it to sit down and be quiet.',
  'Instagram hit its daily cap. Go touch grass, your Focus Score thanks you.'
];

const FILTRA_ANALYTICS_DATA = {
  TODAY: {
    total: 48,
    categories: [
      { name: 'OTHER', pct: 39.6, count: 19, color: '#6366F1' },
      { name: 'SOCIAL', pct: 22.9, count: 11, color: '#F59E0B' },
      { name: 'SYSTEM', pct: 18.8, count: 9, color: '#38BDF8' },
      { name: 'BANKING', pct: 10.4, count: 5, color: '#A855F7' },
      { name: 'WORK', pct: 8.3, count: 4, color: '#F97316' }
    ]
  },
  WEEK: {
    total: 363,
    categories: [
      { name: 'OTHER', pct: 48.2, count: 175, color: '#6366F1' },
      { name: 'SOCIAL', pct: 19.3, count: 70, color: '#F59E0B' },
      { name: 'SYSTEM', pct: 17.6, count: 64, color: '#38BDF8' },
      { name: 'BANKING', pct: 8.5, count: 31, color: '#A855F7' },
      { name: 'WORK', pct: 6.4, count: 23, color: '#F97316' }
    ]
  },
  MONTH: {
    total: 1482,
    categories: [
      { name: 'OTHER', pct: 44.2, count: 655, color: '#6366F1' },
      { name: 'SOCIAL', pct: 22.1, count: 328, color: '#F59E0B' },
      { name: 'SYSTEM', pct: 16.8, count: 249, color: '#38BDF8' },
      { name: 'BANKING', pct: 9.7, count: 144, color: '#A855F7' },
      { name: 'WORK', pct: 7.2, count: 106, color: '#F97316' }
    ]
  }
};

const FILTRA_TEN_LAYERS = [
  { num: 1, name: 'OTP Detection', desc: 'Auto-copies verification codes & elevates to Priority' },
  { num: 2, name: 'VIP Contacts', desc: 'Always delivered instantly regardless of Focus Mode' },
  { num: 3, name: 'Priority Apps', desc: 'Whitelisted apps bypass all restrictive filters' },
  { num: 4, name: 'Focus Mode', desc: 'Silently holds non-essential apps during Work/Study/Drive' },
  { num: 5, name: 'Keyword Rules', desc: 'Block or prioritize based on custom phrase matches' },
  { num: 6, name: 'App Rules', desc: 'Per-app Block, Allow, or Snooze actions' },
  { num: 7, name: 'Time Rules', desc: 'Schedule-based filtering for quiet hours & weekends' },
  { num: 8, name: 'Spam Detection', desc: 'On-device heuristics catch promos, loans & junk' },
  { num: 9, name: 'Daily Limits', desc: 'Per-app notification caps route overflow to Filter Box' },
  { num: 10, name: 'Default Pass-Through', desc: 'No rule matched — delivered cleanly to your shade' }
];

const FILTRA_XRAY_SCENARIOS = [
  { id: 'otp', label: 'HDFC Bank OTP (739412)', body: '739412 is your OTP for Rs. 2,450 at Swiggy. Valid for 5 mins.', matchLayer: 1, verdict: 'MATCHED LAYER 01 → Code 739412 auto-copied & marked Priority.' },
  { id: 'vip', label: 'Missed Call from Mom', body: 'Mom: Call me back when you reach home!', matchLayer: 2, verdict: 'MATCHED LAYER 02 → VIP Contact bypasses active Focus Mode.' },
  { id: 'spam', label: 'Axis Bank Loan Promo', body: 'Pre-approved Personal Loan of Rs. 4,17,000! Apply now.', matchLayer: 8, verdict: 'MATCHED LAYER 08 → Caught by Spam Firewall & held in Filter Box.' },
  { id: 'limit', label: 'Instagram (#16 of 15/day)', body: 'alex_dev liked your story.', matchLayer: 9, verdict: 'MATCHED LAYER 09 → Daily cap exceeded. Held silently until midnight.' },
  { id: 'default', label: 'Calendar Reminder', body: 'Design sync in 10 minutes.', matchLayer: 10, verdict: 'MATCHED LAYER 10 → Clean notification passed straight through.' }
];

const FILTRA_FAQS = [
  { q: 'How does Filtra filter notifications?', a: 'Filtra runs a 10-layer Rules Engine in strict priority order: 1. OTP Detection → 2. VIP Contacts → 3. Priority Apps → 4. Focus Mode → 5. Keyword Rules → 6. App Rules → 7. Time Rules → 8. Spam Detection → 9. Daily Limits → 10. Default pass-through.' },
  { q: 'What is Stealth Mode?', a: 'Stealth Mode silences Filtra alerts, disguises lock-screen previews, and blurs sensitive notification contents inside Filtra until you tap to reveal.' },
  { q: 'What is the Filter Box?', a: 'The Filter Box is a safe local vault for caught spam and capped pings. Instead of deleting notifications blindly, Filtra holds them so you can Allow, Snooze, or Block anytime.' },
  { q: 'Does Filtra send my notifications to any cloud server?', a: 'Never. Filtra is 100% on-device with local SQLite storage, zero login, zero ads, and zero tracking SDKs.' },
  { q: 'Is Filtra a subscription?', a: 'No. Core filtering, OTP auto-copy, VIP bypass, and Filter Box are Free Forever. Filtra Pro is an optional one-time lifetime unlock via Google Play.' }
];

// ============================================================================
// FILTRA HERO PENDULUM TEXT-WIPE STAGE
// - Pivot sits at top-center (y = 0) behind the translucent Glass Command Dock
// - Razor-thin dual-glow thread (Left Purple / Right Amber) connects directly
//   to the exact center of the round top hook of bare FiltraOriginalLogo
// - Text-only wipe along exact angled string line (zero background color shifts)
// - Seamless peak-reversal swapping so Problem i always wipes into Solution i
// ============================================================================

const FiltraPendulumHero = ({ isDark, onNavigate }) => {
  const stageRef = useRef(null);
  const textBoxRef = useRef(null);
  const leftTextRef = useRef(null);
  const rightTextRef = useRef(null);
  const lineGlowLeftRef = useRef(null);
  const lineGlowRightRef = useRef(null);
  const lineCoreRef = useRef(null);
  const bobWrapRef = useRef(null);
  const pillContainerRef = useRef(null);
  const pillRefs = useRef([]);

  const [leftIdx, setLeftIdx] = useState(0);
  const [rightIdx, setRightIdx] = useState(0);
  const [activePillIdx, setActivePillIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [manualSwitching, setManualSwitching] = useState(false);
  const [pillSlider, setPillSlider] = useState({ x: 0, y: 0, w: 0, h: 0, ready: false });

  const stateRef = useRef({
    phase: Math.PI * 0.5, // starts at far-right peak (+maxAngle): 100% Left-Purple visible
    paused: false,
    dragging: false,
    manualAngle: 0,
    prevSin: 1,
    pairIdx: 0,
    leftIdx: 0,
    rightIdx: 0,
    pivotY: 8,
    maxAngle: 0.62
  });

  useEffect(() => {
    stateRef.current.paused = paused;
  }, [paused]);

  // Measure active capsule pill so the sliding gradient highlight glides smoothly between buttons
  const syncPillSlider = useCallback((idx) => {
    const btn = pillRefs.current[idx];
    if (!btn) return;
    setPillSlider({
      x: btn.offsetLeft,
      y: btn.offsetTop,
      w: btn.offsetWidth,
      h: btn.offsetHeight,
      ready: true
    });
  }, []);

  useEffect(() => {
    syncPillSlider(activePillIdx);
    const onResize = () => syncPillSlider(activePillIdx);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [activePillIdx, syncPillSlider]);

  // Smooth manual switch without teleporting the swinging bell
  const jumpToPair = useCallback((idx) => {
    if (idx === stateRef.current.pairIdx) return;
    setActivePillIdx(idx);
    setManualSwitching(true);
    window.setTimeout(() => {
      stateRef.current.pairIdx = idx;
      stateRef.current.leftIdx = idx;
      stateRef.current.rightIdx = idx;
      setLeftIdx(idx);
      setRightIdx(idx);
      setManualSwitching(false);
    }, 150);
  }, []);

  useEffect(() => {
    let rafId = 0;
    let lastTs = performance.now();

    const updateFrame = (now) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      const stage = stageRef.current;
      const textBox = textBoxRef.current;
      if (!stage || !textBox) {
        rafId = requestAnimationFrame(updateFrame);
        return;
      }

      const st = stateRef.current;
      const stageRect = stage.getBoundingClientRect();
      const textRect = textBox.getBoundingClientRect();
      const sw = Math.max(320, stageRect.width);
      const sh = Math.max(420, stageRect.height);
      const isMobile = sw < 640;

      const relTopY = textRect.top - stageRect.top;
      const relBotY = textRect.bottom - stageRect.top;
      const relLeftX = textRect.left - stageRect.left;
      const tWidth = Math.max(1, textRect.width);

      // Mobile keeps exact working geometry; PC anchors pivot higher behind the header
      // so the thread glides behind the header and wipes 100% of the headline edge-to-edge
      const pivotX = sw * 0.5;
      const pivotY = isMobile ? 8 : -Math.round(sh * 0.56);
      const armLen = isMobile
        ? Math.min(sh * 0.72, 385)
        : Math.round(sh * 0.78 - pivotY);

      let maxAngle;
      if (isMobile) {
        maxAngle = 0.54;
      } else {
        const dTop = Math.max(180, relTopY - pivotY);
        const neededAngle = Math.atan((tWidth * 0.5 + 42) / dTop);
        maxAngle = Math.min(0.86, Math.max(0.62, neededAngle));
      }

      st.pivotY = pivotY;
      st.maxAngle = maxAngle;

      let theta;
      if (st.dragging) {
        theta = st.manualAngle;
      } else {
        if (!st.paused) {
          // ~4.6 seconds per full round-trip sweep (calm, unhurried harmonic rhythm)
          st.phase += dt * 1.36;
          const curSin = Math.sin(st.phase);

          // Detect far-left peak (turning from -1 back toward +1): Left-Purple text is 100% hidden -> advance Left to next pair
          if (st.prevSin <= -0.992 && curSin > st.prevSin) {
            const nextPair = (st.pairIdx + 1) % FILTRA_PENDULUM_PAIRS.length;
            st.pairIdx = nextPair;
            st.leftIdx = nextPair;
            setLeftIdx(nextPair);
            setActivePillIdx(nextPair);
          }
          // Detect far-right peak (turning from +1 back toward -1): Right-Amber text is 100% hidden -> sync Right to current pair
          if (st.prevSin >= 0.992 && curSin < st.prevSin) {
            st.rightIdx = st.pairIdx;
            setRightIdx(st.pairIdx);
            setActivePillIdx(st.pairIdx);
          }
          st.prevSin = curSin;
        }
        theta = Math.sin(st.phase) * maxAngle;
      }

      // Hook connection point (exact center of the round top eyelet of FiltraOriginalLogo)
      const hookX = pivotX + Math.sin(theta) * armLen;
      const hookY = pivotY + Math.cos(theta) * armLen;

      // Update visible dual-luminous wiper thread lines
      if (lineGlowLeftRef.current) {
        lineGlowLeftRef.current.setAttribute('x1', String(pivotX - 1.5));
        lineGlowLeftRef.current.setAttribute('y1', String(pivotY));
        lineGlowLeftRef.current.setAttribute('x2', String(hookX - 1.5));
        lineGlowLeftRef.current.setAttribute('y2', String(hookY));
      }
      if (lineGlowRightRef.current) {
        lineGlowRightRef.current.setAttribute('x1', String(pivotX + 1.5));
        lineGlowRightRef.current.setAttribute('y1', String(pivotY));
        lineGlowRightRef.current.setAttribute('x2', String(hookX + 1.5));
        lineGlowRightRef.current.setAttribute('y2', String(hookY));
      }
      if (lineCoreRef.current) {
        lineCoreRef.current.setAttribute('x1', String(pivotX));
        lineCoreRef.current.setAttribute('y1', String(pivotY));
        lineCoreRef.current.setAttribute('x2', String(hookX));
        lineCoreRef.current.setAttribute('y2', String(hookY));
      }

      // Position bare FiltraOriginalLogo hanging from exact center of its round hook (50%, 22% of logo SVG)
      if (bobWrapRef.current) {
        const deg = (-theta * 180) / Math.PI;
        bobWrapRef.current.style.transform = `translate3d(${hookX}px, ${hookY}px, 0) rotate(${deg}deg)`;
      }

      // Compute exact angled wiper intersection across the Typography container (strictly clamped 0..100%)
      const tanTheta = Math.tan(theta);
      const xAtTop = pivotX + (relTopY - pivotY) * tanTheta;
      const xAtBot = pivotX + (relBotY - pivotY) * tanTheta;
      const pTop = Math.max(0, Math.min(100, ((xAtTop - relLeftX) / tWidth) * 100));
      const pBot = Math.max(0, Math.min(100, ((xAtBot - relLeftX) / tWidth) * 100));

      if (leftTextRef.current) {
        leftTextRef.current.style.clipPath = `polygon(0% 0%, ${pTop}% 0%, ${pBot}% 100%, 0% 100%)`;
      }
      if (rightTextRef.current) {
        rightTextRef.current.style.clipPath = `polygon(${pTop}% 0%, 100% 0%, 100% 100%, ${pBot}% 100%)`;
      }

      rafId = requestAnimationFrame(updateFrame);
    };

    rafId = requestAnimationFrame(updateFrame);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleDragStart = (clientX, clientY) => {
    const stage = stageRef.current;
    if (!stage) return;
    stateRef.current.dragging = true;
    const r = stage.getBoundingClientRect();
    const dx = clientX - (r.left + r.width * 0.5);
    const dy = Math.max(40, clientY - (r.top + stateRef.current.pivotY));
    const limit = stateRef.current.maxAngle + 0.06;
    stateRef.current.manualAngle = Math.max(-limit, Math.min(limit, Math.atan2(dx, dy)));
  };

  const handleDragMove = (clientX, clientY) => {
    if (!stateRef.current.dragging) return;
    const stage = stageRef.current;
    if (!stage) return;
    const r = stage.getBoundingClientRect();
    const dx = clientX - (r.left + r.width * 0.5);
    const dy = Math.max(40, clientY - (r.top + stateRef.current.pivotY));
    const limit = stateRef.current.maxAngle + 0.06;
    stateRef.current.manualAngle = Math.max(-limit, Math.min(limit, Math.atan2(dx, dy)));
  };

  const handleDragEnd = () => {
    if (!stateRef.current.dragging) return;
    const ratio = Math.max(-1, Math.min(1, stateRef.current.manualAngle / Math.max(0.3, stateRef.current.maxAngle)));
    stateRef.current.phase = Math.asin(ratio);
    stateRef.current.prevSin = ratio;
    stateRef.current.dragging = false;
  };

  const leftPair = FILTRA_PENDULUM_PAIRS[leftIdx];
  const rightPair = FILTRA_PENDULUM_PAIRS[rightIdx];
  const activePair = FILTRA_PENDULUM_PAIRS[activePillIdx];
  const logoSize = 96;

  return (
    <section
      ref={stageRef}
      onMouseMove={(e) => handleDragMove(e.clientX, e.clientY)}
      onMouseUp={handleDragEnd}
      onMouseLeave={handleDragEnd}
      onTouchMove={(e) => {
        if (stateRef.current.dragging && e.touches[0]) {
          handleDragMove(e.touches[0].clientX, e.touches[0].clientY);
        }
      }}
      onTouchEnd={handleDragEnd}
      className="relative -mt-24 sm:-mt-28 pt-24 sm:pt-28 min-h-[590px] sm:min-h-[670px] flex flex-col justify-between overflow-x-clip select-none"
    >
      {/* Static Left-Purple & Right-Amber Subtle Atmospheric Mist (Zero Flashing) */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: isDark
            ? 'radial-gradient(circle at 16% 42%, rgba(124,107,255,0.16), transparent 46%), radial-gradient(circle at 84% 46%, rgba(245,158,11,0.14), transparent 46%)'
            : 'radial-gradient(circle at 16% 42%, rgba(99,102,241,0.13), transparent 46%), radial-gradient(circle at 84% 46%, rgba(245,158,11,0.11), transparent 46%)'
        }}
      />

      {/* Full-Stage SVG Wiper Thread Emerging Directly Behind the Floating Glass Header (z-20 < header z-50) */}
      <svg
        className="pointer-events-none absolute inset-0 w-full h-full z-20"
        aria-hidden="true"
      >
        {/* Left Purple Edge Glow */}
        <line
          ref={lineGlowLeftRef}
          x1="50%"
          y1="8"
          x2="50%"
          y2="360"
          stroke="#818CF8"
          strokeOpacity={isDark ? '0.65' : '0.55'}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Right Amber-Orange Edge Glow */}
        <line
          ref={lineGlowRightRef}
          x1="50%"
          y1="8"
          x2="50%"
          y2="360"
          stroke="#F59E0B"
          strokeOpacity={isDark ? '0.68' : '0.55'}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Razor-Sharp Luminous White Filament Core */}
        <line
          ref={lineCoreRef}
          x1="50%"
          y1="8"
          x2="50%"
          y2="360"
          stroke={isDark ? '#F8FAFC' : '#1E1B4B'}
          strokeOpacity={isDark ? '0.92' : '0.85'}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>

      {/* Bare Transparent Filtra Split Bell-Brain Hanging Exactly From Center of Top Round Hook */}
      <div
        ref={bobWrapRef}
        onMouseDown={(e) => handleDragStart(e.clientX, e.clientY)}
        onTouchStart={(e) => e.touches[0] && handleDragStart(e.touches[0].clientX, e.touches[0].clientY)}
        title="Drag to swing Filtra Bell"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          zIndex: 30,
          transformOrigin: '0px 0px',
          willChange: 'transform'
        }}
        className="cursor-grab active:cursor-grabbing"
      >
        {/* Luminous Tiny Clasp Ring Centered Inside the Round Bell Hook */}
        <span
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_12px_rgba(251,191,36,0.9)] border border-indigo-400"
          style={{ left: 0, top: 0 }}
        />
        {/* Offset logo so SVG hook center (50%, 22%) lands directly on (0, 0) */}
        <div
          style={{
            transform: `translate(-50%, -22%)`
          }}
          className="drop-shadow-[0_18px_36px_rgba(0,0,0,0.55)]"
        >
          <FiltraOriginalLogo size={logoSize} />
        </div>
      </div>

      {/* Top Navigation Row (Sits Cleanly Below Header) */}
      <div className="relative z-10 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-4 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className={`inline-flex items-center gap-2 text-xs font-bold px-3.5 py-2 rounded-xl border transition-colors ${
            isDark
              ? 'bg-[#090E1C]/85 border-white/15 hover:border-indigo-400/60 text-slate-200'
              : 'bg-white/90 border-slate-200 hover:border-indigo-500 text-slate-800'
          }`}
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Lakebird Studio
        </button>

        <span className="font-mono text-[10.5px] sm:text-[11px] font-bold uppercase tracking-widest bg-gradient-to-r from-indigo-400 to-amber-400 bg-clip-text text-transparent">
          03 · PRODUCT COLLECTION · FILTRA
        </span>
      </div>

      {/* Center Bold Pendulum Typography Wipe Zone */}
      <div className="relative z-10 max-w-6xl w-full mx-auto px-4 sm:px-6 my-auto py-10 sm:py-14 flex flex-col items-center justify-center">
        <div
          ref={textBoxRef}
          className={`relative w-full max-w-5xl min-h-[155px] sm:min-h-[210px] flex items-center justify-center text-center transition-opacity duration-200 ${
            manualSwitching ? 'opacity-0' : 'opacity-100'
          }`}
        >
          {/* LEFT-OF-THREAD LAYER — BELL PURPLE (Incoming Notification / Noise) */}
          <div
            ref={leftTextRef}
            className="absolute inset-0 flex flex-col items-center justify-center px-2"
            style={{ willChange: 'clip-path' }}
          >
            <span className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-[0.26em] text-indigo-400 mb-3">
              INCOMING ALERT · PURPLE BELL
            </span>
            <h1 className="text-4xl sm:text-7xl lg:text-[5.5rem] font-black tracking-[-0.04em] leading-[0.98] uppercase bg-gradient-to-r from-white via-indigo-200 to-indigo-400 bg-clip-text text-transparent">
              {leftPair.left}
            </h1>
          </div>

          {/* RIGHT-OF-THREAD LAYER — BRAIN AMBER-ORANGE (Filtra Intelligence / Action) */}
          <div
            ref={rightTextRef}
            className="absolute inset-0 flex flex-col items-center justify-center px-2"
            style={{ willChange: 'clip-path' }}
          >
            <span className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-[0.26em] text-amber-400 mb-3">
              FILTRA INTELLIGENCE · AMBER BRAIN
            </span>
            <div
              aria-hidden="true"
              className="text-4xl sm:text-7xl lg:text-[5.5rem] font-black tracking-[-0.04em] leading-[0.98] uppercase bg-gradient-to-r from-amber-200 via-amber-400 to-orange-500 bg-clip-text text-transparent"
            >
              {rightPair.right}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Scenario Selector Pills + Subtle Meta Bar */}
      <div className="relative z-30 max-w-6xl w-full mx-auto px-4 sm:px-6 pb-8 space-y-3">
        <div className="text-center font-mono text-[11px] font-bold tracking-wider uppercase text-slate-400 transition-opacity duration-300">
          <span className="text-indigo-400">{activePair.left}</span>{' '}
          <span className="mx-1.5 opacity-50">→</span>{' '}
          <span className="text-amber-400">{activePair.right}</span>{' '}
          <span className="hidden sm:inline opacity-65">· {activePair.meta}</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {/* Smooth Gliding Capsule Track for the 5 Scenario Buttons */}
          <div
            ref={pillContainerRef}
            className={`relative inline-flex flex-wrap items-center justify-center gap-1 p-1.5 rounded-full border backdrop-blur-md ${
              isDark
                ? 'bg-[#090F1E]/85 border-white/15 shadow-lg shadow-black/30'
                : 'bg-white/90 border-slate-200 shadow-sm'
            }`}
          >
            {/* Sliding Luminous Gradient Indicator */}
            <span
              aria-hidden="true"
              style={{
                transform: `translate3d(${pillSlider.x}px, ${pillSlider.y}px, 0)`,
                width: `${pillSlider.w}px`,
                height: `${pillSlider.h}px`,
                opacity: pillSlider.ready ? 1 : 0,
                transition:
                  'transform 540ms cubic-bezier(0.22, 1, 0.36, 1), width 540ms cubic-bezier(0.22, 1, 0.36, 1), height 540ms cubic-bezier(0.22, 1, 0.36, 1), opacity 250ms ease'
              }}
              className="pointer-events-none absolute top-0 left-0 rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-amber-500 shadow-lg shadow-indigo-500/25"
            />

            {FILTRA_PENDULUM_PAIRS.map((p, idx) => (
              <button
                key={p.id}
                ref={(el) => {
                  pillRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => jumpToPair(idx)}
                className={`relative z-10 px-3.5 py-1.5 rounded-full text-[11px] font-mono font-bold transition-colors duration-300 ${
                  activePillIdx === idx
                    ? 'text-slate-950'
                    : isDark
                    ? 'text-slate-300 hover:text-white'
                    : 'text-slate-700 hover:text-slate-950'
                }`}
              >
                {p.short}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setPaused((v) => !v)}
            className={`px-3.5 py-2 rounded-full text-[11px] font-mono font-bold border transition-colors ${
              isDark
                ? 'bg-white/5 border-white/15 text-slate-300 hover:border-amber-400/60'
                : 'bg-slate-100 border-slate-200 text-slate-700'
            }`}
          >
            {paused ? '▶ Resume Swing' : '❚❚ Pause'}
          </button>
        </div>
      </div>
    </section>
  );
};

const FiltraDedicatedPage = ({ isDark, onNavigate }) => {
  const phoneRef = useRef(null);
  const playgroundRef = useRef(null);

  // Live Interactive Filtra Phone State
  const [activeTab, setActiveTab] = useState('home');
  const [subView, setSubView] = useState(null); // null | 'rules' | 'priority'
  const [historyMode, setHistoryMode] = useState('timeline');
  const [historySearch, setHistorySearch] = useState('');
  const [heldSubTab, setHeldSubTab] = useState('held');
  const [heldFilter, setHeldFilter] = useState('All');
  const [analyticsRange, setAnalyticsRange] = useState('WEEK');
  const [hoveredCat, setHoveredCat] = useState(null);

  const [masterFilter, setMasterFilter] = useState(true);
  const [stealthMode, setStealthMode] = useState(false);
  const [revealedIds, setRevealedIds] = useState({});
  const [roastMode, setRoastMode] = useState(true);
  const [roastIdx, setRoastIdx] = useState(0);
  const [autoCopyOtp, setAutoCopyOtp] = useState(true);
  const [vipContacts, setVipContacts] = useState(['Mom']);
  const [newVip, setNewVip] = useState('');
  const [rules, setRules] = useState([
    { id: 'fr-1', type: 'App', target: 'Instagram', action: 'Limit (15/day)', schedule: 'Daily' }
  ]);
  const [wizardOpen, setWizardOpen] = useState(false);
  const [wizardStep, setWizardStep] = useState(1);
  const [newRule, setNewRule] = useState({ type: 'App Rule', target: '', action: 'Block', schedule: 'Always' });

  const [notifications, setNotifications] = useState(FILTRA_INITIAL_NOTIFS);
  const [lastTelemetry, setLastTelemetry] = useState('Engine Ready · 10-Layer On-Device Pipeline Active');
  const [launchModalOpen, setLaunchModalOpen] = useState(false);

  // X-Ray Scanner State
  const [xrayScenario, setXrayScenario] = useState(FILTRA_XRAY_SCENARIOS[0]);
  const [scanningLayer, setScanningLayer] = useState(1);
  const [isScanning, setIsScanning] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const stats = useMemo(() => {
    const received = notifications.length + 7;
    const held = notifications.filter((n) => n.status === 'held').length;
    const blocked = notifications.filter((n) => n.status === 'blocked').length;
    const priority = notifications.filter((n) => n.status === 'priority').length;
    const focusScore = Math.min(99, Math.max(18, Math.round(64 + (held + blocked) * 4 - (masterFilter ? 0 : 32))));
    return { received, held, blocked, priority, focusScore };
  }, [notifications, masterFilter]);

  const currentAnalytics = FILTRA_ANALYTICS_DATA[analyticsRange];
  const donutSegments = useMemo(() => {
    const radius = 58;
    const circumference = 2 * Math.PI * radius;
    let cumulative = 0;
    return currentAnalytics.categories.map((cat) => {
      const length = (cat.pct / 100) * circumference;
      const offset = -cumulative;
      cumulative += length;
      return { ...cat, length, offset, circumference };
    });
  }, [currentAnalytics]);

  const jumpToPhone = (tab, sub = null) => {
    setActiveTab(tab);
    setSubView(sub);
    phoneRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const injectNotification = (type) => {
    const id = `fsim-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    if (type === 'storm') {
      ['spam', 'otp', 'vip', 'limit', 'spam'].forEach((t, i) => {
        window.setTimeout(() => injectNotification(t), i * 220);
      });
      setLastTelemetry('🔥 Unleashing 5x Notification Storm into 10-Layer Pipeline...');
      return;
    }

    let item;
    let telemetry = '';
    if (type === 'spam') {
      item = {
        id,
        app: 'Messages',
        title: 'Pre-approved Credit Card Offer!',
        body: 'Claim your lifetime free Axis Bank Rewards Card with 50,000 bonus points today.',
        time: now,
        heldDuration: 'Held just now',
        category: 'Spam',
        subType: 'Promo',
        status: masterFilter ? 'held' : 'allowed',
        reason: masterFilter ? 'Spam detector' : 'Master filter OFF'
      };
      telemetry = masterFilter
        ? 'Layer 08 (Spam Detection) → Quarantined in Filter Box'
        : 'Master Filter OFF → Spam slipped into shade!';
      if (masterFilter) setRoastIdx((p) => (p + 1) % FILTRA_ROAST_QUIPS.length);
    } else if (type === 'otp') {
      const code = String(Math.floor(100000 + Math.random() * 900000));
      item = {
        id,
        app: 'Messages',
        title: `Bank OTP (${code})`,
        body: `${code} is your OTP for Rs. 1,899 at Amazon Pay. Do not share.`,
        time: now,
        category: 'Otp',
        status: 'priority',
        reason: autoCopyOtp ? `Layer 01: OTP ${code} auto-copied` : 'Layer 01: OTP Priority'
      };
      telemetry = `Layer 01 (OTP Detection) → Auto-copied ${code} & elevated to Priority`;
    } else if (type === 'vip') {
      item = {
        id,
        app: 'WhatsApp',
        title: 'Mom (VIP)',
        body: 'Did you have lunch? Call me when you are free.',
        time: now,
        category: 'Priority',
        status: 'priority',
        reason: 'Layer 02: VIP Contact bypass'
      };
      telemetry = 'Layer 02 (VIP Contacts) → Bypassed Focus Mode & delivered instantly';
    } else if (type === 'limit') {
      item = {
        id,
        app: 'Instagram',
        title: 'Daily Cap Reached (16/15)',
        body: 'design_daily started a live video. Watch before it ends!',
        time: now,
        heldDuration: 'Held just now',
        category: 'Social',
        subType: 'Unknown',
        status: masterFilter ? 'held' : 'allowed',
        reason: masterFilter ? 'Daily limit (15/day)' : 'Master filter OFF'
      };
      telemetry = masterFilter
        ? 'Layer 09 (Daily Limits) → Instagram 15/day cap hit → Held safely'
        : 'Master Filter OFF → Instagram delivered';
    } else if (type === 'amazon') {
      item = {
        id,
        app: 'Amazon',
        title: 'Out for delivery 📦',
        body: 'Your package will arrive today by 6:00 PM.',
        time: now,
        category: 'Priority',
        status: 'priority',
        reason: 'Layer 03: Priority App bypass'
      };
      telemetry = 'Layer 03 (Priority Apps) → Amazon bypassed Focus filters';
    }

    if (item) {
      setNotifications((prev) => [item, ...prev]);
      setLastTelemetry(telemetry);
    }
  };

  const updateNotifStatus = (id, status) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, status } : n)));
    setLastTelemetry(
      status === 'blocked'
        ? 'Sender permanently blocked in local rules'
        : status === 'snoozed'
        ? 'Moved to Boomerang Follow-up queue'
        : 'Released cleanly to notification shade'
    );
  };

  const runXrayScan = (sc) => {
    setXrayScenario(sc);
    setIsScanning(true);
    setScanningLayer(1);
    let cur = 1;
    const timer = window.setInterval(() => {
      if (cur >= sc.matchLayer) {
        window.clearInterval(timer);
        setIsScanning(false);
      } else {
        cur += 1;
        setScanningLayer(cur);
      }
    }, 130);
  };

  const handleExportCSV = () => {
    const rows = [['Category', 'Percentage', 'Count'], ...currentAnalytics.categories.map((c) => [c.name, `${c.pct}%`, c.count])];
    const blob = new Blob([rows.map((r) => r.join(',')).join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `filtra-analytics-${analyticsRange.toLowerCase()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    setLastTelemetry(`Exported filtra-analytics-${analyticsRange.toLowerCase()}.csv locally`);
  };

  const saveNewRule = () => {
    const cleanType = newRule.type.replace(' Rule', '');
    const targetVal = newRule.target.trim() || (cleanType === 'App' ? 'YouTube' : 'Flash Sale');
    setRules((prev) => [{ id: `fr-${Date.now()}`, type: cleanType, target: targetVal, action: newRule.action, schedule: newRule.schedule }, ...prev]);
    setWizardOpen(false);
    setWizardStep(1);
    setNewRule({ type: 'App Rule', target: '', action: 'Block', schedule: 'Always' });
    setLastTelemetry(`Rule saved locally: ${newRule.action} "${targetVal}"`);
  };

  const pageSurface = isDark
    ? 'bg-[#0B1122]/86 border-indigo-400/20 text-slate-100'
    : 'bg-white/92 border-slate-200 text-slate-900 shadow-lg shadow-slate-900/5';
  const pageMuted = isDark ? 'text-slate-300' : 'text-slate-600';
  const phoneCard = isDark
    ? 'bg-[#162036] border border-slate-700/55 text-slate-100'
    : 'bg-white border border-slate-200 text-slate-900 shadow-sm';
  const phoneMuted = isDark ? 'text-slate-400' : 'text-slate-500';

  return (
    <main className="relative z-10 pt-24 sm:pt-28 pb-16 overflow-x-clip">
      {/* Custom Micro-Animations for the 6 Feature Icons & 3 Privacy Badges */}
      <style>{`
        @keyframes filtraTick { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(-28deg); } }
        @keyframes filtraFloatLayers { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-4px); } }
        @keyframes filtraBar1 { 0%, 100% { transform: scaleY(0.55); } 50% { transform: scaleY(1); } }
        @keyframes filtraBar2 { 0%, 100% { transform: scaleY(1); } 50% { transform: scaleY(0.45); } }
        @keyframes filtraBar3 { 0%, 100% { transform: scaleY(0.7); } 50% { transform: scaleY(0.95); } }
        @keyframes filtraBlink { 0%, 44%, 56%, 100% { transform: scaleY(1); opacity: 1; } 50% { transform: scaleY(0.18); opacity: 0.65; } }
        @keyframes filtraFlame { 0%, 100% { transform: scale(1) rotate(-3deg); } 50% { transform: scale(1.12) rotate(4deg); } }
        @keyframes filtraBoomerang { 0%, 65% { transform: rotate(0deg); } 82% { transform: rotate(-210deg); } 100% { transform: rotate(-360deg); } }
        @keyframes filtraRadar { 0% { transform: scale(0.85); opacity: 0.7; } 100% { transform: scale(1.75); opacity: 0; } }
        @keyframes filtraDbShimmer { 0%, 100% { transform: translateY(0px); filter: drop-shadow(0 0 0px rgba(129,140,248,0)); } 50% { transform: translateY(-2.5px); filter: drop-shadow(0 0 8px rgba(129,140,248,0.65)); } }
        @keyframes filtraLockHalo { 0%, 100% { box-shadow: 0 0 0 0 rgba(245,158,11,0.45); } 50% { box-shadow: 0 0 0 10px rgba(245,158,11,0); } }
        .anim-filtra-tick { animation: filtraTick 3.2s ease-in-out infinite; }
        .anim-filtra-layers { animation: filtraFloatLayers 2.8s ease-in-out infinite; }
        .anim-filtra-bar1 { transform-origin: bottom; animation: filtraBar1 1.9s ease-in-out infinite; }
        .anim-filtra-bar2 { transform-origin: bottom; animation: filtraBar2 2.2s ease-in-out infinite; }
        .anim-filtra-bar3 { transform-origin: bottom; animation: filtraBar3 1.7s ease-in-out infinite; }
        .anim-filtra-blink { animation: filtraBlink 4.2s ease-in-out infinite; }
        .anim-filtra-flame { animation: filtraFlame 1.8s ease-in-out infinite; }
        .anim-filtra-boomerang { animation: filtraBoomerang 4.6s cubic-bezier(0.34, 1.56, 0.64, 1) infinite; }
        .anim-filtra-radar { animation: filtraRadar 2.4s ease-out infinite; }
        .anim-filtra-db { animation: filtraDbShimmer 2.6s ease-in-out infinite; }
        .anim-filtra-lock { animation: filtraLockHalo 2.6s ease-in-out infinite; }
      `}</style>

      {/* ================================================================== */}
      {/* 1. HERO STAGE — PURE FILTRA BELL PENDULUM TEXT-WIPE (OPTION B) */}
      {/* ================================================================== */}
      <FiltraPendulumHero isDark={isDark} onNavigate={onNavigate} />

      {/* ================================================================== */}
      {/* 2. FULL-WIDTH HORIZONTAL EDITORIAL INTRO CARD (LEFT HEADINGS / RIGHT PARA + BUTTONS) */}
      {/* ================================================================== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div
          className={`rounded-[2.2rem] sm:rounded-[2.6rem] p-7 sm:p-11 lg:p-12 border backdrop-blur-xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative overflow-hidden ${pageSurface}`}
        >
          {/* Subtle Left-Purple to Right-Amber Ambient Accent Rim */}
          <div className="pointer-events-none absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-indigo-500 via-violet-400 to-amber-400 opacity-75" />

          {/* Left Column: Identity + Main Headline */}
          <div className="lg:col-span-6 space-y-5 min-w-0">
            <div className="flex items-start sm:items-center gap-3.5 min-w-0">
              <FiltraOriginalLogo size={54} className="drop-shadow-[0_8px_20px_rgba(124,107,255,0.35)]" />
              <div className="min-w-0 space-y-1">
                <div className="inline-flex flex-wrap items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase bg-indigo-500/15 text-indigo-300 border border-indigo-400/30 max-w-full">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>100% ON-DEVICE ANDROID SMART NOTIFICATION FILTER</span>
                </div>
                <div className={`text-xs font-semibold ${pageMuted}`}>
                  Filtra by Lakebird Software · Closed Beta
                </div>
              </div>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black tracking-[-0.03em] leading-[1.06] break-words">
              Your notification shade,{' '}
              <span className="bg-gradient-to-r from-indigo-400 via-violet-300 to-amber-400 bg-clip-text text-transparent">
                reclaimed by intelligence.
              </span>
            </h2>
          </div>

          {/* Right Column: Exact Paragraph + Action Row */}
          <div className="lg:col-span-6 space-y-6 min-w-0">
            <p className={`text-sm sm:text-base lg:text-lg leading-relaxed ${pageMuted}`}>
              Stop letting promo spam, loan offers, and endless pings hijack your focus. Filtra runs
              a 10-layer priority engine locally on your phone—auto-copying OTPs, holding junk
              safely in the Filter Box, and roasting spammy apps along the way.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setLaunchModalOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-extrabold text-xs sm:text-sm bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 text-slate-950 shadow-lg shadow-amber-500/25 hover:scale-[1.02] transition-transform"
              >
                <Smartphone className="w-4 h-4" /> Coming Soon on Google Play
              </button>
              <button
                type="button"
                onClick={() => playgroundRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl font-bold text-xs sm:text-sm bg-indigo-500/20 text-indigo-300 border border-indigo-400/40 hover:bg-indigo-500/30 transition-colors"
              >
                Try Live Simulator ↓
              </button>
              <button
                type="button"
                onClick={() => onNavigate('privacy', 'filtra')}
                className={`inline-flex items-center gap-2 px-4 py-3 rounded-xl font-bold text-xs sm:text-sm border transition-colors ${
                  isDark
                    ? 'border-white/15 bg-white/5 hover:bg-white/10 text-white'
                    : 'border-slate-300 bg-white hover:bg-slate-50 text-slate-900'
                }`}
              >
                <Shield className="w-4 h-4 text-indigo-400" /> Filtra Privacy Policy
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 3. INTERACTIVE FILTRA PLAYGROUND (PC: PHONE LEFT + SIM RIGHT / MOBILE: SIM TOP + CENTERED PHONE) */}
      {/* ================================================================== */}
      <section ref={playgroundRef} className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="max-w-2xl space-y-2.5 mb-8 sm:mb-10">
          <div className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-indigo-400">
            INTERACTIVE PLAYGROUND · LIVE ENGINE
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08]">
            Fire chaos into the shield.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* LIVE CHAOS SIMULATOR: Top on Mobile (order-1), Right on PC (lg:order-2) */}
          <div className="order-1 lg:order-2 lg:col-span-7 min-w-0">
            <div className={`rounded-3xl p-5 sm:p-7 border space-y-5 ${pageSurface}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-400 shrink-0" />
                  <span className="text-xs font-extrabold uppercase tracking-wider">
                    Live Notification Chaos Simulator
                  </span>
                </div>
                <span className={`text-[11px] font-medium ${pageMuted}`}>
                  Tap to test inside the live phone
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                <button type="button" onClick={() => injectNotification('spam')} className="px-3.5 py-3 rounded-xl text-xs font-bold bg-rose-500/15 text-rose-400 border border-rose-500/30 hover:bg-rose-500/25 transition-colors text-left">
                  Promo Spam (Axis)
                </button>
                <button type="button" onClick={() => injectNotification('otp')} className="px-3.5 py-3 rounded-xl text-xs font-bold bg-indigo-500/15 text-indigo-300 border border-indigo-400/35 hover:bg-indigo-500/25 transition-colors text-left">
                  Bank OTP (739412)
                </button>
                <button type="button" onClick={() => injectNotification('vip')} className="px-3.5 py-3 rounded-xl text-xs font-bold bg-amber-500/15 text-amber-300 border border-amber-400/35 hover:bg-amber-500/25 transition-colors text-left">
                  VIP Contact (Mom)
                </button>
                <button type="button" onClick={() => injectNotification('limit')} className="px-3.5 py-3 rounded-xl text-xs font-bold bg-violet-500/15 text-violet-300 border border-violet-400/35 hover:bg-violet-500/25 transition-colors text-left">
                  Instagram Cap 16/15
                </button>
                <button type="button" onClick={() => injectNotification('amazon')} className="px-3.5 py-3 rounded-xl text-xs font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-400/35 hover:bg-emerald-500/25 transition-colors text-left">
                  Priority App (Amazon)
                </button>
                <button type="button" onClick={() => injectNotification('storm')} className="px-3.5 py-3 rounded-xl text-xs font-extrabold bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 text-slate-950 shadow hover:brightness-110 transition-all text-left">
                  🔥 Unleash 5x Storm
                </button>
              </div>

              {/* Quick Live Controls */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setMasterFilter((v) => !v)}
                  className={`px-3 py-2 rounded-xl text-[11px] font-bold border ${
                    masterFilter ? 'bg-indigo-500/20 border-indigo-400 text-indigo-300' : 'bg-white/5 border-white/10 text-slate-400'
                  }`}
                >
                  Shield: {masterFilter ? 'ON' : 'PAUSED'}
                </button>
                <button
                  type="button"
                  onClick={() => { setStealthMode((v) => !v); setActiveTab('home'); }}
                  className={`px-3 py-2 rounded-xl text-[11px] font-bold border ${
                    stealthMode ? 'bg-amber-500/20 border-amber-400 text-amber-300' : 'bg-white/5 border-white/10 text-slate-400'
                  }`}
                >
                  Stealth: {stealthMode ? 'ON' : 'OFF'}
                </button>
                <button
                  type="button"
                  onClick={() => { setRoastMode((v) => !v); setActiveTab('home'); }}
                  className={`col-span-2 sm:col-span-1 px-3 py-2 rounded-xl text-[11px] font-bold border ${
                    roastMode ? 'bg-orange-500/20 border-orange-400 text-orange-300' : 'bg-white/5 border-white/10 text-slate-400'
                  }`}
                >
                  Roast Mode: {roastMode ? '🔥 ON' : 'OFF'}
                </button>
              </div>

              {/* Live Telemetry Bar */}
              <div
                className={`rounded-xl px-3.5 py-2.5 text-[11px] font-mono flex items-center gap-2 border min-w-0 ${
                  isDark ? 'bg-[#060A16] border-amber-400/25 text-amber-300' : 'bg-slate-100 border-slate-200 text-indigo-800'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse shrink-0" />
                <span className="truncate">{lastTelemetry}</span>
              </div>
            </div>
          </div>

          {/* STATEFUL INTERACTIVE FILTRA PHONE: Bottom Centered on Mobile (order-2), Left on PC (lg:order-1) */}
          <div ref={phoneRef} className="order-2 lg:order-1 lg:col-span-5 flex justify-center min-w-0 w-full">
            <div className="relative w-full max-w-[336px] sm:max-w-[360px] mx-auto">
              {/* Dual Left-Purple / Right-Amber Phone Glow */}
              <div className="pointer-events-none absolute -inset-3 sm:-inset-4 rounded-[3rem] bg-gradient-to-r from-indigo-500/30 via-violet-500/15 to-amber-500/25 blur-2xl" />

              <div
                className={`relative rounded-[2.6rem] sm:rounded-[2.8rem] p-2.5 border-[6px] shadow-2xl overflow-hidden ${
                  isDark ? 'bg-[#0A0F1E] border-slate-800 shadow-black/70' : 'bg-[#F6F7FC] border-slate-300 shadow-indigo-900/15'
                }`}
              >
                {/* Status Bar */}
                <div className="px-4 pt-1 pb-2 flex items-center justify-between text-[10px] font-bold opacity-80">
                  <span>9:41</span>
                  <div className="w-16 h-3.5 rounded-full bg-black/80" />
                  <span>5G · 86%</span>
                </div>

                {/* Scrollable Phone Viewport (Hidden Scrollbar) */}
                <div className="finly-no-scrollbar relative h-[545px] sm:h-[575px] overflow-y-auto px-2 pt-1 pb-20">
                  {/* SUBVIEW: RULES */}
                  {subView === 'rules' && (
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between">
                        <button type="button" onClick={() => setSubView(null)} className="text-xs font-bold text-indigo-400">
                          ← Filter Box
                        </button>
                        <span className="text-[10px] font-mono font-bold text-amber-400">RULES ENGINE</span>
                      </div>
                      <div className="rounded-2xl p-4 bg-gradient-to-br from-[#5B4BC4] to-[#3B2E8F] text-white flex items-center justify-between">
                        <div>
                          <div className="text-base font-extrabold">{rules.length} Active Rules</div>
                          <div className="text-[11px] text-indigo-200">142 Triggered (Lifetime)</div>
                        </div>
                        <button
                          type="button"
                          onClick={() => { setWizardStep(1); setWizardOpen(true); }}
                          className="w-9 h-9 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-black"
                          aria-label="Create Rule"
                        >
                          <Plus className="w-5 h-5" />
                        </button>
                      </div>
                      <div className="space-y-2">
                        {rules.map((r) => (
                          <div key={r.id} className={`rounded-xl p-3 flex items-center justify-between ${phoneCard}`}>
                            <div className="min-w-0">
                              <div className="text-xs font-bold truncate">{r.target}</div>
                              <div className="text-[10.5px] text-indigo-400">{r.action} · {r.schedule}</div>
                            </div>
                            <button type="button" onClick={() => setRules((prev) => prev.filter((x) => x.id !== r.id))} className="p-1.5 text-slate-400 hover:text-rose-400">
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* SUBVIEW: PRIORITY VAULT */}
                  {subView === 'priority' && (
                    <div className="space-y-3.5">
                      <button type="button" onClick={() => setSubView(null)} className="text-xs font-bold text-indigo-400">
                        ← Settings
                      </button>
                      <div className="rounded-2xl p-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white flex items-center justify-between">
                        <div>
                          <div className="text-base font-extrabold">Priority Vault</div>
                          <div className="text-[10.5px] text-amber-100">Always bypass Focus Mode</div>
                        </div>
                        <span className="text-xs font-bold bg-white/20 px-2.5 py-1 rounded-full">{vipContacts.length} VIPs</span>
                      </div>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={newVip}
                          onChange={(e) => setNewVip(e.target.value)}
                          placeholder="Add VIP contact..."
                          className={`flex-1 min-w-0 rounded-xl px-3 py-2 text-xs outline-none border ${isDark ? 'bg-[#162036] border-slate-700 text-white' : 'bg-white border-slate-200'}`}
                        />
                        <button
                          type="button"
                          onClick={() => { if (newVip.trim()) { setVipContacts((p) => [...p, newVip.trim()]); setNewVip(''); } }}
                          className="px-3 py-2 rounded-xl bg-amber-400 text-slate-950 font-extrabold text-xs shrink-0"
                        >
                          + Add
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {vipContacts.map((c) => (
                          <span key={c} className={`inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full ${phoneCard}`}>
                            <Star className="w-3 h-3 text-amber-400" /> {c}
                            <button type="button" onClick={() => setVipContacts((p) => p.filter((x) => x !== c))}>
                              <X className="w-3 h-3 opacity-60" />
                            </button>
                          </span>
                        ))}
                      </div>
                      <div className={`rounded-2xl p-3.5 flex items-center justify-between ${phoneCard}`}>
                        <span className="text-xs font-bold">Auto-copy Bank OTPs</span>
                        <button type="button" onClick={() => setAutoCopyOtp((v) => !v)} className={`px-2.5 py-1 rounded-full text-[10px] font-black ${autoCopyOtp ? 'bg-indigo-500 text-white' : 'bg-slate-600 text-slate-200'}`}>
                          {autoCopyOtp ? 'ON' : 'OFF'}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* TAB 1: HOME */}
                  {!subView && activeTab === 'home' && (
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className={`text-[11px] ${phoneMuted}`}>Good Morning,</div>
                          <div className="text-lg font-extrabold">Filtra Shield</div>
                        </div>
                        <FiltraOriginalLogo size={34} />
                      </div>

                      <div className={`rounded-2xl p-4 ${phoneCard}`}>
                        <div className="flex items-center justify-between text-xs">
                          <span className={phoneMuted}>Focus Score</span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300">
                            {masterFilter ? '10-Layer Active' : 'Paused'}
                          </span>
                        </div>
                        <div className="mt-1 flex items-baseline gap-1">
                          <span className="text-4xl font-black">{stats.focusScore}</span>
                          <span className={`text-xs font-semibold ${phoneMuted}`}>/100</span>
                        </div>
                        <div className="mt-3 h-2 rounded-full bg-slate-700/35 overflow-hidden">
                          <div style={{ width: `${stats.focusScore}%` }} className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-violet-400 to-amber-400 transition-all duration-500" />
                        </div>
                      </div>

                      <div className="grid grid-cols-4 gap-1.5 text-center">
                        {[
                          ['Received', stats.received, 'text-indigo-400'],
                          ['Blocked', stats.blocked, 'text-rose-400'],
                          ['Priority', stats.priority, 'text-amber-400'],
                          ['Held', stats.held, 'text-emerald-400']
                        ].map(([l, v, c]) => (
                          <div key={l} className={`rounded-xl py-2 px-1 ${phoneCard}`}>
                            <div className={`text-base font-black ${c}`}>{v}</div>
                            <div className={`text-[9.5px] ${phoneMuted}`}>{l}</div>
                          </div>
                        ))}
                      </div>

                      {roastMode && (
                        <button
                          type="button"
                          onClick={() => setRoastIdx((p) => (p + 1) % FILTRA_ROAST_QUIPS.length)}
                          className={`w-full text-left rounded-2xl p-3 flex items-center gap-3 ${phoneCard}`}
                        >
                          <div className="w-9 h-9 shrink-0 rounded-full bg-gradient-to-br from-amber-400 to-orange-600 text-slate-950 flex items-center justify-center">
                            <Flame className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-extrabold">Roast Mode 🔥</div>
                            <div className={`text-[10.5px] leading-snug mt-0.5 ${phoneMuted}`}>
                              {FILTRA_ROAST_QUIPS[roastIdx]}
                            </div>
                          </div>
                        </button>
                      )}

                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs font-bold">
                          <span>Recent Activity</span>
                          {stealthMode && <span className="text-[10px] text-amber-400">Tap to reveal</span>}
                        </div>
                        {notifications.slice(0, 3).map((n) => {
                          const masked = stealthMode && !revealedIds[n.id];
                          return (
                            <div
                              key={n.id}
                              onClick={() => stealthMode && setRevealedIds((p) => ({ ...p, [n.id]: !p[n.id] }))}
                              className={`rounded-2xl p-3 ${phoneCard} ${stealthMode ? 'cursor-pointer' : ''}`}
                            >
                              <div className="flex justify-between text-[10.5px]">
                                <span className="font-bold">{n.app}</span>
                                <span className={phoneMuted}>{n.time}</span>
                              </div>
                              <div className={`text-xs font-semibold mt-0.5 ${masked ? 'blur-[4px]' : ''}`}>{n.title}</div>
                              <div className={`text-[10.5px] mt-0.5 line-clamp-2 ${phoneMuted} ${masked ? 'blur-[5px]' : ''}`}>{n.body}</div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* TAB 2: HISTORY */}
                  {!subView && activeTab === 'history' && (
                    <div className="space-y-3">
                      <div className={`flex items-center gap-2 rounded-xl px-3 py-2 ${phoneCard}`}>
                        <Search className={`w-3.5 h-3.5 ${phoneMuted}`} />
                        <input
                          type="text"
                          value={historySearch}
                          onChange={(e) => setHistorySearch(e.target.value)}
                          placeholder="Search notifications..."
                          className="bg-transparent text-xs outline-none w-full"
                        />
                      </div>
                      <div className="grid grid-cols-2 p-1 rounded-full bg-[#162036]">
                        {['timeline', 'smart'].map((m) => (
                          <button
                            key={m}
                            type="button"
                            onClick={() => setHistoryMode(m)}
                            className={`py-1.5 rounded-full text-xs font-bold ${historyMode === m ? 'bg-[#5B4BC4] text-white' : 'text-slate-400'}`}
                          >
                            {m === 'timeline' ? 'Timeline' : 'Smart Inbox'}
                          </button>
                        ))}
                      </div>
                      <div className="space-y-2">
                        {notifications
                          .filter((n) => !historySearch || n.title.toLowerCase().includes(historySearch.toLowerCase()) || n.body.toLowerCase().includes(historySearch.toLowerCase()))
                          .map((n) => (
                            <div key={n.id} className={`rounded-2xl p-3 ${phoneCard}`}>
                              <div className="flex justify-between text-[10.5px]">
                                <span className="font-bold">{n.app}</span>
                                <span className={phoneMuted}>{n.time}</span>
                              </div>
                              <div className="text-xs font-semibold mt-0.5">{n.title}</div>
                              <div className="mt-1.5 text-[9.5px] font-semibold text-indigo-400">{n.reason}</div>
                            </div>
                          ))}
                      </div>
                    </div>
                  )}

                  {/* TAB 3: FILTER BOX */}
                  {!subView && activeTab === 'held' && (
                    <div className="space-y-3">
                      <div className="grid grid-cols-2 p-1 rounded-full bg-[#162036]">
                        <button type="button" onClick={() => setHeldSubTab('held')} className={`py-1.5 rounded-full text-xs font-bold ${heldSubTab === 'held' ? 'bg-[#5B4BC4] text-white' : 'text-slate-400'}`}>Held</button>
                        <button type="button" onClick={() => setHeldSubTab('followup')} className={`py-1.5 rounded-full text-xs font-bold ${heldSubTab === 'followup' ? 'bg-[#5B4BC4] text-white' : 'text-slate-400'}`}>Follow-up 💎</button>
                      </div>
                      <div className="rounded-3xl p-4 bg-gradient-to-br from-amber-400 via-amber-500 to-orange-500 text-slate-950 text-center">
                        <div className="text-3xl font-black">
                          {notifications.filter((n) => (heldSubTab === 'held' ? n.status === 'held' : n.status === 'snoozed')).length}
                        </div>
                        <div className="text-[11px] font-bold">
                          {heldSubTab === 'held' ? 'Notifications Held Safely' : 'Snoozed for Follow-up'}
                        </div>
                        <button type="button" onClick={() => setSubView('rules')} className="mt-2.5 px-3.5 py-1.5 rounded-full bg-slate-950 text-amber-300 text-[10.5px] font-extrabold">
                          Manage Rules &amp; Wizard →
                        </button>
                      </div>
                      <div className="flex gap-1.5">
                        {['All', 'Promo', 'Unknown'].map((f) => (
                          <button key={f} type="button" onClick={() => setHeldFilter(f)} className={`px-2.5 py-1 rounded-full text-[10.5px] font-bold ${heldFilter === f ? 'bg-[#5B4BC4] text-white' : `${phoneCard} ${phoneMuted}`}`}>
                            {f}
                          </button>
                        ))}
                      </div>
                      <div className="space-y-2">
                        {notifications
                          .filter((n) => (heldSubTab === 'followup' ? n.status === 'snoozed' : n.status === 'held' && (heldFilter === 'All' || n.subType === heldFilter)))
                          .map((n) => (
                            <div key={n.id} className={`rounded-2xl p-3 space-y-2 ${phoneCard}`}>
                              <div className="flex justify-between text-[10.5px]">
                                <span className="font-bold">{n.app}</span>
                                <span className="text-rose-400 font-semibold">{n.heldDuration || 'Held'}</span>
                              </div>
                              <div className="text-xs font-bold">{n.title}</div>
                              <div className="flex gap-1.5">
                                <button type="button" onClick={() => updateNotifStatus(n.id, 'allowed')} className="px-2 py-1 rounded-lg text-[10px] font-bold bg-emerald-500/15 text-emerald-400">Allow</button>
                                <button type="button" onClick={() => updateNotifStatus(n.id, 'snoozed')} className="px-2 py-1 rounded-lg text-[10px] font-bold bg-amber-500/15 text-amber-400">Snooze</button>
                                <button type="button" onClick={() => updateNotifStatus(n.id, 'blocked')} className="px-2 py-1 rounded-lg text-[10px] font-bold bg-rose-500/15 text-rose-400">Block</button>
                              </div>
                            </div>
                          ))}
                      </div>
                    </div>
                  )}

                  {/* TAB 4: ANALYTICS */}
                  {!subView && activeTab === 'analytics' && (
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-extrabold">Analytics</span>
                        <button type="button" onClick={handleExportCSV} className="inline-flex items-center gap-1 text-[10.5px] font-bold px-2.5 py-1.5 rounded-xl bg-indigo-500/20 text-indigo-300">
                          <Download className="w-3 h-3" /> CSV
                        </button>
                      </div>
                      <div className="grid grid-cols-3 p-1 rounded-full bg-[#162036] text-[10px] font-bold">
                        {['TODAY', 'WEEK', 'MONTH'].map((r) => (
                          <button key={r} type="button" onClick={() => { setAnalyticsRange(r); setHoveredCat(null); }} className={`py-1.5 rounded-full ${analyticsRange === r ? 'bg-[#5B4BC4] text-white' : 'text-slate-400'}`}>
                            {r}
                          </button>
                        ))}
                      </div>
                      <div className={`rounded-3xl p-4 space-y-3 ${phoneCard}`}>
                        <div className="relative w-36 h-36 mx-auto flex items-center justify-center">
                          <svg viewBox="0 0 150 150" className="w-full h-full -rotate-90">
                            <circle cx="75" cy="75" r="58" fill="none" stroke={isDark ? '#1E293B' : '#E2E8F0'} strokeWidth="10" />
                            {donutSegments.map((seg) => (
                              <circle
                                key={seg.name}
                                cx="75"
                                cy="75"
                                r="58"
                                fill="none"
                                stroke={seg.color}
                                strokeWidth={hoveredCat?.name === seg.name ? '13' : '9'}
                                strokeDasharray={`${seg.length} ${seg.circumference}`}
                                strokeDashoffset={seg.offset}
                                strokeLinecap="round"
                                onMouseEnter={() => setHoveredCat(seg)}
                                onMouseLeave={() => setHoveredCat(null)}
                                className="cursor-pointer transition-all"
                              />
                            ))}
                          </svg>
                          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                            <span className={`text-[9.5px] font-bold ${phoneMuted}`}>{hoveredCat ? hoveredCat.name : 'TOTAL'}</span>
                            <span className="text-xl font-black">{hoveredCat ? hoveredCat.count : currentAnalytics.total}</span>
                          </div>
                        </div>
                        <div className="space-y-1.5">
                          {currentAnalytics.categories.map((cat) => (
                            <div key={cat.name} onMouseEnter={() => setHoveredCat(cat)} onMouseLeave={() => setHoveredCat(null)} className="flex items-center justify-between text-[10.5px]">
                              <span className="flex items-center gap-2 font-semibold"><span className="w-2 h-2 rounded-sm" style={{ background: cat.color }} />{cat.name}</span>
                              <span className="font-bold">{cat.count} ({cat.pct}%)</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* TAB 5: SETTINGS */}
                  {!subView && activeTab === 'settings' && (
                    <div className="space-y-3.5">
                      <div className="text-lg font-extrabold">Settings</div>
                      <div className="rounded-3xl p-4 bg-gradient-to-br from-[#5B4BC4] to-[#3B2E8F] text-white space-y-3">
                        <div className="font-extrabold text-sm">Filtra Free · 100% On-Device</div>
                        <button type="button" onClick={() => setLaunchModalOpen(true)} className="w-full py-2 rounded-full bg-gradient-to-r from-amber-300 to-orange-500 text-slate-950 font-extrabold text-xs">
                          Upgrade to Pro (One-Time)
                        </button>
                      </div>
                      <div className={`rounded-2xl divide-y ${isDark ? 'divide-slate-700/50' : 'divide-slate-200'} ${phoneCard}`}>
                        <button type="button" onClick={() => setSubView('priority')} className="w-full p-3.5 flex items-center justify-between text-xs font-bold">
                          <span>Priority List &amp; OTP Vault</span>
                          <span className="text-amber-400">Manage →</span>
                        </button>
                        <button type="button" onClick={() => setSubView('rules')} className="w-full p-3.5 flex items-center justify-between text-xs font-bold">
                          <span>4-Step Rules Engine</span>
                          <span className="text-indigo-400">{rules.length} active →</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* 4-Step Rule Wizard Sheet */}
                {wizardOpen && (
                  <div className="absolute inset-0 z-30 bg-black/65 backdrop-blur-xs flex items-end p-2">
                    <div className={`w-full rounded-3xl p-4 space-y-3 ${isDark ? 'bg-[#162036] text-white' : 'bg-white text-slate-900'}`}>
                      <div className="flex items-center justify-between">
                        <div className="text-xs font-extrabold text-indigo-400">Add Rule — Step {wizardStep}/4</div>
                        <button type="button" onClick={() => setWizardOpen(false)}><X className="w-4 h-4" /></button>
                      </div>
                      {wizardStep === 1 && (
                        <div className="grid grid-cols-2 gap-2">
                          {['App Rule', 'Contact Rule', 'Keyword Rule', 'Time Rule'].map((rt) => (
                            <button key={rt} type="button" onClick={() => { setNewRule({ ...newRule, type: rt }); setWizardStep(2); }} className="py-2.5 rounded-xl text-xs font-bold border border-indigo-400/30 bg-indigo-500/10">
                              {rt}
                            </button>
                          ))}
                        </div>
                      )}
                      {wizardStep === 2 && (
                        <div className="space-y-2">
                          <input type="text" value={newRule.target} onChange={(e) => setNewRule({ ...newRule, target: e.target.value })} placeholder="App or keyword..." className="w-full rounded-xl px-3 py-2 text-xs bg-slate-900 border border-slate-700 text-white" />
                          <button type="button" onClick={() => setWizardStep(3)} className="w-full py-2 rounded-xl bg-indigo-500 text-white text-xs font-bold">Continue →</button>
                        </div>
                      )}
                      {wizardStep === 3 && (
                        <div className="grid grid-cols-2 gap-2">
                          {['Block', 'Allow', 'Snooze', 'Limit (10/day)'].map((act) => (
                            <button key={act} type="button" onClick={() => { setNewRule({ ...newRule, action: act }); setWizardStep(4); }} className="py-2.5 rounded-xl text-xs font-bold border border-amber-400/35 bg-amber-500/10">
                              {act}
                            </button>
                          ))}
                        </div>
                      )}
                      {wizardStep === 4 && (
                        <button type="button" onClick={saveNewRule} className="w-full py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-amber-500 text-slate-950 font-black text-xs">
                          Save Rule Locally
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {/* Floating Spotlight Bottom Nav Bar */}
                <div className={`absolute bottom-2.5 left-2.5 right-2.5 rounded-3xl px-2 py-2 border shadow-xl ${isDark ? 'bg-[#0F172A]/95 border-slate-800' : 'bg-white/95 border-slate-200'}`}>
                  <div className="grid grid-cols-5 items-center">
                    {[
                      { id: 'home', icon: Home, label: 'Home' },
                      { id: 'history', icon: History, label: 'History' },
                      { id: 'held', icon: SlidersHorizontal, label: 'Filter Box', badge: stats.held },
                      { id: 'analytics', icon: BarChart3, label: 'Analytics' },
                      { id: 'settings', icon: UserCog, label: 'Settings' }
                    ].map((tab) => {
                      const Icon = tab.icon;
                      const active = activeTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => { setActiveTab(tab.id); setSubView(null); }}
                          aria-label={tab.label}
                          className="relative flex flex-col items-center justify-center py-1.5"
                        >
                          <span className={`absolute -top-2 w-6 h-1 rounded-full transition-all ${active ? 'bg-gradient-to-r from-indigo-400 to-amber-400 opacity-100' : 'opacity-0'}`} />
                          <div className="relative">
                            <Icon className={`w-4 h-4 ${active ? (isDark ? 'text-white' : 'text-indigo-900') : phoneMuted}`} />
                            {tab.badge > 0 && (
                              <span className="absolute -top-1.5 -right-2.5 min-w-[14px] h-3.5 px-1 rounded-full bg-amber-400 text-slate-950 text-[8.5px] font-black flex items-center justify-center">
                                {tab.badge}
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 4. THE ANATOMY OF QUIET & 10-LAYER RULES ENGINE X-RAY */}
      {/* ================================================================== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 space-y-16">
        <div>
          <div className="max-w-2xl space-y-2 mb-10">
            <div className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-indigo-400">
              THE ANATOMY OF QUIET
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08]">
              How Filtra turns chaos into calm.
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {[
              { num: '01', title: 'Daily Chaos, Intercepted', desc: 'Promotional bank SMS, festive loan alerts, and noisy apps buzz dozens of times a day. Filtra evaluates every alert locally in milliseconds.', cta: 'See Home Dashboard', fn: () => jumpToPhone('home'), col: 'text-indigo-400' },
              { num: '02', title: 'OTP Auto-Copy & VIP Bypass', desc: 'Verification codes copy straight to your clipboard and elevate to Priority. VIP contacts and whitelisted apps always punch through Focus Mode.', cta: 'Open Priority Vault', fn: () => jumpToPhone('settings', 'priority'), col: 'text-amber-400' },
              { num: '03', title: 'Filter Box, Stealth & Roast Mode', desc: 'Caught spam waits safely in your Filter Box vault. Enable Stealth Mode to blur previews until tapped, and let Roast Mode mock the spammers.', cta: 'Inspect Filter Box', fn: () => jumpToPhone('held'), col: 'text-indigo-400' },
              { num: '04', title: 'Focus Modes, Caps & Batching', desc: 'Cap noisy social apps at 15 pings per day, schedule calm batch digests, or switch on Work, Study, and Drive Mode effortlessly.', cta: 'Try Rule Wizard', fn: () => jumpToPhone('held', 'rules'), col: 'text-amber-400' }
            ].map((ch) => (
              <div key={ch.num} className={`rounded-3xl p-7 border flex flex-col justify-between gap-5 transition-transform hover:-translate-y-1 ${pageSurface}`}>
                <div className="space-y-2.5">
                  <span className={`font-mono text-xs font-black tracking-widest ${ch.col}`}>CHAPTER {ch.num}</span>
                  <h3 className="text-xl font-extrabold">{ch.title}</h3>
                  <p className={`text-sm leading-relaxed ${pageMuted}`}>{ch.desc}</p>
                </div>
                <button type="button" onClick={ch.fn} className={`self-start inline-flex items-center gap-1.5 text-xs font-bold ${ch.col}`}>
                  {ch.cta} <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* 10-Layer Rules Engine X-Ray (Purple Sweep -> Amber Verdict Lock) */}
        <div className="space-y-8">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-amber-400">
              INTERACTIVE PIPELINE · 10-LAYER X-RAY
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Watch the priority stack scan live.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-2.5 min-w-0">
              {FILTRA_XRAY_SCENARIOS.map((sc) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => runXrayScan(sc)}
                  className={`w-full text-left rounded-2xl p-4 border transition-all ${
                    xrayScenario.id === sc.id
                      ? 'border-indigo-400 bg-indigo-500/15 shadow-lg shadow-indigo-500/10'
                      : `${pageSurface} hover:border-indigo-400/50`
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold">{sc.label}</span>
                    <span className="text-[10px] font-mono font-bold text-amber-400 shrink-0">SCAN →</span>
                  </div>
                  <div className={`text-[11px] mt-1 ${pageMuted}`}>{sc.body}</div>
                </button>
              ))}

              <div className="rounded-2xl p-4 bg-gradient-to-r from-indigo-500/15 via-violet-500/10 to-amber-500/15 border border-amber-400/35">
                <div className="text-[10px] font-mono font-bold uppercase tracking-widest text-amber-400">
                  Engine Verdict
                </div>
                <div className="text-xs font-bold mt-1">
                  {isScanning ? `Scanning Layer ${String(scanningLayer).padStart(2, '0')}...` : xrayScenario.verdict}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-2.5 min-w-0">
              {FILTRA_TEN_LAYERS.map((layer) => {
                const isCurrent = scanningLayer === layer.num;
                const isMatched = !isScanning && xrayScenario.matchLayer === layer.num;
                return (
                  <div
                    key={layer.num}
                    className={`rounded-2xl p-3.5 border transition-all duration-200 ${
                      isMatched
                        ? 'bg-amber-500/15 border-amber-400 ring-2 ring-amber-400/60 scale-[1.02]'
                        : isCurrent
                        ? 'bg-indigo-500/20 border-indigo-400'
                        : pageSurface
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-xs font-extrabold ${isMatched ? 'text-amber-300' : 'text-indigo-300'}`}>
                        {String(layer.num).padStart(2, '0')}. {layer.name}
                      </span>
                      {isMatched && (
                        <span className="text-[9px] font-black px-2 py-0.5 rounded-full bg-amber-400 text-slate-950">
                          LOCKED
                        </span>
                      )}
                    </div>
                    <p className={`text-[11px] mt-1 ${pageMuted}`}>{layer.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 5. CRAFTED FOR SPEED, CLARITY, CONTROL — 6 CUSTOM ANIMATED ICONS */}
      {/* ================================================================== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-12">
          <div className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-amber-400">
            CLICK ANY CARD TO TEST LIVE
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Crafted for speed, clarity, and control.
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            {
              title: 'Smart Inbox & Timeline',
              desc: 'Switch between chronological logs and auto-grouped Social, Banking, and System buckets.',
              renderIcon: () => (
                <div className="w-11 h-11 rounded-2xl bg-indigo-500/15 border border-indigo-400/30 flex items-center justify-center">
                  <History className="w-5 h-5 text-indigo-400 anim-filtra-tick" />
                </div>
              ),
              fn: () => jumpToPhone('history')
            },
            {
              title: '4-Step Rule Wizard',
              desc: 'Build App, Contact, Keyword, or Time rules with Block, Allow, Snooze, or Daily Limit actions.',
              renderIcon: () => (
                <div className="w-11 h-11 rounded-2xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-center">
                  <Layers className="w-5 h-5 text-amber-400 anim-filtra-layers" />
                </div>
              ),
              fn: () => jumpToPhone('held', 'rules')
            },
            {
              title: 'Category Analytics & CSV',
              desc: 'Visualize your notification diet across Today, Week, or Month and export CSV/PDF locally.',
              renderIcon: () => (
                <div className="w-11 h-11 rounded-2xl bg-indigo-500/15 border border-indigo-400/30 flex items-end justify-center gap-1 pb-2.5">
                  <span className="w-1.5 h-3.5 rounded-sm bg-indigo-400 anim-filtra-bar1" />
                  <span className="w-1.5 h-5 rounded-sm bg-violet-400 anim-filtra-bar2" />
                  <span className="w-1.5 h-4 rounded-sm bg-amber-400 anim-filtra-bar3" />
                </div>
              ),
              fn: () => jumpToPhone('analytics')
            },
            {
              title: 'Stealth Mode',
              desc: 'Disguise lock-screen previews and mask sensitive message bodies inside Filtra until tapped.',
              renderIcon: () => (
                <div className="w-11 h-11 rounded-2xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-center">
                  <EyeOff className="w-5 h-5 text-amber-400 anim-filtra-blink" />
                </div>
              ),
              fn: () => { setStealthMode(true); jumpToPhone('home'); }
            },
            {
              title: 'Roast Mode 🔥',
              desc: 'Witty, personality-packed commentary every time Filtra shuts down spammy apps.',
              renderIcon: () => (
                <div className="w-11 h-11 rounded-2xl bg-orange-500/15 border border-orange-400/35 flex items-center justify-center">
                  <Flame className="w-5 h-5 text-orange-400 anim-filtra-flame" />
                </div>
              ),
              fn: () => jumpToPhone('home')
            },
            {
              title: 'Boomerang Follow-ups',
              desc: 'Snooze important pings and let them boomerang back cleanly when you are ready.',
              renderIcon: () => (
                <div className="w-11 h-11 rounded-2xl bg-indigo-500/15 border border-indigo-400/30 flex items-center justify-center">
                  <RotateCcw className="w-5 h-5 text-indigo-400 anim-filtra-boomerang" />
                </div>
              ),
              fn: () => { setHeldSubTab('followup'); jumpToPhone('held'); }
            }
          ].map((card) => (
            <button
              key={card.title}
              type="button"
              onClick={card.fn}
              className={`w-full text-left rounded-3xl p-6 border space-y-3.5 transition-all hover:-translate-y-1 hover:border-indigo-400/50 ${pageSurface}`}
            >
              {card.renderIcon()}
              <div className="text-base font-extrabold">{card.title}</div>
              <p className={`text-xs leading-relaxed ${pageMuted}`}>{card.desc}</p>
              <div className="text-[11px] font-bold text-amber-400">Open in phone →</div>
            </button>
          ))}
        </div>
      </section>

      {/* ================================================================== */}
      {/* 6. 100% ON-DEVICE PRIVACY BOARD — 3 CUSTOM ANIMATED PRIVACY ICONS */}
      {/* ================================================================== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className={`rounded-[2.2rem] p-7 sm:p-11 border space-y-8 ${pageSurface}`}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-indigo-400">
                100% ON-DEVICE PRIVACY ARCHITECTURE
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Your notifications never leave your phone.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('privacy', 'filtra')}
              className="self-start md:self-end inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold bg-indigo-500/15 text-indigo-300 border border-indigo-400/35 hover:bg-indigo-500/25"
            >
              <ShieldCheck className="w-4 h-4 text-amber-400" /> Read Filtra Privacy Policy
            </button>
          </div>

          {/* 3 Animated Privacy Badges */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className={`rounded-2xl p-5 border space-y-3 ${isDark ? 'bg-[#060B18] border-white/10' : 'bg-slate-50 border-slate-200'}`}>
              <div className="relative w-12 h-12 rounded-2xl bg-indigo-500/15 border border-indigo-400/35 flex items-center justify-center">
                <span className="pointer-events-none absolute inset-0 rounded-2xl border border-indigo-400/60 anim-filtra-radar" />
                <WifiOff className="w-5 h-5 text-indigo-400 relative z-10" />
              </div>
              <div className="font-extrabold text-base">Zero Cloud Servers</div>
              <p className={`text-xs leading-relaxed ${pageMuted}`}>
                Every OTP, message, and spam alert is evaluated strictly inside local memory with zero server uploads.
              </p>
            </div>

            <div className={`rounded-2xl p-5 border space-y-3 ${isDark ? 'bg-[#060B18] border-white/10' : 'bg-slate-50 border-slate-200'}`}>
              <div className="w-12 h-12 rounded-2xl bg-violet-500/15 border border-violet-400/35 flex items-center justify-center">
                <Database className="w-5 h-5 text-violet-400 anim-filtra-db" />
              </div>
              <div className="font-extrabold text-base">Local SQLite Vault</div>
              <p className={`text-xs leading-relaxed ${pageMuted}`}>
                Filter Box history, custom rules, and category analytics stay strictly in Android&apos;s private sandbox.
              </p>
            </div>

            <div className={`rounded-2xl p-5 border space-y-3 ${isDark ? 'bg-[#060B18] border-white/10' : 'bg-slate-50 border-slate-200'}`}>
              <div className="w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-400/40 flex items-center justify-center anim-filtra-lock">
                <Lock className="w-5 h-5 text-amber-400" />
              </div>
              <div className="font-extrabold text-base">No Account Required</div>
              <p className={`text-xs leading-relaxed ${pageMuted}`}>
                Zero login walls, zero advertising SDKs, and zero behavioral tracking telemetry.
              </p>
            </div>
          </div>

          <div className={`pt-6 border-t ${isDark ? 'border-white/10' : 'border-slate-200'}`}>
            <div className="text-sm font-extrabold mb-4">
              Transparent Permissions: 1 Required, 5 Strictly Optional
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                { name: 'Notification Listener', req: true, desc: 'Intercept & filter incoming notifications locally.' },
                { name: 'Alarms & Reminders', req: false, desc: 'Scheduled batch digests & Boomerang alerts.' },
                { name: 'Contacts', req: false, desc: 'VIP contact bypass & unknown number checks.' },
                { name: 'Calendar', req: false, desc: 'Automatic Meeting Mode calendar sync.' },
                { name: 'Activity Recognition', req: false, desc: 'Hands-free Drive Mode auto-detection.' },
                { name: 'Do Not Disturb Access', req: false, desc: 'Sync Filtra Focus Modes with system DND.' }
              ].map((perm) => (
                <div
                  key={perm.name}
                  className={`rounded-2xl p-4 border ${
                    perm.req
                      ? 'border-amber-400/45 bg-amber-500/10'
                      : isDark
                      ? 'border-white/10 bg-[#060B18]/75'
                      : 'border-slate-200 bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold">{perm.name}</span>
                    <span className={`text-[9px] font-black px-2 py-0.5 rounded-full ${perm.req ? 'bg-amber-400 text-slate-950' : 'bg-indigo-500/20 text-indigo-300'}`}>
                      {perm.req ? 'REQUIRED' : 'OPTIONAL'}
                    </span>
                  </div>
                  <p className={`text-[11px] mt-1.5 ${pageMuted}`}>{perm.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 7. FREE FOREVER VS ONE-TIME PRO, FAQ & COLLECTION HANDOFF */}
      {/* ================================================================== */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-14">
        <div>
          <div className="text-center max-w-xl mx-auto space-y-2 mb-10">
            <div className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-amber-400">
              NO SUBSCRIPTIONS. EVER.
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Free Forever or One-Time Pro
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className={`rounded-3xl p-7 border space-y-5 ${pageSurface}`}>
              <div>
                <div className="text-sm font-bold text-indigo-400">Filtra Free</div>
                <div className="text-3xl font-black mt-1">$0 <span className={`text-xs font-medium ${pageMuted}`}>forever</span></div>
              </div>
              <ul className="space-y-2.5 text-xs">
                {['10-Layer On-Device Rules Engine', 'Filter Box Vault & Spam Detection', 'OTP Auto-Copy & Priority List', 'Timeline & Smart Inbox History', 'Category Analytics Breakdown'].map((it) => (
                  <li key={it} className="flex items-center gap-2"><Check className="w-4 h-4 text-indigo-400 shrink-0" /><span>{it}</span></li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl p-7 space-y-5 bg-gradient-to-br from-[#5B4BC4] via-[#4334A8] to-[#2B1F70] text-white border border-amber-400/50 shadow-2xl shadow-indigo-950/50">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold text-amber-300">💎 Filtra Pro</div>
                  <div className="text-3xl font-black mt-1">One-Time <span className="text-xs font-medium text-indigo-200">lifetime unlock</span></div>
                </div>
                <Crown className="w-8 h-8 text-amber-300" />
              </div>
              <ul className="space-y-2.5 text-xs text-indigo-100">
                {['Everything in Filtra Free', 'Roast Mode 🔥 witty spam commentary', 'Boomerang & Follow-up Queue', 'Stealth Mode (tap-to-reveal privacy)', 'Unlimited Custom Rules & CSV/PDF Exports'].map((it) => (
                  <li key={it} className="flex items-center gap-2"><Check className="w-4 h-4 text-amber-300 shrink-0" /><span>{it}</span></li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => setLaunchModalOpen(true)}
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-amber-300 via-amber-400 to-orange-500 text-slate-950 font-extrabold text-xs shadow-lg hover:brightness-105"
              >
                Request Closed Beta / Launch Alert
              </button>
            </div>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-center mb-8">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {FILTRA_FAQS.map((item, idx) => {
              const open = openFaq === idx;
              return (
                <div key={item.q} className={`rounded-2xl border overflow-hidden ${pageSurface}`}>
                  <button type="button" onClick={() => setOpenFaq(open ? -1 : idx)} className="w-full p-5 flex items-center justify-between text-left text-sm font-bold gap-4">
                    <span>{item.q}</span>
                    <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${open ? 'rotate-180 text-amber-400' : ''}`} />
                  </button>
                  {open && <div className={`px-5 pb-5 text-xs sm:text-sm leading-relaxed ${pageMuted}`}>{item.a}</div>}
                </div>
              );
            })}
          </div>
        </div>

        {/* Collection Handoff back to FINLY */}
        <button
          type="button"
          onClick={() => onNavigate('app', 'finly')}
          className={`w-full text-left rounded-3xl p-7 border flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-cyan-400/60 transition-colors ${pageSurface}`}
        >
          <div className="flex items-center gap-4">
            <FinlyOriginalLogo size={48} className="rounded-2xl" />
            <div>
              <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-cyan-400">
                BACK TO COLLECTION · 01
              </div>
              <div className="text-xl font-extrabold">FINLY</div>
              <div className={`text-xs ${pageMuted}`}>Ad-free offline personal finance tracker, budgets &amp; PDF/CSV exports.</div>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-400">
            Explore FINLY <ArrowRight className="w-4 h-4" />
          </span>
        </button>
      </section>

      {/* Coming Soon / Closed Beta Modal */}
      {launchModalOpen && (
        <div onClick={() => setLaunchModalOpen(false)} className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div onClick={(e) => e.stopPropagation()} className={`w-full max-w-md rounded-3xl p-6 border space-y-4 shadow-2xl ${pageSurface}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FiltraOriginalLogo size={44} />
                <div>
                  <div className="font-extrabold text-base">Filtra for Android</div>
                  <div className="text-xs font-bold text-amber-400">Coming Soon · Closed Testing</div>
                </div>
              </div>
              <button type="button" onClick={() => setLaunchModalOpen(false)} className="p-1 opacity-60 hover:opacity-100">
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className={`text-xs leading-relaxed ${pageMuted}`}>
              Filtra is in final pre-release closed testing by Lakebird Software. Email us with
              &ldquo;Filtra Beta&rdquo; in the subject line for early Android access.
            </p>
            <div className="flex gap-2.5">
              <a
                href={`mailto:${STUDIO_INFO.email}?subject=Filtra%20Closed%20Beta%20Access`}
                className="flex-1 py-3 rounded-xl text-center bg-gradient-to-r from-indigo-500 to-amber-500 text-slate-950 font-extrabold text-xs"
              >
                Request Beta Access
              </a>
              <button type="button" onClick={() => setLaunchModalOpen(false)} className="px-4 py-3 rounded-xl border border-white/15 text-xs font-bold">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

// ============================================================================
// 12. MAIN LAKEBIRD SOFTWARE STUDIO APPLICATION
// ============================================================================

const parseRouteFromLocation = () => {
  try {
    const rawPath =
      (window.location.hash ? window.location.hash.replace(/^#/, '') : window.location.pathname) ||
      '/';
    const path = rawPath.toLowerCase().replace(/\/+$/, '') || '/';
    if (path === '/apps/finly') return { page: 'app', param: 'finly' };
    if (path === '/apps/gps-camera') return { page: 'app', param: 'gps-camera' };
    if (path === '/apps/filtra') return { page: 'app', param: 'filtra' };
    if (path === '/privacy/finly') return { page: 'privacy', param: 'finly' };
    if (path === '/privacy/gps-camera') return { page: 'privacy', param: 'gps-camera' };
    if (path === '/privacy/filtra') return { page: 'privacy', param: 'filtra' };
    if (path === '/privacy') return { page: 'privacy', param: 'website' };
  } catch {
    // Safe fallback inside sandboxed preview iframes
  }
  return { page: 'home', param: null };
};

const routeToPath = (page, param) => {
  if (page === 'app' && param) return `/apps/${param}/`;
  if (page === 'privacy') {
    return param && param !== 'website' ? `/privacy/${param}/` : '/privacy/';
  }
  return '/';
};

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem(STUDIO_INFO.themeKey) || 'dark';
    } catch {
      return 'dark';
    }
  });
  const [birdActive, setBirdActive] = useState(true);
  const [route, setRoute] = useState(parseRouteFromLocation);
  const [activeSection, setActiveSection] = useState('hero');
  const [portalLabel, setPortalLabel] = useState(null);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState('');
  const [cookieModalOpen, setCookieModalOpen] = useState(false);
  const [cookieConsent, setCookieConsent] = useState(() => {
    try {
      return localStorage.getItem(STUDIO_INFO.consentKey) || 'rejected';
    } catch {
      return 'rejected';
    }
  });
  const [footerSpot, setFooterSpot] = useState({ x: 50, y: 50, active: false });

  const isDark = theme === 'dark';
  const isHome = route.page === 'home';

  useEffect(() => {
    try {
      localStorage.setItem(STUDIO_INFO.themeKey, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  // Keep browser tab title & Back/Forward history synced on GitHub Pages
  useEffect(() => {
    if (route.page === 'app') {
      const app = APPS_REGISTRY.find((a) => a.slug === route.param);
      document.title = app
        ? `${app.name} — ${app.subtitle} | ${STUDIO_INFO.name}`
        : STUDIO_INFO.name;
    } else if (route.page === 'privacy') {
      const pol = PRIVACY_POLICIES[route.param] || PRIVACY_POLICIES.website;
      document.title = `${pol.title} | ${STUDIO_INFO.name}`;
    } else {
      document.title = `${STUDIO_INFO.name} — Independent Android Studio`;
    }
  }, [route]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRouteFromLocation());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('popstate', onPopState);
    window.addEventListener('hashchange', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('hashchange', onPopState);
    };
  }, []);

  // Keyboard shortcut: Cmd+K / Ctrl+K opens Command Palette
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setCmdOpen(false);
        setCookieModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Scroll spy for Homepage 3D Luminous Ribbon color choreography
  useEffect(() => {
    if (!isHome) return undefined;
    const sections = Array.from(document.querySelectorAll('[data-section-id]'));
    if (sections.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-section-id');
            if (id) setActiveSection(id);
          }
        });
      },
      { threshold: 0.35 }
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  const navigate = useCallback((page, param = null) => {
    setRoute({ page, param });
    setPortalLabel(null);
    setCmdOpen(false);
    try {
      if (window.self === window.top && window.location.protocol.startsWith('http')) {
        const nextUrl = routeToPath(page, param);
        if (window.location.pathname !== nextUrl) {
          window.history.pushState({ page, param }, '', nextUrl);
        }
      }
    } catch {
      // Ignore history errors in sandboxed iframes
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToSection = useCallback(
    (sectionId) => {
      if (route.page !== 'home') {
        setRoute({ page: 'home', param: null });
        try {
          if (window.self === window.top && window.location.protocol.startsWith('http')) {
            window.history.pushState({ page: 'home', param: null }, '', '/');
          }
        } catch {
          // Ignore history errors
        }
        window.setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }
      setCmdOpen(false);
    },
    [route.page]
  );

  const saveConsent = (val) => {
    setCookieConsent(val);
    try {
      localStorage.setItem(STUDIO_INFO.consentKey, val);
    } catch {
      // ignore storage errors
    }
    setCookieModalOpen(false);
  };

  const cmdItems = useMemo(() => {
    const base = [
      { label: 'Lakebird Studio Homepage', sub: 'Overview, Philosophy & Collection', action: () => navigate('home') },
      ...APPS_REGISTRY.map((a) => ({
        label: `${a.name} — ${a.subtitle}`,
        sub: a.tagline,
        action: () => navigate('app', a.slug)
      })),
      ...Object.values(PRIVACY_POLICIES).map((p) => ({
        label: p.title,
        sub: p.routeLabel,
        action: () => navigate('privacy', p.key)
      })),
      { label: `Switch to ${isDark ? 'Light' : 'Dark'} Mode`, sub: 'Toggle studio visual theme', action: () => { setTheme(isDark ? 'light' : 'dark'); setCmdOpen(false); } },
      { label: 'Cookie Preferences', sub: `Analytics: ${cookieConsent === 'accepted' ? 'Accepted' : 'Disabled'}`, action: () => { setCmdOpen(false); setCookieModalOpen(true); } }
    ];
    if (!cmdQuery.trim()) return base;
    const q = cmdQuery.toLowerCase();
    return base.filter((it) => it.label.toLowerCase().includes(q) || it.sub.toLowerCase().includes(q));
  }, [cmdQuery, isDark, cookieConsent, navigate]);

  return (
    <div
      className={`min-h-screen relative overflow-x-clip font-sans transition-colors duration-500 ${
        isDark ? 'bg-[#030711] text-slate-100' : 'bg-[#F3F6FB] text-slate-900'
      }`}
    >
      {/* Hidden Scrollbar Utility for Native Phone Previews & Smooth Carousels */}
      <style>{`
        .finly-no-scrollbar::-webkit-scrollbar { display: none; }
        .finly-no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {/* Homepage-Only Living World: 3D Luminous Ribbon & Living Lakebird (Disabled on Sub-Pages) */}
      {isHome && <LuminousRibbonCanvas isDark={isDark} activeSection={activeSection} />}
      {isHome && <LakebirdCanvas birdActive={birdActive} />}
      <OpticalCursor portalLabel={portalLabel} />

      {/* ================================================================== */}
      {/* UNIFIED FLOATING GLASS COMMAND DOCK HEADER (IDENTICAL ON ALL PAGES) */}
      {/* ================================================================== */}
      <header className="fixed top-3 sm:top-4 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none">
        <div
          className={`pointer-events-auto max-w-5xl mx-auto h-14 sm:h-16 px-4 sm:px-6 rounded-2xl border backdrop-blur-xl flex items-center justify-between gap-3 shadow-2xl transition-colors ${
            isDark
              ? 'bg-[#070E1C]/78 border-white/15 shadow-black/45'
              : 'bg-white/82 border-slate-200/90 shadow-slate-900/10'
          }`}
        >
          <button
            type="button"
            onClick={() => navigate('home')}
            className="text-left focus:outline-none hover:opacity-90 transition-opacity shrink-0"
            aria-label="Lakebird Software Home"
          >
            <LakebirdWordmark size="md" isDark={isDark} />
          </button>

          <nav className="hidden md:flex items-center gap-6 text-xs font-bold">
            <button type="button" onClick={() => navigateToSection('studio')} className="hover:text-sky-400 transition-colors">
              Studio
            </button>
            <button type="button" onClick={() => navigateToSection('collection')} className="hover:text-sky-400 transition-colors">
              Applications
            </button>
            <button type="button" onClick={() => navigateToSection('philosophy')} className="hover:text-sky-400 transition-colors">
              Philosophy
            </button>
            <button type="button" onClick={() => navigateToSection('contact')} className="hover:text-sky-400 transition-colors">
              Contact
            </button>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setBirdActive((v) => !v)}
              title="Toggle Living Lakebird Mode on Homepage"
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-[11px] font-bold border transition-colors ${
                birdActive
                  ? 'bg-sky-500/15 border-sky-400/35 text-sky-300'
                  : isDark
                  ? 'bg-white/5 border-white/15 text-slate-400'
                  : 'bg-slate-100 border-slate-200 text-slate-600'
              }`}
            >
              <Bird className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">Bird: {birdActive ? 'Active' : 'Calm'}</span>
            </button>

            <button
              type="button"
              onClick={() => setTheme(isDark ? 'light' : 'dark')}
              aria-label="Toggle Dark or Light Mode"
              className={`p-2 rounded-xl border transition-colors ${
                isDark
                  ? 'bg-white/5 border-white/15 text-amber-300 hover:border-amber-400/50'
                  : 'bg-slate-100 border-slate-200 text-slate-700 hover:border-sky-400'
              }`}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              aria-label="Open Command Palette"
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-mono font-bold border transition-colors ${
                isDark
                  ? 'bg-white/5 border-white/15 text-slate-300 hover:border-sky-400/50'
                  : 'bg-slate-100 border-slate-200 text-slate-700 hover:border-sky-400'
              }`}
            >
              <Command className="w-3.5 h-3.5" />
              <span>K</span>
            </button>
          </div>
        </div>
      </header>

      {/* ================================================================== */}
      {/* ACTIVE ROUTE VIEW */}
      {/* ================================================================== */}
      {route.page === 'home' && (
        <main className="relative z-10 pt-28 sm:pt-36 pb-16">
          {/* HERO */}
          <section data-section-id="hero" className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-24 sm:pb-32">
            <div className="max-w-3xl space-y-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-mono font-bold uppercase tracking-widest bg-sky-500/15 text-sky-300 border border-sky-400/30">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                INDEPENDENT ANDROID STUDIO · {STUDIO_INFO.location}
              </div>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-[-0.035em] leading-[1.03]">
                Thoughtful mobile software,{' '}
                <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-amber-300 bg-clip-text text-transparent">
                  crafted for quiet clarity.
                </span>
              </h1>
              <p className={`text-base sm:text-xl leading-relaxed max-w-2xl ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                Lakebird Software builds fast, offline-first Android utilities designed around real
                everyday routines — respecting your attention, battery, and privacy.
              </p>
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => navigateToSection('collection')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-extrabold text-sm bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 shadow-xl shadow-cyan-500/20 hover:scale-[1.02] transition-transform"
                >
                  Explore Applications <ArrowRight className="w-4 h-4" />
                </button>
                <GooglePlayBadge
                  href={STUDIO_INFO.playStoreDevUrl}
                  subtitle="DEVELOPER PAGE ON"
                  title="Google Play"
                />
              </div>
            </div>
          </section>

          {/* THE STUDIO */}
          <section id="studio" className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
            <div
              data-bird-perch
              className={`rounded-[2.4rem] p-7 sm:p-12 border backdrop-blur-xl grid lg:grid-cols-12 gap-8 items-center ${
                isDark ? 'bg-[#070D1A]/62 border-white/15' : 'bg-white/85 border-slate-200 shadow-lg'
              }`}
            >
              <div className="lg:col-span-5 space-y-3">
                <div className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">
                  THE STUDIO
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                  Calm tools built to last.
                </h2>
              </div>
              <div className="lg:col-span-7 space-y-4">
                <p className={`text-sm sm:text-base leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  Every Lakebird app starts with one everyday friction — tracking daily spending,
                  documenting field locations with accuracy, or filtering notification noise — and
                  solves it locally on your device without bloat or dark patterns.
                </p>
                <div className="grid sm:grid-cols-3 gap-3 pt-1">
                  {APPS_REGISTRY.map((a) => (
                    <button
                      key={a.slug}
                      type="button"
                      onClick={() => navigate('app', a.slug)}
                      className={`rounded-2xl p-4 border text-left transition-all hover:-translate-y-0.5 ${
                        isDark ? 'bg-white/5 border-white/10 hover:border-sky-400/50' : 'bg-slate-50 border-slate-200 hover:border-sky-400'
                      }`}
                    >
                      <div className="text-[10px] font-mono font-bold tracking-widest" style={{ color: a.accentPrimary }}>
                        {a.realLifePill}
                      </div>
                      <div className="text-sm font-extrabold mt-1">{a.name}</div>
                      <div className={`text-[11px] mt-1 line-clamp-2 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                        {a.tagline}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* PRODUCT COLLECTION */}
          <section id="collection" className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
            <div className="max-w-2xl space-y-2 mb-10">
              <div className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
                PRODUCT COLLECTION · 03 APPLICATIONS
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
                Engineered for real life.
              </h2>
            </div>

            {APPS_REGISTRY.map((app) => (
              <AppMonolith
                key={app.slug}
                app={app}
                isDark={isDark}
                onEnter={(slug) => navigate('app', slug)}
                onHoverPortal={setPortalLabel}
              />
            ))}
          </section>

          {/* GUIDING PRINCIPLES */}
          <section id="philosophy" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 space-y-8">
            <div className="max-w-2xl space-y-2">
              <div className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
                PHILOSOPHY
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Three principles behind every release.
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-5">
              {GUIDING_PILLARS.map((p) => (
                <GuidingPillarCard key={p.num} pillar={p} isDark={isDark} />
              ))}
            </div>
          </section>

          {/* CONTACT */}
          <section id="contact" data-section-id="footer" className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
            <div
              className={`rounded-[2.4rem] p-8 sm:p-12 border backdrop-blur-xl flex flex-col md:flex-row md:items-center justify-between gap-6 ${
                isDark ? 'bg-[#070D1A]/65 border-white/15' : 'bg-white/88 border-slate-200 shadow-lg'
              }`}
            >
              <div className="space-y-2 max-w-xl">
                <div className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-sky-400">
                  DIRECT STUDIO SUPPORT
                </div>
                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                  Have feedback or a feature idea?
                </h2>
                <p className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  Write directly to Lakebird Software — every message is read and answered personally.
                </p>
              </div>
              <a
                href={`mailto:${STUDIO_INFO.email}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl text-xs sm:text-sm font-extrabold bg-gradient-to-r from-sky-400 to-amber-300 text-slate-950 shrink-0 hover:scale-[1.02] transition-transform"
              >
                <Mail className="w-4 h-4" /> {STUDIO_INFO.email}
              </a>
            </div>
          </section>
        </main>
      )}

      {route.page === 'app' && route.param === 'finly' && (
        <FinlyDedicatedPage isDark={isDark} onNavigate={navigate} />
      )}

      {route.page === 'app' && route.param === 'gps-camera' && (
        <GpsCameraDedicatedPage isDark={isDark} onNavigate={navigate} />
      )}

      {route.page === 'app' && route.param === 'filtra' && (
        <FiltraDedicatedPage isDark={isDark} onNavigate={navigate} />
      )}

      {route.page === 'privacy' && (
        <PrivacyPolicyView
          policyKey={route.param || 'website'}
          isDark={isDark}
          onNavigate={navigate}
          onOpenCookies={() => setCookieModalOpen(true)}
        />
      )}

      {/* ================================================================== */}
      {/* UNIFIED SINGLE-ROW CURSOR-LIT STUDIO FOOTER (ZERO MOBILE OVERFLOW) */}
      {/* ================================================================== */}
      <footer
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setFooterSpot({
            x: ((e.clientX - r.left) / Math.max(1, r.width)) * 100,
            y: ((e.clientY - r.top) / Math.max(1, r.height)) * 100,
            active: true
          });
        }}
        onMouseLeave={() => setFooterSpot((s) => ({ ...s, active: false }))}
        className={`relative z-10 border-t overflow-hidden transition-colors ${
          isDark ? 'bg-[#040812]/95 border-white/10 text-slate-200' : 'bg-white/95 border-slate-200 text-slate-800'
        }`}
      >
        {/* Cursor-Lit Ambient Spotlight */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: footerSpot.active ? 1 : 0.35,
            background: `radial-gradient(460px circle at ${footerSpot.x}% ${footerSpot.y}%, ${
              isDark ? 'rgba(56,189,248,0.14)' : 'rgba(14,165,233,0.1)'
            }, transparent 68%)`
          }}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-14 pb-8 space-y-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-xs">
            {/* Col 1: Studio */}
            <div className="space-y-3">
              <LakebirdWordmark size="sm" isDark={isDark} />
              <p className={`leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                Independent Android studio crafting calm, private, offline-first mobile utilities.
              </p>
              <a
                href={`mailto:${STUDIO_INFO.email}`}
                className="inline-flex items-center gap-1.5 font-semibold text-sky-400 hover:underline break-all"
              >
                <Mail className="w-3.5 h-3.5 shrink-0" /> {STUDIO_INFO.email}
              </a>
            </div>

            {/* Col 2: Applications */}
            <div className="space-y-3">
              <div className="font-mono text-[10.5px] font-bold uppercase tracking-widest text-sky-400">
                Applications
              </div>
              <ul className="space-y-2 font-semibold">
                {APPS_REGISTRY.map((a) => (
                  <li key={a.slug}>
                    <button type="button" onClick={() => navigate('app', a.slug)} className="hover:text-sky-400 transition-colors">
                      {a.index} · {a.name} ({a.subtitle})
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Privacy Policies */}
            <div className="space-y-3">
              <div className="font-mono text-[10.5px] font-bold uppercase tracking-widest text-sky-400">
                Privacy Policies
              </div>
              <ul className="space-y-2 font-semibold">
                {Object.values(PRIVACY_POLICIES).map((p) => (
                  <li key={p.key}>
                    <button type="button" onClick={() => navigate('privacy', p.key)} className="hover:text-sky-400 transition-colors">
                      {p.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 4: Studio & Controls */}
            <div className="space-y-3">
              <div className="font-mono text-[10.5px] font-bold uppercase tracking-widest text-sky-400">
                Studio &amp; Controls
              </div>
              <ul className="space-y-2 font-semibold">
                <li>
                  <button type="button" onClick={() => setCookieModalOpen(true)} className="inline-flex items-center gap-1.5 hover:text-sky-400 transition-colors">
                    <Cookie className="w-3.5 h-3.5" /> Cookie Preferences
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setCmdOpen(true)} className="inline-flex items-center gap-1.5 hover:text-sky-400 transition-colors">
                    <Command className="w-3.5 h-3.5" /> Quick Palette (⌘K)
                  </button>
                </li>
                <li>
                  <a
                    href={STUDIO_INFO.playStoreDevUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-sky-400 transition-colors"
                  >
                    Google Play Developer <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Responsive Single-Row Auto-Scaling LAKEBIRD SOFTWARE Vector Wordmark */}
          <div className="w-full pt-4 border-t border-white/10">
            <svg viewBox="0 0 1200 130" className="w-full h-auto select-none" aria-label="LAKEBIRD SOFTWARE">
              <defs>
                <radialGradient id="footerWordSpot" cx={`${footerSpot.x}%`} cy={`${footerSpot.y}%`} r="45%">
                  <stop offset="0%" stopColor={isDark ? '#7DD3FC' : '#0284C7'} stopOpacity="0.95" />
                  <stop offset="50%" stopColor={isDark ? '#E2E8F0' : '#334155'} stopOpacity="0.48" />
                  <stop offset="100%" stopColor={isDark ? '#475569' : '#94A3B8'} stopOpacity="0.22" />
                </radialGradient>
              </defs>
              <text
                x="600"
                y="98"
                textAnchor="middle"
                fill="url(#footerWordSpot)"
                fontSize="84"
                fontWeight="900"
                letterSpacing="12"
                fontFamily="system-ui, -apple-system, sans-serif"
              >
                LAKEBIRD SOFTWARE
              </text>
            </svg>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-center text-[11px] font-mono text-slate-400">
            <span>© 2026 Lakebird Software · Stay curious. Keep creating.</span>
            <span>{STUDIO_INFO.location}</span>
          </div>
        </div>
      </footer>

      {/* ================================================================== */}
      {/* COMMAND PALETTE (⌘K) MODAL */}
      {/* ================================================================== */}
      {cmdOpen && (
        <div onClick={() => setCmdOpen(false)} className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-start justify-center pt-20 px-4">
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-lg rounded-3xl border overflow-hidden shadow-2xl ${
              isDark ? 'bg-[#08101E] border-white/15 text-white' : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <div className={`px-4 py-3.5 border-b flex items-center gap-3 ${isDark ? 'border-white/10' : 'border-slate-200'}`}>
              <Search className="w-4 h-4 text-sky-400 shrink-0" />
              <input
                type="text"
                autoFocus
                value={cmdQuery}
                onChange={(e) => setCmdQuery(e.target.value)}
                placeholder="Jump to FINLY, GPS Camera, Filtra, Privacy..."
                className="w-full bg-transparent text-sm outline-none"
              />
              <button type="button" onClick={() => setCmdOpen(false)} className="p-1 opacity-60 hover:opacity-100">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {cmdItems.map((it) => (
                <button
                  key={it.label}
                  type="button"
                  onClick={it.action}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl flex items-center justify-between gap-2 transition-colors ${
                    isDark ? 'hover:bg-white/10' : 'hover:bg-slate-100'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-xs font-bold truncate">{it.label}</div>
                    <div className="text-[11px] opacity-60 truncate">{it.sub}</div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* COOKIE PREFERENCES MODAL (ANALYTICS OFF BY DEFAULT) */}
      {/* ================================================================== */}
      {cookieModalOpen && (
        <div onClick={() => setCookieModalOpen(false)} className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-md rounded-3xl p-6 border space-y-4 shadow-2xl ${
              isDark ? 'bg-[#08101E] border-white/15 text-white' : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-extrabold text-base">
                <Cookie className="w-5 h-5 text-amber-400" /> Cookie Preferences
              </div>
              <button type="button" onClick={() => setCookieModalOpen(false)} className="p-1 opacity-60 hover:opacity-100">
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              Essential local preferences (theme &amp; consent choice) stay in your browser. Optional
              Analytics cookies are disabled by default unless you accept them below.
            </p>
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => saveConsent('rejected')}
                className={`flex-1 py-2.5 rounded-xl text-xs font-bold border ${
                  cookieConsent !== 'accepted' ? 'border-sky-400 bg-sky-500/15 text-sky-300' : 'border-white/15'
                }`}
              >
                Keep Disabled
              </button>
              <button
                type="button"
                onClick={() => saveConsent('accepted')}
                className="flex-1 py-2.5 rounded-xl text-xs font-extrabold bg-gradient-to-r from-sky-400 to-amber-300 text-slate-950"
              >
                Accept Cookies
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
