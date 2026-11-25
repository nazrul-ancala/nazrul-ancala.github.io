import { useEffect, useRef } from 'react'

// Pop-up viewer built on the native <dialog>: focus trap and Esc to close come
// from the browser. The dialog is unmounted on close, so focus is returned by hand.
export default function Lightbox({ image, onClose }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!image) return undefined
    const opener = document.activeElement
    ref.current?.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
      opener?.focus?.()
    }
  }, [image])

  if (!image) return null

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
      aria-label={image.caption || 'Screenshot'}
      className="m-auto bg-transparent p-0 backdrop:bg-ink/80"
    >
      <div className="relative overflow-hidden rounded-card bg-paper">
        <img
          src={image.src}
          alt={image.caption || 'Screenshot'}
          className="block h-auto max-h-[78vh] w-auto max-w-[92vw]"
        />
        {image.caption && (
          <p className="px-4 py-3 text-body-sm text-slate">{image.caption}</p>
        )}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 flex size-10 cursor-pointer items-center justify-center rounded-full
                     bg-charcoal text-white shadow-button hover:bg-ink transition-colors"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
    </dialog>
  )
}
