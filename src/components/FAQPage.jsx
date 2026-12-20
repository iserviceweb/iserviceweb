import {
  cloneElement,
  isValidElement,
  useEffect,
  useRef,
  useState,
  useMemo,
} from "react";
import { Link } from "react-router-dom";

const FAQ_Answers = [
  {
    title: "About iServiceWeb",
    questions: [
      {
        question: "What is iServiceWeb?",
        answer: (
          <>
            iServiceWeb is a web services and maintenance focused provider that
            helps individuals and small businesses keep their websites reliable,
            secure, and up to date. While building websites is part of what we
            do, our primary focus is ongoing maintenance, technical support, and
            performance improvements after launch.
            <br />
            <br />
            Many platforms make it easy to create a website, but keeping it
            functional, secure, and optimized over time requires ongoing
            attention. We handle updates, troubleshooting, backend optimization,
            and technical upkeep so clients are not left managing issues on
            their own.
          </>
        ),
      },
      {
        question: "What services do you offer?",
        answer: (
          <>
            We provide ongoing website maintenance and technical support, as
            well as web production and landing pages. Project-based services
            include A/B testing and conversion optimization, plus foundational
            SEO and accessibility improvements.
            <br />
            <br />
            Maintenance subscriptions have defined hours and benefits.
            Project-based work is scoped and quoted separately unless it is
            explicitly included in a written agreement.
          </>
        ),
      },
      {
        question: "How do you keep my website running efficiently?",
        answer: (
          <>
            We keep your website reliable, fast, and secure through ongoing
            maintenance and technical oversight. This includes applying updates,
            monitoring performance, troubleshooting issues, optimizing backend
            processes, and managing integrations so everything continues to work
            smoothly.
            <br />
            <br />
            Our proactive approach prevents downtime, slow performance, and
            other issues that could affect visitors or your business operations,
            ensuring your site always runs efficiently.
          </>
        ),
      },
      {
        question: "How do you ensure my website reflects my brand?",
        answer: (
          <>
            We align your website’s design, content, and features with your
            brand identity to create a consistent and recognizable online
            presence. This includes matching visual elements, tone, and
            messaging to your brand guidelines, and maintaining that consistency
            through ongoing updates and maintenance.
            <br />
            <br />
            By managing both the technical setup and regular upkeep, we make
            sure your website continues to represent your brand accurately as it
            evolves over time.
          </>
        ),
      },
      {
        question: "How does iServiceWeb ensure a user-friendly interface?",
        answer: (
          <>
            We focus on keeping websites easy to use, consistent, and reliable
            over time. User friendly interfaces are achieved through clear
            layouts, intuitive navigation, responsive behavior across devices,
            and ongoing adjustments as content or requirements change.
            <br />
            <br />
            Rather than treating usability as a one time design task, we
            maintain and refine the interface through updates, performance
            improvements, and troubleshooting to ensure the site continues to
            work smoothly for real users.
          </>
        ),
      },
      {
        question:
          "How do you keep websites running smoothly behind the scenes?",
        answer: (
          <>
            We ensure websites stay reliable, fast, and secure through ongoing
            maintenance and technical oversight. This includes applying updates,
            monitoring performance, troubleshooting issues, optimizing backend
            processes, and managing integrations so everything continues to work
            as intended.
            <br />
            <br />
            Rather than addressing problems only when they arise, we proactively
            maintain sites to prevent downtime, slow performance, and other
            issues that could affect visitors or business operations.
          </>
        ),
      },
    ],
  },
  {
    title: "Website Services",
    questions: [
      {
        question: "Are hosting and domain services included in the pricing?",
        answer:
          "Hosting and domain services are not included in maintenance or website build pricing. Clients are responsible for securing their own hosting and domain. Assistance with setup is available at standard hourly rates.",
      },
      {
        question: "Can iServiceWeb help with website updates?",
        answer: (
          <>
            Yes. Website updates are a core part of what we do. We handle
            content updates, design adjustments, technical changes, performance
            improvements, and platform related updates to keep your site
            accurate, functional, and aligned with your goals.
            <br />
            <br />
            Updates are completed within the scope of your plan, with care taken
            to preserve design consistency, responsiveness, and site stability.
            For larger or out of scope changes, we clearly outline options
            before any work begins.
          </>
        ),
      },
      {
        question: "What services are included in domain transfers?",
        answer: (
          <>
            We guide you through transferring or connecting your domain and
            handle the technical setup to ensure it works correctly with your
            website. This includes configuring DNS records, connecting the
            domain to hosting, and assisting with professional email setup when
            applicable.
            <br />
            <br />
            Domain registration, renewal fees, and third party services are paid
            for directly by the client. We do not resell domains or hosting, but
            we manage the setup and configuration on your behalf to ensure
            everything is set up correctly.
          </>
        ),
      },
      {
        question: "How does iServiceWeb handle website creation?",
        answer: (
          <>
            We start with request intake and prioritization, then scope the work
            and document a production plan. When appropriate, we create
            wireframes in Excalidraw and designs in Figma before building the
            site.
            <br />
            <br />
            Before launch, we check the experience across browsers and devices.
            After launch, ongoing maintenance can help keep the site current
            and functional.
          </>
        ),
      },
      {
        question: "What is included in each maintenance plan?",
        answer: (
          <>
            <p>
              <strong>Essential:</strong> monthly security and platform-health
              checks, two updates of up to 30 minutes each, monitoring, device
              and browser checks, and capped troubleshooting.
            </p>
            <p className="mt-3">
              <strong>Standard:</strong> up to three hours of minor updates per
              month, performance optimization, platform updates, malware scans
              and backups, and a response within 24 hours.
            </p>
            <p className="mt-3">
              <strong>Premium:</strong> up to eight hours of high-priority
              updates, same-day urgent support during business hours, a monthly
              technical SEO audit, a 30-minute strategy consultation, and a
              site-stability review.
            </p>
            <p className="mt-3">
              See the{" "}
              <Link
                to="/service-scope"
                className="text-[#8A1DFF] hover:underline"
              >
                full service scope
              </Link>{" "}
              for exact limits and exclusions.
            </p>
          </>
        ),
      },
      {
        question:
          "Are A/B testing and conversion projects included in maintenance?",
        answer:
          "No. A/B test setup and conversion optimization are project-based services and are quoted separately unless explicitly included in a written agreement. The Premium plan includes a monthly technical SEO audit, but not A/B test implementation.",
      },
      {
        question: "What is your process for website projects?",
        answer: (
          <>
            <p>
              Projects begin with a written estimate or Statement of Work and
              start after written approval and any required deposit. We build
              and test the agreed work, then demonstrate it on staging or in a
              video walkthrough. Each estimate includes up to two revision
              rounds within the agreed scope.
            </p>
            <p className="mt-3">
              Staging demonstration marks engineering completion, even if live
              publication is scheduled later. See the{" "}
              <Link to="/service-scope" className="text-[#8A1DFF] hover:underline">
                project delivery policy
              </Link>{" "}
              for invoicing, client holds, and other terms.
            </p>
          </>
        ),
      },
      {
        question: "What should I do if I encounter issues with my website?",
        answer: (
          <>
            If you encounter an issue with your website, contact iServiceWeb
            through the designated support or contact channel associated with
            your plan. We will assess the issue, identify the cause, and provide
            guidance or resolution within the scope of your services.
            <br />
            <br />
            For active clients on maintenance or support plans, issues are
            addressed directly. For others, we will review the situation and
            outline next steps before any work begins so expectations are clear.
          </>
        ),
      },
      {
        question: "Can I get expert consultation for my website strategies?",
        answer:
          "Yes. We offer expert consultation focused on strategy, structure, and performance. This includes guidance on website architecture, user experience, technical direction, and alignment with your business goals. Consultations are practical and recommendation driven, not generic advice, and are scoped based on your needs and selected services.",
      },
      {
        question: "What level of support is included with my plan?",
        answer:
          "Support varies by plan. Essential includes business-hours response for monitoring alerts and capped troubleshooting; Standard includes a response within 24 hours; Premium includes same-day urgent support by text or phone during business hours. Each plan's included hours and limits apply, and out-of-scope work is quoted separately.",
      },
      {
        question: "How can I get a price estimate for a custom website build?",
        answer: (
          <>
            Pricing for custom websites depends on your specific requirements.
            To receive a personalized quote, fill out our{" "}
            <Link to="/connect" className="text-[#8A1DFF] hover:underline">
              service request form{" "}
            </Link>
            with details about your project. Our team will review your goals,
            project scope, timeline, and any existing assets before recommending
            the most appropriate estimate.
            <br />
            <br />
            Once we understand your needs, we provide a clear recommendation and
            outline the expected costs before any work begins.
          </>
        ),
      },
    ],
  },
  {
    title: "Refund Policy",
    questions: [
      {
        question: "What is iServiceWeb's Refund Policy?",
        answer: (
          <>
            New subscriptions are eligible for a full refund within 7 days of
            purchase, provided no substantial work has begun. Once service
            activity starts, all payments are non refundable. For full details,
            see our{" "}
            <Link
              to="/terms"
              className="text-[#8A1DFF] hover:text-[#6A1FCC] hover:underline decoration-[#8A1DFF]"
            >
              Terms and Service
            </Link>{" "}
            <br />
            <br />
            We offer a limited refund window for new subscriptions.
            <br />
            <br />
            If you subscribe to one of our services and change your mind, you
            may request a full refund within 7 days of the original purchase
            date, provided that no substantial work has begun.
            <br />
            <br />
            After the 7 day period, all subscription payments are non refundable.
            Cancellations made after this window will stop future billing but
            will not result in a refund for charges already processed.
            <br />
            <br />
            All subscription management, including cancellations and payment
            updates, is handled securely through the Stripe customer portal
            using the email address associated with your purchase.
            <br />
            <br />
            To request a refund within the eligible window, contact us at{" "}
            <a
              href="mailto:support@iserviceweb.io"
              className="text-[#8A1DFF] hover:text-[#6A1FCC] hover:underline decoration-[#8A1DFF]"
            >
              support@iserviceweb.io
            </a>{" "}
            refunds, when approved, are issued to the original payment method
            and processed according to Stripe’s billing timelines.
            <br />
            <br />
            We reserve the right to deny refund requests that fall outside of
            this policy or where services have already been delivered.{" "}
            <Link
              to="/terms"
              className="text-[#8A1DFF] hover:text-[#6A1FCC] hover:underline decoration-[#8A1DFF]"
            >
              Terms and Service
            </Link>{" "}
            page.
          </>
        ),
      },
    ],
  },
  {
    title: "Billing & Subscription Management",
    questions: [
      {
        question: "How can I manage my subscription, payment method, or plan?",
        answer: (
          <>
            All subscription management is handled securely through the Stripe
            customer portal. Customers can log in with the email used at
            purchase to:
            <ul className="list-disc list-inside mt-2">
              <li>Update their payment method</li>
              <li>Upgrade or downgrade their plan</li>
              <li>Cancel their subscription</li>
            </ul>
            Access the portal here:{" "}
            <a
              className="text-[#8A1DFF] hover:text-[#6A1FCC] hover:underline decoration-[#8A1DFF]"
              href="https://billing.stripe.com/p/login/bJe14m8n65oh64bbSC5Ne00"
              target="_blank"
              rel="noopener noreferrer"
            >
              Manage Your Subscription
            </a>
          </>
        ),
      },
      {
        question: "How do I upgrade or downgrade my plan?",
        answer: (
          <>
            All plan changes are handled through the Stripe customer portal. Log
            in with the email used at purchase to upgrade, downgrade, or change
            your billing frequency.{" "}
            <a
              className="text-[#8A1DFF] hover:text-[#6A1FCC] hover:underline decoration-[#8A1DFF]"
              href="https://billing.stripe.com/p/login/bJe14m8n65oh64bbSC5Ne00"
              target="_blank"
              rel="noopener noreferrer"
            >
              Manage Your Subscription
            </a>
          </>
        ),
      },
      {
        question: "Can I switch from monthly to yearly billing?",
        answer: (
          <>
            Yes. You can switch your subscription from monthly to yearly via the
            Stripe portal. Yearly plans include a $50 savings compared to
            monthly billing. Log in with the email used at purchase:{" "}
            <a
              className="text-[#8A1DFF] hover:text-[#6A1FCC] hover:underline decoration-[#8A1DFF]"
              href="https://billing.stripe.com/p/login/bJe14m8n65oh64bbSC5Ne00"
              target="_blank"
              rel="noopener noreferrer"
            >
              Manage Your Subscription
            </a>
          </>
        ),
      },
      {
        question: "How do I update my credit card or payment method?",
        answer: (
          <>
            Payment updates are self-service through the Stripe portal. Log in
            using your purchase email to update your card or billing information
            securely.{" "}
            <a
              className="text-[#8A1DFF] hover:text-[#6A1FCC] hover:underline decoration-[#8A1DFF]"
              href="https://billing.stripe.com/p/login/bJe14m8n65oh64bbSC5Ne00"
              target="_blank"
              rel="noopener noreferrer"
            >
              Manage Your Subscription
            </a>
          </>
        ),
      },
      {
        question: "Can I cancel my subscription?",
        answer: (
          <>
            Yes. Cancellation is handled entirely through the Stripe portal. You
            can cancel at any time, and the subscription will remain active
            until the end of the current billing period. Log in with your
            purchase email:{" "}
            <a
              className="text-[#8A1DFF] hover:text-[#6A1FCC] hover:underline decoration-[#8A1DFF]"
              href="https://billing.stripe.com/p/login/bJe14m8n65oh64bbSC5Ne00"
              target="_blank"
              rel="noopener noreferrer"
            >
              Manage Your Subscription
            </a>
          </>
        ),
      },
    ],
  },
  {
    title: "Contact",
    questions: [
      {
        question: "How do I choose a plan",
        answer: (
          <>
            <p>Choosing a plan is simple:</p>
            <br />
            <ol
              className=""
              style={{ listStyleType: "decimal", paddingLeft: "1.5rem" }}
            >
              <li>
                Review the Essential, Standard, and Premium options on our{" "}
                <Link to="/pricing" className="text-[#8A1DFF] hover:underline">
                  Pricing page
                </Link>
                .
              </li>
              <li>
                Compare the included update hours, support response, and plan
                limits with your website needs.
              </li>
              <li>
                Choose monthly or yearly billing and subscribe through the plan
                card.
              </li>
              <li>
                If your needs go beyond a maintenance plan, contact us to scope
                a separate project.
              </li>
            </ol>
            <br />
            Included update hours and support response times vary by plan.
            Please review the{" "}
            <Link
              to="/service-scope"
              className="text-[#8A1DFF] hover:underline"
            >
              service scope
            </Link>{" "}
            before choosing.
          </>
        ),
      },
      {
        question: "How to book a Free Consultation",
        answer: (
          <>
            Booking a free consultation is simple. You can schedule it directly
            through our{" "}
            <Link to="/connect" className="text-[#8A1DFF] hover:underline">
              contact form{" "}
            </Link>
            and selecting “Free Consultation” from the service dropdown. Once we
            receive your request, we’ll follow up to confirm a time and gather
            any details needed to make the session productive.
            <br />
            <br />
            During the consultation, we discuss your goals, review your current
            website or project needs, and provide guidance or recommendations
            tailored to your business.
          </>
        ),
      },
      {
        question: "How can I contact iServiceWeb with a question?",
        answer: (
          <>
            &quot;To ask a general question, click the{" "}
            <Link to="/connect" className="text-[#8A1DFF] hover:underline">
              Contact Us{" "}
            </Link>{" "}
            button on the website, then select “General Question” from the
            service dropdown. Once your message is submitted, we’ll respond
            promptly to address your inquiry or provide guidance as needed.&quot;
          </>
        ),
      },
    ],
  },
];

