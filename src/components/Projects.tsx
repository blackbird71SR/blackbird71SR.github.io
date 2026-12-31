import { m } from 'framer-motion'
import { formatMonthYear } from '@/lib/date'
import type { Project } from '@/types'

interface Props {
  projects?: Project[]
}

const Projects = ({ projects = [] }: Props) => {
  const sortedProjects = [...projects].sort(
    (a, b) => new Date(b.dateEnded).getTime() - new Date(a.dateEnded).getTime(),
  )

  return (
    <m.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
      className="relative mx-auto flex h-screen max-w-full flex-col items-center justify-evenly overflow-hidden px-10 text-center md:flex-row"
    >
      <h2 className="absolute top-24 text-2xl uppercase tracking-[20px] text-gray-500">
        Projects
      </h2>
      <div
        role="region"
        aria-label="Projects list"
        className="flex w-full snap-x snap-mandatory space-x-5 overflow-x-scroll p-10 scrollbar-thin scrollbar-track-gray-400/20 scrollbar-thumb-[#F7AB0A]/80"
      >
        {sortedProjects.map((project) => (
          <article
            key={project._id}
            className="flex w-[500px] shrink-0 snap-center snap-always flex-col items-center space-y-7 overflow-hidden rounded-lg bg-[#E5E1DA] p-10 opacity-90 transition-opacity duration-200 hover:opacity-100 dark:bg-[#292929] md:w-[600px] xl:w-[900px]"
          >
            <h3 className="text-3xl font-light underline decoration-[#F7AB0A]">
              {project.title}
            </h3>
            {project.projectLink && (
              <div className="flex flex-col items-center justify-center">
                <a
                  href={project.projectLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="projectButton"
                >
                  {project.projectLink.includes('link.springer.com')
                    ? 'View Publication'
                    : 'View Project'}
                </a>
              </div>
            )}
            <p className="py-5 text-black dark:text-gray-300 lg:text-lg">
              {formatMonthYear(project.dateStarted)} - {formatMonthYear(project.dateEnded)}
            </p>
            {project.description?.map((item, index) => (
              <p className="text-center text-sm md:text-base xl:text-lg" key={index}>
                {item}
              </p>
            ))}
          </article>
        ))}
      </div>
    </m.div>
  )
}

export default Projects
