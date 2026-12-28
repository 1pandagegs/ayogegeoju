import './style.css'
import coverImg from './assets/n8n-upwork-job-finder-cover.webp'
import { renderCaseStudy } from './case-study-template.js'

renderCaseStudy({
  ...{
  "title": "Upwork Job Scorer",
  "category": "AI Automation / n8n",
  "summary": "Paste an Upwork job post and AI scores how well it fits my skills, lists red flags, and writes a first line for the proposal.",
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
  "overviewTitle": "Spend Connects only on good jobs.",
  "overview": [
    "Freelancers spend Connects and time on jobs that are a poor fit or a scam.",
    "I built this as a working n8n workflow on my own self-hosted n8n, then tested it end to end with sample data. Every figure below comes from that real test run."
  ],
  "chapters": [
    {
      "label": "The result",
      "title": "What the test run produced.",
      "body": [
        "A real estate landing page job scored 85 and was marked Apply, with an opener written. A 'quick logo and website today' job scored 20 and was marked Skip for asking to move off Upwork and for an unverified payment method."
      ]
    }
  ],
  "sectionsLabel": "How it works",
  "sections": [
    {
      "title": "Paste the job",
      "desc": "A form takes the job title, budget, client details and description."
    },
    {
      "title": "AI scores the fit",
      "desc": "The model compares the job with my skills and returns a score, a verdict (apply, maybe, skip), matched skills and red flags."
    },
    {
      "title": "Saved with an opener",
      "desc": "Each job is saved to a table with a ready proposal opener for the good ones."
    }
  ],
  "screens": [
    {
      "title": "The workflow after a successful test run, every step green",
      "image": "/assets/projects/n8n-upwork-job-finder-run.webp"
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
  "slug": "n8n-upwork-job-finder"
},
  video: '/assets/videos/n8n-upwork-job-finder-walkthrough.mp4',
  videoPoster: '/assets/videos/n8n-upwork-job-finder-walkthrough-poster.jpg',
  videoTitle: 'Watch it run.',
  videoNote: 'A short captioned walkthrough of the workflow and its result, with no sound.',
  outcome: 'Built and tested end to end in n8n.',
  image: coverImg
})
