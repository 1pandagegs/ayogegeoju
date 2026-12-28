import './style.css'
import coverImg from './assets/n8n-ai-ad-studio-cover.webp'
import { renderCaseStudy } from './case-study-template.js'

renderCaseStudy({
  ...{
  "title": "AI Ad Studio",
  "category": "AI Automation / n8n",
  "summary": "Give it a product brief and it writes the ad concept, script and caption, makes the ad image for free, and writes the prompt for a 5-second video.",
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
  "overviewTitle": "An ad concept and image for free.",
  "overview": [
    "Small brands need ad ideas and visuals fast, but agencies and paid AI tools cost money they don't have.",
    "I built this as a working n8n workflow on my own self-hosted n8n, then tested it end to end with sample data. Every figure below comes from that real test run."
  ],
  "chapters": [
    {
      "label": "The result",
      "title": "What the test run produced.",
      "body": [
        "For a made-up hibiscus drink, Zobo Spark, it wrote the concept 'Sip the Summer Spark' with a script and caption, made a vertical product image, and saved a ready video prompt, all without paid API costs."
      ]
    }
  ],
  "sectionsLabel": "How it works",
  "sections": [
    {
      "title": "Fill in the product brief",
      "desc": "Product, what it is, audience, selling point and the look."
    },
    {
      "title": "AI writes the concept",
      "desc": "The model writes a headline, hook, 15-second script, caption, call to action, an image prompt and a video prompt."
    },
    {
      "title": "Free image",
      "desc": "n8n asks a free image service for a vertical ad image, and tries again up to 3 times if it's busy."
    },
    {
      "title": "Ready for video",
      "desc": "The concept and image are saved, with a video prompt ready for Higgsfield."
    }
  ],
  "screens": [
    {
      "title": "The workflow after a successful test run, every step green",
      "image": "/assets/projects/n8n-ai-ad-studio-run.webp"
    },
    {
      "title": "The ad image the workflow made for Zobo Spark, from a free image service",
      "image": "/assets/projects/n8n-ai-ad-studio-image.webp"
    }
  ],
  "screensTitle": "Inside the workflow.",
  "stack": [
    "n8n",
    "Groq (gpt-oss-120b)",
    "Pollinations (free images)",
    "Retry loop",
    "n8n Data tables",
    "n8n Forms"
  ],
  "slug": "n8n-ai-ad-studio"
},
  video: '/assets/videos/n8n-ai-ad-studio-walkthrough.mp4',
  videoPoster: '/assets/videos/n8n-ai-ad-studio-walkthrough-poster.jpg',
  videoTitle: 'Watch it run.',
  videoNote: 'A short captioned walkthrough of the workflow and its result, with no sound.',
  outcome: 'Built and tested end to end in n8n.',
  image: coverImg
})
