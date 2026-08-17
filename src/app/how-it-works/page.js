import AnnouncementBar from '@/components/AnnouncementBar'
import Header from '@/components/Header'
import HowItWorksHero from '@/components/how-it-works/HowItWorksHero'
import HowItWorks from '@/components/how-it-works/HowItWorks'
import WhyBrighte from '@/components/how-it-works/WhyBrighte'
import WhatsTheCatch from '@/components/how-it-works/WhatsTheCatch'
import PrimaryCTA from '@/components/how-it-works/PrimaryCTA'
import HowItWorksAcknowledgement from '@/components/how-it-works/HowItWorksAcknowledgement'
import SiteFooter from '@/components/SiteFooter'

export const metadata = {
  title: 'How It Works | Solvanta',
  description:
    '3 simple steps to make sustainable and comfortable homes more affordable for everyday Australians.',
}

export default function HowItWorksPage() {
  return (
    <>
      <AnnouncementBar variant="green" />
      <Header variant="green" />
      <main>
        <HowItWorksHero />
        <HowItWorks />
        <WhyBrighte />
        <WhatsTheCatch />
        <PrimaryCTA />
      </main>
      <HowItWorksAcknowledgement />
      <SiteFooter />
    </>
  )
}
