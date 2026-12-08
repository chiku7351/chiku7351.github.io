// Edit this file with your own details before deploying to Netlify / GitHub Pages / Vercel.
// You can also use the "Personalize" button inside the page to preview changes and download an updated config.js.

window.PORTFOLIO_CONFIG = {
  brandName: "Abhishek Kumar",
  ownerName: "Abhishek Kumar",
  roleBadge: "AI Reels • Hindi–English Content • Docs Studio",
  location: "India (IST) • Serving Global & Indian Clients",
  availability: "Open for Freelance Projects & Monthly Retainers",
  heroHeadline: "High-Retention AI Reels, Natural Hindi–English Content & Clean PDF Docs.",
  heroSubtext:
    "I help creators, educators, and growing brands turn raw ideas into scroll-stopping vertical videos, culturally accurate Hindi/English copy, and publication-ready PDFs — delivered in 24–48 hours.",
  whatsappNumber: "919563387478", // Country code + digits (no + or spaces)
  email: "ak3701071@gmail.com",
  fiverrUrl: "#contact", // Replace with your Fiverr profile link once live
  upworkUrl: "#contact", // Replace with your Upwork profile link once live
  linkedinUrl: "#contact", // Replace with your LinkedIn profile link
  defaultCurrency: "INR", // "INR" or "USD"

  demoReels: [
    {
      id: "finance-motion",
      title: "Finance & Wealth Motion-Card Reel",
      niche: "Finance / Podcasts / Coaching",
      language: "Hindi + English",
      duration: "22s • 1080×1920",
      videoSrc: "./assets/demos/finance_sample.mp4",
      posterSrc: "./assets/demos/finance_poster.jpg",
      highlights: [
        "Animated 50/30/20 & compounding charts",
        "Devanagari Hindi + English hook cards",
        "Studio-equalized AI voiceover & UI SFX"
      ]
    },
    {
      id: "motion-ui",
      title: "Motion UI & Kinetic Storytelling Reel",
      niche: "Storytelling / Edutainment",
      language: "Hindi + Hinglish",
      duration: "50s • 1080×1920",
      videoSrc: "./assets/demos/motion_demo.mp4",
      posterSrc: "./assets/demos/motion_poster.jpg",
      highlights: [
        "Custom Python motion-card animations",
        "Devanagari + bold English hook typography",
        "Automated multi-layer pacing & audio sync"
      ]
    },
    {
      id: "natural-facts",
      title: "Cinematic Faceless Facts & Voiceover Reel",
      niche: "Infotainment / YouTube Shorts",
      language: "Hindi (AI Voiceover)",
      duration: "27s • 1080×1920",
      videoSrc: "./assets/demos/natural_facts.mp4",
      posterSrc: "./assets/demos/natural_poster.jpg",
      highlights: [
        "Natural Hindi neural voiceover",
        "Word-timed high-contrast yellow subtitles",
        "Ready for Reels, Shorts & Facebook Reels"
      ]
    }
  ],

  pricingPlans: [
    {
      id: "starter",
      name: "Starter Trial Pack",
      badge: "Low-Risk First Order",
      inr: "₹499",
      usd: "$10",
      unit: "per deliverable",
      desc: "Best for testing quality before committing to a monthly package.",
      features: [
        "1 Edited / AI-Motion Reel (up to 60s) OR",
        "Up to 1,000 words English ↔ Hindi Translation / Copy OR",
        "Up to 10-page Clean PDF / Notes Formatting",
        "24–48 hour turnaround + 2 revisions"
      ],
      featured: false
    },
    {
      id: "growth",
      name: "Creator Growth Bundle",
      badge: "Most Popular",
      inr: "₹5,999",
      usd: "$95",
      unit: "8-piece bundle",
      desc: "Consistent weekly short-form content & bilingual copy without agency overhead.",
      features: [
        "8 Vertical Reels / Shorts (1080×1920) with dynamic captions",
        "Hook-optimized Hindi, Hinglish or English scripts included",
        "AI voiceover + background music + SFX mixing",
        "8 matching titles, captions & hashtag sets",
        "Priority delivery (first batch in 48h)"
      ],
      featured: true
    },
    {
      id: "autopilot",
      name: "Monthly Autopilot Retainer",
      badge: "Best Value",
      inr: "₹14,999",
      usd: "$240",
      unit: "per month",
      desc: "End-to-end monthly content engine for coaches, podcasters & D2C brands.",
      features: [
        "20 Custom Reels / Shorts per month (from raw clips or scripts)",
        "Complete bilingual Hindi–English captions & translations",
        "2 Lead-Magnet PDFs / Slide Decks / Study Guides per month",
        "Automated formatting & content calendar tracker",
        "Dedicated WhatsApp/Slack updates & 24h express revisions"
      ],
      featured: false
    }
  ],

  writingSamples: [
    {
      id: "transcreation",
      tag: "English → Hindi Transcreation",
      title: "SaaS & EdTech Brand Copy Localization",
      subtitle: "Natural, high-converting Hindi that sounds human — not literal machine translation.",
      sourceLabel: "Original English Copy",
      sourceText:
        "Stop wasting 4 hours a day formatting notes. Turn messy PDFs and raw lectures into structured, exam-ready revision guides in minutes.",
      targetLabel: "Localized Hindi Transcreation (Devanagari)",
      targetText:
        "नोट्स सजाने में रोज़ के 4 घंटे बर्बाद करना बंद करें। अपनी बिखरी हुई PDFs और लेक्चर नोट्स को मिनटों में सटीक, रिविज़न-रेडी स्टडी गाइड में बदलें।",
      whyItWorks:
        "Preserves urgency and rhythm ('बिखरी हुई PDFs', 'रिविज़न-रेडी') while keeping natural Indian bilingual terms readers immediately trust."
    },
    {
      id: "reel-script",
      tag: "Viral Hinglish Reel Script",
      title: "45-Second Retention Script + Beat Breakdown",
      subtitle: "Structured with 3-second pattern interrupt, visual cues, and soft CTA.",
      sourceLabel: "Script & Timing Breakdown",
      sourceText:
        "[0–3s HOOK — Visual: Split screen chaos vs clean reel]\nVO: \"90% creators ek hi galti ki wajah se 200 views pe atak jaate hain — aur woh editing nahi hai.\"\n\n[4–18s VALUE — Visual: Fast bold yellow captions + sound rise]\nVO: \"Log pehle 3 second me decide kar lete hain ki rukna hai ya scroll karna hai. Agar aapka intro 'Hello dosto welcome back' hai, toh audience wahi chali gayi.\"\n\n[19–36s FRAMEWORK — Visual: 3 animated rule cards]\nVO: \"Har Reel ko 3 cheezon se start karo: Ek bold claim, ek visual pattern change, aur har 2 second me clean dynamic subtitle.\"\n\n[37–45s CTA]\nVO: \"Agli 5 Reels me ye try karo — aur agar ready-made retention templates chahiye, comment karo 'REEL'.\"",
      targetLabel: "Deliverables Included for Client",
      targetText:
        "• Hook rewrite (3 variations for A/B testing)\n• Word-timed .ASS / .SRT subtitle file\n• On-screen Devanagari/Hinglish text callouts\n• Ready-to-post Instagram & YouTube Shorts description + tags",
      whyItWorks:
        "Eliminates slow intros, pairs spoken beats with on-screen motion triggers, and drives comments organically."
    },
    {
      id: "pdf-doc",
      tag: "PDF & Document Formatting",
      title: "Lead Magnet / Coaching Guide Formatting",
      subtitle: "Clean hierarchy, callout boxes, comparison tables & mobile-friendly typography.",
      sourceLabel: "Raw Unformatted Input (Before)",
      sourceText:
        "client onboarding checklist: step 1 get brand logo and colors. step 2 collect 5 raw clips or script doc. step 3 agree on language hindi english hinglish. payment 50 percent advance remaining on final delivery.",
      targetLabel: "Formatted Client Brief Structure (After)",
      targetText:
        "SECTION 01 — BRAND & ASSET INTAKE\n• Brand Kit: Logo (PNG/SVG), primary hex colors, font preference\n• Raw Material: Google Drive link (raw clips / long YouTube URL / rough script)\n• Language Mode: Pure Hindi (Devanagari) | Hinglish | English\n\nSECTION 02 — DELIVERY & MILESTONE TERMS\n• Turnaround: 24–48 hours per batch\n• Revisions: 2 included rounds (captions, pacing, copy tweaks)\n• Payment Terms: 50% project kickoff, 50% upon watermarked preview approval",
      whyItWorks:
        "Turns messy text dumps into executive-ready PDFs, coaching e-books, and client onboarding packets readable on any mobile screen."
    }
  ]
};
