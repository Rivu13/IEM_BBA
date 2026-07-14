import Button from '../components/common/Button'

export default function NotFoundPage() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-5 px-6 py-28 text-center">
      <span className="font-display text-6xl font-bold text-brand-700">404</span>
      <h1 className="font-display text-2xl font-semibold text-ink-800">Page not found</h1>
      <p className="text-ink-500">The page you're looking for doesn't exist or may have moved.</p>
      <Button to="/">Back to Home</Button>
    </div>
  )
}
