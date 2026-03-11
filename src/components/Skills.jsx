import AnimatedOnScroll from "./AnimatedOnScroll";

const Skills = () => {
  const hardSkills = [
    "HTML (HTML5), EJS, JSX",
    "CSS (CSS3), SASS (SCSS), PostCSS, Bootstrap, Tailwind, Animations",
    "JavaScript (ES6+, OOP), jQuery, TypeScript",
    "React",
    "Redux (Redux Toolkit, Redux Persist), MobX, Zustand",
    "Formik, React Hook Form, Yup, Axios, React Router, React Query",
    "Webpack, Vite, Gulp, Rollup",
    "Jest, React Testing Library, Enzyme, Chai, Mocha, Vitest",
    "Python, FastAPI, Sqlalchemy",
    "Git (GitHub, BitBucket, GitLab)",
    "Figma, Adobe Photoshop, Avocode",
    "Agile, Waterfall, SCRUM",
    "Competent written and oral speech",
    "English level - B1",
  ];

  const softSkills = [
    "I know how to work in a team, I have experience in communication with designers, managers and other developers",
    "I am responsible about deadlines",
    "I am attentive to the details of the terms of reference",
    "I am demanding of the quality of my code, I follow the code-style",
    "I have time management skills",
    "I welcome constructive criticism and am always happy to find new points of professional and personal growth",
    "I know how to solve conflict situations",
    "I am correctly convey thoughts, formulate questions",
    "I write detailed reports on the work done, if required",
    "I have experience working with a geographically distributed team (remote work)",
    "I have experience in mentoring, training of junior specialists",
    "I am motivated to improve my skills, constantly studying new technologies in my field of activity",
  ];

  return (
    <section id="skills" className="box-border max-w-[1250px] mx-auto py-[50px] px-[15px]">
      <div className="grid md:grid-cols-2 gap-8 md:gap-12">
        {/* Hard skills */}
        <div>
          <h2 className="text-3xl sm:text-4xl mb-6 sm:mb-8">
            <span className="text-red-700">Hard</span> skills
          </h2>

          <div className="flex flex-col gap-5">
            {hardSkills.map((skill, i) => (
              <AnimatedOnScroll
                key={i}
                delay={i * 0.07}
                className="
                  flex items-start gap-4 
                  bg-gray-50
                  p-4 sm:p-5 md:p-6 
                  rounded-xl 
                  shadow-md 
                  hover:shadow-2xl 
                  hover:-translate-y-1 
                  active:translate-y-0 
                  active:shadow-md 
                  transition-all"
              >
                <div className="w-3 h-3 mt-[6px] rounded-full bg-red-700 shrink-0"></div>
                <p className="text-base sm:text-lg md:text-[20px]">{skill}</p>
              </AnimatedOnScroll>
            ))}
          </div>
        </div>

        {/* Soft skills */}
        <div>
          <h2 className="text-3xl sm:text-4xl mb-6 sm:mb-8">
            <span className="text-red-700">Soft</span> skills
          </h2>

          <div className="flex flex-col gap-5">
            {softSkills.map((skill, i) => (
              <AnimatedOnScroll
                key={i}
                delay={i * 0.07}
                className="
                  flex items-start gap-4 
                  bg-gray-50
                  p-4 sm:p-5 md:p-6 
                  rounded-xl 
                  shadow-md 
                  hover:shadow-2xl
                  hover:-translate-y-1 
                  active:translate-y-0 
                  active:shadow-md 
                  transition-all"
              >
                <div className="w-3 h-3 mt-[6px] mr-[8px] rounded-full bg-red-700 shrink-0"></div>
                <p className="text-base sm:text-lg md:text-[20px]">{skill}</p>
              </AnimatedOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
