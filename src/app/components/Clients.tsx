import { motion } from 'motion/react';

const clients = [
  { name: 'Ferretería Solap', logo: '/logos/solap.webp', imgClass: 'h-28 sm:h-40 max-w-[260px] sm:max-w-[380px]' },
  { name: 'Ferretería La Conse', logo: '/logos/laconse500x500.webp', imgClass: 'h-20 sm:h-28 max-w-[220px] sm:max-w-[320px]' },
  { name: 'Restaurante San José', logo: '/logos/sanjose.webp', imgClass: 'h-28 sm:h-40 max-w-[260px] sm:max-w-[380px]' },
  { name: 'Material Eléctrico Laguna', logo: '/logos/materialelectrico.webp', imgClass: 'h-20 sm:h-28 max-w-[220px] sm:max-w-[320px]' },
];

export function Clients() {
  return (
    <section id="clientes" className="py-28 lg:py-36" style={{ background: 'var(--color-midnight-canvas)' }}>
      <div className="section-divider mb-20" />
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          className="mb-16"
        >
          <p className="eyebrow eyebrow-lined max-w-[200px] mb-5">Clientes</p>
          <h2 className="text-4xl sm:text-5xl font-medium tracking-tight" style={{ color: 'var(--color-ice-highlight)', fontFamily: "'Space Grotesk', sans-serif" }}>
            Negocios que ya<br />están en línea
          </h2>
          <p className="mt-4 text-base" style={{ color: 'var(--color-moon-mist)' }}>
            Empresas locales de la Comarca Lagunera que empezaron sin pagar nada.
          </p>
        </motion.div>

        <div style={{ borderTop: '1px solid rgba(186, 215, 247, 0.06)' }}>
          {clients.map((client, index) => (
            <motion.div
              key={client.name}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08, ease: [0.23, 1, 0.32, 1] }}
              className="flex items-center justify-between py-7 group cursor-default"
              style={{ borderBottom: '1px solid rgba(186, 215, 247, 0.06)' }}
            >
              <img
                src={client.logo}
                className={`w-auto object-contain filter brightness-0 invert opacity-40 group-hover:opacity-90 transition-opacity duration-300 ${client.imgClass}`}
                alt={client.name}
              />
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span className="text-xs" style={{ color: 'var(--color-gridline-blue)' }}>En línea</span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4, ease: [0.23, 1, 0.32, 1] }}
          className="mt-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 p-7 glass-card rounded-2xl"
        >
          <div>
            <p className="font-medium text-lg" style={{ color: 'var(--color-frost-glow)', fontFamily: "'Space Grotesk', sans-serif" }}>¿Tu negocio podría ser el siguiente?</p>
            <p className="text-sm mt-1" style={{ color: 'var(--color-moon-mist)' }}>Sin anticipos, sin contratos.</p>
          </div>
          <button
            onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-press glow-cyan flex-shrink-0 px-6 py-3 rounded-full font-semibold text-sm transition-all"
            style={{ background: 'var(--color-brand)', color: 'var(--color-midnight-canvas)' }}
          >
            Hablemos
          </button>
        </motion.div>
      </div>
      <div className="section-divider mt-20" />
    </section>
  );
}
