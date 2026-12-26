/* =========================================================
   SITE SETTINGS  –  the file you edit most often.
   Change the values between the quotes, save, and refresh the page.
   No rebuilding or installing is needed.
   ========================================================= */

window.SITE_CONFIG = {

  /* ---------- 1. WhatsApp ----------
     Put your number in international format, digits only.
     Kenya example: 0712 345 678  becomes  "254712345678"
     (a leading 0 is also accepted and converted using countryCode).
     Leave empty ("") until you are ready. The site then shows a reminder
     instead of a broken link. */
  whatsapp: {
    number: "254741102942",
    countryCode: "254",
    message: "Hello Ian Digital Solutions. I am interested in CBC Mathematics and English tutoring for my child. Kindly share more information."
  },

  /* ---------- 2. Contact details ----------
     Shown in the About card, the Contact section and the footer.
     Leave a value empty ("") and a clearly marked placeholder is shown. */
  contact: {
    phone: "0741 102 942",        // e.g. "+254 712 345 678"
    email: "ianm38087@gmail.com",        // e.g. "info@example.com"
    location: "Gatundu, Kiambu County"      // e.g. "Nairobi, Kenya (online lessons nationwide)"
  },

  /* ---------- 3. About the tutor ----------
     Only write what is true. No qualifications or experience are
     filled in for you. */
  tutor: {
    name: "Ian Kuria Mwangi",  // e.g. "Ian Mwangi"
    intro: "I am a Mathematics and English tutor based in Gatundu, Kiambu County, and a student of BSc Statistics and Programming at Mama Ngina University College. I teach CBC learners step by step, with worked examples and practice questions.",  // 1–3 sentences about you, in your own words
    approach: "Each lesson begins with a short check of what the learner already knows. New ideas are explained in small steps with worked examples, followed by practice questions the learner attempts independently. Mistakes are reviewed together so the learner understands the reason behind each correction."
  },

  /* ---------- 4. Grade range ----------
     Change "from" and "to" and every grade label and the enquiry-form
     drop-down update automatically. */
  grades: { from: 1, to: 6 },

  /* ---------- 5. Lesson arrangements and rates ----------
     rate: the amount only, e.g. "1,000". Leave "" to show "Rates on request".
     unit: what the rate covers, e.g. "per 1-hour session".
     icon: laptop | home | person | refresh                              */
  currency: "KES",
  arrangements: [
    {
      icon: "laptop",
      title: "Online tutoring",
      description: "Live lessons on Google Meet or Zoom, with shared practice questions.",
      rate: "800",
      unit: "per hour"
    },
    {
      icon: "home",
      title: "Physical tutoring",
      description: "Face-to-face lessons, subject to your location and tutor availability.",
      rate: "",
      rateLabel: "Rate varies",
      unit: "Depends on location. Confirmed on WhatsApp."
    },
    {
      icon: "person",
      title: "Individual learning support",
      description: "One-to-one attention that follows your child's pace and school work.",
      rate: "800",
      unit: "per hour online. Face-to-face rate varies."
    },
    {
      icon: "refresh",
      title: "Revision sessions",
      description: "Focused revision before opening-day tests, mid-term and end-of-term exams.",
      rate: "800",
      unit: "per hour online. Face-to-face rate varies."
    }
  ],
  ratesNote: "Online lessons are KES 800 per hour. Face-to-face rates vary, so the exact rate is confirmed with you on WhatsApp before the first lesson.",

  /* ---------- 6. Enquiry form ----------
     By default the form is a front-end demonstration: it sends nothing,
     and offers a WhatsApp message instead.
     To receive enquiries by email for free, create a form at formspree.io
     (or a similar service) and paste its web address below, e.g.
       endpoint: "https://formspree.io/f/your-form-id"                   */
  form: {
    endpoint: ""
  },

  /* ---------- 7. Setup reminders ----------
     true  = show a yellow reminder bar and dashed outlines on any
             detail that is still empty (useful while you edit).
     false = hide them. Set to false before you publish.               */
  showSetupHints: false
};
