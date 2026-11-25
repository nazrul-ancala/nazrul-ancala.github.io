export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-ink py-8 text-white/70 [--focus:#fff]">
      <div className="max-w-page mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-body-sm">
          &copy; {year} Nazrul Aizad. Built with React and Tailwind CSS.
        </p>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="cursor-pointer text-body-sm font-medium text-white underline underline-offset-4 decoration-white/30
                     hover:decoration-white transition-colors"
        >
          Back to top
        </button>
      </div>
    </footer>
  )
}
