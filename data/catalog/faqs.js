/* -----------------------------------------------------------------------------
 * GENERATED FILE — DO NOT EDIT.
 *
 * The content lives in content/greedy.sqlite. Open that file in DB Browser for
 * SQLite (free) or TablePlus, edit it, and run `npm run build`; this file is
 * rewritten from it every time.
 *
 * Editing this file directly will work until the next build, and then the
 * change will vanish.
 * -------------------------------------------------------------------------- */

/* =============================================================================
 * FAQs
 * =============================================================================
 * Two different things live here, and it is worth knowing which is which.
 *
 * 1. generalFaqs — the questions everybody asks, regardless of what they book.
 *    These appear on the help centre and on any product page that has not
 *    written its own FAQs.
 *
 * 2. helpCenterTopics — the grouped sections of the /help-center page.
 *
 * A PRODUCT'S OWN FAQs LIVE WITH THE PRODUCT
 *   Every experience, course and trip has a `faqs_json` field in its own file.
 *   Those are specific to that product ("How is this different from the VIP
 *   package?") and always win over the general list below.
 *
 *   In the template, the FAQ accordion was hardcoded, which is why every tour
 *   page showed the same five questions no matter what you were looking at.
 * ========================================================================== */

const content = {
  generalFaqs: [
    {
      id: 1,
      question: "Do I need any experience to do a tandem jump?",
      answer: "None at all. On a tandem you are harnessed to a USPA-certified instructor who handles the exit, the freefall and the landing. You get a full briefing on the ground first — around 20 minutes — and that is all the preparation you need."
    },
    {
      id: 2,
      question: "What are the age and weight limits?",
      answer: "You must be 18 or older with valid ID. The weight limit is 100 kg for tandem jumps, and we ask that your weight is proportional to your height for harness fit. If you are close to the limit, message us before booking and we will confirm."
    },
    {
      id: 3,
      question: "Do I have to pay in advance?",
      answer: "No. Send us your preferred date on WhatsApp and we will hold your slot. You pay at the dropzone on the day of the jump."
    },
    {
      id: 4,
      question: "What happens if the weather is bad?",
      answer: "Jumps run on wind and cloud conditions, not the clock. If a load is held, you wait for the next window the same day, or we move you to another date at no cost. We never jump in unsafe conditions."
    },
    {
      id: 5,
      question: "How long does the whole thing take?",
      answer: "Budget three to four hours at the dropzone. That covers check-in, the safety briefing, gear fitting, the flight to altitude, the jump itself, and collecting your video and photos afterwards."
    }
  ],
  helpCenterTopics: [
    {
      id: 1,
      slug: "booking",
      title: "Booking and payment",
      icon: "icon-ticket",
      summary: "How to reserve a slot and when you pay.",
      faqs: [
        {
          id: 1,
          question: "How do I book?",
          answer: "Message us on WhatsApp with the package you want and your dates. We confirm the slot and hold it for you."
        },
        {
          id: 2,
          question: "When do I pay?",
          answer: "At the dropzone, on the day of the jump. There is no advance payment."
        },
        {
          id: 3,
          question: "Can I book for someone else as a gift?",
          answer: "Yes. Tell us the name and we will hold the slot in theirs. Message us and we will sort the details."
        }
      ]
    },
    {
      id: 2,
      slug: "safety",
      title: "Safety and requirements",
      icon: "icon-shield",
      summary: "Limits, medical questions and what the gear checks cover.",
      faqs: [
        {
          id: 1,
          question: "What are the age and weight limits?",
          answer: "18 or older with valid ID, and a 100 kg tandem weight limit. If you are close, message us before booking."
        },
        {
          id: 2,
          question: "I have a medical condition — can I still jump?",
          answer: "Often yes, but tell us in advance. Heart, respiratory and back conditions need a doctor's clearance, and recent surgery usually rules it out for a while."
        },
        {
          id: 3,
          question: "Can I jump if I have been scuba diving?",
          answer: "Not within 24 hours of diving. It is a decompression risk, and every dropzone enforces it."
        }
      ]
    },
    {
      id: 3,
      slug: "on-the-day",
      title: "On the day",
      icon: "icon-clock",
      summary: "What to bring, what to wear and how long it takes.",
      faqs: [
        {
          id: 1,
          question: "What should I bring?",
          answer: "Photo ID and trainers. That is genuinely it — everything else is provided."
        },
        {
          id: 2,
          question: "What should I wear?",
          answer: "Comfortable clothes and trainers. No sandals, no loose jewellery, and tie long hair back."
        },
        {
          id: 3,
          question: "Can friends and family come and watch?",
          answer: "Yes, and it is free. There is a viewing area beside the landing zone."
        }
      ]
    },
    {
      id: 4,
      slug: "courses",
      title: "Courses and licences",
      icon: "icon-award",
      summary: "AFF, the A-Licence and what happens after.",
      faqs: [
        {
          id: 1,
          question: "What is the difference between AFF and the A-Licence course?",
          answer: "AFF is the seven-level training that gets you jumping solo. The A-Licence course includes AFF plus the 25 jumps, packing class, water training and exam needed to actually hold the licence."
        },
        {
          id: 2,
          question: "How long does a licence take?",
          answer: "Three to four weeks in Thailand for most people, weather permitting. AFF on its own is seven to ten days."
        },
        {
          id: 3,
          question: "Is the licence valid outside Thailand?",
          answer: "A USPA A-Licence is recognised at dropzones worldwide. Some countries want a conversion — ask us about the one you are heading to."
        }
      ]
    },
    {
      id: 5,
      slug: "cancellations",
      title: "Changes and cancellations",
      icon: "icon-calendar",
      summary: "Weather holds, date changes and refunds.",
      faqs: [
        {
          id: 1,
          question: "Can I change my date?",
          answer: "Yes. Most packages allow a free change up to 24 hours before your slot — the exact terms are on each package page."
        },
        {
          id: 2,
          question: "What if the weather cancels my jump?",
          answer: "You move to the next available slot at no cost, or get a refund if you cannot stay in town."
        },
        {
          id: 3,
          question: "Are course fees refundable?",
          answer: "Up to 14 days before the course starts, minus the deposit. After that we can usually move you to a later course."
        }
      ]
    }
  ]
};

export default content;

export const generalFaqs = content.generalFaqs;
export const helpCenterTopics = content.helpCenterTopics;
