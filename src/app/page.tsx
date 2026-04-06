import { HeroSection } from '@/components/home/HeroSection'
import { StatsBar } from '@/components/home/StatsBar'
import { ExamCards } from '@/components/home/ExamCards'
import { FeatureGrid } from '@/components/home/FeatureGrid'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsBar />
      <ExamCards />
      <FeatureGrid />
    </>
  )
}
