import { useState } from 'react';
import { motion } from 'motion/react';
import { Send, MapPin, Instagram, Facebook } from 'lucide-react';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner';
import { WHATSAPP_NUMBER, FACEBOOK_URL, WHATSAPP_URL } from '../lib/contact';

export function Contact() {
  const [formData, setFormData] = useState({ name: '', business: '', whatsapp: '', need: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hola! 👋\n\nNombre: ${formData.name}\nNegocio: ${formData.business}\nWhatsApp: ${formData.whatsapp}\nNecesito: ${formData.need}\n\nMensaje:\n${formData.message}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
    toast.success('Redirigiendo a WhatsApp...');
  };

  const inputStyle = {
    background: 'rgba(199, 211, 234, 0.04)',
    border: '1px solid rgba(186, 215, 247, 0.08)',
    color: 'var(--color-pure-white)',
  };

  const contactLinks = [
    { href: WHATSAPP_URL, icon: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>, label: 'WhatsApp', sub: 'Respuesta rápida' },
    { href: 'https://instagram.com/comark_tech', icon: <Instagram className="w-4 h-4" strokeWidth={1.5} />, label: 'Instagram', sub: '@comark_tech' },
    { href: FACEBOOK_URL, icon: <Facebook className="w-4 h-4" strokeWidth={1.5} />, label: 'Facebook', sub: 'Comar-K Tecnología' },
  ];

  return (
    <section id="contacto" className="py-28 lg:py-36 relative spotlight" style={{ background: 'var(--color-midnight-canvas)' }}>
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-16">
          <p className="eyebrow eyebrow-lined max-w-[220px] mb-5">Contacto</p>
          <h2 className="text-4xl sm:text-5xl font-medium tracking-tight" style={{ color: 'var(--color-ice-highlight)', fontFamily: "'Space Grotesk', sans-serif" }}>
            Platicamos<br />sin compromiso
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <form onSubmit={handleSubmit} className="space-y-5">
              {[
                { id: 'name', label: 'Nombre', type: 'text', placeholder: 'Tu nombre', key: 'name' as const },
                { id: 'business', label: 'Negocio', type: 'text', placeholder: 'Nombre de tu negocio', key: 'business' as const },
                { id: 'whatsapp', label: 'WhatsApp', type: 'tel', placeholder: '10 dígitos', key: 'whatsapp' as const },
              ].map((field) => (
                <div key={field.id}>
                  <Label htmlFor={field.id} className="text-xs font-medium uppercase tracking-wide mb-2 block" style={{ color: 'var(--color-fog-veil)' }}>{field.label}</Label>
                  <Input id={field.id} type={field.type} required value={formData[field.key]} onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })} className="rounded-md h-11 text-sm" style={inputStyle} placeholder={field.placeholder} />
                </div>
              ))}

              <div>
                <Label className="text-xs font-medium uppercase tracking-wide mb-2 block" style={{ color: 'var(--color-fog-veil)' }}>¿Qué necesitas?</Label>
                <Select value={formData.need} onValueChange={(v) => setFormData({ ...formData, need: v })} required>
                  <SelectTrigger className="rounded-md h-11 text-sm" style={inputStyle}><SelectValue placeholder="Selecciona una opción" /></SelectTrigger>
                  <SelectContent style={{ background: '#0c0e18', border: '1px solid rgba(186, 215, 247, 0.08)' }}>
                    <SelectItem value="web">Página web</SelectItem>
                    <SelectItem value="app">App móvil</SelectItem>
                    <SelectItem value="sistema">Sistema a medida</SelectItem>
                    <SelectItem value="otro">Otro</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-xs font-medium uppercase tracking-wide mb-2 block" style={{ color: 'var(--color-fog-veil)' }}>Tu idea</Label>
                <Textarea required value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className="rounded-md min-h-[110px] resize-none text-sm" style={inputStyle} placeholder="Cuéntanos brevemente..." />
              </div>

              <button type="submit" className="btn-press glow-cyan w-full py-3.5 rounded-md font-semibold text-sm transition-all flex items-center justify-center gap-2" style={{ background: 'var(--color-brand)', color: 'var(--color-midnight-canvas)' }}>
                <Send className="w-4 h-4" /> Enviar por WhatsApp
              </button>
            </form>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15 }} className="space-y-4">
            {contactLinks.map(({ href, icon, label, sub }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 glass-card rounded-xl group">
                <div className="w-9 h-9 rounded-full flex items-center justify-center transition-all" style={{ background: 'rgba(186, 214, 247, 0.06)', boxShadow: 'rgba(186, 215, 247, 0.12) 0px 0px 0px 1px inset', color: 'var(--color-fog-veil)' }}>
                  {icon}
                </div>
                <div>
                  <p className="text-sm font-medium" style={{ color: 'var(--color-frost-glow)' }}>{label}</p>
                  <p className="text-xs mt-0.5" style={{ color: 'var(--color-fog-veil)' }}>{sub}</p>
                </div>
              </a>
            ))}

            <div className="flex items-center gap-4 p-4 glass-card rounded-xl">
              <div className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: 'rgba(186, 214, 247, 0.06)', boxShadow: 'rgba(186, 215, 247, 0.12) 0px 0px 0px 1px inset', color: 'var(--color-gridline-blue)' }}>
                <MapPin className="w-4 h-4" strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-sm font-medium" style={{ color: 'var(--color-frost-glow)' }}>Ubicación</p>
                <p className="text-xs mt-0.5" style={{ color: 'var(--color-fog-veil)' }}>Comarca Lagunera</p>
              </div>
            </div>

            <p className="text-xs leading-relaxed pt-2" style={{ color: 'var(--color-gridline-blue)' }}>
              Respondemos el mismo día. No importa el tamaño de tu negocio.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
