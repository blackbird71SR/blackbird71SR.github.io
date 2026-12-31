import { formatYear } from '@/lib/date'
import type { Hackathon } from '@/types'

interface Props {
  hackathons?: Hackathon[]
}

const Hackathons = ({ hackathons = [] }: Props) => {
  const sortedHackathons = [...hackathons].sort(
    (a, b) => new Date(b.year).getTime() - new Date(a.year).getTime(),
  )

  return (
    <div className="container relative mx-auto flex min-h-screen max-w-[2000px] flex-col flex-wrap items-center justify-center overflow-hidden text-center">
      <h2 className="absolute top-24 text-2xl uppercase tracking-[20px] text-gray-500">
        Hackathons
      </h2>
      <div className="columns-2 gap-0 sm:gap-3 md:gap-5">
        {sortedHackathons.map((hackathon) => (
          <div
            key={hackathon._id}
            className="flex break-inside-avoid-column flex-col items-center justify-center border border-gray-500 p-2"
          >
            <div>
              <h3 className="p-2 text-2xl font-light underline decoration-[#F7AB0A]">
                {hackathon.title}
              </h3>
              <p className="text-center text-base font-semibold opacity-60 sm:text-xl">
                {hackathon.organizer}
                <br />
                <span className="text-sm">({formatYear(hackathon.year)})</span>
              </p>
            </div>
            {hackathon.link && (
              <div className="flex flex-col items-center justify-center p-2">
                <a
                  href={hackathon.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="projectButton"
                >
                  {hackathon.description === 'Mentor' ? 'Mentor' : 'View Project'}
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Hackathons