const FAQ_STOP_WORDS = new Set([
  "a",
  "about",
  "am",
  "an",
  "and",
  "are",
  "as",
  "at",
  "be",
  "can",
  "could",
  "do",
  "does",
  "for",
  "from",
  "get",
  "how",
  "i",
  "in",
  "is",
  "it",
  "me",
  "my",
  "of",
  "on",
  "or",
  "our",
  "please",
  "the",
  "this",
  "to",
  "we",
  "what",
  "when",
  "where",
  "which",
  "who",
  "with",
  "you",
  "your",
]);

const FAQ_SEARCH_ALIASES = {
  cancel: "cancellation",
  cancellations: "cancellation",
  cost: "price",
  costs: "price",
  efficiency: "efficient",
  efficiently: "efficient",
  estimate: "price",
  estimates: "price",
  maintain: "maintenance",
  maintaining: "maintenance",
  maintained: "maintenance",
  plans: "plan",
  pricing: "price",
  prices: "price",
  quote: "price",
  quotes: "price",
  subscriptions: "subscription",
  subscribe: "subscription",
  updates: "update",
  updating: "update",
  websites: "website",
};

const FAQ_SUGGESTED_QUESTIONS = [
  "What services do you offer?",
  "How do I get a price estimate?",
  "Can I cancel my subscription?",
  "What is iServiceWeb?",
  "How do you keep my website running efficiently?",
  "What services are included in domain transfers?",
  "How does iServiceWeb handle website creation?",
  "What is included in each maintenance plan?",
  "Are A/B testing and conversion projects included in maintenance?",
  "What is your process for website projects?",
  "What level of support is included with my plan?",
  "How can I manage my subscription, payment method, or plan?",
  "Can I switch from monthly to yearly billing?",
  "How do I update my credit card or payment method?",
  "How to book a Free Consultation",
  "How can I contact iServiceWeb with a question?",
  "Are hosting and domain services included in the pricing?",
  "Can iServiceWeb help with website updates?",
  "What is iServiceWeb's Refund Policy?",
];

