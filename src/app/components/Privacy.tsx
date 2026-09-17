import { motion } from 'motion/react';

export function Privacy() {
  return (
    <section id="privacidad" className="py-28 lg:py-36" style={{ background: 'var(--color-midnight-canvas)' }}>
      <div className="max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <p className="eyebrow eyebrow-lined max-w-[160px] mb-5">Legal</p>
          <h2 className="text-3xl sm:text-4xl font-medium tracking-tight mb-10" style={{ color: 'var(--color-ice-highlight)', fontFamily: "'Space Grotesk', sans-serif" }}>
            Aviso de privacidad
          </h2>

          <div className="space-y-7 text-sm leading-relaxed" style={{ color: 'var(--color-moon-mist)' }}>
            {[
              { title: 'Responsable', text: 'Comar-K Tecnología, con domicilio en la Comarca Lagunera, México, es responsable del tratamiento de sus datos personales.' },
              { title: 'Datos que recopilamos', text: 'A través de nuestro formulario de contacto recopilamos: nombre, nombre de su negocio, número de WhatsApp y descripción de su proyecto. Estos datos se envían directamente a WhatsApp y no se almacenan en nuestros servidores.' },
              { title: 'Finalidad', text: 'Sus datos se utilizan únicamente para atender su solicitud de cotización y dar seguimiento comercial. No compartimos su información con terceros.' },
              { title: 'Cookies y analítica', text: 'Utilizamos Google Analytics para entender cómo los visitantes interactúan con nuestro sitio. Esta herramienta usa cookies que recopilan información anónima (páginas visitadas, tiempo de navegación, dispositivo). Puede rechazar las cookies desde el banner que aparece al ingresar al sitio.' },
              { title: 'Derechos ARCO', text: 'Usted tiene derecho a acceder, rectificar, cancelar u oponerse al tratamiento de sus datos personales. Para ejercer estos derechos, contáctenos por WhatsApp al 871 556 7420.' },
              { title: 'Cambios', text: 'Nos reservamos el derecho de actualizar este aviso de privacidad. La versión vigente estará siempre disponible en esta página.' },
            ].map((s) => (
              <div key={s.title}>
                <h3 className="text-base font-medium mb-2" style={{ color: 'var(--color-frost-glow)', fontFamily: "'Space Grotesk', sans-serif" }}>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
            <p className="text-xs pt-4" style={{ color: 'var(--color-gridline-blue)' }}>Última actualización: septiembre 2026</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
