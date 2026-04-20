import { Metadata } from "next"
import Header from "@/components/header"
import Footer from "@/components/footer"
import TiendaSection from "@/components/tienda-section"

export const metadata: Metadata = {
  title: "Tienda | COFFEON - Café Premium para Profesionales",
  description:
    "Café de especialidad para restaurantes, hoteles y negocios premium. Selección cuidada de orígenes colombianos con tarifa profesional y servicio personalizado.",
}

export default function TiendaPage() {
  return (
    <main className="min-h-screen bg-blanco-menta">
      <Header />
      <TiendaSection />
      <Footer />
    </main>
  )
}
