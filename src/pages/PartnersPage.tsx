import { PartnersHeader } from "../components/partners/PartnersHeader"
import { PartnersHero } from "../components/partners/PartnersHero"
import { PartnersWho } from "../components/partners/PartnersWho"
// Reusing ServicesSection from main page!
import { ServicesSection } from "../components/ServicesSection"
import { PartnersConditions } from "../components/partners/PartnersConditions"
import { PartnersTrust } from "../components/partners/PartnersTrust"
import { PartnersContacts } from "../components/partners/PartnersContacts"
import { PartnersFooter } from "../components/partners/PartnersFooter"

export function PartnersPage() {
    return (
        <>
            <PartnersHeader />
            <main>
                <PartnersHero />
                <PartnersWho />
                <ServicesSection />
                <PartnersConditions />
                <PartnersTrust />
                <PartnersContacts />
            </main>
            <PartnersFooter />
        </>
    )
}
