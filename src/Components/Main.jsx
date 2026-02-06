import HomeSection from "./Sections/HomeSection"
import HoteisSection from "./Sections/HoteisSection"
import DestinosSection from "./Sections/DestinosSection"
import SobreSection from "./Sections/SobreSection"
import ContatoSection from "./Sections/ContatoSection"

export default function Main() {
  return (
    <main className="flex-1 bg-gray-50">
      <div className="container mx-auto px-6 py-8 space-y-16">
        <HomeSection />
        <HoteisSection />
        <DestinosSection />
        <SobreSection />
        <ContatoSection />
      </div>
    </main>
  )
}