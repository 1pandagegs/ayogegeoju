import './style.css'
import coverImg from './assets/n8n-image-to-3d-cover.webp'
import { renderCaseStudy } from './case-study-template.js'

renderCaseStudy({
  ...{
  "title": "Image to 3D Model",
  "category": "AI Automation / n8n + Meshy",
  "summary": "Upload a logo or product image and the workflow sends it to Meshy's AI, waits for the 3D model, and returns download links.",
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
      "value": "Meshy image-to-3D"
    },
    {
      "label": "Status",
      "value": "Tested end to end"
    }
  ],
  "overviewTitle": "From a flat logo to a 3D model.",
  "overview": [
    "Turning a 2D logo or product photo into a 3D model normally means hiring a 3D artist.",
    "I built this as a working n8n workflow on my own self-hosted n8n, then tested it end to end with sample data. Every figure below comes from that real test run."
  ],
  "chapters": [
    {
      "label": "The result",
      "title": "What the test run produced.",
      "body": [
        "My AG logo came back as a full-colour 3D model in about 1 minute 16 seconds, for 30 Meshy credits."
      ]
    }
  ],
  "sectionsLabel": "How it works",
  "sections": [
    {
      "title": "Upload the image",
      "desc": "A form takes the name, the image and a style: full colour or shape only."
    },
    {
      "title": "Send to Meshy",
      "desc": "n8n sends the image to Meshy's image-to-3D API."
    },
    {
      "title": "Wait and check",
      "desc": "Every 20 seconds it checks the job, with a limit so it can never loop forever."
    },
    {
      "title": "Links come back",
      "desc": "When it's done, the GLB, FBX and USDZ links and a preview are saved and shown."
    }
  ],
  "screens": [
    {
      "title": "The workflow after a successful test run, every step green",
      "image": "/assets/projects/n8n-image-to-3d-run.webp"
    },
    {
      "title": "The input: my flat AG logo",
      "image": "/assets/projects/n8n-image-to-3d-input.webp"
    },
    {
      "title": "The output: the 3D model preview from Meshy",
      "image": "/assets/projects/n8n-image-to-3d-output.webp"
    }
  ],
  "screensTitle": "Inside the workflow.",
  "stack": [
    "n8n",
    "Meshy API",
    "HTTP Request",
    "Wait loop",
    "n8n Data tables",
    "n8n Forms"
  ],
  "slug": "n8n-image-to-3d"
},
  video: '/assets/videos/n8n-image-to-3d-walkthrough.mp4',
  videoPoster: '/assets/videos/n8n-image-to-3d-walkthrough-poster.jpg',
  videoTitle: 'Watch it run.',
  videoNote: 'A short captioned walkthrough of the workflow and its result, with no sound.',
  outcome: 'Built and tested end to end in n8n.',
  image: coverImg
})
