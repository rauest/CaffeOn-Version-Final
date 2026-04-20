import Header from "@/components/header"
import Footer from "@/components/footer"
import LegalesSection from "@/components/legales-section"

export const metadata = {
  title: "Legales | CAFFEON - Café de Especialidad",
  description: "Información legal de CAFFEON: Aviso Legal, Condiciones de Compra, Política de Privacidad, Política de Cookies y Condiciones Generales de Venta.",
}

export default function LegalesPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <LegalesSection />
      <Footer />
    </main>
  )
}
