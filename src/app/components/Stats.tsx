import { motion } from 'motion/react';

const stats = [
  { value: '15+', label: 'Sitios entregados' },
  { value: 'Desde $200', label: 'Prototipo inicial' },
  { value: '7–15', label: 'Días de entrega' },
  { value: '100%', label: 'Responsivos' },
];

export function Stats() {
  return (
    <section className="py-14 bg-[#0D0D0D] border-y border-[#141414]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="text-center px-6 py-4 lg:py-0 lg:border-r lg:border-[#161616] last:border-0 even:border-l lg:even:border-l-0 border-[#161616]"
            >
              <p className="text-4xl lg:text-5xl font-bold text-white tracking-tight mb-1" style={{ fontFamily: "'Syne', sans-serif" }}>
                {stat.value}
              </p>
              <p className="text-[#444] text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
