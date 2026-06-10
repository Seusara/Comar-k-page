import { motion } from 'motion/react';

const clients = [
  { name: 'Ferretería Solap',          category: 'Comercio',    initial: 'FS', color: '#E8A020', logo: '/src/assets/logos/solap.png',            imgClass: 'h-28 sm:h-40 max-w-[260px] sm:max-w-[380px]' },
  { name: 'Ferretería La Conse',       category: 'Comercio',    initial: 'LC', color: '#00D4FF', logo: undefined,                                imgClass: '' },
  { name: 'Restaurante San José',      category: 'Gastronomía', initial: 'SJ', color: '#E25C5C', logo: '/src/assets/logos/sanjose.png',           imgClass: 'h-28 sm:h-40 max-w-[260px] sm:max-w-[380px]' },
  { name: 'Material Eléctrico Laguna', category: 'Comercio',    initial: 'ME', color: '#22C55E', logo: '/src/assets/logos/materialelectrico.png', imgClass: 'h-20 sm:h-28 max-w-[220px] sm:max-w-[320px]' },
];

export function Clients() {
  const scrollToContact = () => {
    document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="clientes" className="py-24 lg:py-32 bg-[#0D0D0D] border-y border-[#141414]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-[#444] text-sm font-medium uppercase tracking-widest mb-3">Clientes</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
            Negocios que ya<br />están en línea
          </h2>
          <p className="text-[#555] mt-4 text-base">
            Empresas locales de la Comarca Lagunera que empezaron sin pagar nada.
          </p>
        </motion.div>

        {/* Client list — más como un portafolio, menos como cards genéricas */}
        <div className="border-t border-[#141414]">
          {clients.map((client, index) => (
            <motion.div
              key={client.name}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="flex items-center justify-between py-7 border-b border-[#141414] group cursor-default"
              whileHover={{ x: 4, transition: { duration: 0.2 } }}
            >
              <div className="flex items-center">
                {client.logo ? (
                  <img
                    src={client.logo}
                    className={`w-auto object-contain filter brightness-0 invert opacity-60 group-hover:opacity-100 transition-opacity ${client.imgClass}`}
                    alt={client.name}
                  />
                ) : (
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center text-xs font-bold text-[#0A0A0A]"
                      style={{ backgroundColor: client.color }}
                    >
                      {client.initial}
                    </div>
                    <span className="text-[#555] font-medium text-sm">{client.name}</span>
                  </div>
                )}
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
                <span className="text-[#333] text-xs">En línea</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 p-6 bg-[#0A0A0A] border border-[#161616] rounded-2xl"
        >
          <div>
            <p className="text-white font-semibold text-lg">¿Tu negocio podría ser el siguiente?</p>
            <p className="text-[#555] text-sm mt-1">Sin costo, sin contratos.</p>
          </div>
          <button
            onClick={scrollToContact}
            className="flex-shrink-0 px-6 py-3 bg-[#00D4FF] text-[#0A0A0A] font-semibold text-sm rounded-full hover:bg-[#00BFEF] transition-colors"
          >
            Hablemos
          </button>
        </motion.div>
      </div>
    </section>
  );
}
