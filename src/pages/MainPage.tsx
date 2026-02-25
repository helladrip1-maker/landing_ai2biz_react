import { Header } from "../components/Header"
import { Hero } from "../components/Hero"
import { WhoSection } from "../components/WhoSection"
import { ServicesSection } from "../components/ServicesSection"
import { CasesSection } from "../components/casesSection"
import { ProcessSection } from "../components/ProcessSection"
import { StartSection } from "../components/StartSection"
import { TrustSection } from "../components/TrustSection"
import { TeamSection } from "../components/TeamSection"
import { ContactsSection } from "../components/ContactsSection"
import { Footer } from "../components/Footer"

export function MainPage() {
    return (
        <>
            <Header />
            <main>
                <Hero />
                <WhoSection />
                <ServicesSection />
                <CasesSection />
                <ProcessSection />
                <StartSection />
                <TrustSection />
                <TeamSection />
                <ContactsSection />
            </main>
            <Footer />
        </>
    )
}
