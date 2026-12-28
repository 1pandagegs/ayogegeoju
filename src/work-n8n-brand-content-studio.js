import './style.css'
import coverImg from './assets/n8n-brand-content-studio-cover.webp'
import { renderCaseStudy } from './case-study-template.js'

renderCaseStudy({
  ...{
  "title": "Brand Content Studio",
  "category": "AI Automation / n8n",
  "summary": "Give it a brand brief and it plans a week of posts in the brand's voice and draws a branded post card for each one, at no cost.",
  "meta": [
    {
      "label": "Role",
      "value": "Designed + built"
    },
    {
      "label": "Type",
      "value": "n8n automation"
    },
    {
      "label": "AI",
      "value": "Groq gpt-oss-120b"
    },
    {
      "label": "Status",
      "value": "Tested end to end"
    }
  ],
  "overviewTitle": "A week of on-brand posts in a minute.",
  "overview": [
    "Small brands know they should post every day, but planning a week of on-brand posts and making the visuals takes a designer's whole day.",
    "I built this as a working n8n workflow on my own self-hosted n8n, then tested it end to end with sample data. Every figure below comes from that real test run."
  ],
  "chapters": [
    {
      "label": "The result",
      "title": "What the test run produced.",
      "body": [
        "For a made-up Lagos plant shop, Zuri Bloom, it planned 5 posts around a new low-light plant bundle, across Instagram, TikTok and X, each pointing customers to order on WhatsApp."
      ]
    }
  ],
  "sectionsLabel": "How it works",
  "sections": [
    {
      "title": "Fill in the brief",
      "desc": "Brand name, what it sells, audience, voice, two colours and this week's goal."
    },
    {
      "title": "AI plans the week",
      "desc": "The model writes 5 posts, Monday to Friday, with platform, format, headline, caption, hashtags and a call to action."
    },
    {
      "title": "Branded cards",
      "desc": "n8n draws a 1080 by 1080 post card for each post in the brand's colours and saves everything to a table."
    }
  ],
  "screens": [
    {
      "title": "The workflow after a successful test run, every step green",
      "image": "/assets/projects/n8n-brand-content-studio-run.webp"
    }
  ],
  "screensTitle": "Inside the workflow.",
  "stack": [
    "n8n",
    "Groq (gpt-oss-120b)",
    "Code (SVG cards)",
    "n8n Data tables",
    "n8n Forms"
  ],
  "slug": "n8n-brand-content-studio"
},
  video: '/assets/videos/n8n-brand-content-studio-walkthrough.mp4',
  videoPoster: '/assets/videos/n8n-brand-content-studio-walkthrough-poster.jpg',
  videoTitle: 'Watch it run.',
  videoNote: 'A short captioned walkthrough of the workflow and its result, with no sound.',
  outcome: 'Built and tested end to end in n8n.',
  image: coverImg
})
