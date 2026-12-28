import './style.css'
import coverImg from './assets/n8n-lead-qualifier-cover.webp'
import { renderCaseStudy } from './case-study-template.js'

renderCaseStudy({
  ...{
  "title": "AI Lead Qualifier",
  "category": "AI Automation / n8n",
  "summary": "A lead form that scores every enquiry from 0 to 100, labels it hot, warm or cold, and suggests the next step before anyone replies.",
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
  "overviewTitle": "Know which lead to call first.",
  "overview": [
    "Small agencies answer every enquiry in the order it arrives, so a serious client can wait behind someone who is only browsing.",
    "I built this as a working n8n workflow on my own self-hosted n8n, then tested it end to end with sample data. Every figure below comes from that real test run."
  ],
  "chapters": [
    {
      "label": "The result",
      "title": "What the test run produced.",
      "body": [
        "A sample branding enquiry with an unclear budget scored 55 and was marked warm. The suggested next step was to send the portfolio and ask for budget details."
      ]
    }
  ],
  "sectionsLabel": "How it works",
  "sections": [
    {
      "title": "Lead fills the form",
      "desc": "Name, email, service, budget and timeline come in through an n8n form."
    },
    {
      "title": "AI scores the lead",
      "desc": "The model weighs fit, budget and timing, returns a score, a tier and a one-line reason."
    },
    {
      "title": "Saved with a next step",
      "desc": "The lead lands in a leads table with the score and a suggested next step, ready to sort."
    }
  ],
  "screens": [
    {
      "title": "The workflow after a successful test run, every step green",
      "image": "/assets/projects/n8n-lead-qualifier-run.webp"
    }
  ],
  "screensTitle": "Inside the workflow.",
  "stack": [
    "n8n",
    "Groq (gpt-oss-120b)",
    "Structured output parser",
    "n8n Data tables",
    "n8n Forms"
  ],
  "slug": "n8n-lead-qualifier"
},
  video: '/assets/videos/n8n-lead-qualifier-walkthrough.mp4',
  videoPoster: '/assets/videos/n8n-lead-qualifier-walkthrough-poster.jpg',
  videoTitle: 'Watch it run.',
  videoNote: 'A short captioned walkthrough of the workflow and its result, with no sound.',
  outcome: 'Built and tested end to end in n8n.',
  image: coverImg
})
