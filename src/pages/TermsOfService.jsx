import { Link } from "react-router-dom";

const EFFECTIVE_DATE = new Date("2026-01-09").toLocaleDateString("en-US", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});
const VERSION = "1.02";


function TermsOfServices() {
  return (
    <div>
      <div className="relative isolate overflow-hidden bg-[#FBFCFD] px-6c lg:overflow-visible mx-auto max-w-2xl py-20 sm:py-20 lg:py-44 px-6 pt-12 lg:px-8 ">
        <div className="mx-auto max-w-2xl py-20 sm:py-20 lg:py-44">
          <h1 className="lg:text-6xl md:text-[3rem] sm:text-[2rem] leading-normal tracking-tighter max-sm:text-[1.72rem] font-normal text-gray-900 whitespace-nowrap">
            Terms of Services
          </h1>
          <p className="mt-6 text-lg max-sm:text-[1rem] leading-8 text-gray-600 montserrat-font">
            Please read our Terms of Services carefully before using our website
            and services.
          </p>
        </div>
        <div className=" border-t border-gray-100 ">
          <dl className="divide-y divide-gray-100">
            {/* Platform Type, Hosting Location, Selling, Description of Company */}
            {/* Services Offered, User Age, User Accounts */}
            <div className="py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Platform Type
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                Service-based business
              </dd>
            </div>
            <div className="py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Hosting Location
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                The United States (Global business for now)
              </dd>
            </div>
            <div className="py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Selling
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                We provide services
              </dd>
            </div>
            <div className="py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Description of Company
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                iServiceWeb provides professional web development, maintenance,
                and digital support services for individuals and businesses. Our
                services include website updates, domain and email solutions,
                troubleshooting, technical consulting, and ongoing client
                support. We focus on delivering reliable, practical solutions
                that help clients operate and grow their online presence
                efficiently.
              </dd>
            </div>
            <div className="py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Services Offered
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                Our services are provided solely for lawful personal and
                internal business purposes. You may not use our services for any
                illegal, unauthorized, or prohibited activities.
              </dd>
            </div>
            <div className="py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                User Age
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                Our services are not intended for children under the age of 13.
                Users under 18 years of age may request services only with the
                involvement and consent of a parent or legal guardian. By using
                our services, you represent that you meet these age requirements
                or have obtained the required consent.
              </dd>
            </div>
            <div className="py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                User Accounts & Payments
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                Users cannot create accounts or upload content directly on our
                website. Personal information is collected only as necessary for
                service delivery, subscription management, and payment
                processing. Customer accounts and billing profiles are managed
                through Stripe, not directly on our website.
                <br />
                <br />
                We accept online payments securely through Stripe.
                Subscriptions, recurring charges, and one-time service payments
                are handled through Stripe’s platform, and iServiceWeb does not
                store full credit or debit card details.
                <br />
                <br />
                All subscription billing, cancellations, and updates are managed
                through Stripe. Users may cancel subscriptions according to the
                refund policy and the terms outlined for subscription services.
              </dd>
            </div>

            {/* Accepted Payment Methods, Currency, Recurring Charges */}

            <div className="py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Currency
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                USD
              </dd>
            </div>
            <div className="py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Recurring Charges
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                We provide service quotes based on your selected plan and
                project requirements. Subscription-based charges and recurring
                payments are processed securely through Stripe. All billing,
                cancellations, and updates are managed through Stripe, and
                iServiceWeb does not store full credit or debit card details.
                Clients may cancel subscriptions according to the refund policy.
              </dd>
            </div>

            <div
              id="return"
              className="py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0"
            >
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Return Policy
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                <p>Effective Date: {EFFECTIVE_DATE}</p>
                <h2 className="text-md font-semibold mt-4">
                  Refund Eligibility
                </h2>
                <p>
                  iServiceWeb offers a limited refund window for new
                  subscriptions.
                </p>
                <br />
                <p>
                  New subscriptions are eligible for a full refund within 7 days
                  of the original purchase date, provided that no substantial
                  work has begun. Once service activity starts, the subscription
                  is considered active and no refund will be issued.
                </p>
                <br />
                <p>
                  After the 7 day period, all payments are non-refundable.
                  Cancellations made after this window will prevent future
                  billing but will not result in a refund for charges already
                  processed.
                </p>
                <h2 className="text-md font-semibold mt-4">
                  Definition of Substantial Work
                </h2>
                <p>
                  For the purposes of this policy, “substantial work” includes,
                  but is not limited to, any of the following:
                </p>
                <ul className="list-disc ml-6">
                  <li>Client onboarding or intake has begun</li>
                  <li>
                    Access has been granted to websites, hosting providers,
                    domains, or third party services
                  </li>
                  <li>
                    An initial review, audit, or technical assessment has been
                    completed
                  </li>
                  <li>
                    A strategy, kickoff, or onboarding call has taken place
                  </li>
                  <li>
                    Any setup, configuration, maintenance, or development work
                    has started
                  </li>
                  <li>
                    Time has been allocated and work has been scheduled
                    specifically for the client
                  </li>
                </ul>

                <h2 className="text-md font-semibold mt-4">
                  Refund Requests and Processing
                </h2>
                <p>
                  Refund requests within the eligible window must be submitted
                  by contacting us.{" "}
                  <ul className="list-disc ml-6">
                    <li>
                      {" "}
                      Email: {" "}
                      <a
                        className="text-[#8A1DFF] underline decoration-[#8A1DFF] underline-offset-2 hover:text-[#6A1FCC]"
                        href="mailto:support@iserviceweb.io"
                      >
                        support@iserviceweb.io
                      </a>
                    </li>
                  </ul>{" "}
                  Approved refunds are issued to the original payment method and
                  processed according to Stripe’s billing timelines. All
                  subscription payments, cancellations, and billing updates are
                  handled securely through Stripe.
                </p>

                <h2 className="text-md font-semibold mt-4">Policy Changes</h2>
                <p>
                  iServiceWeb reserves the right to modify or update this refund
                  policy at any time. Changes take effect immediately upon
                  posting on our website. Continued use of our services
                  constitutes acceptance of the updated policy.
                </p>
              </dd>
            </div>

            {/* Prohibited Activities */}
            <div className="py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Prohibited Activities
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                <p>
                  iServiceWeb is dedicated to maintaining a safe and lawful
                  environment for all platform users. By using our services, you
                  agree to refrain from engaging in any of the following
                  activities:
                </p>
                <h2 className="text-md font-semibold mt-4">
                  Illegal Activities
                </h2>
                <p>
                  You may not use our platform for any illegal purposes,
                  including but not limited to distributing unlawful content,
                  copyright infringement, or engaging in any criminal
                  activities.
                </p>
                <h2 className="text-md font-semibold mt-4">Harmful Content</h2>
                <p>
                  Do not post, share, or promote content that is harmful,
                  defamatory, offensive, or violates the rights of others. This
                  includes hate speech, harassment, or any form of
                  discriminatory content.
                </p>
                <h2 className="text-md font-semibold mt-4">
                  Spam and Phishing
                </h2>
                <p>
                  Users are prohibited from sending unsolicited communications,
                  spam, or phishing attempts through our platform.
                </p>
                <h2 className="text-md font-semibold mt-4">
                  Malicious Software
                </h2>
                <p>
                  Do not upload or distribute malicious software, viruses, or
                  any other harmful code that may disrupt or damage our platform
                  or other users' devices.
                </p>
                <h2 className="text-md font-semibold mt-4">Impersonation</h2>
                <p>
                  You may not impersonate other individuals or entities or
                  falsely represent your identity or affiliation with any person
                  or organization.
                </p>
                <h2 className="text-md font-semibold mt-4">
                  Violation of Privacy
                </h2>
                <p>
                  Respect the privacy of others. Please do not share personal or
                  confidential information about individuals without their
                  consent.
                </p>
                <h2 className="text-md font-semibold mt-4">
                  Unauthorized Access
                </h2>
                <p>
                  You may not attempt to gain unauthorized access to our
                  platform, other users' accounts, or any systems or networks
                  associated with iServiceWeb.
                </p>
                <h2 className="text-md font-semibold mt-4">
                  Violation of Laws and Regulations
                </h2>
                <p>
                  Please comply with all applicable laws and regulations while
                  using our platform. This includes but is not limited to local,
                  national, and international laws.
                </p>
                <h2 className="text-md font-semibold mt-4">
                  Violation of Terms
                </h2>
                <p>
                  Failure to adhere to our terms and conditions may result in
                  the termination of your account or access to our services.
                </p>
                <h2 className="text-md font-semibold mt-4">
                  Reporting Violations
                </h2>
                <p>
                  If you encounter any user engaging in prohibited activities or
                  come across content violating these guidelines, please report
                  it to us promptly.
                </p>
              </dd>
            </div>

            {/* Consequences of Violations, Third-party Advertisements */}
            <div className="py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Consequences of Violations
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                <p>
                  iServiceWeb reserves the right to investigate and take
                  appropriate action against any user who violates these Terms
                  or engages in prohibited activities. Such actions may include
                  suspension or termination of service access, removal of
                  content where applicable, and legal action as permitted by
                  law. By using our services, you acknowledge and agree that
                  violations may result in these consequences.
                </p>
              </dd>
            </div>

            {/*Third Party Advertisements */}
            <div className="py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Third-party Advertisements
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                No
              </dd>
            </div>
            <div className="py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Cookie & Analytics Opt-Out
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                <p>
                  We use cookies and analytics tools to improve your experience
                  on our website. When you first visit our site, a cookie
                  consent popup will appear. You may opt out of non-essential
                  cookies and analytics tracking by declining in this popup.
                </p>
                <br />
                <p>
                  Essential cookies required for website functionality will
                  still be used, but no non-essential cookies or analytics data
                  will be collected if you choose to decline. You can also
                  manage your preferences at any time through your browser
                  settings.
                </p>
              </dd>
            </div>
            {/* Start */}
            {/* Informal Negotiations, then Arbitration (United States) */}
            <div className="py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Dispute Resolution & Arbitration (United States)
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                At iServiceWeb, we are committed to providing a fair and
                efficient process for resolving any disputes arising during our
                services. If a dispute arises between you and iServiceWeb, we
                encourage you to initiate informal negotiations to seek an
                amicable resolution.
                <br />
                <br />
                <strong>Informal Negotiations:</strong> We believe in open
                communication and working collaboratively to address concerns.
                To initiate informal negotiations, please contact our customer
                support team at{" "}
                <a
                  className="text-[#8A1DFF] underline decoration-[#8A1DFF] underline-offset-2 hover:text-[#6A1FCC]"
                  href="mailto:support@iserviceweb.io"
                >
                  support@iserviceweb.io
                </a>
                {". "}When contacting us, be prepared to describe your dispute
                in detail to help us understand the issue better.
                <br />
                <br />
                <strong>Mediation Period:</strong> Parties involved in a dispute
                must engage in informal negotiations for at least 30 days before
                initiating arbitration proceedings. This period allows both
                parties to explore potential solutions and attempt to resolve
                the dispute amicably.
                <br />
                <br />
                <strong>Arbitration:</strong> If, after the 30-day mediation
                period, a resolution cannot be reached through informal
                negotiations, the dispute will be submitted to binding
                arbitration. The arbitration will take place in New York, United
                States, in accordance with applicable laws and regulations.
                <br />
                <br />
                <strong>Arbitration Fees:</strong> Each party is responsible for
                their respective arbitration fees. iServiceWeb will not cover
                arbitration fees if they are deemed excessive.
                <br />
                <br />
                <strong>Timeframe for Filing Claims:</strong> Users must bring a
                claim within six months after the incident. Subscription and
                refund-related disputes are governed by our{" "}
                <a href="#return">Refund Policy</a>, including the 7-day refund
                window and the definition of “substantial work.”
                <br />
                <br />
                We aim to address concerns promptly and professionally, whether
                through informal negotiations or arbitration. By using our
                services, you agree that all unresolved disputes will be handled
                in accordance with this policy and applicable governing law.
              </dd>
            </div>

            {/* add div here */}
            <div className="py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Instructions for Initiating Informal Negotiations
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                <h2 className="text-md font-semibold mt-4">
                  Contact Customer Support:
                </h2>
                <p>
                  To initiate informal negotiations regarding any dispute or
                  concern related to our services, users must first contact
                  iServiceWeb customer support. All inquiries should be
                  submitted by email to{" "}
                  <a
                    className="text-[#8A1DFF] underline decoration-[#8A1DFF] underline-offset-2 hover:text-[#6A1FCC]"
                    href="mailto:support@iserviceweb.io"
                  >
                    support@iserviceweb.io
                  </a>{" "}
                  and include sufficient detail to allow for proper review and
                  response.
                </p>
              </dd>
            </div>

            {/* Describe Your Concern */}
            <div className="py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Describe Your Concern
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                <p>
                  When initiating informal negotiations, users must provide a
                  clear and detailed description of the concern or dispute to
                  allow for proper review and resolution.
                </p>
              </dd>
            </div>

            {/* End */}

            {/* Limitation of Liability */}
            <div className="py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Limitation of Liability
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                <h2 className="text-md font-semibold mt-4">
                  Liability Amount:
                </h2>
                <p>
                  Liability is limited to the lesser of $10,000 USD or the total
                  amount paid by the client for the services giving rise to the
                  claim.
                </p>
              </dd>
            </div>

            {/* Privacy Policy */}
            <div className="py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Privacy Policy
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                <p>
                  Learn more about our{" "}
                  <Link
                    to="/privacy"
                    className="underline decoration-[#8A1DFF] hover:text-[#6A1FCC] hover:decoration-[#6A1FCC]"
                  >
                    Privacy Policy
                  </Link>
                </p>
              </dd>
            </div>

            {/* Industry Specific Compliance */}
            <div className="py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Industry Specific Compliance
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                <h2 className="text-md font-semibold mt-4">
                  Data Privacy and GDPR Compliance:
                </h2>
                <p>
                  We are committed to protecting your data and ensuring
                  compliance with applicable data protection laws, including the
                  General Data Protection Regulation (GDPR). Using our services,
                  you agree to our Privacy Policy, which outlines how we
                  collect, use, and protect your personal information. You have
                  the right to access, rectify, or erase your data, and you can
                  contact us for any data-related inquiries.
                </p>
                <h2 className="text-md font-semibold mt-4">
                  Accessibility Statement:
                </h2>
                <p>
                  If you encounter accessibility issues, contact us at{" "}
                  <a
                    className="text-[#8A1DFF] underline decoration-[#8A1DFF] underline-offset-2 hover:text-[#6A1FCC]"
                    href="mailto:support@iserviceweb.io"
                  >
                    support@iserviceweb.io
                  </a>
                  , and we will make reasonable efforts to ensure a seamless
                  experience.
                </p>
                <h2 className="text-md font-semibold mt-4">
                  Intellectual Property and Copyright:
                </h2>
                <p>
                  All content, design, and intellectual property displayed on
                  our websites are protected by copyright laws. You may not
                  reproduce, distribute, or use our content without express
                  permission. If you believe your intellectual property rights
                  have been infringed upon on our platform, please contact us.
                </p>
                <h2 className="text-md font-semibold mt-4">
                  E-commerce Terms:
                </h2>
                <p>
                  We accept online payments securely through Stripe for service
                  purchases. Any future expansion to e-commerce functionality
                  will follow these terms.
                </p>
                <h2 className="text-md font-semibold mt-4">
                  Liability Limitations:
                </h2>
                <p>
                  While we strive to provide high-quality web development and
                  digital services, iServiceWeb cannot guarantee specific
                  outcomes or results. Our liability for any claims, damages, or
                  losses arising from the use of our services is limited to the
                  maximum amount paid by the client for the service in question.
                  <br />
                  <br />
                  Refunds for subscriptions are governed by our{" "}
                  <a href="#return">refund policy</a>. Clients may request a
                  full refund within 7 days of purchase, provided that no
                  substantial work has begun. Once service activity commences,
                  the subscription is considered active, and no refund will be
                  issued for work already performed or scheduled.
                  <br />
                  <br />
                  iServiceWeb is not responsible for any indirect, incidental,
                  or consequential damages, including loss of revenue, data, or
                  business opportunities, arising from the use of our platform,
                  services, or any linked third-party content.
                </p>
              </dd>
            </div>

            <div className="py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Compliance with Laws:
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                <h2 className="text-md font-semibold mt-4">Compliance:</h2>
                <p>
                  By using our services, you agree to comply with all applicable
                  laws and regulations, both locally and internationally. Any
                  illegal, harmful, or prohibited activities are strictly
                  forbidden on our platform.
                </p>
                <h2 className="text-md font-semibold mt-4">Governing Law: </h2>
                <p>
                  These legal terms will be governed by the laws of the United
                  States, with interpretation based on the laws of the state of
                  New York.
                </p>
              </dd>
            </div>

            {/* Contact Information */}
            <div className="py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Contact Information
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                <p>
                  If you have questions about these Terms, our services,
                  billing, refunds, privacy practices, or need to initiate a
                  dispute or request, you may contact us using the information
                  below.
                </p>

                <p className="mt-2 font-medium">iServiceWeb</p>

                <p>
                  <a
                    className="text-[#8A1DFF] underline decoration-[#8A1DFF] underline-offset-2 hover:text-[#6A1FCC]"
                    href="mailto:support@iserviceweb.io"
                  >
                    support@iserviceweb.io
                  </a>
                </p>

                <p>New York, NY, United States</p>
              </dd>
            </div>

            {/* Updates to Your Legal Terms */}
            <div className="py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Updates to Your Legal Terms:
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                <h2 className="text-md font-semibold mt-4">Notification:</h2>
                <p>
                  We may notify users of material updates via email or by
                  posting updates on our website.
                </p>
              </dd>
            </div>

            {/* Version Date */}
            <div className="py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Effective Date
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                <p>
                  Version {VERSION}, {EFFECTIVE_DATE}
                </p>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}

export default TermsOfServices;
