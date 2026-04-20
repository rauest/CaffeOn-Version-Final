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
  Plus,
  Check,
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

export default function ProductosSection() {
  const { addItem, openCart } = useCart()
  const [filtroLinea, setFiltroLinea] = useState<Linea | "todos">("todos")
  const [filtroCategoria, setFiltroCategoria] = useState<Categoria | "todos">("todos")
  const [addedItems, setAddedItems] = useState<Record<string, boolean>>({})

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
    setAddedItems((prev) => ({ ...prev, [producto.id]: true }))
    setTimeout(() => {
      setAddedItems((prev) => ({ ...prev, [producto.id]: false }))
    }, 1500)
  }

  return (
    <section id="productos" className="bg-blanco-menta">
      {/* Trust Signals */}
      <div className="bg-verde-profundo border-b border-blanco-menta/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-dorado/20 rounded-lg">
                <Award className="text-dorado" size={24} />
              </div>
              <div>
                <p className="font-semibold text-blanco-menta text-sm">+87 SCA Score</p>
                <p className="text-blanco-menta/60 text-xs">Café de especialidad</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-dorado/20 rounded-lg">
                <Truck className="text-dorado" size={24} />
              </div>
              <div>
                <p className="font-semibold text-blanco-menta text-sm">Envío 24-48h</p>
                <p className="text-blanco-menta/60 text-xs">Gratis desde 75€</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-dorado/20 rounded-lg">
                <Shield className="text-dorado" size={24} />
              </div>
              <div>
                <p className="font-semibold text-blanco-menta text-sm">Tostado bajo pedido</p>
                <p className="text-blanco-menta/60 text-xs">Frescura garantizada</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-dorado/20 rounded-lg">
                <Coffee className="text-dorado" size={24} />
              </div>
              <div>
                <p className="font-semibold text-blanco-menta text-sm">Origen directo</p>
                <p className="text-blanco-menta/60 text-xs">Trazabilidad completa</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Catálogo */}
      <div className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <span className="text-dorado font-semibold tracking-wider text-sm uppercase">
                Nuestra Selección
              </span>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-verde-profundo mt-2 text-balance">
                Café Alta Cocina
              </h2>
              <p className="text-verde-profundo/70 mt-3 max-w-xl text-pretty">
                Café de origen colombiano para restaurantes, hoteles y amantes del café que cuidan cada detalle.
              </p>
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
          <div className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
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
                  <div className="flex items-center justify-between">
                    <div>
                      {producto.precioAnterior && (
                        <span className="text-sm text-verde-profundo/40 line-through mr-2">
                          {producto.precioAnterior.toFixed(2)}€
                        </span>
                      )}
                      <span className="text-2xl font-bold text-verde-profundo">
                        {producto.precio.toFixed(2)}€
                      </span>
                    </div>
                    <Button
                      onClick={() => handleAddToCart(producto)}
                      className={`transition-all duration-300 ${
                        addedItems[producto.id]
                          ? "bg-green-600 hover:bg-green-600"
                          : "bg-dorado hover:bg-dorado/90"
                      } text-white`}
                      disabled={addedItems[producto.id]}
                    >
                      {addedItems[producto.id] ? (
                        <>
                          <Check size={18} className="mr-1" />
                          Añadido
                        </>
                      ) : (
                        <>
                          <Plus size={18} className="mr-1" />
                          Añadir
                        </>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Empty state */}
          {productosFiltrados.length === 0 && (
            <div className="text-center py-16">
              <Coffee size={48} className="mx-auto text-verde-profundo/30 mb-4" />
              <p className="text-verde-profundo/60 text-lg">
                No hay productos con los filtros seleccionados.
              </p>
              <Button
                variant="outline"
                className="mt-4 border-verde-profundo/20 text-verde-profundo"
                onClick={() => {
                  setFiltroLinea("todos")
                  setFiltroCategoria("todos")
                }}
              >
                Ver todos los productos
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* B2B Section */}
      <div id="b2b" className="bg-verde-profundo py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-dorado font-semibold tracking-wider text-sm uppercase">
                Para Empresas
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-blanco-menta mt-3 mb-6 text-balance">
                Soluciones Profesionales HORECA
              </h2>
              <p className="text-blanco-menta/80 text-lg mb-8 text-pretty">
                Trabaja con un proveedor de confianza. Ofrecemos condiciones especiales para restaurantes, 
                hoteles, cafeterías y empresas que buscan la excelencia en cada taza.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "Precios exclusivos para volumen",
                  "Entregas programadas según tu ritmo",
                  "Formación y soporte técnico incluido",
                  "Personalización de blends para tu marca",
                  "Facturación adaptada a tu negocio",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-blanco-menta/90">
                    <div className="w-2 h-2 bg-dorado rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="tel:+34900000000"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-dorado text-white font-semibold rounded-lg hover:bg-dorado/90 transition-colors"
                >
                  <Phone size={18} />
                  +34 900 000 000
                </a>
                <a
                  href="mailto:horeca@caffeon.es"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-blanco-menta/30 text-blanco-menta font-semibold rounded-lg hover:bg-blanco-menta/10 transition-colors"
                >
                  <Mail size={18} />
                  horeca@caffeon.es
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                <Image
                  src="/fine-dining-coffee-service-elegant-restaurant-prem.jpg"
                  alt="Servicio de café profesional HORECA"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-dorado text-white p-6 rounded-xl shadow-xl">
                <p className="text-3xl font-bold">+200</p>
                <p className="text-sm opacity-90">Clientes profesionales</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
