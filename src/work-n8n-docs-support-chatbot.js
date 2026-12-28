import './style.css'
import coverImg from './assets/n8n-docs-support-chatbot-cover.webp'
import { renderCaseStudy } from './case-study-template.js'

renderCaseStudy({
  ...{
  "title": "Docs Support Chatbot",
  "category": "AI Automation / n8n",
  "summary": "A website chat assistant that answers only from the business's own documents and hands off to a person when the answer isn't there.",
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
  "overviewTitle": "Answers customers can trust.",
  "overview": [
    "Customers ask the same questions about opening hours, fees and policies, and staff answer them one by one on WhatsApp.",
    "I built this as a working n8n workflow on my own self-hosted n8n, then tested it end to end with sample data. Every figure below comes from that real test run."
  ],
  "chapters": [
    {
      "label": "The result",
      "title": "What the test run produced.",
      "body": [
        "For a made-up real estate company it answered opening hours, inspection fees and the 72-hour short-let cancellation rule correctly. Asked about a city not in its documents, it said so and offered a person."
      ]
    }
  ],
  "sectionsLabel": "How it works",
  "sections": [
    {
      "title": "Customer asks in the chat",
      "desc": "n8n's chat trigger gives the site a chat window."
    },
    {
      "title": "AI answers from the docs",
      "desc": "An AI agent with the company's FAQ and policies answers in plain words and remembers the conversation."
    },
    {
      "title": "Knows its limits",
      "desc": "When something isn't in the documents, it says so and offers to connect the customer with an agent."
    }
  ],
  "screens": [
    {
      "title": "The workflow after a successful test run, every step green",
      "image": "/assets/projects/n8n-docs-support-chatbot-run.webp"
    }
  ],
  "screensTitle": "Inside the workflow.",
  "stack": [
    "n8n",
    "AI Agent",
    "Groq (gpt-oss-120b)",
    "Window memory",
    "n8n Chat"
  ],
  "slug": "n8n-docs-support-chatbot"
},
  video: '/assets/videos/n8n-docs-support-chatbot-walkthrough.mp4',
  videoPoster: '/assets/videos/n8n-docs-support-chatbot-walkthrough-poster.jpg',
  videoTitle: 'Watch it run.',
  videoNote: 'A short captioned walkthrough of the workflow and its result, with no sound.',
  outcome: 'Built and tested end to end in n8n.',
  image: coverImg
})
