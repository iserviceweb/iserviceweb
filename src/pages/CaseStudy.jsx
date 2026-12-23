import { Link } from "react-router-dom";

const approaches = [
  {
    label: "Control · A",
    title: "WorkETC legacy form",
    description:
      "A complex, multi-step intake experience with a rigid submission flow.",
  },
  {
    label: "Variant · B",
    title: "Smartsheet form",
    description:
      "A streamlined intake experience with clearer prompts and a simpler path to submit.",
  },
];

function CaseStudy() {
  return (
    <article className="bg-[#FBFCFD] dark:bg-[#121216]">
      <header className="bg-[#F4EEFF] dark:bg-[#1d1d26] px-6 pb-16 pt-24 sm:pb-20 sm:pt-32 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-[#6A1FCC] dark:text-[#c9a6ff] montserrat-font">
            A/B test case study
          </p>
          <h1 className="mt-3 max-w-4xl text-4xl font-normal tracking-tight text-gray-900 dark:text-[#f4f4f6] sm:text-5xl lg:text-6xl">
            <span className="sm:hidden">Intake Redesign: +50% Completions</span>
            <span className="hidden sm:inline">
              How a simpler intake form increased submissions by 50%
            </span>
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-700 dark:text-[#d4d4de] montserrat-font">
            An anonymized quality assurance and testing laboratory replaced a
            complex legacy form with a clearer, more user-friendly submission
            experience.
          </p>
          <p className="mt-5 text-sm text-gray-600 dark:text-[#b0b0c0] montserrat-font">
            Client: Independent quality assurance and testing laboratory
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-5xl space-y-16 px-6 py-16 sm:space-y-20 sm:py-20 lg:px-8">
        <section aria-labelledby="challenge-heading">
          <h2
            id="challenge-heading"
            className="text-2xl font-normal tracking-tight text-gray-900 dark:text-[#f4f4f6] sm:text-3xl"
          >
            The challenge
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-gray-600 dark:text-[#b0b0c0] montserrat-font">
            The existing WorkETC intake form had a complex, multi-step flow.
            That added friction for visitors trying to complete and submit the
            form.
          </p>
        </section>

        <section aria-labelledby="hypothesis-heading">
          <h2
            id="hypothesis-heading"
            className="text-2xl font-normal tracking-tight text-gray-900 dark:text-[#f4f4f6] sm:text-3xl"
          >
            The hypothesis
          </h2>
          <blockquote className="mt-4 border-l-4 border-[#8A1DFF] pl-5 text-lg leading-8 text-gray-700 dark:text-[#d4d4de] montserrat-font">
            Replacing the complex legacy form with a cleaner Smartsheet
            experience will reduce user friction and increase completed
            submissions.
          </blockquote>
        </section>

        <section aria-labelledby="test-heading">
          <h2
            id="test-heading"
            className="text-2xl font-normal tracking-tight text-gray-900 dark:text-[#f4f4f6] sm:text-3xl"
          >
            The test
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-gray-600 dark:text-[#b0b0c0] montserrat-font">
            The two form experiences were evaluated against the primary success
            metric: completed form submissions.
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {approaches.map((approach) => (
              <div
                key={approach.label}
                className="rounded-xl border border-gray-200 dark:border-[#2b2b38] bg-white dark:bg-[#18181f] p-6 shadow-sm"
              >
                <p className="text-sm font-semibold text-[#6A1FCC] dark:text-[#c9a6ff] montserrat-font">
                  {approach.label}
                </p>
                <h3 className="mt-2 text-xl font-semibold text-gray-900 dark:text-[#f4f4f6]">
                  {approach.title}
                </h3>
                <p className="mt-3 text-base leading-7 text-gray-600 dark:text-[#b0b0c0] montserrat-font">
                  {approach.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="results-heading"
          className="rounded-2xl bg-gray-900 px-6 py-10 text-white sm:px-10 sm:py-12"
        >
          <p className="text-sm font-semibold uppercase tracking-wide text-[#C9A6FF] montserrat-font">
            Result
          </p>
          <h2
            id="results-heading"
            className="mt-3 text-2xl font-normal tracking-tight sm:text-3xl"
          >
            Completed form submissions increased by
          </h2>
          <p className="mt-4 text-6xl font-semibold tracking-tight text-white sm:text-7xl">
            50%
          </p>
          <p className="mt-4 max-w-2xl text-base leading-7 text-gray-300 montserrat-font">
            The increase followed the move from the WorkETC form to the
            streamlined Smartsheet experience.
          </p>
        </section>

        <section aria-labelledby="learning-heading">
          <h2
            id="learning-heading"
            className="text-2xl font-normal tracking-tight text-gray-900 dark:text-[#f4f4f6] sm:text-3xl"
          >
            What we learned
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-gray-600 dark:text-[#b0b0c0] montserrat-font">
            Simplifying the user-facing workflow and replacing rigid legacy
            form tooling with a cleaner, modern Smartsheet experience can
            remove submission friction and drive more completed forms.
          </p>
        </section>

        <div className="border-t border-gray-200 dark:border-[#2b2b38] pt-8">
          <Link
            to="/connect"
            className="inline-flex items-center rounded-md bg-[#8A1DFF] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#6A1FCC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A1DFF] focus-visible:ring-offset-2 montserrat-font"
          >
            Talk to us about your website
          </Link>
        </div>
      </div>
    </article>
  );
}

export default CaseStudy;
