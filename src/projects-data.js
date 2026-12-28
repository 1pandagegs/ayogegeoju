// One list of every project, shared by the homepage and the Work page.
// `tags` decide which Work tabs a project appears in; `featured` puts it on the homepage.

import coverageTrackrCover from './assets/coverage-trackr-cover.webp'
import swiftEntryCover from './assets/swiftentry-cover.webp'
import homeAndAbroadCover from './assets/home-and-abroad-cover.webp'
import resourceTrackrCover from './assets/resource-trackr-cover.webp'
import sydaarLmsCover from './assets/sydaar-lms-cover.webp'
import mundayneCover from './assets/mundayne-cover.webp'
import nuellizCover from './assets/nuelliz-launch-tracker-cover.webp'
import nuellizPlatformCover from './assets/nuelliz-platform-cover.webp'
import gojuDesignCover from './assets/goju-design-cover.webp'
import sabaliCover from './assets/sabali-limited-cover.webp'
import manorrCover from './assets/manorr-cover.webp'
import amfhCover from './assets/a-message-for-her-cover.webp'
import hemoTrackrCover from './assets/hemotrackr-cover.webp'
import nepalCover from './assets/nepal-dashboard-cover.webp'
import paytrackCover from './assets/paytrack-sme-cover.webp'
import pathfinderCover from './assets/pathfinder-ai-cover.webp'
import babylonCover from './assets/babylon-purse-cover.webp'
import gmptCover from './assets/gmpt-cover.webp'
import as5Cover from './assets/as5-group-cover.webp'
import skillsCover from './assets/claude-skills-cover.webp'
import jonzeeCover from './assets/jonzee-world-cover.webp'
// n8n AI automation demos
import n8nMeetingNotesToTasksCover from './assets/n8n-meeting-notes-to-tasks-cover.webp'
import n8nLeadQualifierCover from './assets/n8n-lead-qualifier-cover.webp'
import n8nDocsSupportChatbotCover from './assets/n8n-docs-support-chatbot-cover.webp'
import n8nContentRepurposerCover from './assets/n8n-content-repurposer-cover.webp'
import n8nInvoiceReaderCover from './assets/n8n-invoice-reader-cover.webp'
import n8nInboxSorterCover from './assets/n8n-inbox-sorter-cover.webp'
import n8nUpworkJobFinderCover from './assets/n8n-upwork-job-finder-cover.webp'
import n8nWhatsappOrderAssistantCover from './assets/n8n-whatsapp-order-assistant-cover.webp'
import n8nBrandContentStudioCover from './assets/n8n-brand-content-studio-cover.webp'
import n8nImageTo3DCover from './assets/n8n-image-to-3d-cover.webp'
import n8nAiAdStudioCover from './assets/n8n-ai-ad-studio-cover.webp'

export const workTabs = [
  { label: 'Featured', value: 'featured' },
  { label: 'Product Design', value: 'product' },
  { label: 'Design + Code', value: 'code' },
  { label: 'AI Projects', value: 'ai' },
  { label: 'Brand & Illustration', value: 'brand' }
]

