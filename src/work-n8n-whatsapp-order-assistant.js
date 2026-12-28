import './style.css'
import coverImg from './assets/n8n-whatsapp-order-assistant-cover.webp'
import { renderCaseStudy } from './case-study-template.js'

renderCaseStudy({
  ...{
  "title": "WhatsApp Order Assistant",
  "category": "AI Automation / n8n + WhatsApp",
  "summary": "A WhatsApp assistant for a small food business that shows the menu, takes the order, adds the delivery fee, asks for a YES, and saves the confirmed order.",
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
      "value": "Groq gpt-oss-120b + WhatsApp"
    },
    {
      "label": "Status",
      "value": "Tested end to end"
    }
  ],
  "overviewTitle": "Orders taken while you cook.",
  "overview": [
    "Small food businesses take orders by hand on WhatsApp, and totals, names and addresses get mixed up when it's busy.",
    "I built this as a working n8n workflow on my own self-hosted n8n, then tested it end to end with sample data. Every figure below comes from that real test run."
  ],
  "chapters": [
    {
      "label": "The result",
      "title": "What the test run produced.",
      "body": [
        "In a test chat for a made-up kitchen, the customer asked for the menu, ordered 2 jollof rice and chicken, gave a name and address, and got a total of ₦10,500 with ₦1,500 delivery. Replying YES saved the order."
      ]
    }
  ],
  "sectionsLabel": "How it works",
  "sections": [
    {
      "title": "Customer messages on WhatsApp",
      "desc": "The WhatsApp Cloud API sends each message to n8n."
    },
    {
      "title": "AI takes the order",
      "desc": "An AI agent with the menu and prices keeps track of the chat, asks for the name and address, and works out the total."
    },
    {
      "title": "Confirm, then save",
      "desc": "After the customer replies YES, the order is saved to an orders table and a confirmation goes back on WhatsApp."
    }
  ],
  "screens": [
    {
      "title": "The workflow after a successful test run, every step green",
      "image": "/assets/projects/n8n-whatsapp-order-assistant-run.webp"
    }
  ],
  "screensTitle": "Inside the workflow.",
  "stack": [
    "n8n",
    "WhatsApp Cloud API",
    "AI Agent",
    "Groq (gpt-oss-120b)",
    "Window memory",
    "n8n Data tables"
  ],
  "slug": "n8n-whatsapp-order-assistant"
},
  video: '/assets/videos/n8n-whatsapp-order-assistant-walkthrough.mp4',
  videoPoster: '/assets/videos/n8n-whatsapp-order-assistant-walkthrough-poster.jpg',
  videoTitle: 'Watch it run.',
  videoNote: 'A short captioned walkthrough of the workflow and its result, with no sound.',
  outcome: 'Built and tested end to end in n8n.',
  image: coverImg
})
