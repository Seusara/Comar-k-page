import { Instagram, Facebook } from 'lucide-react';
import { WHATSAPP_NUMBER, FACEBOOK_URL } from '../lib/contact';

export function Footer() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#060608] border-t border-frost py-12">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">

          <div className="lg:col-span-2">
            <div className="mb-4">
              <img src="/logos/comark.webp" className="h-24 w-auto" style={{ filter: 'brightness(0) invert(1)' }} alt="Comar-K" />
            </div>
            <p className="text-[#4A5568] text-sm max-w-xs leading-relaxed">
              Páginas web para negocios locales. Sin anticipos, sin contratos.
            </p>
          </div>

          <div>
            <p className="text-[#374151] text-xs font-medium uppercase tracking-widest mb-4">Secciones</p>
            <div className="space-y-2.5">
              {['servicios', 'clientes', 'planes', 'contacto'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block text-[#4A5568] hover:text-white transition-colors text-sm capitalize"
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[#374151] text-xs font-medium uppercase tracking-widest mb-4">Redes</p>
            <div className="flex gap-2">
              {[
                { href: `https://wa.me/${WHATSAPP_NUMBER}`, icon: (
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                )},
                { href: 'https://instagram.com/comark_tech', icon: <Instagram className="w-4 h-4" strokeWidth={1.5} /> },
                { href: FACEBOOK_URL, icon: <Facebook className="w-4 h-4" strokeWidth={1.5} /> },
              ].map(({ href, icon }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-[#4A5568] hover:text-[#00D4FF] transition-all duration-200"
                  style={{
                    background: 'rgba(0, 212, 255, 0.03)',
                    boxShadow: 'inset 0 0 0 1px rgba(0, 212, 255, 0.06)',
                  }}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-frost flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-[#374151] text-xs">Comarca Lagunera · México</p>
          <div className="flex items-center gap-4">
            <button
              onClick={() => document.getElementById('privacidad')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-[#374151] text-xs hover:text-white transition-colors"
            >
              Aviso de privacidad
            </button>
            <p className="text-[#374151] text-xs">© 2026 Comar-K Tecnología</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
