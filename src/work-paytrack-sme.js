import './style.css'
import coverImg from './assets/paytrack-sme-cover.webp'
import { renderCaseStudy } from './case-study-template.js'

renderCaseStudy({
  video: '/assets/videos/paytrack-sme-walkthrough.mp4',
  videoPoster: '/assets/videos/paytrack-sme-walkthrough-poster.jpg',
  ...{
  "title": "PayTrack SME",
  "category": "Fintech / Designed + Built",
  "summary": "A lightweight digital payment management system for small businesses. I designed it in Figma and built it with HTML, CSS, JavaScript and Supabase as the final project for my Postgraduate Diploma (PGD) in Information Technology. The research behind it, a case study of two Abuja SMEs, is published in the International Journal of Research and Scientific Innovation (IJRSI).",
  "meta": [
    {
      "label": "Role",
      "value": "Product design + development"
    },
    {
      "label": "Project",
      "value": "IT PGD project, published in IJRSI"
    },
    {
      "label": "Users",
      "value": "Small business admins"
    },
    {
      "label": "Stack",
      "value": "HTML, CSS, JS, Supabase"
    }
  ],
  "liveLink": "https://paytrack-sme.vercel.app",
  "overviewTitle": "Helping small businesses know who has paid, and who has not.",
  "overview": [
    "Many SMEs track customer payments across bank alerts, WhatsApp and spreadsheets, which makes it hard to know what is outstanding or to match a transfer to the right invoice.",
    "PayTrack gives a business one place to raise payment requests, record transactions, reconcile them against bank references and report on what has been collected.",
    "I designed every flow in Figma first, from onboarding to settings, then built the working app step by step with vanilla JavaScript and a Supabase database, deployed on Vercel.",
    "The two businesses in the study were <a href=\"/work-as5-group.html\" class=\"text-[#3082BE] hover:underline\">AS5 Group</a>, a real estate and construction company, and <a href=\"/work-sabali.html\" class=\"text-[#3082BE] hover:underline\">Sabali Limited</a>, an agricultural trading company. I mapped how each handled customer payments before deciding what PayTrack should do."
  ],
  "publication": {
    "title": "Development of a Digital Payment Management System for the Operational Efficiency of SMEs in Abuja",
    "journal": "International Journal of Research and Scientific Innovation (IJRSI)",
    "details": "Vol. 13, Issue 10, pp. 5616–5625 · Published 17 November 2026",
    "authors": "Ayobami Gegeoju, Dr. Temitope Olufunmi Atoyebi, Dr. Ridwan Olayinka Kolapo (Nile University of Nigeria)",
    "doi": "10.51244/IJRSI.2026.1310000246",
    "url": "https://rsisinternational.org/journals/ijrsi/view/development-of-a-digital-payment-management-system-for-the-operational-efficiency-of-smes-in-abuja",
    "pdf": "https://rsisinternational.org/journals/ijrsi/uploads/vol13-iss10-pg5616-5625-202611_pdf.pdf",
    "summary": [
      "The paper documents the research behind PayTrack. Through process mapping, problem ratings and task-time estimates with the people who oversee customer payments, it found the same pain points in both businesses: manual recording, poor visibility of payment history and outstanding balances, slow retrieval of old transactions and difficult reconciliation.",
      "All thirteen predefined functional tests passed in the final build. The study concludes that a focused payment-management layer improves traceability and consistency without replacing the payment channels or accounting tools a business already uses."
    ]
  },
  "sections": [
    {
      "title": "Payment requests",
      "desc": "Create a request for a customer with a purpose and amount, then track it from pending to partially paid to paid."
    },
    {
      "title": "Reconciliation",
      "desc": "Match each recorded payment to an external bank reference and flag the ones that need review."
    },
    {
      "title": "Overview + reports",
      "desc": "Totals received, outstanding and overdue at a glance, with a collections chart and a needs-attention list."
    },
    {
      "title": "Multi-business",
      "desc": "Switch between businesses from the sidebar, each with its own customers and records."
    },
    {
      "title": "Built, not just designed",
      "desc": "Implemented in HTML, CSS and vanilla JavaScript on Supabase, one confirmed step at a time."
    }
  ],
  "screens": [
    {
      "title": "Overview dashboard",
      "image": "/assets/projects/paytrack-sme-1.webp"
    },
    {
      "title": "Sign in",
      "image": "/assets/projects/paytrack-sme-2.webp"
    },
    {
      "title": "Customers",
      "image": "/assets/projects/paytrack-sme-3.webp"
    },
    {
      "title": "Payment requests",
      "image": "/assets/projects/paytrack-sme-4.webp"
    },
    {
      "title": "Reconciliation",
      "image": "/assets/projects/paytrack-sme-5.webp"
    }
  ],
  "screensTitle": "Every flow designed before it was built.",
  "screensNote": "Figma screens with sample data.",
  "stack": [
    "Figma",
    "HTML",
    "CSS",
    "JavaScript",
    "Supabase",
    "Vercel",
    "GitHub"
  ],
  "outcome": "A working payment system for small businesses, designed and built end to end by one person.",
  "slug": "paytrack-sme"
},
  image: coverImg
})
