import './style.css'
import coverImg from './assets/n8n-inbox-sorter-cover.webp'
import { renderCaseStudy } from './case-study-template.js'

renderCaseStudy({
  ...{
  "title": "AI Inbox Sorter",
  "category": "AI Automation / n8n + Gmail",
  "summary": "Every 15 minutes it reads new Gmail messages and labels each one by what it is: job leads, money, notifications and more. It never deletes or sends.",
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
      "value": "Groq gpt-oss-120b + Gmail"
    },
    {
      "label": "Status",
      "value": "Tested end to end"
    }
  ],
  "overviewTitle": "An inbox that sorts itself.",
  "overview": [
    "Important emails like client leads and payments get buried under newsletters and alerts.",
    "I built this as a working n8n workflow on my own self-hosted n8n, then tested it end to end with sample data. Every figure below comes from that real test run."
  ],
  "chapters": [
    {
      "label": "The result",
      "title": "What the test run produced.",
      "body": [
        "On a real inbox, one run sorted 10 emails: 6 notifications, 3 job leads and 1 money email. It only adds labels, so nothing is deleted, archived or sent."
      ]
    }
  ],
  "sectionsLabel": "How it works",
  "sections": [
    {
      "title": "Checks the inbox",
      "desc": "On a 15-minute schedule, n8n fetches recent unsorted emails from Gmail."
    },
    {
      "title": "AI picks a category",
      "desc": "The model sorts each email into one of 7 categories, in small batches to stay inside the free AI limits."
    },
    {
      "title": "Labels in Gmail",
      "desc": "n8n adds the matching AI label in Gmail and marks it sorted, so it is never read twice."
    }
  ],
  "screens": [
    {
      "title": "The workflow after a successful test run, every step green",
      "image": "/assets/projects/n8n-inbox-sorter-run.webp"
    }
  ],
  "screensTitle": "Inside the workflow.",
  "stack": [
    "n8n",
    "Gmail",
    "Groq (gpt-oss-120b)",
    "Schedule trigger"
  ],
  "slug": "n8n-inbox-sorter"
},
  video: '/assets/videos/n8n-inbox-sorter-walkthrough.mp4',
  videoPoster: '/assets/videos/n8n-inbox-sorter-walkthrough-poster.jpg',
  videoTitle: 'Watch it run.',
  videoNote: 'A short captioned walkthrough of the workflow and its result, with no sound.',
  outcome: 'Built and tested end to end in n8n.',
  image: coverImg
})
