import { createFileRoute } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'
import Main from '@/components/Main'
import { sanityClient } from '@/lib/sanity'
import type {
  Data,
  Education,
  Experience,
  Hackathon,
  Profile,
  Project,
  Publication,
  Skill,
  Social,
} from '@/types'

const getPortfolioData = createServerFn({ method: 'GET' }).handler(async (): Promise<Data> => {
  const [profile, socials, skills, educations, projects, experiences, publications, hackathons] =
    await Promise.all([
      sanityClient.fetch<Profile>(
        '*[_type == "profile"][0]{_id, name, role, heroImage, profileImage, backgroundInfo, email, address}',
      ),
      sanityClient.fetch<Social[]>('*[_type == "social"]{_id, title, link}'),
      sanityClient.fetch<Skill[]>('*[_type == "skill"]{_id, title, category}'),
      sanityClient.fetch<Education[]>(
        '*[_type == "education"]{_id, title, university, educationLink, gpa, dateStarted, dateEnded, description}',
      ),
      sanityClient.fetch<Project[]>(
        '*[_type == "project"]{_id, title, projectLink, dateStarted, dateEnded, description}',
      ),
      sanityClient.fetch<Experience[]>(
        '*[_type == "experience"]{_id, jobTitle, company, companyLink, location, dateStarted, dateEnded, isCurrentlyWorking, description}',
      ),
      sanityClient.fetch<Publication[]>(
        '*[_type == "publication"]{_id, title, conference, publication, publicationLink, datePublished, description}',
      ),
      sanityClient.fetch<Hackathon[]>(
        '*[_type == "hackathon"]{_id, title, organizer, link, year, description}',
      ),
    ])

  return {
    profile,
    socials,
    experiences,
    skills,
    publications,
    educations,
    projects,
    hackathons,
  }
})

export const Route = createFileRoute('/')({
  loader: async () => await getPortfolioData(),
  staleTime: Infinity,
  component: Home,
})

function Home() {
  const data = Route.useLoaderData()

  return (
    <div className="z-0 h-screen snap-y snap-mandatory overflow-x-hidden overflow-y-scroll bg-[#FBF9F1] text-black scrollbar-thin scrollbar-track-gray-400/20 scrollbar-thumb-[#F7AB0A]/80 dark:bg-[rgb(36,36,36)] dark:text-white">
      <Main data={data} />
    </div>
  )
}
