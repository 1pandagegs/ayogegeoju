import { defineConfig } from 'vite'
import { resolve } from 'path'

// Chrome and Edge start loading a page as soon as a visitor hovers or presses a link to it,
// so moving between pages feels instant. Other browsers ignore this.
const speculationRules = {
  name: 'speculation-rules',
  transformIndexHtml() {
    return [{
      tag: 'script',
      attrs: { type: 'speculationrules' },
      children: JSON.stringify({
        prerender: [{
          where: { and: [{ href_matches: '/*' }, { not: { href_matches: '/*.pdf' } }, { not: { href_matches: '/*\\?*' } }] },
          eagerness: 'moderate'
        }]
      }),
      injectTo: 'head'
    }]
  }
}

export default defineConfig({
  plugins: [speculationRules],
  build: {
    chunkSizeWarningLimit: 600,
    rolldownOptions: {
      output: {
        // keep every image reference in one small file instead of one file per image
        codeSplitting: {
          groups: [{ name: 'images', test: /\.(webp|png|jpe?g|svg|gif)$/ }]
        }
      },
      input: {
        main: resolve(__dirname, 'index.html'),
        work: resolve(__dirname, 'work.html'),
        about: resolve(__dirname, 'about.html'),
        contact: resolve(__dirname, 'contact.html'),
        cv: resolve(__dirname, 'cv.html'),
        coverageTrackr: resolve(__dirname, 'work-coverage-trackr.html'),
        homeAndAbroad: resolve(__dirname, 'work-home-and-abroad.html'),
        hemoTrackr: resolve(__dirname, 'work-hemo-trackr.html'),
        swiftEntry: resolve(__dirname, 'work-swiftentry.html'),
        sydaarLms: resolve(__dirname, 'work-sydaar-lms.html'),
        manorr: resolve(__dirname, 'work-manorr.html'),
        prmt: resolve(__dirname, 'work-prmt.html'),
        mundayne: resolve(__dirname, 'work-mundayne.html'),
        nuelliz: resolve(__dirname, 'work-nuelliz.html'),
        nuellizPlatform: resolve(__dirname, 'work-nuelliz-platform.html'),
        gojuDesign: resolve(__dirname, 'work-goju-design.html'),
        sabali: resolve(__dirname, 'work-sabali.html'),
        amfh: resolve(__dirname, 'work-amfh.html'),
        nepalDashboard: resolve(__dirname, 'work-nepal-dashboard.html'),
        paytrackSme: resolve(__dirname, 'work-paytrack-sme.html'),
        pathfinderAi: resolve(__dirname, 'work-pathfinder-ai.html'),
        babylonPurse: resolve(__dirname, 'work-babylon-purse.html'),
        gmpt: resolve(__dirname, 'work-gmpt.html'),
        as5Group: resolve(__dirname, 'work-as5-group.html'),
        claudeSkills: resolve(__dirname, 'work-claude-skills.html'),
        jonzeeWorld: resolve(__dirname, 'work-jonzee-world.html'),
        n8nMeetingNotesToTasks: resolve(__dirname, 'work-n8n-meeting-notes-to-tasks.html'),
        n8nLeadQualifier: resolve(__dirname, 'work-n8n-lead-qualifier.html'),
        n8nDocsSupportChatbot: resolve(__dirname, 'work-n8n-docs-support-chatbot.html'),
        n8nContentRepurposer: resolve(__dirname, 'work-n8n-content-repurposer.html'),
        n8nInvoiceReader: resolve(__dirname, 'work-n8n-invoice-reader.html'),
        n8nInboxSorter: resolve(__dirname, 'work-n8n-inbox-sorter.html'),
        n8nUpworkJobFinder: resolve(__dirname, 'work-n8n-upwork-job-finder.html'),
        n8nWhatsappOrderAssistant: resolve(__dirname, 'work-n8n-whatsapp-order-assistant.html'),
        n8nBrandContentStudio: resolve(__dirname, 'work-n8n-brand-content-studio.html'),
        n8nImageTo3D: resolve(__dirname, 'work-n8n-image-to-3d.html'),
        n8nAiAdStudio: resolve(__dirname, 'work-n8n-ai-ad-studio.html')
      }
    }
  }
})