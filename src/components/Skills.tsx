import type { Skill } from '@/types'

interface Props {
  skills?: Skill[]
}

const SKILL_CATEGORIES = [
  'Programming Languages',
  'Web Frameworks',
  'ML Frameworks',
  'Data Analysis',
  'Databases',
] as const

const Skills = ({ skills = [] }: Props) => {
  const coreSkills = skills.filter((skill) => skill.category === 'Core')

  return (
    <div className="container relative mx-auto flex min-h-screen max-w-[2000px] flex-col flex-wrap items-center justify-center overflow-hidden text-center">
      <h2 className="absolute top-24 text-2xl uppercase tracking-[20px] text-gray-500">Skills</h2>
      <div className="columns-1 gap-3 md:columns-2">
        {coreSkills.map((skill) => (
          <div key={skill._id} className="break-inside-avoid-column border border-gray-500 p-1">
            <p className="text-center text-sm font-semibold opacity-60 sm:text-base md:text-xl">
              {skill.title}
            </p>
          </div>
        ))}
      </div>
      <div className="m-5">
        {SKILL_CATEGORIES.map((category) => {
          const match = skills.find((skill) => skill.category === category)
          if (!match) return null

          return (
            <div key={category}>
              <h3 className="text-lg tracking-[1px] text-gray-500 underline decoration-[#F7AB0A] sm:text-xl md:text-2xl">
                {match.category}
              </h3>
              <p className="p-2 text-center text-base font-light opacity-60 sm:p-5 sm:text-lg md:text-xl">
                {match.title}
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Skills
