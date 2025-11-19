import Hero from '@/components/sections/home/Hero'
import Features from '@/components/sections/home/Features'
import Process from '@/components/sections/home/Process'
import Testimonials from '@/components/sections/home/Testimonials'
import Pricing from '@/components/sections/home/Pricing'
import Faq from '@/components/sections/home/Faq'
import Cta from '@/components/sections/home/Cta'

export default function HomePage() {
  return (
    <>
      <section id="hero">
        <Hero />
      </section>
      <section id="features">
        <Features />
      </section>
      <section id="process">
        <Process />
      </section>
      <section id="testimonials">
        <Testimonials />
      </section>
      <section id="pricing">
        <Pricing />
      </section>
      <section id="faq">
        <Faq />
      </section>
      <section id="cta">
        <Cta />
      </section>
    </>
  )
}