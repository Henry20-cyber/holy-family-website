/**
 * Small decorative divider used to bring a sacred, editorial rhythm
 * to headings and quiet sections.
 *
 * `tone="red"` is for white and light surfaces; `tone="light"` is for
 * black and dark red surfaces, where bright red text would not read.
 */
export default function Ornament({ className = '', tone = 'red' }) {
  return (
    <span
      className={`ornament ${
        tone === 'light' ? 'text-white' : 'text-red'
      } ${className}`}
      aria-hidden="true"
    >
      <span className="ornament-diamond" />
    </span>
  )
}
