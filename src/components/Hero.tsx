import { Cursor, useTypewriter } from 'react-simple-typewriter'
import BackgroundCircles from './BackgroundCircles'
import { urlFor } from '@/lib/sanity'
import type { Profile } from '@/types'

interface Props {
  profile?: Profile
}

const Hero = ({ profile }: Props) => {
  const [text] = useTypewriter({
    words: ['Student', 'Tinkerer', 'Developer'],
    loop: true,
    delaySpeed: 2000,
  })

  const heroImageUrl = profile?.heroImage
    ? urlFor(profile.heroImage).width(128).height(128).fit('crop').auto('format').url()
    : ''
  const heroImageSrcSet = profile?.heroImage
    ? [128, 256]
        .map(
          (size) =>
            `${urlFor(profile.heroImage).width(size).height(size).fit('crop').auto('format').url()} ${size}w`,
        )
        .join(', ')
    : undefined

  return (
    <div className="flex h-screen flex-col items-center justify-center space-y-8 overflow-hidden text-center">
      <BackgroundCircles />
      {heroImageUrl && (
        <img
          className="relative mx-auto h-32 w-32 rounded-full object-cover"
          src={heroImageUrl}
          srcSet={heroImageSrcSet}
          sizes="128px"
          alt={profile?.name ?? 'Profile Photo'}
          height={128}
          width={128}
          fetchPriority="high"
        />
      )}
      <div className="z-20">
        <p className="pb-2 text-sm uppercase tracking-[15px] text-black dark:text-gray-400">
          {profile?.role}
        </p>
        <h1 className="px-10 text-5xl font-semibold lg:text-6xl">
          <span className="mr-3" aria-live="off">
            {text}
          </span>
          <span aria-hidden="true">
            <Cursor cursorColor="#F7AB0A" />
          </span>
        </h1>
        <nav
          aria-label="Section navigation"
          className="flex flex-wrap items-center justify-center gap-1 pt-5"
        >
          <a href="#about" className="heroButton">
            About
          </a>
          <a href="#experience" className="heroButton">
            Experience
          </a>
          <a href="#skills" className="heroButton">
            Skills
          </a>
          <a href="#publications" className="heroButton">
            Publications
          </a>
          <a href="#hackathons" className="heroButton">
            Hackathons
          </a>
          <a href="#educations" className="heroButton">
            Education
          </a>
          <a href="#projects" className="heroButton">
            Projects
          </a>
        </nav>
      </div>
    </div>
  )
}

export default Hero
