import { motion } from 'motion/react';

const stats = [
  { value: '15+', label: 'Sitios entregados' },
  { value: '$0', label: 'Anticipo requerido' },
  { value: '7–15', label: 'Días de entrega' },
  { value: '100%', label: 'Responsivos' },
];

export function Stats() {
  return (
    <section className="py-16 bg-[#060608] border-y border-frost">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: [0.23, 1, 0.32, 1] }}
              className="text-center px-6 py-4 lg:py-0 lg:border-r lg:last:border-0 border-frost even:border-l lg:even:border-l-0"
            >
              <p className="text-4xl lg:text-5xl font-bold text-gradient-cyan tracking-tight mb-1" style={{ fontFamily: "'Syne', sans-serif" }}>
                {stat.value}
              </p>
              <p className="text-[#4A5568] text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
