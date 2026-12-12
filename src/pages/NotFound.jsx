import { Link } from 'react-router'
import { ArrowLeft } from 'lucide-react'
import Seo from '../components/Seo.jsx'

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" description="This page does not exist. Return to Velavan Solar Energy & Properties." />
      <section className="flex min-h-[70svh] items-center bg-cream pb-20 pt-36">
        <div className="wrap">
          <p className="eyebrow">Error 404</p>
          <h1 className="mt-4 max-w-[16ch] text-[clamp(2.5rem,1.6rem+2.6vw,4rem)] leading-[1.05] tracking-[-0.02em]">
            This page is not on our map
          </h1>
          <p className="lead mt-5 max-w-[42ch] text-ink-soft">
            The link may be old or mistyped. Everything you need is one click away.
          </p>
          <Link to="/" className="btn btn-navy mt-8">
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to home
          </Link>
        </div>
      </section>
    </>
  )
}