export const projects = [
  {
    title: 'Nuelliz Platform',
    tags: ['product'],
    featured: true,
    label: 'Staffing / Verification Platform · 0 to 1',
    desc: 'An MVP for verified domestic staffing in Abuja: ops console, client app, worker intake and an offline field app for home-visit checks.',
    href: '/work-nuelliz-platform.html',
    image: nuellizPlatformCover
  },
  {
    title: 'Home and Abroad',
    tags: ['product'],
    featured: true,
    label: 'PropTech / Government Platform',
    desc: 'A NIDCOM-backed real estate platform helping Nigerians in the diaspora buy property at home with more trust and clarity.',
    href: '/work-home-and-abroad.html',
    image: homeAndAbroadCover
  },
  {
    title: 'Nepal Immunization Dashboard',
    tags: ['product'],
    featured: true,
    label: 'Public Health / Government',
    desc: 'An accountability framework dashboard that tracks governance, finance and programme indicators for national immunization in Nepal.',
    href: '/work-nepal-dashboard.html',
    image: nepalCover
  },
  {
    title: 'SYDAAR LMS',
    tags: ['product'],
    featured: true,
    label: 'EdTech / Gamified Learning',
    desc: 'A gamified learning app with courses, quizzes, badges and leaderboards, with a white-label version built for Amref.',
    href: '/work-sydaar-lms.html',
    image: sydaarLmsCover
  },
  {
    title: 'Pathfinder AI',
    tags: ['ai', 'code'],
    featured: true,
    label: 'AI Product / Designed + Built',
    desc: 'A career intelligence tool that finds international roles, checks visa and remote eligibility with evidence, and drafts tailored CVs with AI.',
    href: '/work-pathfinder-ai.html',
    image: pathfinderCover
  },
  {
    title: 'PayTrack SME',
    tags: ['code', 'product'],
    featured: true,
    label: 'Fintech / Published Research',
    desc: 'My IT postgraduate diploma project, now a published paper: a payment management system for small businesses, with payment requests, reconciliation and reports.',
    href: '/work-paytrack-sme.html',
    image: paytrackCover
  },
  {
    title: 'Coverage Trackr',
    tags: ['product'],
    featured: true,
    label: 'Public Health / Micro-Planning',
    desc: 'A micro-planning platform for intervention planning, data collection and coverage visibility, localised for Nigeria and Sierra Leone.',
    href: '/work-coverage-trackr.html',
    image: coverageTrackrCover
  },
  {
    title: 'Hemo Trackr',
    tags: ['product'],
    label: 'HealthTech / System Design',
    desc: 'A blood inventory and donor management system linking blood banks, donors and health facilities.',
    href: '/work-hemo-trackr.html',
    image: hemoTrackrCover
  },
  {
    title: 'SwiftEntry',
    tags: ['product'],
    label: 'Visitor Management System',
    desc: 'A visitor management product for check-in, tracking, access control and operational visibility.',
    href: '/work-swiftentry.html',
    image: swiftEntryCover
  },
  {
    title: 'Manorr',
    tags: ['product'],
    label: 'Real Estate / Estate Operations',
    desc: 'A unified platform for managing estate occupants, visitors and movement within residential communities.',
    href: '/work-manorr.html',
    image: manorrCover
  },
  {
    title: 'Resource Trackr',
    tags: ['product'],
    label: 'Partner Resource Management',
    desc: 'A partner resource tracking platform for monitoring resources, partners, allocation and operational movement.',
    href: '/work-prmt.html',
    image: resourceTrackrCover
  },
  {
    title: 'Babylon Purse',
    tags: ['code'],
    label: 'Personal Finance / Next.js + Supabase',
    desc: 'An income and expense ledger built on the money rules of The Richest Man in Babylon: save first, clear debt, control spending.',
    href: '/work-babylon-purse.html',
    image: babylonCover
  },
  {
    title: 'GM-PT',
    tags: ['code'],
    label: 'Mobile App / React Native',
    desc: 'An offline-first project tracker for iOS and Android built around one rule: finish what you are working on before starting something new.',
    href: '/work-gmpt.html',
    image: gmptCover
  },
  {
    title: 'AS5 Group',
    tags: ['code'],
    label: 'Real Estate / Hand-coded Website',
    desc: 'The production website for an Abuja real estate development and construction company, hand-coded with no framework.',
    href: '/work-as5-group.html',
    image: as5Cover
  },
  {
    title: "Meeting Notes to Tasks",
    tags: ['ai'],
    label: "AI Automation / n8n",
    desc: "Paste meeting notes and AI pulls out every action item with an owner, due date and priority, then saves them to a task table.",
    href: '/work-n8n-meeting-notes-to-tasks.html',
    image: n8nMeetingNotesToTasksCover
  },
  {
    title: "AI Lead Qualifier",
    tags: ['ai'],
    label: "AI Automation / n8n",
    desc: "A lead form that scores every enquiry from 0 to 100, labels it hot, warm or cold, and suggests the next step before anyone replies.",
    href: '/work-n8n-lead-qualifier.html',
    image: n8nLeadQualifierCover
  },
  {
    title: "Docs Support Chatbot",
    tags: ['ai'],
    label: "AI Automation / n8n",
    desc: "A website chat assistant that answers only from the business's own documents and hands off to a person when the answer isn't there.",
    href: '/work-n8n-docs-support-chatbot.html',
    image: n8nDocsSupportChatbotCover
  },
  {
    title: "Content Repurposer",
    tags: ['ai'],
    label: "AI Automation / n8n",
    desc: "Turns one blog post or video script into a LinkedIn post, an X thread, an Instagram caption and a WhatsApp broadcast in one go.",
    href: '/work-n8n-content-repurposer.html',
    image: n8nContentRepurposerCover
  },
  {
    title: "AI Invoice Reader",
    tags: ['ai'],
    label: "AI Automation / n8n",
    desc: "Upload a PDF invoice and AI reads the vendor, number, dates, line items and totals, checks the maths, and saves it as a row.",
    href: '/work-n8n-invoice-reader.html',
    image: n8nInvoiceReaderCover
  },
  {
    title: "AI Inbox Sorter",
    tags: ['ai'],
    label: "AI Automation / n8n + Gmail",
    desc: "Every 15 minutes it reads new Gmail messages and labels each one by what it is: job leads, money, notifications and more. It never deletes or sends.",
    href: '/work-n8n-inbox-sorter.html',
    image: n8nInboxSorterCover
  },
  {
    title: "Upwork Job Scorer",
    tags: ['ai'],
    label: "AI Automation / n8n",
    desc: "Paste an Upwork job post and AI scores how well it fits my skills, lists red flags, and writes a first line for the proposal.",
    href: '/work-n8n-upwork-job-finder.html',
    image: n8nUpworkJobFinderCover
  },
  {
    title: "WhatsApp Order Assistant",
    tags: ['ai'],
    label: "AI Automation / n8n + WhatsApp",
    desc: "A WhatsApp assistant for a small food business that shows the menu, takes the order, adds the delivery fee, asks for a YES, and saves the confirmed order.",
    href: '/work-n8n-whatsapp-order-assistant.html',
    image: n8nWhatsappOrderAssistantCover
  },
  {
    title: "Brand Content Studio",
    tags: ['ai'],
    label: "AI Automation / n8n",
    desc: "Give it a brand brief and it plans a week of posts in the brand's voice and draws a branded post card for each one, at no cost.",
    href: '/work-n8n-brand-content-studio.html',
    image: n8nBrandContentStudioCover
  },
  {
    title: "Image to 3D Model",
    tags: ['ai'],
    label: "AI Automation / n8n + Meshy",
    desc: "Upload a logo or product image and the workflow sends it to Meshy's AI, waits for the 3D model, and returns download links.",
    href: '/work-n8n-image-to-3d.html',
    image: n8nImageTo3DCover
  },
  {
    title: "AI Ad Studio",
    tags: ['ai'],
    label: "AI Automation / n8n",
    desc: "Give it a product brief and it writes the ad concept, script and caption, makes the ad image for free, and writes the prompt for a 5-second video.",
    href: '/work-n8n-ai-ad-studio.html',
    image: n8nAiAdStudioCover
  },
  {
    title: 'Custom Claude Skills',
    tags: ['ai'],
    label: 'AI Tooling',
    desc: 'Skills that teach Claude to watch videos, build Blender scenes and learn from tutorials into a reusable skill library.',
    href: '/work-claude-skills.html',
    image: skillsCover
  },
  {
    title: 'Mundayne',
    tags: ['code', 'product'],
    label: 'Habit Tracker / Mobile App',
    desc: 'A mobile app designed and built to help users manage habits, tasks, routines and daily progress.',
    href: '/work-mundayne.html',
    image: mundayneCover
  },
  {
    title: 'Nuelliz Launch Tracker',
    tags: ['code'],
    label: 'Dashboard / React + Vite',
    desc: 'A React and Vite dashboard designed and developed to track launch tasks, progress and execution planning.',
    href: '/work-nuelliz.html',
    image: nuellizCover
  },
  {
    title: 'Sabali Limited',
    tags: ['code'],
    label: 'Agro / Corporate Website',
    desc: 'An agro-commodities business website, rebuilt from a no-code tool into hand-written HTML, CSS and JavaScript.',
    href: '/work-sabali.html',
    image: sabaliCover
  },
  {
    title: 'A Message For Her',
    tags: ['code'],
    label: 'Podcast Website',
    desc: 'A podcast website designed and developed to present episodes, media and brand storytelling.',
    href: '/work-amfh.html',
    image: amfhCover
  },
  {
    title: 'Goju Design Website',
    tags: ['code'],
    label: 'Studio Website',
    desc: 'A digital studio website presenting design services, creative direction and brand positioning.',
    href: '/work-goju-design.html',
    image: gojuDesignCover
  },
  {
    title: 'Jonzee World',
    tags: ['brand'],
    label: 'Original Characters / Collectibles',
    desc: 'An original low-poly character universe and collectible card system, with rarity tiers, numbered editions and QR verification.',
    href: '/work-jonzee-world.html',
    image: jonzeeCover
  }
]

export function projectsFor(tab) {
  if (tab === 'featured') return projects.filter(p => p.featured)
  return projects.filter(p => p.tags.includes(tab))
}
