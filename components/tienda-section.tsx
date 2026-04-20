"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/context/cart-context"
import {
  ShoppingBag,
  Building2,
  User,
  Package,
  Filter,
  Phone,
  Mail,
  Award,
  Truck,
  Shield,
  Coffee,
  ChevronDown,
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

type Linea = "particular" | "profesional" | "pack"
type Categoria = "espresso" | "filtro" | "blend" | "origen"

interface Producto {
  id: string
  nombre: string
  imagen: string
  descripcion: string
  perfil: string
  origen: string
  formato: string
  precio: number
  precioAnterior?: number
  linea: Linea
  categoria: Categoria
  etiqueta?: string
  destacado?: boolean
}

const productos: Producto[] = [
  // Línea Particular
  {
    id: "sig-espresso-250",
    nombre: "CAFFEON Signature Espresso",
    imagen: "/premium-coffee-beans-bag-dark-roast-elegant-packag.jpg",
    descripcion: "Blend exclusivo con notas de chocolate negro y frutos secos. Crema densa y persistente.",
    perfil: "Intenso",
    origen: "Colombia Blend",
    formato: "250 g",
    precio: 14.90,
    linea: "particular",
    categoria: "espresso",
    etiqueta: "Más vendido",
    destacado: true,
  },
  {
    id: "origin-colombia-250",
    nombre: "CAFFEON Origin Colombia",
    imagen: "/specialty-coffee-bag-medium-roast-premium-colombia.jpg",
    descripcion: "Origen único de Huila. Acidez brillante con notas de frutas rojas y caramelo.",
    perfil: "Afrutado",
    origen: "Huila, Colombia",
    formato: "250 g",
    precio: 16.50,
    linea: "particular",
    categoria: "origen",
  },
  {
    id: "ethiopia-reserve-250",
    nombre: "CAFFEON Ethiopia Reserve",
    imagen: "/artisan-coffee-beans-bag-light-roast-colombian-spe.jpg",
    descripcion: "Selección limitada con notas florales, bergamota y miel. Proceso natural.",
    perfil: "Floral",
    origen: "Yirgacheffe, Etiopía",
    formato: "250 g",
    precio: 17.90,
    linea: "particular",
    categoria: "filtro",
    etiqueta: "Edición limitada",
  },
  {
    id: "house-blend-1kg",
    nombre: "CAFFEON House Blend",
    imagen: "/colombian-coffee-beans-traditional-roast-elegant-p.jpg",
    descripcion: "Nuestro blend clásico para el día a día. Equilibrado y versátil.",
    perfil: "Balanceado",
    origen: "Colombia Blend",
    formato: "1 kg",
    precio: 31.90,
    linea: "particular",
    categoria: "blend",
  },
  {
    id: "grand-selection-1kg",
    nombre: "CAFFEON Grand Selection",
    imagen: "/micro-lot-specialty-coffee-premium-single-origin-b.jpg",
    descripcion: "Selección premium de microlotes. Complejidad aromática excepcional.",
    perfil: "Complejo",
    origen: "Microlotes Colombia",
    formato: "1 kg",
    precio: 36.90,
    linea: "particular",
    categoria: "origen",
    etiqueta: "Premium",
  },
  // Línea Profesional
  {
    id: "pro-espresso-1kg",
    nombre: "CAFFEON Professional Espresso",
    imagen: "/premium-coffee-beans-bag-dark-roast-elegant-packag.jpg",
    descripcion: "Blend desarrollado para máquinas profesionales. Consistencia y presencia en taza.",
    perfil: "Intenso",
    origen: "Colombia Blend",
    formato: "1 kg",
    precio: 27.90,
    linea: "profesional",
    categoria: "espresso",
    etiqueta: "Profesional",
    destacado: true,
  },
  {
    id: "restaurant-blend-1kg",
    nombre: "CAFFEON Restaurant Blend",
    imagen: "/specialty-coffee-bag-medium-roast-premium-colombia.jpg",
    descripcion: "Pensado para restauración de nivel. Balance perfecto para cualquier servicio.",
    perfil: "Balanceado",
    origen: "Colombia Blend",
    formato: "1 kg",
    precio: 29.90,
    linea: "profesional",
    categoria: "blend",
  },
  {
    id: "hotel-lounge-1kg",
    nombre: "CAFFEON Hotel & Lounge Selection",
    imagen: "/artisan-coffee-beans-bag-light-roast-colombian-spe.jpg",
    descripcion: "Selección sofisticada para espacios premium. Notas elegantes y cuerpo sedoso.",
    perfil: "Elegante",
    origen: "Colombia Blend Premium",
    formato: "1 kg",
    precio: 34.90,
    linea: "profesional",
    categoria: "blend",
    etiqueta: "Hotel & Lounge",
  },
  {
    id: "executive-reserve-1kg",
    nombre: "CAFFEON Executive Reserve",
    imagen: "/micro-lot-specialty-coffee-premium-single-origin-b.jpg",
    descripcion: "Para clientes que exigen lo mejor. Origen único con trazabilidad completa.",
    perfil: "Excepcional",
    origen: "Finca única, Nariño",
    formato: "1 kg",
    precio: 36.90,
    linea: "profesional",
    categoria: "origen",
    etiqueta: "Executive",
  },
  // Packs
  {
    id: "pack-horeca-6kg",
    nombre: "Pack HORECA Esencial",
    imagen: "/colombian-coffee-beans-traditional-roast-elegant-p.jpg",
    descripcion: "6 kg de CAFFEON Professional Espresso. Ideal para empezar.",
    perfil: "Intenso",
    origen: "Colombia Blend",
    formato: "6 × 1 kg",
    precio: 149.90,
    precioAnterior: 167.40,
    linea: "pack",
    categoria: "espresso",
    etiqueta: "Ahorro 10%",
  },
  {
    id: "pack-business-12kg",
    nombre: "Pack Business Premium",
    imagen: "/specialty-coffee-bag-medium-roast-premium-colombia.jpg",
    descripcion: "12 kg de Restaurant Blend. Para negocios con volumen medio.",
    perfil: "Balanceado",
    origen: "Colombia Blend",
    formato: "12 × 1 kg",
    precio: 299.90,
    precioAnterior: 358.80,
    linea: "pack",
    categoria: "blend",
    etiqueta: "Ahorro 15%",
    destacado: true,
  },
  {
    id: "pack-hospitality-24kg",
    nombre: "Pack Premium Hospitality",
    imagen: "/micro-lot-specialty-coffee-premium-single-origin-b.jpg",
    descripcion: "24 kg de Hotel & Lounge Selection. Tarifa exclusiva grandes cuentas.",
    perfil: "Elegante",
    origen: "Colombia Blend Premium",
    formato: "24 × 1 kg",
    precio: 699.90,
    precioAnterior: 837.60,
    linea: "pack",
    categoria: "blend",
    etiqueta: "Ahorro 16%",
  },
]

const lineaLabels: Record<Linea, { label: string; icon: typeof Building2 }> = {
  profesional: { label: "Profesional / HORECA", icon: Building2 },
  particular: { label: "Particular", icon: User },
  pack: { label: "Packs Volumen", icon: Package },
}

export default function TiendaSection() {
  const { addItem } = useCart()
  const [filtroLinea, setFiltroLinea] = useState<Linea | "todos">("todos")
  const [filtroCategoria, setFiltroCategoria] = useState<Categoria | "todos">("todos")

  const productosFiltrados = productos.filter((p) => {
    if (filtroLinea !== "todos" && p.linea !== filtroLinea) return false
    if (filtroCategoria !== "todos" && p.categoria !== filtroCategoria) return false
    return true
  })

  const handleAddToCart = (producto: Producto) => {
    addItem({
      id: producto.id,
      nombre: producto.nombre,
      imagen: producto.imagen,
      precio: producto.precio,
      formato: producto.formato,
      linea: producto.linea,
    })
  }

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative bg-verde-profundo py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Image
            src="/colombian-coffee-plantation-mountains-sunrise-prem.jpg"
            alt=""
            fill
            className="object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-dorado font-semibold tracking-wider text-sm uppercase">
              Café de Especialidad
            </span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-blanco-menta mt-3 mb-6 text-balance">
              Selección Premium para Profesionales
            </h1>
            <p className="text-blanco-menta/80 text-lg md:text-xl mb-8 text-pretty max-w-2xl">
              Café de origen colombiano para restaurantes, hoteles y negocios que cuidan cada detalle. 
              Consistencia, trazabilidad y presencia en taza para entornos de alto nivel.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                className="bg-dorado hover:bg-dorado/90 text-white font-semibold"
                onClick={() => document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" })}
              >
                <ShoppingBag size={18} className="mr-2" />
                Ver Catálogo
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-blanco-menta/30 text-blanco-menta hover:bg-blanco-menta/10"
                onClick={() => document.getElementById("b2b")?.scrollIntoView({ behavior: "smooth" })}
              >
                <Building2 size={18} className="mr-2" />
                Pedidos Empresas
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Signals */}
      <section className="bg-blanco-menta border-b border-verde-profundo/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-dorado/10 rounded-lg">
                <Award className="text-dorado" size={24} />
              </div>
              <div>
                <p className="font-semibold text-verde-profundo text-sm">+87 SCA Score</p>
                <p className="text-verde-profundo/60 text-xs">Café de especialidad</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-dorado/10 rounded-lg">
                <Truck className="text-dorado" size={24} />
              </div>
              <div>
                <p className="font-semibold text-verde-profundo text-sm">Envío 24-48h</p>
                <p className="text-verde-profundo/60 text-xs">Gratis desde 75€</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-dorado/10 rounded-lg">
                <Shield className="text-dorado" size={24} />
              </div>
              <div>
                <p className="font-semibold text-verde-profundo text-sm">Tostado bajo pedido</p>
                <p className="text-verde-profundo/60 text-xs">Frescura garantizada</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-dorado/10 rounded-lg">
                <Coffee className="text-dorado" size={24} />
              </div>
              <div>
                <p className="font-semibold text-verde-profundo text-sm">Origen directo</p>
                <p className="text-verde-profundo/60 text-xs">Trazabilidad completa</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Catálogo */}
      <section id="catalogo" className="py-16 lg:py-24 bg-blanco-menta">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <span className="text-dorado font-semibold tracking-wider text-sm uppercase">
                Catálogo
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-verde-profundo mt-2">
                Nuestra Selección
              </h2>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-3">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="border-verde-profundo/20 text-verde-profundo"
                  >
                    <Filter size={16} className="mr-2" />
                    {filtroLinea === "todos" ? "Todas las líneas" : lineaLabels[filtroLinea].label}
                    <ChevronDown size={16} className="ml-2" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="bg-white">
                  <DropdownMenuCheckboxItem
                    checked={filtroLinea === "todos"}
                    onCheckedChange={() => setFiltroLinea("todos")}
                  >
                    Todas las líneas
                  </DropdownMenuCheckboxItem>
                  <DropdownMenuCheckboxItem
                    checked={filtroLinea === "profesional"}
                    onCheckedChange={() => setFiltroLinea("profesional")}
                  >
                    Profesional / HORECA
                  </DropdownMenuCheckboxItem>
                  <DropdownMenuCheckboxItem
                    checked={filtroLinea === "particular"}
                    onCheckedChange={() => setFiltroLinea("particular")}
                  >
                    Particular
                  </DropdownMenuCheckboxItem>
                  <DropdownMenuCheckboxItem
                    checked={filtroLinea === "pack"}
                    onCheckedChange={() => setFiltroLinea("pack")}
                  >
                    Packs Volumen
                  </DropdownMenuCheckboxItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="border-verde-profundo/20 text-verde-profundo"
                  >
                    {filtroCategoria === "todos"
                      ? "Todas las categorías"
                      : filtroCategoria.charAt(0).toUpperCase() + filtroCategoria.slice(1)}
                    <ChevronDown size={16} className="ml-2" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="bg-white">
                  <DropdownMenuCheckboxItem
                    checked={filtroCategoria === "todos"}
                    onCheckedChange={() => setFiltroCategoria("todos")}
                  >
                    Todas las categorías
                  </DropdownMenuCheckboxItem>
                  <DropdownMenuCheckboxItem
                    checked={filtroCategoria === "espresso"}
                    onCheckedChange={() => setFiltroCategoria("espresso")}
                  >
                    Espresso
                  </DropdownMenuCheckboxItem>
                  <DropdownMenuCheckboxItem
                    checked={filtroCategoria === "filtro"}
                    onCheckedChange={() => setFiltroCategoria("filtro")}
                  >
                    Filtro
                  </DropdownMenuCheckboxItem>
                  <DropdownMenuCheckboxItem
                    checked={filtroCategoria === "blend"}
                    onCheckedChange={() => setFiltroCategoria("blend")}
                  >
                    Blend
                  </DropdownMenuCheckboxItem>
                  <DropdownMenuCheckboxItem
                    checked={filtroCategoria === "origen"}
                    onCheckedChange={() => setFiltroCategoria("origen")}
                  >
                    Origen
                  </DropdownMenuCheckboxItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {/* Line Tabs */}
          <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
            <Button
              variant={filtroLinea === "todos" ? "default" : "outline"}
              className={
                filtroLinea === "todos"
                  ? "bg-verde-profundo text-blanco-menta"
                  : "border-verde-profundo/20 text-verde-profundo hover:bg-verde-profundo/5"
              }
              onClick={() => setFiltroLinea("todos")}
            >
              Todos
            </Button>
            {(Object.keys(lineaLabels) as Linea[]).map((linea) => {
              const { label, icon: Icon } = lineaLabels[linea]
              return (
                <Button
                  key={linea}
                  variant={filtroLinea === linea ? "default" : "outline"}
                  className={
                    filtroLinea === linea
                      ? "bg-verde-profundo text-blanco-menta"
                      : "border-verde-profundo/20 text-verde-profundo hover:bg-verde-profundo/5"
                  }
                  onClick={() => setFiltroLinea(linea)}
                >
                  <Icon size={16} className="mr-2" />
                  {label}
                </Button>
              )
            })}
          </div>

          {/* Products Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {productosFiltrados.map((producto) => (
              <Card
                key={producto.id}
                className={`group bg-white border-none rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 ${
                  producto.destacado ? "ring-2 ring-dorado/30" : ""
                }`}
              >
                <div className="relative h-[220px] overflow-hidden">
                  <Image
                    src={producto.imagen}
                    alt={producto.nombre}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    {producto.etiqueta && (
                      <Badge
                        className={`${
                          producto.linea === "profesional"
                            ? "bg-dorado text-white"
                            : producto.linea === "pack"
                            ? "bg-verde-profundo text-blanco-menta"
                            : "bg-cafe-oscuro text-white"
                        }`}
                      >
                        {producto.etiqueta}
                      </Badge>
                    )}
                  </div>
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary" className="bg-white/90 text-verde-profundo text-xs">
                      {producto.perfil}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    {producto.linea === "profesional" && (
                      <Building2 size={14} className="text-dorado" />
                    )}
                    {producto.linea === "particular" && (
                      <User size={14} className="text-cafe-claro" />
                    )}
                    {producto.linea === "pack" && (
                      <Package size={14} className="text-verde-profundo" />
                    )}
                    <span className="text-xs text-verde-profundo/60 uppercase tracking-wide">
                      {lineaLabels[producto.linea].label}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-verde-profundo mb-1">
                    {producto.nombre}
                  </h3>
                  <p className="text-verde-profundo/60 text-sm mb-3 line-clamp-2">
                    {producto.descripcion}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="text-xs bg-verde-profundo/5 text-verde-profundo px-2 py-1 rounded">
                      {producto.origen}
                    </span>
                    <span className="text-xs bg-verde-profundo/5 text-verde-profundo px-2 py-1 rounded">
                      {producto.formato}
                    </span>
                  </div>
                  <div className="flex items-end justify-between">
                    <div>
                      {producto.precioAnterior && (
                        <span className="text-sm text-verde-profundo/40 line-through mr-2">
                          {producto.precioAnterior.toFixed(2)} €
                        </span>
                      )}
                      <span className="text-2xl font-bold text-verde-profundo">
                        {producto.precio.toFixed(2)} €
                      </span>
                      {producto.linea === "profesional" && (
                        <span className="block text-xs text-dorado mt-1">Tarifa profesional</span>
                      )}
                    </div>
                    <Button
                      className="bg-verde-profundo hover:bg-verde-profundo/90 text-blanco-menta"
                      onClick={() => handleAddToCart(producto)}
                    >
                      <ShoppingBag size={16} className="mr-2" />
                      Añadir
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {productosFiltrados.length === 0 && (
            <div className="text-center py-16">
              <Coffee className="mx-auto text-verde-profundo/20 mb-4" size={48} />
              <p className="text-verde-profundo/60">
                No hay productos que coincidan con los filtros seleccionados.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* B2B Section */}
      <section id="b2b" className="py-16 lg:py-24 bg-verde-profundo">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-dorado font-semibold tracking-wider text-sm uppercase">
                Para Empresas
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-blanco-menta mt-3 mb-6 text-balance">
                Café Premium para Restauración y Hotelería
              </h2>
              <p className="text-blanco-menta/80 text-lg mb-8 text-pretty">
                Suministro de café de especialidad para restaurantes, hoteles, cafeterías premium, 
                clubs privados, oficinas exclusivas y negocios que trabajan con clientes de alto 
                poder adquisitivo.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-dorado/20 rounded-lg flex-shrink-0">
                    <Package className="text-dorado" size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-blanco-menta">Pedidos por volumen</h4>
                    <p className="text-blanco-menta/70 text-sm">
                      Tarifas especiales desde 6 kg. Descuentos progresivos por volumen.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-dorado/20 rounded-lg flex-shrink-0">
                    <Truck className="text-dorado" size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-blanco-menta">Suministro recurrente</h4>
                    <p className="text-blanco-menta/70 text-sm">
                      Acuerdos de suministro mensual o quincenal con condiciones preferentes.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-dorado/20 rounded-lg flex-shrink-0">
                    <Award className="text-dorado" size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-blanco-menta">Asesoramiento personalizado</h4>
                    <p className="text-blanco-menta/70 text-sm">
                      Selección de café para carta o servicio de sala según perfil de cliente.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <a
                  href="tel:+34900000000"
                  className="inline-flex items-center gap-2 bg-dorado hover:bg-dorado/90 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
                >
                  <Phone size={18} />
                  Llamar ahora
                </a>
                <a
                  href="mailto:profesional@coffeon.es"
                  className="inline-flex items-center gap-2 border border-blanco-menta/30 text-blanco-menta hover:bg-blanco-menta/10 font-semibold px-6 py-3 rounded-lg transition-colors"
                >
                  <Mail size={18} />
                  profesional@coffeon.es
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
                    <Image
                      src="/fine-dining-coffee-service-elegant-restaurant-prem.jpg"
                      alt="Servicio de café en restaurante premium"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="bg-blanco-menta/10 backdrop-blur-sm rounded-xl p-4">
                    <p className="text-dorado text-3xl font-bold">+150</p>
                    <p className="text-blanco-menta/80 text-sm">Negocios confían en nosotros</p>
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="bg-blanco-menta/10 backdrop-blur-sm rounded-xl p-4">
                    <p className="text-dorado text-3xl font-bold">-16%</p>
                    <p className="text-blanco-menta/80 text-sm">Ahorro en packs volumen</p>
                  </div>
                  <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
                    <Image
                      src="/artisan-coffee-roasting-process-premium-beans-clos.jpg"
                      alt="Proceso de tueste artesanal"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Checkout / Contact */}
      <section id="checkout" className="py-16 lg:py-24 bg-blanco-menta">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-dorado font-semibold tracking-wider text-sm uppercase">
              Finalizar Pedido
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-verde-profundo mt-3 mb-4">
              Solicitar Pedido
            </h2>
            <p className="text-verde-profundo/70 max-w-xl mx-auto">
              Completa tus datos y nos pondremos en contacto contigo para confirmar el pedido y 
              coordinar el envío. Para pedidos profesionales o por volumen, indica tu negocio.
            </p>
          </div>

          <form className="bg-white rounded-2xl p-8 shadow-sm border border-verde-profundo/5">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-verde-profundo mb-2">
                  Nombre completo *
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-verde-profundo/20 focus:border-dorado focus:ring-2 focus:ring-dorado/20 outline-none transition-colors"
                  placeholder="Tu nombre"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-verde-profundo mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-verde-profundo/20 focus:border-dorado focus:ring-2 focus:ring-dorado/20 outline-none transition-colors"
                  placeholder="tu@email.com"
                />
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-verde-profundo mb-2">
                  Teléfono *
                </label>
                <input
                  type="tel"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-verde-profundo/20 focus:border-dorado focus:ring-2 focus:ring-dorado/20 outline-none transition-colors"
                  placeholder="+34 600 000 000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-verde-profundo mb-2">
                  Empresa / Negocio
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-lg border border-verde-profundo/20 focus:border-dorado focus:ring-2 focus:ring-dorado/20 outline-none transition-colors"
                  placeholder="Nombre del negocio (opcional)"
                />
              </div>
            </div>
            <div className="mb-6">
              <label className="block text-sm font-medium text-verde-profundo mb-2">
                Dirección de envío *
              </label>
              <input
                type="text"
                required
                className="w-full px-4 py-3 rounded-lg border border-verde-profundo/20 focus:border-dorado focus:ring-2 focus:ring-dorado/20 outline-none transition-colors"
                placeholder="Calle, número, piso, ciudad, código postal"
              />
            </div>
            <div className="mb-6">
              <label className="block text-sm font-medium text-verde-profundo mb-2">
                Comentarios adicionales
              </label>
              <textarea
                rows={3}
                className="w-full px-4 py-3 rounded-lg border border-verde-profundo/20 focus:border-dorado focus:ring-2 focus:ring-dorado/20 outline-none transition-colors resize-none"
                placeholder="Indicaciones especiales, horario de entrega, facturación..."
              />
            </div>
            <div className="flex items-start gap-3 mb-8">
              <input
                type="checkbox"
                required
                className="mt-1 w-4 h-4 text-dorado border-verde-profundo/30 rounded focus:ring-dorado"
              />
              <label className="text-sm text-verde-profundo/70">
                Acepto la{" "}
                <a href="/legales#privacidad" className="text-dorado hover:underline">
                  política de privacidad
                </a>{" "}
                y las{" "}
                <a href="/legales#condiciones-venta" className="text-dorado hover:underline">
                  condiciones de venta
                </a>
                .
              </label>
            </div>
            <Button
              type="submit"
              size="lg"
              className="w-full bg-dorado hover:bg-dorado/90 text-white font-semibold h-14"
            >
              Enviar Solicitud de Pedido
            </Button>
            <p className="text-center text-xs text-verde-profundo/50 mt-4">
              Te contactaremos en menos de 24h para confirmar disponibilidad y método de pago.
            </p>
          </form>
        </div>
      </section>
    </div>
  )
}
