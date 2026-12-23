const processSteps = [
  {
    title: "Intake & prioritize",
    description: "We gather requests and identify what matters most.",
  },
  {
    title: "Scope & plan",
    description: "We align on the work, priorities, and production plan.",
  },
  {
    title: "Wireframe & design",
    description: "We map the experience in Excalidraw, then refine it in Figma.",
  },
  {
    title: "Build & QA",
    description: "We develop the work and check it across browsers and devices.",
  },
  {
    title: "Launch & maintain",
    description: "We publish, monitor, and keep improving your site.",
  },
];

function ProcessSection() {
  return (
    <section className="bg-white dark:bg-[#18181f] px-6 py-16 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-[#6A1FCC] dark:text-[#c9a6ff] montserrat-font">
            How we work
          </p>
          <h2 className="mt-2 text-3xl font-normal tracking-tight text-gray-900 dark:text-[#f4f4f6] sm:text-4xl">
            A clear process, from first request to ongoing support
          </h2>
          <p className="mt-4 text-base leading-7 text-gray-600 dark:text-[#b0b0c0] montserrat-font">
            We keep each project organized, reviewed, and moving forward.
          </p>
        </div>

        <ol className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {processSteps.map((step, index) => (
            <li
              key={step.title}
              className="rounded-xl border border-[#8A1DFF]/15 bg-[#FBFCFD] dark:bg-[#121216] p-5 shadow-sm"
            >
              <span
                aria-hidden="true"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F4EEFF] dark:bg-[#1d1d26] text-sm font-semibold text-[#6A1FCC] dark:text-[#c9a6ff] montserrat-font"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-base font-semibold text-gray-900 dark:text-[#f4f4f6] montserrat-font">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-[#b0b0c0] montserrat-font">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default ProcessSection;
