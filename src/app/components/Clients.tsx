import { motion } from 'motion/react';

const clients = [
  { name: 'Ferretería Solap',          category: 'Comercio',    logo: '/logos/solap.webp',            imgClass: 'h-28 sm:h-40 max-w-[260px] sm:max-w-[380px]' },
  { name: 'Ferretería La Conse',       category: 'Comercio',    logo: '/logos/laconse500x500.webp',    imgClass: 'h-20 sm:h-28 max-w-[220px] sm:max-w-[320px]' },
  { name: 'Restaurante San José',      category: 'Gastronomía', logo: '/logos/sanjose.webp',           imgClass: 'h-28 sm:h-40 max-w-[260px] sm:max-w-[380px]' },
  { name: 'Material Eléctrico Laguna', category: 'Comercio',    logo: '/logos/materialelectrico.webp', imgClass: 'h-20 sm:h-28 max-w-[220px] sm:max-w-[320px]' },
];

export function Clients() {
  const scrollToContact = () => {
    document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="clientes" className="py-24 lg:py-32 bg-[#080A0C] border-y border-frost">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          className="mb-16"
        >
          <p className="eyebrow-label text-[#4A5568] text-xs font-medium tracking-[0.15em] uppercase mb-4 max-w-[220px]">
            Clientes
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
            Negocios que ya<br />están en línea
          </h2>
          <p className="text-[#6B7280] mt-4 text-base">
            Empresas locales de la Comarca Lagunera que empezaron sin pagar nada.
          </p>
        </motion.div>

        <div className="border-t border-frost">
          {clients.map((client, index) => (
            <motion.div
              key={client.name}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08, ease: [0.23, 1, 0.32, 1] }}
              className="flex items-center justify-between py-7 border-b border-frost group cursor-default"
            >
              <div className="flex items-center">
                <img
                  src={client.logo}
                  className={`w-auto object-contain filter brightness-0 invert opacity-50 group-hover:opacity-100 transition-opacity duration-300 ${client.imgClass}`}
                  alt={client.name}
                />
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span className="text-[#374151] text-xs">En línea</span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4, ease: [0.23, 1, 0.32, 1] }}
          className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 p-6 glass-card rounded-2xl"
        >
          <div>
            <p className="text-white font-semibold text-lg">¿Tu negocio podría ser el siguiente?</p>
            <p className="text-[#6B7280] text-sm mt-1">Sin anticipos, sin contratos.</p>
          </div>
          <button
            onClick={scrollToContact}
            className="btn-press flex-shrink-0 px-6 py-3 bg-[#00D4FF] text-[#060608] font-semibold text-sm rounded-full hover:shadow-[0_0_24px_rgba(0,212,255,0.3)] transition-all"
          >
            Hablemos
          </button>
        </motion.div>
      </div>
    </section>
  );
}
