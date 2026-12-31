import About from './About'
import ContactMe from './ContactMe'
import Educations from './Education'
import Footer from './Footer'
import Hackathons from './Hackathons'
import Header from './Header'
import Hero from './Hero'
import Projects from './Projects'
import Publications from './Publications'
import Skills from './Skills'
import WorkExperience from './WorkExperience'
import type { Data } from '@/types'

interface Props {
  data: Data
}

const Main = ({ data }: Props) => {
  return (
    <div className="snap-mandatory">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-[#F7AB0A] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-black focus:outline-none"
      >
        Skip to main content
      </a>
      <Header socials={data?.socials} />
      <main id="main-content">
        <section id="hero" className="snap-start snap-always">
          <Hero profile={data?.profile} />
        </section>
        <section id="about" className="snap-center snap-always">
          <About profile={data?.profile} />
        </section>
        <section id="experience" className="snap-center snap-always">
          <WorkExperience experiences={data?.experiences} />
        </section>
        <section id="skills" className="snap-center snap-always">
          <Skills skills={data?.skills} />
        </section>
        <section id="publications" className="snap-center snap-always">
          <Publications publications={data?.publications} />
        </section>
        <section id="hackathons" className="snap-center snap-always">
          <Hackathons hackathons={data?.hackathons} />
        </section>
        <section id="educations" className="snap-center snap-always">
          <Educations educations={data?.educations} />
        </section>
        <section id="projects" className="snap-center snap-always">
          <Projects projects={data?.projects} />
        </section>
        <section id="contact" className="snap-center snap-always">
          <ContactMe profile={data?.profile} />
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default Main
