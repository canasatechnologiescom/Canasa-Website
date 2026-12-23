// FAQ text used for FAQPage structured data. Keep in sync with the visible FAQ on each page.
export const FAQS = {
  "home": [
    {
      "q": "How is a project priced?",
      "a": "After a short call we send a written proposal with a fixed scope, timeline and cost. The cost doesn't change unless the scope does. Ongoing work runs on a monthly retainer."
    },
    {
      "q": "How long does it take to build a website?",
      "a": "2 to 6 weeks. A company site with ready content takes about 3 weeks; an eCommerce store with payments and shipping takes 4 to 6."
    },
    {
      "q": "Do you look after the site after launch?",
      "a": "Yes. Every site gets 30 days of free fixes. After that, a monthly maintenance plan covers updates, backups, security monitoring and small edits."
    },
    {
      "q": "Can you connect payment gateways, CRMs and other software?",
      "a": "Yes. We integrate payment providers like Stripe and PayPal, CRMs like HubSpot and Salesforce, and shipping and marketing tools, and build custom integrations where no plugin exists."
    },
    {
      "q": "Will I own the website and the code?",
      "a": "Yes. The domain, hosting account and code are in your name. We hand over every login at launch."
    },
    {
      "q": "How do we work together if we're not in the same office?",
      "a": "Video calls scheduled in US Eastern or UK hours, a shared project board, and a written update every Friday. You'll always know what's done and what's next."
    }
  ],
  "webdev": [
    {
      "q": "WordPress or a custom-coded site: which should I choose?",
      "a": "If you'll add pages or blog posts every week, WordPress. If the site is mostly fixed and speed or custom features matter, a coded site. Both are SEO-ready."
    },
    {
      "q": "Do you write the content?",
      "a": "We edit and structure what you give us, and can write the service page copy for you as part of the scope."
    },
    {
      "q": "Is hosting included?",
      "a": "We set hosting up in your name on a provider that suits your traffic, billed to you directly by the host. No markup from us."
    },
    {
      "q": "Can you redesign my existing website?",
      "a": "Yes. We keep your URLs or set up redirects so you don't lose Google rankings during the move."
    }
  ],
  "mfg": [
    {
      "q": "Can the RFQ form handle large CAD files?",
      "a": "Yes. Uploads go to secure cloud storage rather than email, so files of several hundred megabytes work, and your team gets a link in the CRM."
    },
    {
      "q": "We don't have good photos. Is that a problem?",
      "a": "It's common. We give you a shot list for a phone or a local photographer, and use clean diagrams and part renders where photos aren't possible."
    },
    {
      "q": "Can you write technical content?",
      "a": "We interview your engineers and write the process and capability pages from that, then they check every spec before it goes live."
    },
    {
      "q": "How long does a manufacturing website take?",
      "a": "4 to 6 weeks for most sites, depending on how many process pages you need and how quickly specs are confirmed."
    }
  ]
} as const;
