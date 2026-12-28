import './style.css'
import coverImg from './assets/n8n-content-repurposer-cover.webp'
import { renderCaseStudy } from './case-study-template.js'

renderCaseStudy({
  ...{
  "title": "Content Repurposer",
  "category": "AI Automation / n8n",
  "summary": "Turns one blog post or video script into a LinkedIn post, an X thread, an Instagram caption and a WhatsApp broadcast in one go.",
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
  "overviewTitle": "Write once, post everywhere.",
  "overview": [
    "Writing the same message four ways for four platforms takes hours, so most businesses post once and stop.",
    "I built this as a working n8n workflow on my own self-hosted n8n, then tested it end to end with sample data. Every figure below comes from that real test run."
  ],
  "chapters": [
    {
      "label": "The result",
      "title": "What the test run produced.",
      "body": [
        "A 5-point renting checklist for a made-up Lekki agency became four platform-ready posts, each ending with the same call to book an inspection."
      ]
    }
  ],
  "sectionsLabel": "How it works",
  "sections": [
    {
      "title": "Paste the source",
      "desc": "A form takes a title, a tone and the article or script."
    },
    {
      "title": "AI rewrites for each platform",
      "desc": "The model writes a LinkedIn post, a numbered X thread, an Instagram caption with hashtags and a short WhatsApp broadcast."
    },
    {
      "title": "Ready to copy",
      "desc": "The posts come back laid out by platform, ready to paste."
    }
  ],
  "screens": [
    {
      "title": "The workflow after a successful test run, every step green",
      "image": "/assets/projects/n8n-content-repurposer-run.webp"
    }
  ],
  "screensTitle": "Inside the workflow.",
  "stack": [
    "n8n",
    "Groq (gpt-oss-120b)",
    "Structured output parser",
    "n8n Forms"
  ],
  "slug": "n8n-content-repurposer"
},
  video: '/assets/videos/n8n-content-repurposer-walkthrough.mp4',
  videoPoster: '/assets/videos/n8n-content-repurposer-walkthrough-poster.jpg',
  videoTitle: 'Watch it run.',
  videoNote: 'A short captioned walkthrough of the workflow and its result, with no sound.',
  outcome: 'Built and tested end to end in n8n.',
  image: coverImg
})
