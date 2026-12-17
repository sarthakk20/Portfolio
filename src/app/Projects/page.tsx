"use client";
import {easeOut, motion} from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { delay: 0.2, duration: 0.6, ease:easeOut}, // use a valid string for ease
  },
};
const projects = [
  {
  title: "Safarnama AI - AI-Powered Trip Planner",
  description: "Architected an AI-powered trip planner generating personalized day-by-day itineraries tailored to user preferences,udget, and trip duration across mobile, tablet, and desktop viewports. Orchestrated 4 cloud services—OpenRouter.ai for itinerary generation, Google Places API for live location metadata,lerk for auth, and Convex for real-time database sync. Enforced API rate limiting and bot protection via Arcjet alongside a responsive Tailwind CSS UI.",
  tech: ["Next.js", "TypeScript", "Tailwind CSS", "Clerk", "Convex", "OpenRouter AI", "Google Places API", "Arcjet"
  ],
  image: "safarnama.jpeg",
  demo: "https://ai-trip-planner-xi-jet.vercel.app/",
  github: "https://github.com/sarthakk20/Ai-Trip-Planner.git",
},
  {
    title: "Full Stack Authentication system",
    description: "Developed a secure full-stack authentication application with user registration, login, profile management, and a complete password recovery workflow. Integrated JWT for secure authentication and route protection, while using Mailtrap to deliver email verification and password reset links, ensuring a seamless and secure user experience.",
    tech: ["TypeScript", "TailwindCSS", "Express.js", "Next.js", 'MongoDB', "MailTrap", "JWT"],
    image: "authImg.jpg",
    demo: "https://auth-next-js-pi.vercel.app/",
    github: "https://github.com/sarthakk20/Next.js.git",
  },
  {
    title: "Amazon Dashboard Clone Webpage",
    description: "Developed a responsive Amazon landing page clone using HTML, CSS, and JavaScript, accurately recreating the original interface with responsive layouts and CSS media queries for seamless viewing across mobile, tablet, and desktop devices. Deployed the project on Netlify for fast and reliable hosting.",
    tech: ["HTML", "CSS", "JS","Tailwind CSS", "Netlify"],
    image: "amazon1.png",
    demo: "https://regal-naiad-4319e2.netlify.app/",
    github: "https://github.com/sarthakk20/AmazonLandingPage.git",
  },
  // {
  //   title: "Personal Portfolio Website",
  //   description: "Developed a modern developer portfolio using Next.js, Tailwind CSS, and Framer Motion, featuring responsive design, smooth animations, and a clean user experience. Implemented a contact form with Resend to enable direct email communication and deployed the application on Vercel for high performance and reliability.",
  //   tech: ["TypeScript", "Next.js", "Framer Motion", "TailwindCSS", "Vercel"],
  //   image: "image.png",
  //   demo: "https://sarthakk20.vercel.app/",
  //   github: "https://github.com/sarthakk20/Portfolio.git",
  // },
  // {
  //   title: "Currency Converter",
  //   description: "A web app to convert between 150+ currencies with live exchange rates.",
  //   tech: ["HTML", "CSS", "JS"],
  //   image: "currencyImg.jpg",
  //   demo: "https://splendid-chaja-defafd.netlify.app/",
  //   github: "https://github.com/sarthakk20/Currency-Converter.git",
  // },
  
];

const GithubIcon = () => (
  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
  </svg>
);

const ExternalIcon = () => (
  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400";

export default function Projects() {
  return (
    <section id="Projects" className="bg-black py-24 px-6">
      <div className="mx-auto max-w-7xl">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl font-bold text-white md:text-5xl">
            Featured Projects
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-zinc-400">
            A collection of projects that showcase my skills in full-stack
            development, UI/UX, and modern web technologies.
          </p>
        </motion.div>

        <div
          id="project-cards"
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((project) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.35 }}
              className="group flex flex-col overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/20 backdrop-blur-xl duration-500 hover:border-blue-500 hover:shadow-[0_0_35px_rgba(59,130,246,.18)]"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  loading="lazy"
                  className="h-56 w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <span className="absolute left-4 top-4 rounded-full bg-blue-600/90 px-4 py-1 text-xs font-medium text-white">
                  Featured
                </span>
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-7">
                <h3 className="mb-3 text-2xl font-semibold text-white">
                  {project.title}
                </h3>

                <p className="line-clamp-5 leading-relaxed text-zinc-400">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-sm text-blue-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="mt-auto flex flex-wrap gap-3 pt-8">
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Live demo of ${project.title}`}
                    className={`inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-500 ${focusRing}`}
                  >
                    Live demo <ExternalIcon />
                  </a>

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} source code on GitHub`}
                      className={`inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-800 px-5 py-3 text-sm font-medium text-zinc-200 transition hover:border-white hover:bg-white hover:text-black ${focusRing}`}
                    >
                      <GithubIcon /> GitHub
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}