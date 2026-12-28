import './style.css'
import coverImg from './assets/n8n-invoice-reader-cover.webp'
import { renderCaseStudy } from './case-study-template.js'

renderCaseStudy({
  ...{
  "title": "AI Invoice Reader",
  "category": "AI Automation / n8n",
  "summary": "Upload a PDF invoice and AI reads the vendor, number, dates, line items and totals, checks the maths, and saves it as a row.",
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
  "overviewTitle": "No more typing invoices by hand.",
  "overview": [
    "Someone types every supplier invoice into a spreadsheet by hand, and mistakes in the totals slip through.",
    "I built this as a working n8n workflow on my own self-hosted n8n, then tested it end to end with sample data. Every figure below comes from that real test run."
  ],
  "chapters": [
    {
      "label": "The result",
      "title": "What the test run produced.",
      "body": [
        "A sample printing invoice was read in about 16 seconds: 3 line items, ₦485,000 subtotal, ₦36,375 VAT and ₦521,375 total, with the totals checked."
      ]
    }
  ],
  "sectionsLabel": "How it works",
  "sections": [
    {
      "title": "Upload the PDF",
      "desc": "A form takes the invoice file."
    },
    {
      "title": "Text comes out",
      "desc": "n8n extracts the text from the PDF."
    },
    {
      "title": "AI reads and checks it",
      "desc": "The model pulls out the vendor, invoice number, dates, currency, items, tax and total, and checks that the totals add up."
    },
    {
      "title": "Saved to a table",
      "desc": "Each invoice becomes one row, ready for accounts."
    }
  ],
  "screens": [
    {
      "title": "The workflow after a successful test run, every step green",
      "image": "/assets/projects/n8n-invoice-reader-run.webp"
    }
  ],
  "screensTitle": "Inside the workflow.",
  "stack": [
    "n8n",
    "Extract from PDF",
    "Groq (gpt-oss-120b)",
    "n8n Data tables",
    "n8n Forms"
  ],
  "slug": "n8n-invoice-reader"
},
  video: '/assets/videos/n8n-invoice-reader-walkthrough.mp4',
  videoPoster: '/assets/videos/n8n-invoice-reader-walkthrough-poster.jpg',
  videoTitle: 'Watch it run.',
  videoNote: 'A short captioned walkthrough of the workflow and its result, with no sound.',
  outcome: 'Built and tested end to end in n8n.',
  image: coverImg
})
