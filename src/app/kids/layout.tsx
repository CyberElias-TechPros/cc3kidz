import '@fontsource/fredoka/400.css'
import '@fontsource/fredoka/500.css'
import '@fontsource/fredoka/600.css'
import '@fontsource/fredoka/700.css'
import '@fontsource/poppins/400.css'
import '@fontsource/poppins/500.css'
import '@fontsource/poppins/600.css'
import '@fontsource/poppins/700.css'
import './kids-style.css'
import './kids-components.css'
import './kids-animations.css'
import './kids-responsive.css'
import KidsNav from './KidsNav'
import KidsFooter from './KidsFooter'
import FloatingHelpButton from '@/components/FloatingHelpButton'
import { MasterclassProvider } from '@/components/effects/MasterclassProvider'

export const metadata = {
  title: "CE Central Church 3 Children's Church | Christ Embassy Central Church 3",
}

export default function KidsLayout({ children }: { children: React.ReactNode }) {
  return (
    <MasterclassProvider>
      <div className="kids-scope">
      {/* Fredoka + Poppins self-hosted via @fontsource (imports above) */}
      <KidsNav />
      <main id="main">{children}</main>
      <KidsFooter />
      <FloatingHelpButton />
      </div>
    </MasterclassProvider>
  )
}
