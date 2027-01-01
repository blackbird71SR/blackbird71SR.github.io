import { m } from 'framer-motion'
import { formatMonthYear } from '@/lib/date'
import type { Experience } from '@/types'

interface Props {
  experiences?: Experience[]
}

const WorkExperience = ({ experiences = [] }: Props) => {
  const sortedExperiences = [...experiences].sort(
    (a, b) => new Date(b.dateStarted).getTime() - new Date(a.dateStarted).getTime(),
  )

  return (
    <m.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
      className="relative mx-auto flex h-screen max-w-full flex-col items-center justify-evenly overflow-hidden px-10 text-center md:flex-row"
    >
      <h2 className="absolute top-24 text-2xl uppercase tracking-[20px] text-gray-500">
        Experience
      </h2>
      <div
        role="region"
        aria-label="Work experience timeline"
        className="flex w-full snap-x snap-mandatory space-x-5 overflow-x-scroll p-10 scrollbar-thin scrollbar-track-gray-400/20 scrollbar-thumb-[#F7AB0A]/80"
      >
        {sortedExperiences.map((experience) => (
          <article
            key={experience._id}
            className="flex w-[500px] shrink-0 snap-center snap-always flex-col items-center space-y-7 overflow-hidden rounded-lg bg-[#E5E1DA] p-10 opacity-90 transition-opacity duration-200 hover:opacity-100 dark:bg-[#292929] md:w-[600px] xl:w-[600px]"
          >
            <h3 className="text-3xl font-light underline decoration-[#F7AB0A]">
              {experience.jobTitle}
            </h3>
            <a
              href={experience.companyLink}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7AB0A]"
            >
              <p className="mt-1 text-2xl">{experience.company}</p>
            </a>
            <p className="text-black dark:text-gray-300 lg:text-lg">
              {experience.location}
              <br />
              {formatMonthYear(experience.dateStarted)} -{' '}
              {experience.isCurrentlyWorking ? 'Present' : formatMonthYear(experience.dateEnded)}
            </p>
            <ul className="ml-5 list-disc space-y-4 text-left text-base lg:text-lg">
              {experience.description?.map((item, index) => (
                <li key={index} className="whitespace-pre-line">
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </m.div>
  )
}

export default WorkExperience
