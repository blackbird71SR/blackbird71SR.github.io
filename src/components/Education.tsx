import { PortableText, type PortableTextComponents } from '@portabletext/react'
import { m } from 'framer-motion'
import { formatMonthYear } from '@/lib/date'
import type { Education } from '@/types'

interface Props {
  educations?: Education[]
}

const portableTextComponents: PortableTextComponents = {
  list: {
    bullet: ({ children }) => <ul className="list-disc">{children}</ul>,
    number: ({ children }) => <ol>{children}</ol>,
  },
}

const Educations = ({ educations = [] }: Props) => {
  const sortedEducations = [...educations].sort(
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
        Education
      </h2>
      <div
        role="region"
        aria-label="Education history"
        className="flex w-full snap-x snap-mandatory space-x-5 overflow-x-scroll p-10 scrollbar-thin scrollbar-track-gray-400/20 scrollbar-thumb-[#F7AB0A]/80"
      >
        {sortedEducations.map((education) => (
          <article
            key={education._id}
            className="flex w-[500px] shrink-0 snap-center snap-always flex-col items-center space-y-7 overflow-hidden rounded-lg bg-[#E5E1DA] p-10 opacity-90 transition-opacity duration-200 hover:opacity-100 dark:bg-[#292929] md:w-[600px] xl:w-[900px]"
          >
            <h3 className="text-3xl font-light underline decoration-[#F7AB0A]">
              {education.title}
            </h3>
            <a
              href={education.educationLink}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7AB0A]"
            >
              <p className="mt-1 text-2xl">{education.university}</p>
            </a>
            <p className="py-5 text-black dark:text-gray-300 lg:text-lg">
              {education.gpa} <br />
              {formatMonthYear(education.dateStarted)} - {formatMonthYear(education.dateEnded)}
            </p>
            <div className="text-left text-base lg:text-lg">
              <PortableText
                value={education.description as never}
                components={portableTextComponents}
              />
            </div>
          </article>
        ))}
      </div>
    </m.div>
  )
}

export default Educations
