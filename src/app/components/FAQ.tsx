import { motion } from 'motion/react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';

const faqs = [
  {
    question: '¿Qué pasa si dejo de pagar el mantenimiento?',
    answer: 'Tu app sigue siendo tuya y sigue funcionando. Simplemente dejas de recibir respaldos, corrección de fallos y soporte continuo de nuestra parte.',
  },
  {
    question: '¿Qué incluye exactamente el soporte?',
    answer: 'Respaldos periódicos, corrección de fallos y atención cuando algo no funcione. Los cambios o funciones nuevas se cotizan aparte.',
  },
  {
    question: '¿Puedo cancelar cuando quiera?',
    answer: 'Sí, el mantenimiento es opcional y puedes cancelarlo cuando quieras.',
  },
  {
    question: '¿Cuánto tarda un prototipo?',
    answer: 'Depende de la complejidad, normalmente entre 3 y 7 días.',
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-24 lg:py-32 bg-[#080A0C] border-y border-frost">
      <div className="max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          className="text-center mb-16"
        >
          <p className="eyebrow-label text-[#4A5568] text-xs font-medium tracking-[0.15em] uppercase mb-4 mx-auto max-w-[200px]">
            FAQ
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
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
                className="glass-card rounded-xl px-6 last:border-b-0"
              >
                <AccordionTrigger className="text-white text-left hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-[#6B7280] leading-relaxed">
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