const getFAQSearchTokens = (text) =>
  text
    .toLowerCase()
    .match(/[a-z0-9]+/g)
    ?.filter((token) => token.length > 2 && !FAQ_STOP_WORDS.has(token)) || [];

const canonicalizeFAQSearchToken = (token) =>
  FAQ_SEARCH_ALIASES[token] || token;

const getFAQAnswerText = (content) => {
  if (typeof content === "string" || typeof content === "number") {
    return String(content);
  }

  if (Array.isArray(content)) {
    return content.map(getFAQAnswerText).join(" ");
  }

  if (content && typeof content === "object" && content.props) {
    return getFAQAnswerText(content.props.children);
  }

  return "";
};

const countFAQAnswerCharacters = (content) => {
  if (typeof content === "string" || typeof content === "number") {
    return String(content).length;
  }

  if (Array.isArray(content)) {
    return content.reduce(
      (total, child) => total + countFAQAnswerCharacters(child),
      0
    );
  }

  return isValidElement(content)
    ? countFAQAnswerCharacters(content.props.children)
    : 0;
};

const revealFAQAnswer = (content, characterLimit) => {
  if (typeof content === "string" || typeof content === "number") {
    const text = String(content);
    return {
      node: text.slice(0, characterLimit),
      remaining: Math.max(0, characterLimit - text.length),
    };
  }

  if (Array.isArray(content)) {
    let remaining = characterLimit;
    const node = content.map((child) => {
      const result = revealFAQAnswer(child, remaining);
      remaining = result.remaining;
      return result.node;
    });
    return { node, remaining };
  }

  if (!isValidElement(content)) {
    return { node: null, remaining: characterLimit };
  }

  if (content.type === "br") {
    return {
      node: characterLimit > 0 ? content : null,
      remaining: characterLimit,
    };
  }

  const result = revealFAQAnswer(content.props.children, characterLimit);
  if (countFAQAnswerCharacters(result.node) === 0) {
    return { node: null, remaining: result.remaining };
  }

  const children = Array.isArray(result.node) ? result.node : [result.node];
  return {
    node: cloneElement(content, undefined, ...children),
    remaining: result.remaining,
  };
};

