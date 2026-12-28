import './style.css'
import coverImg from './assets/n8n-meeting-notes-to-tasks-cover.webp'
import { renderCaseStudy } from './case-study-template.js'

renderCaseStudy({
  ...{
  "title": "Meeting Notes to Tasks",
  "category": "AI Automation / n8n",
  "summary": "Paste meeting notes and AI pulls out every action item with an owner, due date and priority, then saves them to a task table.",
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
  "overviewTitle": "Notes in, a task list out.",
  "overview": [
    "Action items get lost in long meeting notes. Someone has to reread the notes, work out who promised what, and type it all into a task list.",
    "I built this as a working n8n workflow on my own self-hosted n8n, then tested it end to end with sample data. Every figure below comes from that real test run."
  ],
  "chapters": [
    {
      "label": "The result",
      "title": "What the test run produced.",
      "body": [
        "From one set of notes for a weekly content check-in, it saved 5 tasks with owners and due dates. A task nobody claimed was marked Unassigned, so nothing was dropped."
      ]
    }
  ],
  "sectionsLabel": "How it works",
  "sections": [
    {
      "title": "Paste the notes",
      "desc": "A simple form takes the meeting title, date and the raw notes."
    },
    {
      "title": "AI finds the actions",
      "desc": "Groq's gpt-oss-120b model reads the notes and returns each task with an owner, due date and priority in a fixed format."
    },
    {
      "title": "Saved as rows",
      "desc": "Each task becomes its own row in an n8n data table, and the form shows the saved list."
    }
  ],
  "screens": [
    {
      "title": "The workflow after a successful test run, every step green",
      "image": "/assets/projects/n8n-meeting-notes-to-tasks-run.webp"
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
  "slug": "n8n-meeting-notes-to-tasks"
},
  video: '/assets/videos/n8n-meeting-notes-to-tasks-walkthrough.mp4',
  videoPoster: '/assets/videos/n8n-meeting-notes-to-tasks-walkthrough-poster.jpg',
  videoTitle: 'Watch it run.',
  videoNote: 'A short captioned walkthrough of the workflow and its result, with no sound.',
  outcome: 'Built and tested end to end in n8n.',
  image: coverImg
})
