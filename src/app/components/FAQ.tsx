import { motion } from 'motion/react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';

const faqs = [
  { question: '¿Qué pasa si dejo de pagar el mantenimiento?', answer: 'Tu app sigue siendo tuya y sigue funcionando. Simplemente dejas de recibir respaldos, corrección de fallos y soporte continuo de nuestra parte.' },
  { question: '¿Qué incluye exactamente el soporte?', answer: 'Respaldos periódicos, corrección de fallos y atención cuando algo no funcione. Los cambios o funciones nuevas se cotizan aparte.' },
  { question: '¿Puedo cancelar cuando quiera?', answer: 'Sí, el mantenimiento es opcional y puedes cancelarlo cuando quieras.' },
  { question: '¿Cuánto tarda un prototipo?', answer: 'Depende de la complejidad, normalmente entre 3 y 7 días.' },
];

export function FAQ() {
  return (
    <section id="faq" className="py-28 lg:py-36" style={{ background: 'var(--color-midnight-canvas)' }}>
      <div className="max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          className="text-center mb-16"
        >
          <p className="eyebrow eyebrow-lined mx-auto max-w-[160px] mb-5">FAQ</p>
          <h2 className="text-4xl sm:text-5xl font-medium tracking-tight" style={{ color: 'var(--color-ice-highlight)', fontFamily: "'Space Grotesk', sans-serif" }}>
            Preguntas frecuentes
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`item-${index}`}
                className="glass-card rounded-xl px-6"
              >
                <AccordionTrigger className="text-left hover:no-underline" style={{ color: 'var(--color-frost-glow)' }}>
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="leading-relaxed" style={{ color: 'var(--color-moon-mist)' }}>
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
