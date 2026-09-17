import { useState } from 'react';
import { motion } from 'motion/react';
import { Send, MapPin, Instagram, Facebook } from 'lucide-react';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { toast } from 'sonner';
import { WHATSAPP_NUMBER, FACEBOOK_URL, WHATSAPP_URL } from '../lib/contact';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    business: '',
    whatsapp: '',
    need: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hola! 👋\n\nNombre: ${formData.name}\nNegocio: ${formData.business}\nWhatsApp: ${formData.whatsapp}\nNecesito: ${formData.need}\n\nMensaje:\n${formData.message}`;
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    toast.success('Redirigiendo a WhatsApp...');
  };

  const contactLinks = [
    {
      href: WHATSAPP_URL,
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
      ),
      label: 'WhatsApp',
      sub: 'Respuesta rápida',
    },
    {
      href: 'https://instagram.com/comark_tech',
      icon: <Instagram className="w-4 h-4" strokeWidth={1.5} />,
      label: 'Instagram',
      sub: '@comark_tech',
    },
    {
      href: FACEBOOK_URL,
      icon: <Facebook className="w-4 h-4" strokeWidth={1.5} />,
      label: 'Facebook',
      sub: 'Comar-K Tecnología',
    },
  ];

  return (
    <section id="contacto" className="py-24 lg:py-32 bg-[#060608] spotlight-halo">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          className="mb-16"
        >
          <p className="eyebrow-label text-[#4A5568] text-xs font-medium tracking-[0.15em] uppercase mb-4 max-w-[220px]">
            Contacto
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
            Platicamos<br />sin compromiso
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">

          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <Label htmlFor="name" className="text-[#6B7280] text-xs font-medium uppercase tracking-wide mb-2 block">
                  Nombre
                </Label>
                <Input
                  id="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-transparent text-white rounded-xl h-11 text-sm focus:ring-1 focus:ring-[#00D4FF]/30"
                  style={{ border: '1px solid rgba(0, 212, 255, 0.08)', background: 'rgba(0, 212, 255, 0.02)' }}
                  placeholder="Tu nombre"
                />
              </div>

              <div>
                <Label htmlFor="business" className="text-[#6B7280] text-xs font-medium uppercase tracking-wide mb-2 block">
                  Negocio
                </Label>
                <Input
                  id="business"
                  type="text"
                  required
                  value={formData.business}
                  onChange={(e) => setFormData({ ...formData, business: e.target.value })}
                  className="bg-transparent text-white rounded-xl h-11 text-sm focus:ring-1 focus:ring-[#00D4FF]/30"
                  style={{ border: '1px solid rgba(0, 212, 255, 0.08)', background: 'rgba(0, 212, 255, 0.02)' }}
                  placeholder="Nombre de tu negocio"
                />
              </div>

              <div>
                <Label htmlFor="whatsapp" className="text-[#6B7280] text-xs font-medium uppercase tracking-wide mb-2 block">
                  WhatsApp
                </Label>
                <Input
                  id="whatsapp"
                  type="tel"
                  required
                  value={formData.whatsapp}
                  onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                  className="bg-transparent text-white rounded-xl h-11 text-sm focus:ring-1 focus:ring-[#00D4FF]/30"
                  style={{ border: '1px solid rgba(0, 212, 255, 0.08)', background: 'rgba(0, 212, 255, 0.02)' }}
                  placeholder="10 dígitos"
                />
              </div>

              <div>
                <Label htmlFor="need" className="text-[#6B7280] text-xs font-medium uppercase tracking-wide mb-2 block">
                  ¿Qué necesitas?
                </Label>
                <Select
                  value={formData.need}
                  onValueChange={(value) => setFormData({ ...formData, need: value })}
                  required
                >
                  <SelectTrigger
                    className="bg-transparent text-white rounded-xl h-11 text-sm"
                    style={{ border: '1px solid rgba(0, 212, 255, 0.08)', background: 'rgba(0, 212, 255, 0.02)' }}
                  >
                    <SelectValue placeholder="Selecciona una opción" />
                  </SelectTrigger>
                  <SelectContent className="bg-[#0C0E12] border-frost">
                    <SelectItem value="web">Página web</SelectItem>
                    <SelectItem value="app">App móvil</SelectItem>
                    <SelectItem value="sistema">Sistema a medida</SelectItem>
                    <SelectItem value="otro">Otro</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="message" className="text-[#6B7280] text-xs font-medium uppercase tracking-wide mb-2 block">
                  Tu idea
                </Label>
                <Textarea
                  id="message"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="bg-transparent text-white rounded-xl min-h-[110px] resize-none text-sm focus:ring-1 focus:ring-[#00D4FF]/30"
                  style={{ border: '1px solid rgba(0, 212, 255, 0.08)', background: 'rgba(0, 212, 255, 0.02)' }}
                  placeholder="Cuéntanos brevemente..."
                />
              </div>

              <button
                type="submit"
                className="btn-press w-full py-3.5 bg-[#00D4FF] rounded-xl text-[#060608] font-semibold text-sm hover:shadow-[0_0_24px_rgba(0,212,255,0.3)] transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                Enviar por WhatsApp
              </button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
            className="space-y-4"
          >
            {contactLinks.map(({ href, icon, label, sub }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 glass-card rounded-xl group"
              >
                <div className="w-9 h-9 rounded-lg flex items-center justify-center text-[#4A5568] group-hover:text-[#00D4FF] transition-all"
                  style={{
                    background: 'rgba(0, 212, 255, 0.04)',
                    boxShadow: 'inset 0 0 0 1px rgba(0, 212, 255, 0.08)',
                  }}
                >
                  {icon}
                </div>
                <div>
                  <p className="text-white text-sm font-medium">{label}</p>
                  <p className="text-[#4A5568] text-xs mt-0.5">{sub}</p>
                </div>
              </a>
            ))}

            <div className="flex items-center gap-4 p-4 glass-card rounded-xl">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center text-[#374151]"
                style={{
                  background: 'rgba(0, 212, 255, 0.04)',
                  boxShadow: 'inset 0 0 0 1px rgba(0, 212, 255, 0.08)',
                }}
              >
                <MapPin className="w-4 h-4" strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-white text-sm font-medium">Ubicación</p>
                <p className="text-[#4A5568] text-xs mt-0.5">Comarca Lagunera</p>
              </div>
            </div>

            <p className="text-[#374151] text-xs leading-relaxed pt-2">
              Respondemos el mismo día. No importa el tamaño de tu negocio.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
