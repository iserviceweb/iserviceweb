import React from "react";
import tech_class from "../assets/tech_class.png"
import student_learning from "../assets/students_learning.png"
import css_code from "../assets/css_code.png"
import javascript_class from "../assets/javascript_class.png"
const features = [
  {
    name: "HTML 01",
    description:
      "HTML is the standard markup language used to create the structure and content of web pages.",
  },
  {
    name: "Libraries 01",
    description:
      "Libraries and frameworks are pre-built code sets that simplify web development by providing reusable solutions to common problems.",
  },
  {
    name: "CSS 01",
    description:
      "CSS is responsible for styling and visually formatting web content, making it look attractive and user-friendly.",
  },
  {
    name: "JavaScript 01",
    description:
      "JavaScript is a versatile scripting language that adds interactivity and dynamic behavior to websites.",
  },
  {
    name: "GitHub 01",
    description:
      "GitHub is a web-based platform that facilitates version control and collaboration for developers working on code projects.",
  },
  {
    name: "developer enviornment 101",
    description:
      "The developer environment is the personalized workspace and set of tools used by developers to write, test, and debug code efficiently.",
  },
];

function TechClasses() {
  return (
    <div className="bg-white px-6 py-24 sm:py-32  lg:overflow-visible lg:px-0">
      <div className="mx-auto grid max-w-2xl grid-cols-1 items-center gap-x-8 gap-y-16 px-4 py-24 sm:px-6 sm:py-32 lg:max-w-7xl lg:grid-cols-2 lg:px-8">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            <span className="font-semibold text-indigo-600 bg-emerald-200 p-2 rounded-lg">
              {" "}
              New *
            </span>{" "}
            Tech Classes
          </h2>
          <p className="mt-4 text-gray-500 montserrat-font">
            Are you ready to unlock the limitless potential of the digital
            world? Get ready for an extraordinary opportunity that's just around
            the corner! We're thrilled to announce that we will soon be offering
            cutting-edge{" "}
            <span className="font-semibold underline decoration-sky-500">
              technology-related classes
            </span>{" "}
            on web development, in addition to our comprehensive web services.
          </p>

          <dl className="mt-16 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 sm:gap-y-16 lg:gap-x-8">
            {features.map((feature) => (
              <div key={feature.name} className="border-t border-gray-200 pt-4">
                <dt className="font-medium text-gray-900">{feature.name}</dt>
                <dd className="mt-2 text-sm text-gray-500 montserrat-font">
                  {feature.description}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="grid grid-cols-2 grid-rows-2 gap-4 sm:gap-6 lg:gap-8">
          <img
            src={javascript_class}
            alt="js class"
            className="rounded-lg bg-gray-100"
          />
            <img
              src={tech_class}
              alt="class showcase"
              className="rounded-lg bg-gray-100"
            />
          <img
            src={student_learning}
            alt="group learning"
            className="rounded-lg bg-gray-100"
          />
          <img
            src={css_code}
            alt="css styling"
            className="rounded-lg bg-gray-100"
          />
        </div>
      </div>
    </div>
  );
}

export default TechClasses;
