import { EnvelopeIcon, MapPinIcon } from '@heroicons/react/24/solid'
import { useForm, type SubmitHandler } from 'react-hook-form'
import type { Profile } from '@/types'

interface Inputs {
  name: string
  email: string
  subject: string
  message: string
}

interface Props {
  profile?: Profile
}

const ContactMe = ({ profile }: Props) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>()

  const onSubmit: SubmitHandler<Inputs> = (formData) => {
    const recipient = profile?.email ?? ''
    const subject = encodeURIComponent(formData.subject)
    const body = encodeURIComponent(
      `Hi, ${formData.name} (${formData.email}) here.\n\n${formData.message}`,
    )
    window.open(
      `mailto:${recipient}?subject=${subject}&body=${body}`,
      '_blank',
      'noopener,noreferrer',
    )
  }

  return (
    <div className="relative mx-auto flex h-screen max-w-7xl flex-col items-center justify-evenly px-10 text-center md:flex-row md:text-left">
      <h2 className="absolute top-24 text-2xl uppercase tracking-[20px] text-gray-500">Contact</h2>
      <div className="flex flex-col space-y-10">
        <div className="space-y-5">
          <div className="flex items-center justify-center space-x-5">
            <EnvelopeIcon className="h-7 w-7 animate-pulse text-[#F7AB0A]" aria-hidden="true" />
            <a
              href={`mailto:${profile?.email ?? ''}`}
              className="text-2xl hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7AB0A]"
            >
              {profile?.email}
            </a>
          </div>
          <div className="flex items-center justify-center space-x-5">
            <MapPinIcon className="h-7 w-7 animate-pulse text-[#F7AB0A]" aria-hidden="true" />
            <p className="text-2xl">{profile?.address}</p>
          </div>
        </div>
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          aria-label="Contact form"
          className="mx-auto flex w-fit flex-col space-y-2"
        >
          <div className="flex space-x-2">
            <label htmlFor="contact-name" className="sr-only">
              Name
            </label>
            <input
              id="contact-name"
              {...register('name', { required: 'Name is required' })}
              placeholder="Name"
              className="contactInput"
              type="text"
              autoComplete="name"
              aria-invalid={errors.name ? 'true' : undefined}
            />
            <label htmlFor="contact-email" className="sr-only">
              Email
            </label>
            <input
              id="contact-email"
              {...register('email', { required: 'Email is required' })}
              placeholder="Email"
              className="contactInput"
              type="email"
              autoComplete="email"
              aria-invalid={errors.email ? 'true' : undefined}
            />
          </div>
          <label htmlFor="contact-subject" className="sr-only">
            Subject
          </label>
          <input
            id="contact-subject"
            {...register('subject', { required: 'Subject is required' })}
            placeholder="Subject"
            className="contactInput"
            type="text"
            aria-invalid={errors.subject ? 'true' : undefined}
          />
          <label htmlFor="contact-message" className="sr-only">
            Message
          </label>
          <textarea
            id="contact-message"
            {...register('message', { required: 'Message is required' })}
            placeholder="Message"
            className="contactInput"
            rows={4}
            aria-invalid={errors.message ? 'true' : undefined}
          />
          {(errors.name || errors.email || errors.subject || errors.message) && (
            <p role="alert" className="text-left text-sm text-red-500">
              Please fill in all fields before submitting.
            </p>
          )}
          <button
            type="submit"
            className="cursor-pointer rounded-md bg-[#F7AB0A] px-10 py-5 text-lg font-bold text-black transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7AB0A] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  )
}

export default ContactMe