function TypedFAQAnswer({ answer }) {
  const characterCount = countFAQAnswerCharacters(answer);
  const [visibleCharacters, setVisibleCharacters] = useState(0);

  useEffect(() => {
    setVisibleCharacters(0);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisibleCharacters(characterCount);
      return undefined;
    }

    if (characterCount === 0) return undefined;

    const interval = window.setInterval(() => {
      setVisibleCharacters((current) => {
        const next = Math.min(current + 8, characterCount);
        if (next === characterCount) window.clearInterval(interval);
        return next;
      });
    }, 20);

    return () => window.clearInterval(interval);
  }, [answer, characterCount]);

  return (
    <div aria-live="off">
      {revealFAQAnswer(answer, visibleCharacters).node}
      {visibleCharacters < characterCount && (
        <span
          aria-hidden="true"
          className="ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 bg-[#8A1DFF] motion-safe:animate-pulse motion-reduce:animate-none"
        />
      )}
    </div>
  );
}

const findFAQMatches = (query) => {
  const queryTokens = [...new Set(getFAQSearchTokens(query))];
  if (queryTokens.length === 0) return [];

  const matches = FAQ_Answers.flatMap((section) =>
    section.questions.map((faq) => {
      const questionTokens = new Set(getFAQSearchTokens(faq.question));
      const answerTokens = new Set(
        getFAQSearchTokens(getFAQAnswerText(faq.answer))
      );
      const sectionTokens = new Set(getFAQSearchTokens(section.title));
      const canonicalQuestionTokens = new Set(
        [...questionTokens].map(canonicalizeFAQSearchToken)
      );
      const canonicalAnswerTokens = new Set(
        [...answerTokens].map(canonicalizeFAQSearchToken)
      );
      const canonicalSectionTokens = new Set(
        [...sectionTokens].map(canonicalizeFAQSearchToken)
      );
      const questionMatches = queryTokens.filter((token) =>
        questionTokens.has(token)
      ).length;
      const semanticQuestionMatches = queryTokens.filter((token) =>
        canonicalQuestionTokens.has(canonicalizeFAQSearchToken(token))
      ).length;
      const answerMatches = queryTokens.filter((token) =>
        answerTokens.has(token)
      ).length;
      const semanticAnswerMatches = queryTokens.filter((token) =>
        canonicalAnswerTokens.has(canonicalizeFAQSearchToken(token))
      ).length;
      const sectionMatches = queryTokens.filter((token) =>
        sectionTokens.has(token)
      ).length;
      const semanticSectionMatches = queryTokens.filter((token) =>
        canonicalSectionTokens.has(canonicalizeFAQSearchToken(token))
      ).length;

      return {
        ...faq,
        score:
          questionMatches * 4 +
          semanticQuestionMatches * 1.5 +
          answerMatches * 0.75 +
          semanticAnswerMatches * 0.25 +
          sectionMatches * 0.75 +
          semanticSectionMatches * 0.25,
      };
    })
  ).sort((first, second) => second.score - first.score);

  const seenQuestions = new Set();
  return matches
    .filter((faq) => {
      const key = faq.question.toLowerCase();
      if (faq.score <= 0 || seenQuestions.has(key)) return false;
      seenQuestions.add(key);
      return true;
    })
    .slice(0, 1);
};

