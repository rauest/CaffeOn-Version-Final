"use client"

import { useState, useEffect } from "react"
import { ChevronUp, Scale, ShoppingCart, Shield, Cookie, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"

const legalSections = [
  { id: "aviso-legal", name: "Aviso Legal", icon: Scale },
  { id: "condiciones-compra", name: "Condiciones de Compra", icon: ShoppingCart },
  { id: "politica-privacidad", name: "Política de Privacidad", icon: Shield },
  { id: "politica-cookies", name: "Política de Cookies", icon: Cookie },
  { id: "condiciones-venta", name: "Condiciones Generales de Venta", icon: FileText },
]

export default function LegalesSection() {
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [activeSection, setActiveSection] = useState("")

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400)

      // Detect active section
      const sections = legalSections.map(s => document.getElementById(s.id))
      const scrollPosition = window.scrollY + 150

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i]
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(legalSections[i].id)
          break
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <section className="pt-28 pb-20 bg-blanco-menta min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-verde-profundo mb-4">
            Información Legal
          </h1>
          <p className="text-verde-profundo/70 max-w-2xl mx-auto text-lg">
            En este apartado encontrarás toda la información legal relativa a COFFEON, 
            incluyendo nuestras políticas, términos y condiciones de uso y compra.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Navigation */}
          <aside className="lg:w-72 flex-shrink-0">
            <div className="lg:sticky lg:top-28 bg-white rounded-xl shadow-md p-6 border border-verde-profundo/10">
              <h2 className="font-serif text-lg font-semibold text-verde-profundo mb-4">
                Índice
              </h2>
              <nav className="space-y-2">
                {legalSections.map((section) => {
                  const Icon = section.icon
                  return (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-sm ${
                        activeSection === section.id
                          ? "bg-verde-profundo text-blanco-menta"
                          : "text-verde-profundo/80 hover:bg-verde-profundo/5 hover:text-verde-profundo"
                      }`}
                    >
                      <Icon size={18} />
                      <span>{section.name}</span>
                    </a>
                  )
                })}
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1 space-y-12">
            {/* Aviso Legal */}
            <article id="aviso-legal" className="bg-white rounded-xl shadow-md p-8 border border-verde-profundo/10 scroll-mt-28">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-dorado/10 rounded-full flex items-center justify-center">
                  <Scale className="text-dorado" size={24} />
                </div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-verde-profundo">
                  Aviso Legal
                </h2>
              </div>
              
              <div className="prose prose-verde max-w-none text-verde-profundo/80 space-y-6">
                {/* Proyecto Académico */}
                <div className="bg-dorado/10 border border-dorado/30 rounded-lg p-6 mb-6">
                  <h3 className="text-xl font-semibold text-verde-profundo mt-0 mb-3">Proyecto Académico</h3>
                  <p className="mb-0">
                    Esta plataforma de comercio electrónico constituye un <strong>PROYECTO ACADÉMICO</strong> desarrollado 
                    por estudiantes de primer curso del Grado Superior en Desarrollo de Aplicaciones Multiplataforma 
                    y Marketing y Publicidad para el curso 2025/2026.
                  </p>
                </div>

                <h3 className="text-xl font-semibold text-verde-profundo mt-6">Declaración de Carácter Ficticio</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>La marca, productos, servicios y entidad comercial presentados en este sitio web son completamente <strong>FICTICIOS</strong> y han sido creados con fines exclusivamente educativos.</li>
                  <li>Esta web NO representa una empresa real ni realiza actividad comercial alguna.</li>
                  <li>No se efectúan transacciones económicas reales ni se recopilan datos personales con fines comerciales.</li>
                </ul>

                <h3 className="text-xl font-semibold text-verde-profundo mt-6">Propiedad Intelectual</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Los elementos visuales, textuales y audiovisuales utilizados en este proyecto tienen un propósito <strong>EXCLUSIVAMENTE ACADÉMICO y DIDÁCTICO</strong>, amparado bajo el derecho de cita con fines educativos.</li>
                  <li>Este sitio web no tiene finalidad comercial y se utiliza únicamente como ejercicio práctico en un entorno educativo controlado.</li>
                  <li>Los titulares de derechos que identifiquen contenido de su propiedad pueden contactar con <a href="mailto:caderongranada@gmail.com" className="text-dorado hover:underline">caderongranada@gmail.com</a> para solicitar su retirada inmediata.</li>
                  <li>Este uso limitado y con fines estrictamente académicos se realiza sin ánimo de lucro ni de perjudicar los intereses de los titulares originales.</li>
                </ul>

                <h3 className="text-xl font-semibold text-verde-profundo mt-6">Exención de Responsabilidad</h3>
                <p>
                  Ni los estudiantes creadores, ni el profesorado, ni la institución educativa asumen responsabilidad alguna 
                  por el uso indebido o interpretación errónea del contenido de este sitio. En caso de duda o consulta relacionada 
                  con este proyecto académico, o para solicitar la retirada de cualquier contenido, puede contactar con{" "}
                  <a href="mailto:caderongranada@gmail.com" className="text-dorado hover:underline">caderongranada@gmail.com</a>.
                </p>

                <h3 className="text-xl font-semibold text-verde-profundo mt-6">Datos Identificativos</h3>
                <p>
                  En cumplimiento de lo dispuesto en la normativa vigente en materia de servicios de la sociedad de la información 
                  y comercio electrónico, se informa que el presente sitio web es titularidad de COFFEON.ES, con los siguientes datos:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Nombre comercial:</strong> COFFEON</li>
                  <li><strong>Domicilio social:</strong> Bogotá, Colombia (110110)</li>
                  <li><strong>NIF:</strong> C-98765432</li>
                  <li><strong>Correo electrónico:</strong> <a href="mailto:coffeon.oficial@contacto.com" className="text-dorado hover:underline">coffeon.oficial@contacto.com</a></li>
                </ul>
                <p>
                  COFFEON es una marca en desarrollo y expansión dedicada a la venta de café, el consumo en establecimiento, 
                  la comercialización de productos de merchandising, así como a la implementación de experiencias experimentales 
                  vinculadas a la cultura del café, incluyendo un programa de fidelización para sus usuarios.
                </p>

                <h3 className="text-xl font-semibold text-verde-profundo mt-6">Aceptación del Aviso Legal</h3>
                <p>
                  El acceso y uso del Sitio Web atribuye la condición de Usuario a toda persona que navegue por el mismo e implica 
                  la aceptación plena y sin reservas del presente Aviso Legal, así como de la Política de Privacidad y, en su caso, 
                  de las Condiciones de Compra que resulten aplicables.
                </p>
                <p>
                  COFFEON se reserva el derecho de modificar, actualizar o suprimir en cualquier momento el contenido del Sitio Web, 
                  así como el presente Aviso Legal, con el fin de adaptarlo a cambios legislativos, técnicos o estratégicos. 
                  Las modificaciones entrarán en vigor desde el momento de su publicación.
                </p>

                <h3 className="text-xl font-semibold text-verde-profundo mt-6">Condiciones de Uso del Sitio Web</h3>
                <p>
                  El Usuario se compromete a utilizar el Sitio Web de forma diligente, responsable y conforme a la ley, 
                  la moral, el orden público y el presente Aviso Legal.
                </p>
                <p>
                  Para el uso de los servicios ofrecidos en el Sitio Web es necesario ser mayor de 14 años. En el caso de que 
                  un menor de edad acceda al Sitio Web, se entenderá que lo hace bajo la supervisión y responsabilidad de sus 
                  padres o representantes legales, quienes asumirán cualquier responsabilidad derivada de dicho uso.
                </p>
                <p>
                  El Usuario se compromete a no utilizar el Sitio Web con fines ilícitos, fraudulentos o que puedan causar 
                  perjuicio a COFFEON o a terceros, incluyendo, de forma enunciativa pero no limitativa, la introducción de virus, 
                  el acceso no autorizado a sistemas informáticos, la vulneración de derechos de propiedad intelectual o la 
                  difusión de contenidos ofensivos o contrarios a los derechos fundamentales.
                </p>

                <h3 className="text-xl font-semibold text-verde-profundo mt-6">Propiedad Intelectual e Industrial</h3>
                <p>
                  Todos los contenidos del Sitio Web, incluyendo textos, imágenes, diseños, logotipos, marcas, nombres comerciales, 
                  elementos gráficos, audiovisuales o cualquier otro material, son titularidad de COFFEON o de terceros que han 
                  autorizado su uso, y se encuentran protegidos por la normativa vigente en materia de propiedad intelectual e industrial.
                </p>
                <p>
                  Queda expresamente prohibida la reproducción, distribución, comunicación pública, transformación o cualquier otra 
                  forma de explotación de los contenidos del Sitio Web sin la autorización previa y expresa de COFFEON.
                </p>

                <h3 className="text-xl font-semibold text-verde-profundo mt-6">Exclusión de Responsabilidad</h3>
                <p>
                  COFFEON no garantiza la disponibilidad permanente del Sitio Web ni la ausencia de errores técnicos, aunque realizará 
                  todos los esfuerzos razonables para asegurar su correcto funcionamiento.
                </p>
                <p>
                  COFFEON no será responsable de los daños o perjuicios derivados del uso indebido del Sitio Web por parte del Usuario, 
                  ni de los contenidos enlazados a sitios web de terceros, sobre los que no ejerce ningún control.
                </p>

                <h3 className="text-xl font-semibold text-verde-profundo mt-6">Legislación y Jurisdicción</h3>
                <p>
                  El presente Aviso Legal se rige por la legislación aplicable. En caso de conflicto o controversia, 
                  las partes se someterán a los juzgados y tribunales que resulten competentes conforme a la normativa vigente.
                </p>
              </div>
            </article>

            {/* Condiciones de Compra */}
            <article id="condiciones-compra" className="bg-white rounded-xl shadow-md p-8 border border-verde-profundo/10 scroll-mt-28">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-dorado/10 rounded-full flex items-center justify-center">
                  <ShoppingCart className="text-dorado" size={24} />
                </div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-verde-profundo">
                  Condiciones de Compra
                </h2>
              </div>
              
              <div className="prose prose-verde max-w-none text-verde-profundo/80 space-y-6">
                <h3 className="text-xl font-semibold text-verde-profundo mt-6">Objeto</h3>
                <p>
                  Las presentes Condiciones de Compra regulan la adquisición de productos ofrecidos por COFFEON a través de su 
                  Sitio Web, incluyendo la venta de café, productos de merchandising y otros servicios vinculados a la experiencia 
                  de marca, así como pedidos destinados al consumo en establecimiento.
                </p>
                <p>
                  Estas condiciones serán de aplicación a todos los pedidos realizados por los Usuarios a través del Sitio Web.
                </p>

                <h3 className="text-xl font-semibold text-verde-profundo mt-6">Usuarios</h3>
                <p>
                  Podrán realizar compras aquellas personas físicas mayores de 14 años con capacidad legal suficiente. 
                  En el caso de menores, se entenderá que actúan bajo la supervisión de sus representantes legales, 
                  quienes asumirán la responsabilidad de las compras realizadas.
                </p>

                <h3 className="text-xl font-semibold text-verde-profundo mt-6">Productos y Disponibilidad</h3>
                <p>
                  Los productos disponibles para su compra serán los que aparezcan publicados en el Sitio Web en el momento 
                  de la realización del pedido, estando sujetos a disponibilidad.
                </p>
                <p>
                  Las imágenes de los productos son meramente orientativas y no tienen carácter contractual, pudiendo existir 
                  ligeras variaciones respecto al producto final.
                </p>

                <h3 className="text-xl font-semibold text-verde-profundo mt-6">Precios y Formas de Pago</h3>
                <p>
                  Los precios de los productos se mostrarán en el Sitio Web e incluirán los impuestos que resulten aplicables 
                  conforme a la normativa vigente.
                </p>
                <p>
                  COFFEON se reserva el derecho de modificar los precios en cualquier momento, siendo aplicables los vigentes 
                  en el momento de la confirmación del pedido.
                </p>
                <p>Los métodos de pago aceptados incluyen:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Tarjeta de crédito o débito</li>
                  <li>Apple Pay y Google Pay</li>
                  <li>Otros medios de pago habilitados en el Sitio Web</li>
                </ul>

                <h3 className="text-xl font-semibold text-verde-profundo mt-6">Proceso de Compra</h3>
                <p>
                  El Usuario deberá seleccionar los productos deseados, revisar el pedido y confirmar la compra aceptando 
                  expresamente la obligación de pago. La confirmación del pedido supondrá la formalización del contrato de compraventa.
                </p>
                <p>
                  Una vez realizado el pedido, el Usuario recibirá una confirmación electrónica con el resumen de la compra.
                </p>

                <h3 className="text-xl font-semibold text-verde-profundo mt-6">Derecho de Desistimiento</h3>
                <p>
                  De conformidad con la legislación aplicable, el derecho de desistimiento no será aplicable a productos perecederos, 
                  productos personalizados o aquellos que, por su naturaleza, no puedan ser devueltos.
                </p>
                <p>
                  En caso de error en el pedido o falta de disponibilidad, COFFEON ofrecerá al Usuario una solución alternativa 
                  o el reembolso correspondiente.
                </p>

                <h3 className="text-xl font-semibold text-verde-profundo mt-6">Fuerza Mayor</h3>
                <p>
                  COFFEON no será responsable por el incumplimiento o retraso en la ejecución de los pedidos cuando ello se deba 
                  a causas de fuerza mayor, incluyendo, entre otras, problemas técnicos, interrupciones de servicio, 
                  desastres naturales o decisiones administrativas.
                </p>

                <h3 className="text-xl font-semibold text-verde-profundo mt-6">Modificación de las Condiciones</h3>
                <p>
                  COFFEON se reserva el derecho de modificar las presentes Condiciones de Compra en cualquier momento. 
                  Las condiciones aplicables serán las vigentes en el momento de la realización del pedido.
                </p>
              </div>
            </article>

            {/* Política de Privacidad */}
            <article id="politica-privacidad" className="bg-white rounded-xl shadow-md p-8 border border-verde-profundo/10 scroll-mt-28">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-dorado/10 rounded-full flex items-center justify-center">
                  <Shield className="text-dorado" size={24} />
                </div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-verde-profundo">
                  Política de Privacidad
                </h2>
              </div>
              
              <div className="prose prose-verde max-w-none text-verde-profundo/80 space-y-6">
                <p>
                  En cumplimiento de lo dispuesto en el Reglamento (UE) 2016/679 del Parlamento Europeo y del Consejo, 
                  de 27 de abril de 2016 (Reglamento General de Protección de Datos – RGPD), así como de la normativa vigente 
                  en materia de protección de datos personales, COFFEON.ES informa a los usuarios del sitio web sobre el 
                  tratamiento de sus datos personales.
                </p>
                <p>El acceso y uso de esta web implica la aceptación de la presente Política de Privacidad.</p>

                <h3 className="text-xl font-semibold text-verde-profundo mt-6">Responsable del Tratamiento de los Datos</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Responsable:</strong> COFFEON.ES</li>
                  <li><strong>Nombre comercial:</strong> COFFEON</li>
                  <li><strong>Domicilio social:</strong> Bogotá, Colombia, 110110</li>
                  <li><strong>Correo electrónico:</strong> <a href="mailto:coffeon.oficial@contacto.com" className="text-dorado hover:underline">coffeon.oficial@contacto.com</a></li>
                  <li><strong>Tipo de plataforma:</strong> Web</li>
                </ul>
                <p>
                  COFFEON.ES es responsable de garantizar la protección y el uso adecuado de los datos personales de los usuarios, 
                  conforme a la normativa aplicable.
                </p>

                <h3 className="text-xl font-semibold text-verde-profundo mt-6">Finalidades del Tratamiento de los Datos Personales</h3>
                <p>Los datos personales facilitados por los usuarios a través de la web serán tratados con las siguientes finalidades:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Gestionar las consultas o solicitudes realizadas a través del formulario de contacto.</li>
                  <li>Permitir el registro de usuarios en la plataforma.</li>
                  <li>Gestionar los procesos de compra, pago y entrega de productos.</li>
                  <li>Enviar comunicaciones comerciales e informativas relacionadas con COFFEON, siempre que el usuario haya dado su consentimiento.</li>
                  <li>Gestionar la suscripción a la newsletter.</li>
                  <li>Mejorar la experiencia del usuario y el funcionamiento del sitio web mediante el análisis de datos de navegación.</li>
                  <li>Cumplir con las obligaciones legales aplicables.</li>
                </ul>
                <p>En ningún caso los datos personales serán utilizados para finalidades distintas a las aquí descritas.</p>

                <h3 className="text-xl font-semibold text-verde-profundo mt-6">Base Jurídica del Tratamiento</h3>
                <p>El tratamiento de los datos personales se basa en las siguientes legitimaciones:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Consentimiento del usuario</strong>, otorgado de forma expresa al marcar las casillas correspondientes en los formularios.</li>
                  <li><strong>Ejecución de un contrato</strong>, en el caso de compras o registros en la plataforma.</li>
                  <li><strong>Interés legítimo</strong> del responsable para mejorar los servicios y la seguridad del sitio web.</li>
                  <li><strong>Cumplimiento de obligaciones legales</strong> aplicables a la actividad de COFFEON.</li>
                </ul>
                <p>El usuario podrá retirar su consentimiento en cualquier momento, sin que ello afecte a la licitud del tratamiento previo.</p>

                <h3 className="text-xl font-semibold text-verde-profundo mt-6">Tipos de Datos Recogidos</h3>
                <p>COFFEON.ES podrá recopilar los siguientes datos personales, en función del uso que el usuario haga del sitio web:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Datos identificativos:</strong> nombre y apellidos.</li>
                  <li><strong>Datos de contacto:</strong> correo electrónico, dirección postal.</li>
                  <li><strong>Datos de registro:</strong> nombre de usuario y credenciales de acceso.</li>
                  <li><strong>Datos de compra:</strong> información necesaria para la facturación y envío de productos.</li>
                  <li><strong>Datos de navegación:</strong> dirección IP, tipo de dispositivo, navegador, páginas visitadas y comportamiento dentro del sitio web, mediante cookies u otras tecnologías similares.</li>
                </ul>

                <h3 className="text-xl font-semibold text-verde-profundo mt-6">Plazo de Conservación de los Datos</h3>
                <p>Los datos personales serán conservados durante el tiempo necesario para cumplir con la finalidad para la que fueron recogidos y, posteriormente, durante los plazos legalmente exigidos:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Datos de contacto:</strong> hasta la resolución de la consulta.</li>
                  <li><strong>Datos de registro:</strong> mientras el usuario mantenga su cuenta activa.</li>
                  <li><strong>Datos de compra:</strong> durante el tiempo necesario para cumplir obligaciones fiscales y legales.</li>
                  <li><strong>Datos para comunicaciones comerciales:</strong> hasta que el usuario solicite la baja.</li>
                  <li><strong>Datos de navegación:</strong> conforme a la política de cookies.</li>
                </ul>
                <p>Una vez finalizados los plazos, los datos serán eliminados de forma segura.</p>

                <h3 className="text-xl font-semibold text-verde-profundo mt-6">Destinatarios de los Datos</h3>
                <p>COFFEON.ES no cederá los datos personales a terceros, salvo en los siguientes casos:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Proveedores de servicios necesarios para el funcionamiento de la web (plataformas de pago, servicios de alojamiento web, envío de comunicaciones).</li>
                  <li>Obligación legal por requerimiento de autoridades competentes.</li>
                </ul>
                <p>En todos los casos, se garantiza que dichos terceros cumplen con la normativa de protección de datos.</p>

                <h3 className="text-xl font-semibold text-verde-profundo mt-6">Derechos de los Usuarios</h3>
                <p>Los usuarios tienen derecho a:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Acceder a sus datos personales.</li>
                  <li>Rectificar los datos inexactos o incompletos.</li>
                  <li>Suprimir sus datos cuando ya no sean necesarios.</li>
                  <li>Limitar el tratamiento de sus datos.</li>
                  <li>Oponerse al tratamiento de sus datos.</li>
                  <li>Solicitar la portabilidad de sus datos a otro responsable del tratamiento.</li>
                  <li>Retirar el consentimiento en cualquier momento.</li>
                </ul>

                <h3 className="text-xl font-semibold text-verde-profundo mt-6">Cómo Ejercer los Derechos</h3>
                <p>Para ejercer sus derechos, el usuario podrá enviar una solicitud escrita a:</p>
                <p><strong>Correo electrónico:</strong> <a href="mailto:coffeon.oficial@contacto.com" className="text-dorado hover:underline">coffeon.oficial@contacto.com</a></p>
                <p>La solicitud deberá incluir:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Nombre y apellidos del solicitante.</li>
                  <li>Copia de un documento identificativo.</li>
                  <li>Derecho que desea ejercer.</li>
                  <li>Dirección de contacto.</li>
                </ul>
                <p>COFFEON.ES responderá en los plazos establecidos por la normativa vigente.</p>

                <h3 className="text-xl font-semibold text-verde-profundo mt-6">Tratamiento de Datos según Formularios</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-verde-profundo">a) Formulario de contacto</h4>
                    <p>Los datos facilitados serán tratados únicamente para gestionar y responder a la consulta planteada por el usuario.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-verde-profundo">b) Formulario de registro</h4>
                    <p>Los datos serán utilizados para crear y gestionar la cuenta de usuario, permitir el acceso a funcionalidades exclusivas y facilitar futuras compras.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-verde-profundo">c) Formulario de compra</h4>
                    <p>Los datos recogidos se utilizarán para gestionar el proceso de compra, el pago, la facturación y el envío de los productos adquiridos.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-verde-profundo">d) Formulario de newsletter</h4>
                    <p>Los datos serán tratados para enviar información comercial, novedades, promociones y contenidos relacionados con COFFEON, siempre con el consentimiento previo del usuario. El usuario podrá darse de baja en cualquier momento mediante el enlace incluido en cada comunicación.</p>
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-verde-profundo mt-6">Medidas de Seguridad</h3>
                <p>
                  COFFEON.ES adopta las medidas técnicas y organizativas necesarias para garantizar la seguridad, integridad 
                  y confidencialidad de los datos personales, evitando su pérdida, alteración o acceso no autorizado.
                </p>

                <h3 className="text-xl font-semibold text-verde-profundo mt-6">Modificaciones de la Política de Privacidad</h3>
                <p>
                  COFFEON.ES se reserva el derecho a modificar la presente Política de Privacidad para adaptarla a novedades 
                  legislativas o cambios en la actividad del sitio web. Las modificaciones serán publicadas en esta misma página.
                </p>
              </div>
            </article>

            {/* Política de Cookies */}
            <article id="politica-cookies" className="bg-white rounded-xl shadow-md p-8 border border-verde-profundo/10 scroll-mt-28">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-dorado/10 rounded-full flex items-center justify-center">
                  <Cookie className="text-dorado" size={24} />
                </div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-verde-profundo">
                  Política de Cookies
                </h2>
              </div>
              
              <div className="prose prose-verde max-w-none text-verde-profundo/80 space-y-6">
                <p className="text-sm text-verde-profundo/60">Última revisión: mayo de 2023</p>
                <p>
                  En la presente Política de Cookies, los términos {'"'}nosotros{'"'}, {'"'}la empresa{'"'} o {'"'}COFFEON{'"'} se refieren a COFFEON.ES, 
                  con domicilio en Bogotá, Colombia (110110), y correo electrónico de contacto{" "}
                  <a href="mailto:coffeon.oficial@contacto.com" className="text-dorado hover:underline">coffeon.oficial@contacto.com</a>, 
                  titular del sitio web www.coffeon.es.
                </p>
                <p>
                  COFFEON es una marca dedicada a la venta de café, consumo en establecimiento, programa de fidelización, 
                  venta de merchandising y experiencias de marca, dirigida a personas mayores de edad.
                </p>
                <p>
                  Como la mayoría de los sitios web, COFFEON utiliza cookies y tecnologías similares para garantizar el correcto 
                  funcionamiento del Sitio Web, mejorar la experiencia de usuario y obtener información estadística sobre la navegación.
                </p>

                <h3 className="text-xl font-semibold text-verde-profundo mt-6">¿Qué son las Cookies?</h3>
                <p>
                  Las cookies son pequeños archivos de texto que se descargan en el dispositivo del usuario (ordenador, smartphone, tablet, etc.) 
                  cuando visita un sitio web. Estas cookies permiten al sitio recordar información sobre la navegación del usuario, 
                  como sus preferencias o acciones anteriores, durante un periodo de tiempo determinado.
                </p>
                <p>Además de las cookies, pueden utilizarse tecnologías similares como:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Balizas web o píxeles</li>
                  <li>Scripts JavaScript</li>
                  <li>Almacenamiento local HTML5</li>
                </ul>
                <p>Estas tecnologías permiten analizar el uso del Sitio Web, mejorar su rendimiento y personalizar la experiencia del usuario.</p>

                <h3 className="text-xl font-semibold text-verde-profundo mt-6">¿Es Obligatorio Aceptar las Cookies?</h3>
                <p>
                  No, el usuario puede aceptar, rechazar o configurar el uso de cookies, salvo aquellas que sean estrictamente 
                  necesarias para el funcionamiento del Sitio Web.
                </p>
                <p>
                  En caso de rechazar determinadas cookies, es posible que algunas funcionalidades del Sitio Web no estén 
                  disponibles o no funcionen correctamente.
                </p>

                <h3 className="text-xl font-semibold text-verde-profundo mt-6">Términos Clave</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-verde-profundo">Cookies propias y de terceros</h4>
                    <ul className="list-disc pl-6 space-y-2">
                      <li><strong>Cookies propias:</strong> Son aquellas enviadas al dispositivo del usuario desde el dominio gestionado por COFFEON.</li>
                      <li><strong>Cookies de terceros:</strong> Son aquellas enviadas desde un dominio ajeno a COFFEON, como herramientas de análisis o redes sociales.</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-verde-profundo">Cookies de sesión y persistentes</h4>
                    <ul className="list-disc pl-6 space-y-2">
                      <li><strong>Cookies de sesión:</strong> Se eliminan automáticamente cuando el usuario cierra el navegador.</li>
                      <li><strong>Cookies persistentes:</strong> Permanecen en el dispositivo durante un periodo determinado o hasta que el usuario las elimine.</li>
                    </ul>
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-verde-profundo mt-6">Tipos de Cookies Utilizadas por COFFEON</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-verde-profundo">a) Cookies técnicas o necesarias</h4>
                    <p>Son imprescindibles para el correcto funcionamiento del Sitio Web y no requieren el consentimiento del usuario. Permiten, entre otras cosas:</p>
                    <ul className="list-disc pl-6 space-y-2">
                      <li>La navegación por el Sitio Web</li>
                      <li>El acceso a áreas seguras</li>
                      <li>La gestión del carrito de compra</li>
                      <li>La configuración de preferencias básicas (idioma, sesión)</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-verde-profundo">b) Cookies analíticas</h4>
                    <p>
                      Nos permiten recopilar información sobre cómo los usuarios utilizan el Sitio Web, como páginas visitadas 
                      o tiempo de navegación. Esta información es anónima y agregada, y se utiliza para mejorar el funcionamiento 
                      del sitio. (Google Analytics)
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-verde-profundo">c) Cookies de terceros</h4>
                    <p>Son cookies gestionadas por servicios externos, como:</p>
                    <ul className="list-disc pl-6 space-y-2">
                      <li>Redes sociales</li>
                      <li>Plataformas de vídeo</li>
                      <li>Herramientas publicitarias</li>
                    </ul>
                    <p>Estas cookies permiten, por ejemplo, compartir contenido en redes sociales o mostrar contenido embebido.</p>
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-verde-profundo mt-6">Tabla de Cookies</h3>
                <div className="overflow-x-auto">
                  <table className="min-w-full border border-verde-profundo/20 rounded-lg overflow-hidden">
                    <thead className="bg-verde-profundo/5">
                      <tr>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-verde-profundo">Nombre</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-verde-profundo">Tipo</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-verde-profundo">Duración</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-verde-profundo">Finalidad</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-verde-profundo">Gestión</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-verde-profundo/10">
                      <tr>
                        <td className="px-4 py-3 text-sm">cookie_session</td>
                        <td className="px-4 py-3 text-sm">Técnica</td>
                        <td className="px-4 py-3 text-sm">Sesión</td>
                        <td className="px-4 py-3 text-sm">Mantener la sesión del usuario</td>
                        <td className="px-4 py-3 text-sm">Propia</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 text-sm">carrito_compra</td>
                        <td className="px-4 py-3 text-sm">Técnica</td>
                        <td className="px-4 py-3 text-sm">Sesión</td>
                        <td className="px-4 py-3 text-sm">Gestionar productos en el carrito</td>
                        <td className="px-4 py-3 text-sm">Propia</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 text-sm">idioma_usuario</td>
                        <td className="px-4 py-3 text-sm">Técnica</td>
                        <td className="px-4 py-3 text-sm">1 año</td>
                        <td className="px-4 py-3 text-sm">Recordar el idioma seleccionado</td>
                        <td className="px-4 py-3 text-sm">Propia</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 text-sm">_ga</td>
                        <td className="px-4 py-3 text-sm">Analítica</td>
                        <td className="px-4 py-3 text-sm">2 años</td>
                        <td className="px-4 py-3 text-sm">Distinguir usuarios de forma anónima</td>
                        <td className="px-4 py-3 text-sm">Terceros (Google)</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 text-sm">_gid</td>
                        <td className="px-4 py-3 text-sm">Analítica</td>
                        <td className="px-4 py-3 text-sm">24 horas</td>
                        <td className="px-4 py-3 text-sm">Identificar usuarios de forma anónima</td>
                        <td className="px-4 py-3 text-sm">Terceros (Google)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-sm text-verde-profundo/60 mt-2">Cookies actualizadas desde el 19 de enero del 2026.</p>

                <h3 className="text-xl font-semibold text-verde-profundo mt-6">Información que se Recopila Mediante Cookies</h3>
                <p>A través de las cookies, COFFEON puede recopilar:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Información sobre el dispositivo y navegador</li>
                  <li>Dirección IP (anonimizada)</li>
                  <li>Páginas visitadas y tiempo de navegación</li>
                  <li>Preferencias del usuario</li>
                </ul>
                <p>En ningún caso esta información se utiliza para identificar personalmente al usuario sin su consentimiento.</p>

                <h3 className="text-xl font-semibold text-verde-profundo mt-6">¿Cómo Gestionar o Desactivar las Cookies?</h3>
                <p>
                  El usuario puede gestionar las cookies a través de banners o desde el configurador de cookies del sitio web de COFFEON, 
                  también lo puede hacer desde la configuración de su navegador (Chrome, Firefox, Safari, Edge, Opera, etc.). 
                  Recuerda que cada navegador ofrece instrucciones específicas para bloquear o eliminar cookies.
                </p>

                <h3 className="text-xl font-semibold text-verde-profundo mt-6">Actualizaciones de la Política de Cookies</h3>
                <p>
                  COFFEON puede modificar esta Política de Cookies para adaptarla a cambios legislativos, técnicos o por 
                  decisiones internas de la empresa. Se recomienda al usuario revisar periódicamente esta política.
                </p>

                <h3 className="text-xl font-semibold text-verde-profundo mt-6">Más Información</h3>
                <p>
                  Para más información sobre el uso de cookies, puede consultarse:{" "}
                  <a href="https://www.allaboutcookies.org" target="_blank" rel="noopener noreferrer" className="text-dorado hover:underline">
                    www.allaboutcookies.org
                  </a>
                </p>
                <p>
                  Para cualquier duda relacionada con esta Política de Cookies, el usuario puede contactar con COFFEON en:{" "}
                  <a href="mailto:coffeon.oficial@contacto.com" className="text-dorado hover:underline">coffeon.oficial@contacto.com</a>
                </p>
              </div>
            </article>

            {/* Condiciones Generales de Venta */}
            <article id="condiciones-venta" className="bg-white rounded-xl shadow-md p-8 border border-verde-profundo/10 scroll-mt-28">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-dorado/10 rounded-full flex items-center justify-center">
                  <FileText className="text-dorado" size={24} />
                </div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-verde-profundo">
                  Condiciones Generales de Venta
                </h2>
              </div>
              
              <div className="prose prose-verde max-w-none text-verde-profundo/80 space-y-6">
                <p>
                  Las presentes Condiciones Generales de Venta regulan la relación contractual entre COFFEON.ES y el usuario 
                  o cliente que adquiere productos o servicios a través del sitio web www.coffeon.es.
                </p>
                <p>
                  La realización de un pedido a través del Sitio Web implica la aceptación expresa y sin reservas de las presentes condiciones.
                </p>

                <h3 className="text-xl font-semibold text-verde-profundo mt-6">Objeto del Contrato</h3>
                <p>
                  El presente contrato tiene como objetivo regular la venta a distancia de los productos y servicios ofrecidos 
                  por COFFEON a través de su sitio web, lo que incluye:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Café y productos relacionados con nuestra marca</li>
                  <li>Productos de merchandising</li>
                  <li>Productos experimentales o ediciones especiales</li>
                  <li>Servicios asociados a experiencias de marca (solo cuando proceda)</li>
                </ul>
                <p>
                  Las compras realizadas a través de nuestras páginas web están dirigidas exclusivamente a personas mayores de edad, 
                  según el Real Decreto Legislativo 1/2007, de 16 de noviembre de la Ley General para la Defensa de los Consumidores y Usuarios (LGDCU).
                </p>

                <h3 className="text-xl font-semibold text-verde-profundo mt-6">Proceso de Compra</h3>
                <p>El proceso de compra de COFFEON se realiza de forma totalmente online y consta de los siguientes pasos:</p>
                <ol className="list-decimal pl-6 space-y-3">
                  <li><strong>Selección del producto:</strong> El usuario navega por el Sitio Web y selecciona los productos que desea adquirir, añadiéndolos al carrito de compra.</li>
                  <li><strong>Revisión del carrito:</strong> Antes de finalizar la compra, el usuario puede revisar los productos seleccionados, modificar cantidades o eliminar artículos.</li>
                  <li><strong>Identificación del usuario:</strong> El usuario deberá facilitar los datos necesarios para la tramitación del pedido (nombre, dirección, correo electrónico y datos de envío).</li>
                  <li><strong>Selección del método de pago:</strong> El usuario elige la forma de pago disponible que prefiera.</li>
                  <li><strong>Confirmación del pedido:</strong> Una vez confirmado el pago, el usuario recibirá un correo electrónico de confirmación con los detalles de la compra.</li>
                </ol>
                <p>
                  COFFEON se reserva el derecho de cancelar pedidos en caso de datos incorrectos, falta de disponibilidad 
                  del producto o incidencias en el pago.
                </p>

                <h3 className="text-xl font-semibold text-verde-profundo mt-6">Productos, Disponibilidad y Precios</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-verde-profundo">Descripción de productos</h4>
                    <p>
                      Los productos ofrecidos en el sitio web cuentan con una descripción detallada de sus características principales. 
                      COFFEON procura que las imágenes y descripciones sean lo más fieles posible, aunque cabe la mínima posibilidad de existir variaciones.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-verde-profundo">Disponibilidad</h4>
                    <p>
                      Todos los pedidos están sujetos a la disponibilidad de los productos. En caso de falta de stock, 
                      COFFEON se pondrá en contacto al instante con el cliente y le ofrecerá la cancelación del pedido o una alternativa.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-verde-profundo">Precios</h4>
                    <p>
                      Todos los precios se muestran en euros (EUR). Los precios incluyen el IVA y demás impuestos aplicables. 
                      Todo gasto de envío se indica de forma separada antes de finalizar la compra.
                    </p>
                    <p>
                      COFFEON se reserva el derecho de modificar precios en cualquier momento, sin que ello afecte a los pedidos ya confirmados por el cliente.
                    </p>
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-verde-profundo mt-6">Formas de Pago</h3>
                <p>
                  Los pagos se realizan a través de plataformas seguras que garantizan la protección de datos de nuestros clientes 
                  y confidencialidad de los datos del usuario. <strong>COFFEON NO ALMACENA DATOS BANCARIOS</strong> del cliente.
                </p>
                <p>COFFEON cuenta con los siguientes métodos de pago:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Tarjeta de crédito o débito</li>
                  <li>PayPal</li>
                  <li>Transferencia bancaria</li>
                  <li>Pago contra reembolso (cuando esté disponible)</li>
                </ul>

                <h3 className="text-xl font-semibold text-verde-profundo mt-6">Envíos</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Zonas de envío:</strong> COFFEON realiza envíos dentro del territorio indicado en el Sitio Web, principalmente en España y zonas habilitadas en el momento de la compra.</li>
                  <li><strong>Plazos de entrega:</strong> Los plazos de entrega son orientativos y suelen oscilar entre 2 y 7 días laborables, dependiendo del destino y del tipo de producto.</li>
                  <li><strong>Gastos de envío:</strong> Los gastos de envío se calculan en función del destino y del importe del pedido, y se muestran claramente antes de confirmar la compra.</li>
                </ul>
                <p>
                  COFFEON no se responsabiliza de retrasos derivados de causas ajenas a la empresa (fuerza mayor, incidencias logísticas, etc.).
                </p>

                <h3 className="text-xl font-semibold text-verde-profundo mt-6">Derecho de Desistimiento</h3>
                <p>
                  De conformidad con la normativa vigente, el cliente dispone de un plazo máximo de <strong>14 días naturales</strong> desde 
                  la recepción del pedido para ejercer su derecho de desistimiento, sin necesidad de justificar su decisión.
                </p>
                <div className="bg-verde-profundo/5 border border-verde-profundo/10 rounded-lg p-4 mt-4">
                  <h4 className="font-semibold text-verde-profundo mb-2">¿Cómo puedo ejercer el desistimiento?</h4>
                  <p>
                    El cliente deberá comunicar su decisión mediante correo electrónico a{" "}
                    <a href="mailto:coffeon.oficial@contacto.com" className="text-dorado hover:underline">coffeon.oficial@contacto.com</a>, 
                    indicando el número de pedido y los datos del comprador.
                  </p>
                </div>
                <h4 className="font-semibold text-verde-profundo mt-4">Excepciones al derecho de desistimiento:</h4>
                <p>El derecho de desistimiento no será aplicable a:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Productos personalizados</li>
                  <li>Productos perecederos o de consumo alimentario una vez ya estén abiertos</li>
                  <li>Productos que por razones de higiene no puedan devolverse si han sido desprecintados</li>
                </ul>

                <h3 className="text-xl font-semibold text-verde-profundo mt-6">Devoluciones y Reembolsos</h3>
                <p>
                  Una vez recibido el producto devuelto y comprobado su estado, COFFEON procederá al reembolso del importe 
                  correspondiente utilizando el mismo método de pago empleado por el cliente.
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>El producto debe encontrarse en <strong>PERFECTO ESTADO</strong> y <strong>SIN USO</strong>.</li>
                  <li>Los gastos de devolución correrán a cargo del cliente, salvo que el error sea imputable a COFFEON.</li>
                  <li>El reembolso se realizará en un plazo máximo de <strong>14 días naturales</strong> desde la recepción del producto devuelto.</li>
                </ul>

                <h3 className="text-xl font-semibold text-verde-profundo mt-6">Garantías Legales</h3>
                <p>
                  Todos los productos comercializados por COFFEON cuentan con una <strong>garantía legal de 2 años</strong>, 
                  conforme a la legislación vigente.
                </p>
                <p>
                  En caso de un producto defectuoso, el cliente podrá solicitar la sustitución, rebaja del precio o cambio 
                  de la resolución del contrato según corresponda.
                </p>

                <h3 className="text-xl font-semibold text-verde-profundo mt-6">Reclamaciones</h3>
                <p>
                  El cliente puede presentar reclamaciones o consultas a través de{" "}
                  <a href="mailto:coffeon.oficial@contacto.com" className="text-dorado hover:underline">coffeon.oficial@contacto.com</a>.
                </p>
                <p>
                  Asimismo, el cliente tiene el derecho de acudir a los organismos oficiales de consumo o a plataformas 
                  de resolución de conflictos en línea.
                </p>
              </div>
            </article>
          </div>
        </div>
      </div>

      {/* Scroll to top button */}
      {showScrollTop && (
        <Button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 w-12 h-12 rounded-full bg-verde-profundo hover:bg-verde-profundo/90 text-blanco-menta shadow-lg z-50"
          size="icon"
        >
          <ChevronUp size={24} />
        </Button>
      )}
    </section>
  )
}
