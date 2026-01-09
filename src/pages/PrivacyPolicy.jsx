function PrivacyPolicy() {

  const EFFECTIVE_DATE = new Date("2026-01-09").toLocaleDateString("en-US", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  
  return (
    <div>
      <div className="relative isolate overflow-hidden bg-[#FBFCFD] px-6c lg:overflow-visible mx-auto max-w-2xl py-20 sm:py-20 lg:py-44 px-6 pt-12 lg:px-8 ">
        <div className="mx-auto max-w-2xl py-20 sm:py-20 lg:py-44">
          <h1 className="lg:text-6xl md:text-[3rem] sm:text-[2rem] leading-normal tracking-tighter max-sm:text-[1.72rem] font-normal text-gray-900 ">
            Privacy Policy
          </h1>
          <p className="mt-6 text-lg max-sm:text-[1rem] leading-8 text-gray-600 montserrat-font">
            Your privacy is important to us. This Privacy Policy outlines how we
            collect, use, and protect your data.
          </p>
        </div>
        <div className=" border-t border-gray-100 ">
          <dl className="divide-y divide-gray-100">
            <div className="py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Applicability
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                This Privacy Policy applies to users from the United States, the
                European Union (EU), the United Kingdom (UK), Switzerland,
                Iceland, Liechtenstein, Norway, and Canada who visit{" "}
                <a
                  className="text-[#8A1DFF] hover:text-[#6A1FCC] hover:underline decoration-[#8A1DFF]"
                  href="https://iserviceweb.io"
                >
                  https://iserviceweb.io
                </a>
              </dd>
            </div>
            <div className=" py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Information We Collect
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                We do not allow users to create accounts on our website. We
                target users under 18 and collect the following minimal
                information when you decide to do business with us:
                <ul className="list-disc ml-6">
                  <li>Names</li>
                  <li>Phone numbers</li>
                  <li>Email addresses</li>
                </ul>
                In the future, when we incorporate online payments, we may
                collect debit/credit card information to complete invoice
                transactions. We do not collect sensitive information.
              </dd>
            </div>
            <div className="py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Cookies
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                We use cookies on our website to enhance your experience and for
                various purposes.
                <br />
                <br />
                <strong>Essential Cookies:</strong> These cookies are necessary
                for the website to function properly.
                <br />
                <br />
                <strong>Analytics Cookies:</strong> We use analytics cookies to
                analyze and improve the performance of our website.
                <br />
                <br />
                <strong>Marketing Cookies:</strong> We may use marketing cookies
                to personalize content, advertising, or email campaigns. Users
                may opt out of non-essential cookies at any time through their
                browser settings or by interacting with the cookie banner.
              </dd>
            </div>
            <div className=" py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                User-Generated Content & Account Creation
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                Users cannot create accounts or upload content on our website.
                We do not collect personal login credentials, usernames, or
                passwords, and we do not track user activity outside of what is
                necessary to manage subscriptions and payments through Stripe.
                <br />
                <br />
                Any information you provide during a transaction is used solely
                for processing payments, managing your subscription, and
                delivering our services. We do not share or store login
                credentials, and no persistent user tracking is performed
                outside of these purposes.
              </dd>
            </div>
            <div className=" py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Data Usage
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                We collect and use personal information solely for the purpose
                of providing our services, communicating with clients, managing
                subscriptions, processing payments through Stripe, issuing
                invoices, and fulfilling contractual obligations. iServiceWeb
                does not store or have direct access to full credit or debit
                card details.
                <br />
                <br />
                Personal information is used only as necessary to deliver
                services and operate our business. We do not use personal data
                for unrelated purposes and do not sell or rent personal
                information to third parties. Data is retained only as long as
                necessary to provide services, comply with legal obligations, or
                resolve disputes.
                <br />
                <br />
                Users may request access, correction, or deletion of their
                personal information where permitted by applicable law. Requests
                can be submitted via email to{" "}
                <a
                  className="text-[#8A1DFF] hover:text-[#6A1FCC] hover:underline decoration-[#8A1DFF]"
                  href="mailto:contact@iserviceweb.io"
                >
                  contact@iserviceweb.io
                </a>
                .
                <br />
                <br />
                Access to personal data is limited to authorized personnel and
                service providers who require it to perform their duties in
                connection with our services.
              </dd>
            </div>
            <div className=" py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Information Sharing
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                We do not sell your information to third parties. We may share
                your data for legal reasons, such as EU/UK bases for processing
                or as required by applicable law.
              </dd>
            </div>
            <div className=" py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Marketing and Promotional Communications
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                We may send marketing and promotional communications to users in
                the future, but we will obtain your consent before doing so.
              </dd>
            </div>
            <div className=" py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Online Payments
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                We accept online payments securely through our third-party
                payment processor, Stripe. All payment information is handled
                directly by Stripe and is never stored by iServiceWeb.
              </dd>
            </div>
            <div className=" py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                User-Generated Content
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                Users cannot upload or post content to our website.
              </dd>
            </div>
            <div className=" py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Third-Party Advertisers
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                We do not allow third-party advertisers on our website, and we
                do not disclose your personal information to business associates
                or partners except as required by law or to comply with legal
                obligations. Your information is used solely for providing our
                services, managing subscriptions, and processing payments
                through Stripe.
              </dd>
            </div>
            <div className=" py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Disclosure to Business Associates and Partners
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                We will not disclose your information to business associates and
                partners.
              </dd>
            </div>
            <div className=" py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Security Measures
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                We have implemented appropriate security measures to protect
                your information.
              </dd>
            </div>
            <div className=" py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Data Breach Notification
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                In the event of a data breach, if your information is
                compromised, we will notify the appropriate authorities within
                72 hours in accordance with applicable law. Additionally,
                affected users will be informed promptly about the breach and
                any steps they should take to protect their information.
              </dd>
            </div>
            <div className=" py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Tracking Technologies
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                We use analytics tools to monitor and improve the performance of
                our website and services. These tools may collect anonymized
                data such as page views, time on site, and general usage
                patterns. Personal information collected for service delivery,
                subscriptions, or payments is not tracked through analytics.
                Users may opt out of non-essential analytics tracking via their
                browser settings or opt-out tools provided by the analytics
                provider.
              </dd>
            </div>
            <div className=" py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Data Protection Officer
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                As of now, we do not have a Data Protection Officer. However, as
                our company grows, we may appoint one to ensure the best
                protective measures for your data.
              </dd>
            </div>
            <div className=" py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                User Rights
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                Users may request access, correction, or deletion of their
                personal information where permitted by applicable privacy laws,
                including GDPR, CCPA, and other relevant frameworks. Requests
                can be submitted via email to{" "}
                <a
                  className="text-[#8A1DFF] hover:text-[#6A1FCC] hover:underline decoration-[#8A1DFF]"
                  href="mailto:contact@iserviceweb.io"
                >
                  contact@iserviceweb.io
                </a>
                . We will respond to all requests in accordance with applicable
                legal requirements and within the timeframes mandated by law.
              </dd>
            </div>
            <div className=" py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Legal Frameworks
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                Our policy complies with the General Data Protection Regulation
                (GDPR) for the EU, UK, Iceland, Norway, Liechtenstein, and the
                Federal Act on Data Protection (FADP) for Switzerland, as well
                as other relevant privacy laws such as POPIA (South Africa),
                Privacy Act (Australia), and The Privacy Act 2020 (New Zealand).
              </dd>
            </div>
            <div className=" py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Changes to the Privacy Policy
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                We reserve the right to change this Privacy Policy, and any
                changes will be notified to users. Please review this policy
                periodically for updates.
              </dd>
            </div>
            <div className=" py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-normal leading-6 text-gray-900">
                Contact Us
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                If you have any questions or concerns regarding your privacy or
                this policy, please contact us at:
                <ul className="list-disc ml-6">
                  <li>Company Name: iServiceWeb</li>
                  <li>
                    <p>
                      Email:{" "}
                      <a
                        className="text-[#8A1DFF] hover:text-[#6A1FCC] hover:underline decoration-[#8A1DFF]"
                        href="mailto:contact@iserviceweb.io"
                      >
                        contact@iserviceweb.io
                      </a>
                    </p>
                  </li>
                  <li>Phone: (646)-535-8422 .est</li>
                  <li>Location: New York, NY, United States</li>
                </ul>
              </dd>
            </div>
            <div className=" py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-normal leading-6 text-gray-900">
                Version and Effective Date
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                <p>Version 1.02, Effective Date: {EFFECTIVE_DATE}</p>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}

export default PrivacyPolicy;
