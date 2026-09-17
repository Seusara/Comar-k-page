import { Instagram, Facebook } from 'lucide-react';
import { WHATSAPP_NUMBER, FACEBOOK_URL } from '../lib/contact';

export function Footer() {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer style={{ background: 'var(--color-midnight-canvas)', borderTop: '1px solid rgba(186, 215, 247, 0.06)' }} className="py-14">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div className="lg:col-span-2">
            <img src="/logos/comark.webp" className="h-20 w-auto mb-4" style={{ filter: 'brightness(0) invert(1)' }} alt="Comar-K" />
            <p className="text-sm max-w-xs leading-relaxed" style={{ color: 'var(--color-fog-veil)' }}>
              Páginas web para negocios locales. Sin anticipos, sin contratos.
            </p>
          </div>

          <div>
            <p className="eyebrow mb-4 text-[11px]">Secciones</p>
            <div className="space-y-2.5">
              {['servicios', 'clientes', 'planes', 'contacto'].map((item) => (
                <button key={item} onClick={() => scrollTo(item)} className="block text-sm capitalize transition-colors" style={{ color: 'var(--color-fog-veil)' }}>
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="eyebrow mb-4 text-[11px]">Redes</p>
            <div className="flex gap-2">
              {[
                { href: `https://wa.me/${WHATSAPP_NUMBER}`, icon: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg> },
                { href: 'https://instagram.com/comark_tech', icon: <Instagram className="w-4 h-4" strokeWidth={1.5} /> },
                { href: FACEBOOK_URL, icon: <Facebook className="w-4 h-4" strokeWidth={1.5} /> },
              ].map(({ href, icon }, i) => (
                <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full flex items-center justify-center transition-all" style={{ background: 'rgba(186, 214, 247, 0.06)', boxShadow: 'rgba(186, 215, 247, 0.08) 0px 0px 0px 1px inset', color: 'var(--color-fog-veil)' }}>
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="section-divider mb-6" />
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs" style={{ color: 'var(--color-gridline-blue)' }}>Comarca Lagunera · México</p>
          <div className="flex items-center gap-4">
            <button onClick={() => scrollTo('privacidad')} className="text-xs transition-colors hover:text-white" style={{ color: 'var(--color-gridline-blue)' }}>Aviso de privacidad</button>
            <p className="text-xs" style={{ color: 'var(--color-gridline-blue)' }}>© 2026 Comar-K Tecnología</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