function FAQPage() {
  const [expandedQuestion, setExpandedQuestion] = useState(null);
  const [assistantQuery, setAssistantQuery] = useState("");
  const [assistantResults, setAssistantResults] = useState(null);
  const [assistantTyping, setAssistantTyping] = useState(false);
  const assistantTimeoutRef = useRef(null);
  const [suggestedQuestions, setSuggestedQuestions] = useState([]);

  useEffect(() => {
    const shuffle = [...FAQ_SUGGESTED_QUESTIONS].sort(() => Math.random() - 0.5);
    setSuggestedQuestions(shuffle.slice(0, 3));
  }, []);

  useEffect(
    () => () => window.clearTimeout(assistantTimeoutRef.current),
    []
  );

  const toggleFAQ = (questionText) => {
    // 2. Logic: If clicking the same one, close it. Otherwise, open the new one.
    setExpandedQuestion((prev) =>
      prev === questionText ? null : questionText
    );
  };

  const respondToQuestion = (question) => {
    window.clearTimeout(assistantTimeoutRef.current);
    setAssistantQuery(question);
    setAssistantResults(null);
    setAssistantTyping(true);
    assistantTimeoutRef.current = window.setTimeout(() => {
      setAssistantResults(findFAQMatches(question));
      setAssistantTyping(false);
    }, 250);
  };

  const handleAssistantSubmit = (event) => {
    event.preventDefault();
    respondToQuestion(assistantQuery);
  };

  return (
    <>
      <div className="relative isolate overflow-hidden bg-[#FBFCFD] px-6 pt-20 lg:overflow-visible mx-auto max-w-4xl lg:px-2">
        <div className="mx-auto max-w-2xl pt-12 pb-8 sm:pt-20">
          <h1 className="lg:text-6xl md:text-[3rem] sm:text-[2rem] leading-normal tracking-tighter max-sm:text-[1.72rem] font-normal text-gray-900 ">
            Everything you need to know.
          </h1>
          <p className="mt-6 text-lg max-sm:text-[1rem] leading-8 text-gray-600 montserrat-font">
            Find answers to common questions about our maintenance plans, web
            development process, and how we keep your site secure. Can&apos;t find
            what you&apos;re looking for?{" "}
            <Link
              to="/connect"
              className="text-[#8a1dff] underline hover:underline focus:underline font-medium"
            >
              Reach out to us directly.
            </Link>{" "}
          </p>
        </div>
        <section className="mx-auto mt-8 max-w-2xl rounded-2xl border border-[#E7D7FF] bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-xl font-semibold text-gray-900">
            Ask our FAQ <span className="faq-ai-gradient">AI</span> assistant
          </h2>
          <p className="mt-2 text-sm leading-6 text-gray-600 montserrat-font">
            Ask a question and get the closest answer from our published FAQs.
          </p>
          <form
            className="mt-4 flex flex-col gap-3 sm:flex-row"
            onSubmit={handleAssistantSubmit}
          >
            <label className="sr-only" htmlFor="faq-assistant-question">
              Ask a question
            </label>
            <input
              id="faq-assistant-question"
              type="search"
              value={assistantQuery}
              onChange={(event) => {
                window.clearTimeout(assistantTimeoutRef.current);
                setAssistantTyping(false);
                setAssistantResults(null);
                setAssistantQuery(event.target.value);
              }}
              placeholder="Try “How do I manage my subscription?”"
              className="min-w-0 flex-1 rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-900 shadow-sm focus:border-[#8A1DFF] focus:outline-none focus:ring-2 focus:ring-[#8A1DFF]/30 montserrat-font"
            />
            <button
              type="submit"
              className="rounded-lg bg-[#8A1DFF] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#6A1FCC] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A1DFF]"
            >
              Ask
            </button>
          </form>
          <div className="mt-4 flex flex-wrap gap-2">
            {suggestedQuestions.map((question) => (
              <button
                key={question}
                type="button"
                onClick={() => respondToQuestion(question)}
                className="rounded-full border border-[#D9C2FF] px-3 py-1.5 text-left text-xs text-[#5A00CC] transition-colors hover:bg-[#F6F0FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A1DFF] montserrat-font"
              >
                {question}
              </button>
            ))}
          </div>
          {(assistantTyping || assistantResults !== null) && (
            <div
              className="mt-5 space-y-4 border-t border-gray-100 pt-4"
              aria-live="polite"
            >
              {assistantTyping ? (
                <div
                  className="flex items-center gap-2 text-sm text-gray-600 montserrat-font"
                  role="status"
                >
                  <span>Finding the closest answer</span>
                  <span className="inline-flex gap-1" aria-hidden="true">
                    {[0, 1, 2].map((dot) => (
                      <span
                        key={dot}
                        className="h-1.5 w-1.5 rounded-full bg-[#8A1DFF] motion-safe:animate-pulse motion-reduce:animate-none"
                      />
                    ))}
                  </span>
                </div>
              ) : assistantResults.length > 0 ? (
                assistantResults.map((faq) => (
                  <article
                    key={faq.question}
                    className="rounded-lg bg-[#FBFCFD] p-4 montserrat-font"
                  >
                    <h3 className="font-semibold text-gray-900">
                      {faq.question}
                    </h3>
                    <div className="mt-2 text-sm leading-6 text-gray-700">
                      <TypedFAQAnswer answer={faq.answer} />
                    </div>
                  </article>
                ))
              ) : (
                <p className="text-sm leading-6 text-gray-700 montserrat-font">
                  I couldn’t find a close match in these FAQs. Try keywords
                  like pricing, maintenance, domain, subscription, or refund,
                  or{" "}
                  <Link
                    to="/connect"
                    className="font-semibold text-[#6A1FCC] underline"
                  >
                    contact us
                  </Link>{" "}
                  for help.
                </p>
              )}
            </div>
          )}
        </section>
        <div className="mt-12 ">
          {FAQ_Answers.map((section, sectionIndex) => (
            <div key={sectionIndex} className="mb-12">
              <h2 className="text-2xl font-bold mb-4 text-gray-900">
                {section.title}
              </h2>
              <hr className="mb-6" />
              <ul>
                {section.questions.map((faq, faqIndex) => {
                  // 3. Create a helper boolean for clarity
                  const isOpen = expandedQuestion === faq.question;

                  return (
                    <li
                      key={faqIndex}
                      className="border-b border-gray-100 last:border-0"
                    >
                      <div className="flex flex-wrap items-center justify-between montserrat-font">
                        <button
                          onClick={() => toggleFAQ(faq.question)}
                          className={`w-full flex justify-between items-center py-5 text-left transition-colors ${
                            isOpen ? "text-[#6A1FCC]" : "text-gray-900"
                          } hover:bg-gray-50 focus:outline-none`}
                        >
                          <span className="font-semibold text-lg max-sm:text-sm">
                            {faq.question}
                          </span>
                          <span className="text-2xl ml-4">
                            {isOpen ? "-" : "+"}
                          </span>
                        </button>

                        {/* 4. The Answer Section */}
                        {isOpen && (
                          <div className="w-full pb-6 text-gray-700 montserrat-font leading-relaxed animate-fadeIn">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default FAQPage;
