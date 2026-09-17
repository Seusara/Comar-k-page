import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { WHATSAPP_URL } from '../lib/contact';

const plans = [
  {
    name: 'Inicio (prototipo)',
    description: 'Diseño de un prototipo de cómo quieres tu app o página.',
    features: ['Prototipo funcional a tu medida', 'Diseño personalizado', 'Cotización según el alcance del proyecto'],
    finePrint: 'El precio final depende del alcance: te damos una cotización personalizada tras conocer tu proyecto.',
    cta: 'Solicita tu cotización',
    popular: false,
  },
  {
    name: 'Mantenimiento mensual',
    description: 'Opcional, para quien prefiere delegar.',
    features: ['Respaldos periódicos', 'Corrección de fallos', 'Soporte continuo'],
    finePrint: 'Es opcional. Si no lo contratas, tu app sigue siendo tuya — simplemente no incluye respaldos, corrección de fallos ni soporte continuo de nuestra parte.',
    cta: 'Solicita tu cotización',
    popular: true,
  },
  {
    name: 'Cambios / actualizaciones',
    description: 'Se cotizan aparte según la complejidad del cambio solicitado.',
    features: ['Nuevas secciones o páginas', 'Integraciones externas', 'Ajustes a medida'],
    cta: 'Solicita tu cotización',
    popular: false,
  },
];

export function Pricing() {
  return (
    <section id="planes" className="py-28 lg:py-36" style={{ background: 'var(--color-midnight-canvas)' }}>
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          className="text-center mb-20"
        >
          <p className="eyebrow eyebrow-lined mx-auto max-w-[180px] mb-5">Planes</p>
          <h2 className="text-4xl sm:text-5xl font-medium tracking-tight" style={{ color: 'var(--color-ice-highlight)', fontFamily: "'Space Grotesk', sans-serif" }}>
            Sin letra chiquita
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-5">
          {plans.map((plan, index) => {
            const cardContent = (
              <>
                <div className="mb-6">
                  <p className="text-sm font-medium mb-1" style={{ color: 'var(--color-frost-glow)' }}>{plan.name}</p>
                  <p className="text-sm" style={{ color: 'var(--color-fog-veil)' }}>{plan.description}</p>
                </div>

                <div className="space-y-3 mb-5">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-3">
                      <Check className="w-4 h-4 mt-0.5 flex-shrink-0" strokeWidth={2.5} style={{ color: plan.popular ? 'var(--color-brand)' : 'var(--color-gridline-blue)' }} />
                      <span className="text-sm" style={{ color: 'var(--color-moon-mist)' }}>{feature}</span>
                    </div>
                  ))}
                </div>

                {plan.finePrint && (
                  <p className="text-xs leading-relaxed mb-5" style={{ color: 'var(--color-gridline-blue)' }}>{plan.finePrint}</p>
                )}

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn-press w-full py-3 rounded-full font-medium text-sm transition-all duration-200 flex items-center justify-center ${
                    plan.popular ? 'glow-cyan' : ''
                  }`}
                  style={plan.popular
                    ? { background: 'var(--color-brand)', color: 'var(--color-midnight-canvas)' }
                    : { background: 'rgba(186, 214, 247, 0.06)', color: 'var(--color-frost-glow)', boxShadow: 'rgba(186, 215, 247, 0.12) 0px 0px 0px 1px inset' }
                  }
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
                    <div className="glass-card-highlight rounded-2xl p-7">
                      {cardContent}
                    </div>
                    <div className="absolute -top-3 left-6 z-10">
                      <span className="px-3 py-1 text-xs font-medium rounded-full" style={{
                        background: 'rgba(0, 212, 255, 0.1)',
                        color: 'var(--color-brand)',
                        boxShadow: 'rgba(0, 212, 255, 0.2) 0px 0px 0px 1px inset, 0 0 12px rgba(0, 212, 255, 0.08)',
                      }}>
                        Más elegido
                      </span>
                    </div>
                  </>
                ) : (
                  <div className="glass-card rounded-2xl p-7">{cardContent}</div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
