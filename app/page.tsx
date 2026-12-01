import { ScrollTrackerLayout } from "@/components/scroll-tracker-layout"
import { Intro } from "@/components/sections/intro"
import { Work } from "@/components/sections/work"
import HowIWork from "@/components/sections/how-i-work"
import { Connect } from "@/components/sections/connect"
import { Footer } from "@/components/sections/footer"

export default function Home() {
  return (
    <ScrollTrackerLayout>
      <Intro />
      <Work />
      <HowIWork />
      <Connect />
      <Footer />
    </ScrollTrackerLayout>
  )
}
