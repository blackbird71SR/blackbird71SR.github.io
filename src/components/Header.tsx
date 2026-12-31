import { m } from 'framer-motion'
import { SocialIcon } from 'react-social-icons'
import DarkLightSwitch from './DarkLightSwitch'
import type { Social } from '@/types'

interface Props {
  socials?: Social[]
}

const Header = ({ socials = [] }: Props) => {
  return (
    <header className="sticky top-0 z-20 mx-auto flex max-w-7xl items-start justify-between p-5 xl:items-center">
      <m.div
        initial={{ x: -500, opacity: 0, scale: 0.5 }}
        animate={{ x: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 1.5 }}
        className="flex flex-row items-center"
      >
        {socials.map((social) => (
          <SocialIcon
            key={social._id}
            url={social.link}
            aria-label={social.title}
            fgColor="gray"
            bgColor="transparent"
            target="_blank"
            rel="noopener noreferrer"
          />
        ))}
      </m.div>
      <m.div
        initial={{ x: 500, opacity: 0, scale: 0.5 }}
        animate={{ x: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 1.5 }}
        className="flex flex-row items-center gap-2 text-gray-300"
      >
        <DarkLightSwitch />
        <a
          href="#contact"
          className="flex items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7AB0A]"
          aria-label="Get in touch"
        >
          <span aria-hidden="true" className="pointer-events-none">
            <SocialIcon as="span" network="email" fgColor="gray" bgColor="transparent" />
          </span>
          <span className="hidden text-sm uppercase text-gray-700 dark:text-gray-300 md:inline-flex">
            Get In Touch
          </span>
        </a>
      </m.div>
    </header>
  )
}

export default Header
