import { Link } from "react-router-dom";

function TermsAndServices() {
  return (
    <div>
      <div className="relative isolate overflow-hidden bg-[#FBFCFD] px-6c lg:overflow-visible mx-auto max-w-2xl py-20 sm:py-20 lg:py-44 px-6 pt-12 lg:px-8 ">
        <div className="mx-auto max-w-2xl py-20 sm:py-20 lg:py-44">
          <h1 className="lg:text-6xl md:text-[3rem] sm:text-[2rem] leading-normal tracking-tighter max-sm:text-[1.72rem] font-normal text-gray-900 ">
            Terms and Services
          </h1>
          <p className="mt-6 text-lg max-sm:text-[1rem] leading-8 text-gray-600 montserrat-font">
            Please read our Terms and Services carefully before using our
            website and services.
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
                Welcome to iServiceWeb, your one-stop destination for top-notch
                web development and digital solutions. At iServiceWeb, we're
                passionate about innovation and committed to excellence in the
                digital realm. Our mission is to empower individuals and
                businesses to succeed in the ever-evolving online landscape.
                Whether you need website updates, domain and email solutions,
                troubleshooting, expert consultation, or dedicated client
                support, iServiceWeb has got you covered. Explore our range of
                services and let us help you confidently navigate the digital
                world. Your success is our priority, and we're excited to be
                part of your digital journey.
              </dd>
            </div>
            <div className="py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Services Offered
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                For personal and internal business purposes.
              </dd>
            </div>
            <div className="py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                User Age
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                Users under 13 and 18 can use the website, but they need
                parental guidance and consent when requesting a service.
              </dd>
            </div>
            <div className="py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                User Accounts
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                Users cannot create an account.
              </dd>
            </div>

            {/* Accepted Payment Methods, Currency, Recurring Charges */}
            <div className="py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Accepted Payment Methods
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                - Visa
                <br />
                - Mastercard
                <br />
                - American Express
                <br />
                - Discover
                <br />- PayPal
              </dd>
            </div>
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
                We use one estimate quote based on the service and other
                factors; there are no subscription-based charges.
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
                <p>Effective Date: 10/02/2023</p>
                <h4 className="text-md font-semibold mt-4">
                  Refund and Return Eligibility
                </h4>
                <p>
                  At iServiceWeb, we are committed to providing you with
                  high-quality services. However, there may be circumstances
                  where you may not be satisfied with the services received.
                  Please review our return policy to understand your options.
                </p>
                <h4 className="text-md font-semibold mt-4">Refund Requests</h4>
                <p>
                  If you are dissatisfied with our services or have concerns
                  about the quality of work performed, you may request a refund.
                  We offer partial refunds, determined case-by-case, for
                  services that do not meet your expectations.
                </p>
                <h4 className="text-md font-semibold mt-4">
                  Eligibility for Partial Refunds
                </h4>
                <p>To be eligible for a partial refund, you must:</p>
                <ul className="list-disc ml-6">
                  <li>
                    Contact iServiceWeb within seven days of service completion.
                  </li>
                  <li>
                    Clearly outline your concerns and reasons for requesting a
                    refund.
                  </li>
                  <li>
                    Provide any necessary documentation or evidence to support
                    your claim.
                  </li>
                </ul>
                <h4 className="text-md font-semibold mt-4">Refund Process</h4>
                <p>
                  Once we receive your refund request, we will review it
                  thoroughly. We may ask for additional information or
                  clarification if necessary. Our team will assess the work
                  completed and determine the appropriate refund amount,
                  considering the portion of the service already completed and
                  any applicable fees or costs.
                </p>
                <h4 className="text-md font-semibold mt-4">Communication</h4>
                <p>
                  We believe in open and transparent communication. We encourage
                  you to communicate any concerns or issues with our services
                  promptly. Many issues can be resolved through discussion and
                  adjustments.
                </p>
                <h4 className="text-md font-semibold mt-4">
                  Contact Information
                </h4>
                <p>
                  If you wish to request a refund or discuss any concerns
                  related to our services, please get in touch with us at:
                </p>
                <ul className="list-disc ml-6">
                  <li>Email: contact@iserviceweb.io</li>
                </ul>
                <h4 className="text-md font-semibold mt-4">
                  Changes to This Policy
                </h4>
                <p>
                  iServiceWeb reserves the right to modify or update this return
                  policy at any time. Changes will be effective immediately upon
                  posting on our website. It is your responsibility to review
                  this policy periodically for updates.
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
                <h4 className="text-md font-semibold mt-4">
                  Illegal Activities
                </h4>
                <p>
                  You may not use our platform for any illegal purposes,
                  including but not limited to distributing unlawful content,
                  copyright infringement, or engaging in any criminal
                  activities.
                </p>
                <h4 className="text-md font-semibold mt-4">Harmful Content</h4>
                <p>
                  Do not post, share, or promote content that is harmful,
                  defamatory, offensive, or violates the rights of others. This
                  includes hate speech, harassment, or any form of
                  discriminatory content.
                </p>
                <h4 className="text-md font-semibold mt-4">
                  Spam and Phishing
                </h4>
                <p>
                  Users are prohibited from sending unsolicited communications,
                  spam, or phishing attempts through our platform.
                </p>
                <h4 className="text-md font-semibold mt-4">
                  Malicious Software
                </h4>
                <p>
                  Do not upload or distribute malicious software, viruses, or
                  any other harmful code that may disrupt or damage our platform
                  or other users' devices.
                </p>
                <h4 className="text-md font-semibold mt-4">Impersonation</h4>
                <p>
                  You may not impersonate other individuals or entities or
                  falsely represent your identity or affiliation with any person
                  or organization.
                </p>
                <h4 className="text-md font-semibold mt-4">
                  Violation of Privacy
                </h4>
                <p>
                  Respect the privacy of others. Please do not share personal or
                  confidential information about individuals without their
                  consent.
                </p>
                <h4 className="text-md font-semibold mt-4">
                  Unauthorized Access
                </h4>
                <p>
                  You may not attempt to gain unauthorized access to our
                  platform, other users' accounts, or any systems or networks
                  associated with iServiceWeb.
                </p>
                <h4 className="text-md font-semibold mt-4">
                  Violation of Laws and Regulations
                </h4>
                <p>
                  Please comply with all applicable laws and regulations while
                  using our platform. This includes but is not limited to local,
                  national, and international laws.
                </p>
                <h4 className="text-md font-semibold mt-4">
                  Violation of Terms
                </h4>
                <p>
                  Failure to adhere to our terms and conditions may result in
                  the termination of your account or access to our services.
                </p>
                <h4 className="text-md font-semibold mt-4">
                  Reporting Violations
                </h4>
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
                  appropriate action against any user found to violate these
                  prohibitions. This may include account suspension, content
                  removal, or legal action as deemed necessary. By using our
                  platform, you agree to abide by these prohibitions and
                  understand that violating them may result in consequences as
                  outlined in this policy.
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

            {/* Start */}
            {/* Informal Negotiations, then Arbitration (United States) */}
            <div className="py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Informal Negotiations, then Arbitration (United States)
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                <p>
                  At iServiceWeb, we are committed to providing a fair and
                  efficient process for resolving any disputes arising during
                  our services. If a dispute arises between you and iServiceWeb,
                  we encourage you to initiate informal negotiations to seek an
                  amicable resolution.
                </p>
                <h4 className="text-md font-semibold mt-4">
                  Informal Negotiations
                </h4>
                <p>
                  We believe in open communication and working collaboratively
                  to address concerns. To initiate informal negotiations, please
                  contact our customer support team at{" "}
                  <a
                    className="text-[#0089f9] hover:underline  decoration-sky-500"
                    href="mailto:contact@iserviceweb.io"
                  >
                    contact@iserviceweb.io
                  </a>
                  When contacting us, be prepared to describe your dispute in
                  detail to help us understand the issue better.
                </p>
                <h4 className="text-md font-semibold mt-4">Mediation Period</h4>
                <p>
                  Parties involved in a dispute must engage in informal
                  negotiations for at least 30 days before initiating
                  arbitration proceedings. This mediation period allows both
                  parties to explore potential solutions and attempt to resolve
                  the dispute amicably.
                </p>
                <h4 className="text-md font-semibold mt-4">Arbitration</h4>
                <p>
                  If, after the 30-day mediation period, a resolution cannot be
                  reached through informal negotiations, the dispute will be
                  submitted to arbitration. The arbitration will take place in
                  New York, United States, according to applicable laws and
                  regulations.
                </p>
                <h4 className="text-md font-semibold mt-4">Arbitration Fees</h4>
                <p>
                  Please note that iServiceWeb will not cover arbitration fees
                  if they are deemed excessive. Each party is responsible for
                  their respective arbitration fees.
                </p>
                <h4 className="text-md font-semibold mt-4">
                  Timeframe for Filing Claims
                </h4>
                <p>
                  Users must bring a claim within six months after the incident.
                </p>
                <p>
                  We aim to address your concerns promptly and professionally,
                  whether through informal negotiations or arbitration. We are
                  committed to a fair and transparent dispute resolution
                  process. Thank you for choosing iServiceWeb as your trusted
                  partner for your web development needs.
                </p>
              </dd>
            </div>

            {/* add div here */}
            <div className="py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Instructions for Initiating Informal Negotiations
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                <h4 className="text-md font-semibold mt-4">
                  Contact Customer Support:
                </h4>
                <p>
                  If you encounter a dispute or have concerns about our
                  services, we encourage you to contact our customer support
                  team first. You can reach our dedicated support team by
                  emailing{" "}
                  <a
                    className="text-[#0089f9] hover:underline  decoration-sky-500"
                    href="mailto:contact@iserviceweb.io"
                  >
                    contact@iserviceweb.io
                  </a>
                </p>
              </dd>
            </div>

            {/* Describe Your Concern */}
            <div className="py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Describe Your Concern
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                <h4 className="text-md font-semibold mt-4">
                  {" "}
                  Describe Your Concern:
                </h4>
                <p>
                  When reaching out to our customer support team, please be
                  prepared to describe your concern or dispute in detail.
                  Providing specific information will help us better understand
                  the issue and work toward a resolution.
                </p>
              </dd>
            </div>

            {/* Collaborative Resolution */}
            <div className="py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Collaborative Resolution
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                <p>
                  Collaborative Resolution: Our customer support team will
                  diligently investigate your concern and collaborate with you
                  to find a mutually satisfactory solution. We aim to address
                  your concerns promptly and professionally.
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
                <h4 className="text-md font-semibold mt-4">
                  Liability Amount:
                </h4>
                <p>
                  We offer the option to limit your liability for any claims
                  against your platform to a maximum of $10,000.00 USD.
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
                  <Link to="/privacy" className="underline decoration-sky-500">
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
                <h4 className="text-md font-semibold mt-4">
                  Data Privacy and GDPR Compliance:
                </h4>
                <p>
                  We are committed to protecting your data and ensuring
                  compliance with applicable data protection laws, including the
                  General Data Protection Regulation (GDPR). Using our services,
                  you agree to our Privacy Policy, which outlines how we
                  collect, use, and protect your personal information. You have
                  the right to access, rectify, or erase your data, and you can
                  contact us for any data-related inquiries.
                </p>
                <h4 className="text-md font-semibold mt-4">
                  Accessibility Statement:
                </h4>
                <p>
                  We strive to make our websites and services accessible to all
                  users, including those with disabilities. If you encounter any
                  accessibility issues or require assistance, please contact us,
                  and we will make every effort to ensure a seamless experience
                  for all users.
                </p>
                <h4 className="text-md font-semibold mt-4">
                  Intellectual Property and Copyright:
                </h4>
                <p>
                  All content, design, and intellectual property displayed on
                  our websites are protected by copyright laws. You may not
                  reproduce, distribute, or use our content without express
                  permission. Please contact us immediately if you believe your
                  intellectual property rights have been infringed upon on our
                  platform.
                </p>
                <h4 className="text-md font-semibold mt-4">
                  E-commerce Terms:
                </h4>
                <p>
                  We are not an e-commerce platform, but if we incorporate
                  e-commerce abilities in the future, we ask that, you agree to
                  abide by our e-commerce terms, which govern online sales,
                  payment processing, shipping, and return policies. We
                  prioritize the security of online transactions and the
                  satisfaction of our customers.
                </p>
                <h4 className="text-md font-semibold mt-4">
                  Liability Limitations:
                </h4>
                <p>
                  While we strive to provide quality web development and online
                  services, we cannot guarantee specific outcomes or results. We
                  limit our liability to the extent permitted by law and do not
                  assume responsibility for any third-party services or content
                  linked to our platform.
                </p>
              </dd>
            </div>

            <div className="py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Dispute Resolution:
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                <h4 className="text-md font-semibold mt-4">
                  Resolution Process:
                </h4>
                <p>
                  We encourage informal negotiations and mediation as the
                  primary means of dispute resolution. If informal negotiations
                  fail to resolve the dispute, both parties agree to engage in
                  arbitration following the rules set forth by iServiceWeb, with
                  arbitration taking place in the State of New York.
                </p>
              </dd>
            </div>

            <div className="py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Compliance with Laws:
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                <h4 className="text-md font-semibold mt-4">Compliance:</h4>
                <p>
                  By using our services, you agree to comply with all applicable
                  laws and regulations, both locally and internationally. Any
                  illegal, harmful, or prohibited activities are strictly
                  forbidden on our platform.
                </p>
                <h4 className="text-md font-semibold mt-4">Governing Law: </h4>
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
                <p>iserviceweb </p>
                <p>
                  <a
                    className="text-[#0089f9] hover:underline  decoration-sky-500"
                    href="mailto:contact@iserviceweb.io"
                  >
                    contact@iserviceweb.io
                  </a>
                </p>
                <p>New York, NY</p>
              </dd>
            </div>

            {/* Updates to Your Legal Terms */}
            <div className="py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Updates to Your Legal Terms:
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                <h4 className="text-md font-semibold mt-4">Notification:</h4>
                <p>
                  We will notify users of updates to our legal terms via email.
                </p>
              </dd>
            </div>

            {/* Version Date */}
            <div className="py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm font-medium leading-6 text-gray-900">
                Effective Date
              </dt>
              <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0 montserrat-font">
                <p>10/02/2023</p>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}

export default TermsAndServices;
