const Footer = () => {
  return (
    <footer className="sticky bottom-5 w-full">
      <div className="flex items-center justify-center">
        <a
          href="#hero"
          aria-label="Back to top"
          className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7AB0A]"
        >
          <img
            className="h-10 w-10 cursor-pointer rounded-full grayscale transition hover:grayscale-0"
            src="https://avatars.githubusercontent.com/u/24933586?v=4&s=80"
            alt=""
            aria-hidden="true"
            loading="lazy"
            width={40}
            height={40}
          />
        </a>
      </div>
    </footer>
  )
}

export default Footer
