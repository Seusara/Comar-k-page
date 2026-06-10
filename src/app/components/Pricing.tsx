import { motion } from 'motion/react';
import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Página gratis',
    price: '$0',
    description: 'Para arrancar sin riesgo.',
    features: [
      'Diseño personalizado',
      'Hosting básico incluido',
      'Entrega en 7–15 días',
      'Dominio opcional (+$400/año)',
    ],
    cta: 'Empezar gratis',
    popular: false,
  },
  {
    name: 'Con soporte',
    price: '$200',
    period: '/mes',
    description: 'Para quien prefiere delegar.',
    features: [
      'Actualizaciones incluidas',
      'Soporte por WhatsApp',
      'Respaldo mensual',
      'Cambios menores sin costo',
    ],
    cta: 'Agregar soporte',
    popular: true,
  },
  {
    name: 'Proyecto especial',
    price: 'Cotización',
    description: 'Para requerimientos específicos.',
    features: [
      'Nuevas secciones o páginas',
      'Integraciones externas',
      'Funciones a medida',
      'Soporte dedicado',
    ],
    cta: 'Cotizar',
    popular: false,
  },
];

export function Pricing() {
  const scrollToContact = () => {
    document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="precios" className="py-24 lg:py-32 bg-[#0A0A0A]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#444] text-sm font-medium uppercase tracking-widest mb-3">Precios</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
            Sin letra chiquita
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-5">
          {plans.map((plan, index) => {
            const cardContent = (
              <>
                <div className="mb-6">
                  <p className="text-[#555] text-sm mb-1">{plan.name}</p>
                  <div className="flex items-baseline gap-1 mb-1">
                    <span className="text-4xl font-bold text-white tracking-tight">{plan.price}</span>
                    {plan.period && <span className="text-[#444] text-base">{plan.period}</span>}
                  </div>
                  <p className="text-[#444] text-sm">{plan.description}</p>
                </div>

                <div className="space-y-3 mb-7">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-3">
                      <Check
                        className={`w-4 h-4 mt-0.5 flex-shrink-0 ${plan.popular ? 'text-[#00D4FF]' : 'text-[#333]'}`}
                        strokeWidth={2.5}
                      />
                      <span className="text-[#666] text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={scrollToContact}
                  className={`w-full py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                    plan.popular
                      ? 'bg-[#00D4FF] text-[#0A0A0A] hover:bg-[#00BFEF]'
                      : 'bg-[#141414] text-[#777] border border-[#1E1E1E] hover:text-white hover:border-[#333]'
                  }`}
                >
                  {plan.cta}
                </button>
              </>
            );

            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={!plan.popular ? { y: -4, transition: { duration: 0.2 } } : { scale: 1.01, transition: { duration: 0.2 } }}
                className="relative"
              >
                {plan.popular ? (
                  <>
                    <div className="relative p-[1.5px] rounded-2xl overflow-hidden">
                      <motion.div
                        className="absolute inset-0"
                        style={{
                          background: 'conic-gradient(from 0deg at 50% 50%, #00D4FF 0deg, transparent 100deg, #00D4FF 200deg, transparent 300deg, #00D4FF 360deg)',
                        }}
                        animate={{ rotate: 360 }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                      />
                      <div className="relative bg-[#0D1A1F] rounded-[14.5px] p-7">
                        {cardContent}
                      </div>
                    </div>
                    <div className="absolute -top-3 left-6 z-10">
                      <span className="px-3 py-1 bg-[#00D4FF] text-[#0A0A0A] text-xs font-semibold rounded-full">
                        Más elegido
                      </span>
                    </div>
                  </>
                ) : (
                  <div className="relative rounded-2xl p-7 border border-[#161616] bg-[#0D0D0D] hover:border-[#222] transition-colors duration-200">
                    {cardContent}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
