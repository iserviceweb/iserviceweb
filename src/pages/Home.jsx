import Intro from "../components/Intro";
import FeatureService from "../components/FeatureService";
import Testimonial from "../components/Testimonial";
import { Link } from "react-router-dom";


function Home() {
  return (
    <div className="">
      <Intro />
      <FeatureService />
      <section className="bg-white dark:bg-[#18181f] px-6 py-16 sm:py-20 lg:px-8">
        <div className="mx-auto flex max-w-5xl flex-col gap-8 rounded-2xl bg-[#F4EEFF] dark:bg-[#1d1d26] p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-[#6A1FCC] dark:text-[#c9a6ff] montserrat-font">
              A/B test case study
            </p>
            <h2 className="mt-2 text-2xl font-normal tracking-tight text-gray-900 dark:text-[#f4f4f6] sm:text-3xl">
              <span className="sm:hidden">Intake Redesign: +50% Completions</span>
              <span className="hidden sm:inline">
                How a simpler intake form increased submissions by 50%
              </span>
            </h2>
            <p className="mt-3 text-base leading-7 text-gray-600 dark:text-[#b0b0c0] montserrat-font">
              See how replacing a complex legacy workflow with a clearer
              Smartsheet form reduced friction for a quality assurance
              laboratory.
            </p>
          </div>
          <Link
            to="/case-study"
            className="inline-flex shrink-0 items-center justify-center rounded-md bg-[#8A1DFF] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#6A1FCC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A1DFF] focus-visible:ring-offset-2 montserrat-font"
          >
            Read the case study
          </Link>
        </div>
      </section>
      <Testimonial />
    </div>
  );
}

export default Home;
