"use client"

import Image from "next/image"
import { X, Plus, Minus, ShoppingBag, Trash2, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/context/cart-context"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, subtotal, clearCart } = useCart()

  const envio = subtotal >= 75 ? 0 : 6.90
  const total = subtotal + envio

  return (
    <Sheet open={isOpen} onOpenChange={closeCart}>
      <SheetContent className="w-full sm:max-w-lg bg-blanco-menta border-l border-verde-profundo/10 flex flex-col">
        <SheetHeader className="border-b border-verde-profundo/10 pb-4">
          <SheetTitle className="font-serif text-2xl text-verde-profundo flex items-center gap-3">
            <ShoppingBag className="text-dorado" size={24} />
            Tu Pedido
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-12">
            <ShoppingBag className="text-verde-profundo/20 mb-4" size={64} />
            <h3 className="font-serif text-xl text-verde-profundo mb-2">Tu carrito está vacío</h3>
            <p className="text-verde-profundo/60 text-sm mb-6 max-w-[250px]">
              Descubre nuestra selección de cafés premium para tu negocio o disfrute personal.
            </p>
            <Button
              onClick={closeCart}
              className="bg-verde-profundo hover:bg-verde-profundo/90 text-blanco-menta"
            >
              Explorar Catálogo
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto py-4 space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 p-4 bg-white rounded-xl border border-verde-profundo/5"
                >
                  <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                    <Image
                      src={item.imagen}
                      alt={item.nombre}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <h4 className="font-semibold text-verde-profundo text-sm leading-tight">
                          {item.nombre}
                        </h4>
                        <p className="text-verde-profundo/60 text-xs mt-0.5">{item.formato}</p>
                        <span
                          className={`inline-block text-[10px] font-medium px-2 py-0.5 rounded-full mt-1 ${
                            item.linea === "profesional"
                              ? "bg-dorado/20 text-dorado"
                              : item.linea === "pack"
                              ? "bg-verde-profundo/10 text-verde-profundo"
                              : "bg-cafe-claro/20 text-cafe-oscuro"
                          }`}
                        >
                          {item.linea === "profesional"
                            ? "Profesional"
                            : item.linea === "pack"
                            ? "Pack"
                            : "Particular"}
                        </span>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-verde-profundo/40 hover:text-red-500 transition-colors p-1"
                        aria-label="Eliminar producto"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-2 bg-verde-profundo/5 rounded-lg p-1">
                        <button
                          onClick={() => updateQuantity(item.id, item.cantidad - 1)}
                          className="p-1 hover:bg-verde-profundo/10 rounded transition-colors"
                          aria-label="Reducir cantidad"
                        >
                          <Minus size={14} className="text-verde-profundo" />
                        </button>
                        <span className="w-8 text-center text-sm font-medium text-verde-profundo">
                          {item.cantidad}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.cantidad + 1)}
                          className="p-1 hover:bg-verde-profundo/10 rounded transition-colors"
                          aria-label="Aumentar cantidad"
                        >
                          <Plus size={14} className="text-verde-profundo" />
                        </button>
                      </div>
                      <span className="font-semibold text-verde-profundo">
                        {(item.precio * item.cantidad).toFixed(2)} €
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-verde-profundo/10 pt-4 space-y-4">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-verde-profundo/70">
                  <span>Subtotal</span>
                  <span>{subtotal.toFixed(2)} €</span>
                </div>
                <div className="flex justify-between text-verde-profundo/70">
                  <span>Envío</span>
                  <span>
                    {envio === 0 ? (
                      <span className="text-dorado font-medium">Gratis</span>
                    ) : (
                      `${envio.toFixed(2)} €`
                    )}
                  </span>
                </div>
                {subtotal < 75 && (
                  <p className="text-xs text-dorado">
                    Añade {(75 - subtotal).toFixed(2)} € más para envío gratis
                  </p>
                )}
                <div className="flex justify-between text-verde-profundo font-bold text-lg pt-2 border-t border-verde-profundo/10">
                  <span>Total</span>
                  <span>{total.toFixed(2)} €</span>
                </div>
              </div>

              <Button
                className="w-full bg-dorado hover:bg-dorado/90 text-white h-12 font-semibold"
                onClick={() => {
                  closeCart()
                  window.location.href = "/tienda#checkout"
                }}
              >
                Finalizar Pedido
                <ArrowRight size={18} className="ml-2" />
              </Button>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="flex-1 border-verde-profundo/20 text-verde-profundo hover:bg-verde-profundo/5"
                  onClick={closeCart}
                >
                  Seguir Comprando
                </Button>
                <Button
                  variant="ghost"
                  className="text-verde-profundo/60 hover:text-red-500 hover:bg-red-50"
                  onClick={clearCart}
                >
                  <Trash2 size={16} />
                </Button>
              </div>

              <p className="text-center text-xs text-verde-profundo/50">
                Pedidos profesionales y por volumen: contacta con nosotros
              </p>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
