import type { Metadata } from 'next'
import { About } from '@/components/site/about'
import { Education } from '@/components/site/education'
import { ExperienceTimeline } from '@/components/site/experience-timeline'
import { Footer } from '@/components/site/footer'
import { FreelanceContact } from '@/components/site/freelance/freelance-contact'
import { FreelanceHeader } from '@/components/site/freelance/freelance-header'
import { FreelanceHero } from '@/components/site/freelance/freelance-hero'
import { Services } from '@/components/site/freelance/services'
import { SelectedWork } from '@/components/site/selected-work'

export const metadata: Metadata = {
  title: 'Алена Морозова: тексты, смыслы и AI-решения на фрилансе',
  description:
    'Беру проекты удаленно: тексты, лендинги, позиционирование, Tone of Voice и простые AI-помощники для маленьких брендов.',
  openGraph: {
    title: 'Алена Морозова: тексты, смыслы и AI-решения на фрилансе',
    description:
      'Беру проекты удаленно: тексты, лендинги, позиционирование, Tone of Voice и простые AI-помощники для маленьких брендов.',
    type: 'website',
    images: ['/og-image.png'],
  },
}

export default function FreelancePage() {
  return (
    <>
      <FreelanceHeader />
      <main>
        <FreelanceHero />
        <Services />
        <About index="02" />
        <SelectedWork index="03" />
        <ExperienceTimeline index="04" />
        <Education index="05" />
        <FreelanceContact />
      </main>
      <Footer />
    </>
  )
}
