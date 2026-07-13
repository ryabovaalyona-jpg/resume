import { About } from '@/components/site/about'
import { Contact } from '@/components/site/contact'
import { Education } from '@/components/site/education'
import { ExperienceTimeline } from '@/components/site/experience-timeline'
import { Footer } from '@/components/site/footer'
import { Header } from '@/components/site/header'
import { Hero } from '@/components/site/hero'
import { RoleCards } from '@/components/site/role-cards'
import { SelectedWork } from '@/components/site/selected-work'
import { Skills } from '@/components/site/skills'

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <RoleCards />
        <SelectedWork />
        <ExperienceTimeline />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
