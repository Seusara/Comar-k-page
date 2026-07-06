import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { WHATSAPP_URL } from '../lib/contact';

const plans = [
  {
    name: 'Inicio (prototipo)',
    price: 'Desde $200',
    description: 'Diseño de un prototipo de cómo quieres tu app o página.',
    features: [
      'Prototipo funcional a tu medida',
      'Diseño personalizado',
      'Cotización según el alcance del proyecto',
    ],
    finePrint: 'El precio final depende del alcance: te damos una cotización personalizada tras conocer tu proyecto.',
    cta: 'Solicita tu cotización',
    popular: false,
  },
  {
    name: 'Mantenimiento mensual',
    price: '$200',
    period: '/mes',
    description: 'Opcional, para quien prefiere delegar.',
    features: [
      'Respaldos periódicos',
      'Corrección de fallos',
      'Soporte continuo',
    ],
    finePrint: 'Es opcional. Si no lo contratas, tu app sigue siendo tuya — simplemente no incluye respaldos, corrección de fallos ni soporte continuo de nuestra parte.',
    cta: 'Solicita tu cotización',
    popular: true,
  },
  {
    name: 'Cambios / actualizaciones',
    price: 'Cotización',
    description: 'Se cotizan aparte según la complejidad del cambio solicitado.',
    features: [
      'Nuevas secciones o páginas',
      'Integraciones externas',
      'Ajustes a medida',
    ],
    cta: 'Solicita tu cotización',
    popular: false,
  },
];

export function Pricing() {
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

                <div className="space-y-3 mb-5">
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

                {plan.finePrint && (
                  <p className="text-[#3A3A3A] text-xs leading-relaxed mb-5">{plan.finePrint}</p>
                )}

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-3 rounded-xl font-semibold text-sm transition-all duration-200 flex items-center justify-center ${
                    plan.popular
                      ? 'bg-[#00D4FF] text-[#0A0A0A] hover:bg-[#00BFEF]'
                      : 'bg-[#141414] text-[#777] border border-[#1E1E1E] hover:text-white hover:border-[#333]'
                  }`}
                >
                  {plan.cta}
                </a>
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
