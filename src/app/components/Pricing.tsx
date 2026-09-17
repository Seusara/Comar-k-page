import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { WHATSAPP_URL } from '../lib/contact';

const plans = [
  {
    name: 'Inicio (prototipo)',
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
    <section id="planes" className="py-24 lg:py-32 bg-[#060608]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          className="text-center mb-16"
        >
          <p className="eyebrow-label text-[#4A5568] text-xs font-medium tracking-[0.15em] uppercase mb-4 mx-auto max-w-[200px]">
            Planes
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
            Sin letra chiquita
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-5">
          {plans.map((plan, index) => {
            const cardContent = (
              <>
                <div className="mb-6">
                  <p className="text-[#9CA3AF] text-sm font-medium mb-1">{plan.name}</p>
                  <p className="text-[#4A5568] text-sm">{plan.description}</p>
                </div>

                <div className="space-y-3 mb-5">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-3">
                      <Check
                        className={`w-4 h-4 mt-0.5 flex-shrink-0 ${plan.popular ? 'text-[#00D4FF]' : 'text-[#374151]'}`}
                        strokeWidth={2.5}
                      />
                      <span className="text-[#6B7280] text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                {plan.finePrint && (
                  <p className="text-[#374151] text-xs leading-relaxed mb-5">{plan.finePrint}</p>
                )}

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn-press w-full py-3 rounded-xl font-semibold text-sm transition-all duration-200 flex items-center justify-center ${
                    plan.popular
                      ? 'bg-[#00D4FF] text-[#060608] hover:shadow-[0_0_24px_rgba(0,212,255,0.3)]'
                      : 'text-[#9CA3AF] hover:text-white'
                  }`}
                  style={!plan.popular ? {
                    background: 'rgba(0, 212, 255, 0.04)',
                    boxShadow: 'inset 0 0 0 1px rgba(0, 212, 255, 0.08)',
                  } : undefined}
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
                transition={{ duration: 0.5, delay: index * 0.1, ease: [0.23, 1, 0.32, 1] }}
                className="relative"
              >
                {plan.popular ? (
                  <>
                    <div className="relative p-[1px] rounded-2xl overflow-hidden">
                      <motion.div
                        className="absolute inset-0"
                        style={{
                          background: 'conic-gradient(from 0deg at 50% 50%, #00D4FF 0deg, transparent 100deg, #00D4FF 200deg, transparent 300deg, #00D4FF 360deg)',
                          opacity: 0.4,
                        }}
                        animate={{ rotate: 360 }}
                        transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                      />
                      <div className="relative rounded-[15px] p-7 glass-card-highlight">
                        {cardContent}
                      </div>
                    </div>
                    <div className="absolute -top-3 left-6 z-10">
                      <span className="px-3 py-1 text-xs font-semibold rounded-full"
                        style={{
                          background: 'rgba(0, 212, 255, 0.12)',
                          color: '#00D4FF',
                          boxShadow: 'inset 0 0 0 1px rgba(0, 212, 255, 0.2), 0 0 12px rgba(0, 212, 255, 0.1)',
                        }}
                      >
                        Más elegido
                      </span>
                    </div>
                  </>
                ) : (
                  <div className="glass-card rounded-2xl p-7">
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
