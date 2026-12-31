export interface PortableTextSpan {
  _type: 'span'
  _key?: string
  text: string
  marks?: string[]
}

export interface PortableTextMarkDef {
  _key: string
  _type: string
  href?: string
}

export interface PortableTextBlock {
  _type: 'block'
  _key?: string
  style?: string
  listItem?: 'bullet' | 'number'
  level?: number
  children: PortableTextSpan[]
  markDefs?: PortableTextMarkDef[]
}

export interface SanityImage {
  _type: 'image'
  asset: {
    _type: 'reference'
    _ref: string
  }
}

export interface Social {
  _id: string
  title: string
  link: string
}

export interface Profile {
  _id: string
  name: string
  role: string
  heroImage: SanityImage
  backgroundInfo: string[]
  profileImage: SanityImage
  email: string
  address: string
}

export interface Experience {
  _id: string
  jobTitle: string
  company: string
  location: string
  companyLink: string
  dateStarted: string
  dateEnded: string
  isCurrentlyWorking: boolean
  description: string[]
}

export interface Skill {
  _id: string
  title: string
  category: string
}

export interface Education {
  _id: string
  title: string
  university: string
  educationLink: string
  gpa: string
  dateStarted: string
  dateEnded: string
  description: PortableTextBlock[]
}

export interface Project {
  _id: string
  title: string
  projectLink: string
  dateStarted: string
  dateEnded: string
  description: string[]
}

export interface Hackathon {
  _id: string
  title: string
  organizer: string
  link: string
  year: string
  description: string
}

export interface Publication {
  _id: string
  title: string
  conference: string
  publication: string
  publicationLink: string
  datePublished: string
  description: string[]
}

export interface Data {
  profile: Profile
  socials: Social[]
  experiences: Experience[]
  skills: Skill[]
  publications: Publication[]
  educations: Education[]
  projects: Project[]
  hackathons: Hackathon[]
}
