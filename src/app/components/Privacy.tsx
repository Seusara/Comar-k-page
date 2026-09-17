import { motion } from 'motion/react';

export function Privacy() {
  return (
    <section id="privacidad" className="py-24 lg:py-32 bg-[#060608]">
      <div className="max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[#444] text-sm font-medium uppercase tracking-widest mb-3">Legal</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-10">
            Aviso de privacidad
          </h2>

          <div className="space-y-6 text-[#888] text-sm leading-relaxed">
            <div>
              <h3 className="text-white text-base font-semibold mb-2">Responsable</h3>
              <p>
                Comar-K Tecnología, con domicilio en la Comarca Lagunera, México, es responsable
                del tratamiento de sus datos personales.
              </p>
            </div>

            <div>
              <h3 className="text-white text-base font-semibold mb-2">Datos que recopilamos</h3>
              <p>
                A través de nuestro formulario de contacto recopilamos: nombre, nombre de su negocio,
                número de WhatsApp y descripción de su proyecto. Estos datos se envían directamente
                a WhatsApp y no se almacenan en nuestros servidores.
              </p>
            </div>

            <div>
              <h3 className="text-white text-base font-semibold mb-2">Finalidad</h3>
              <p>
                Sus datos se utilizan únicamente para atender su solicitud de cotización y dar
                seguimiento comercial. No compartimos su información con terceros.
              </p>
            </div>

            <div>
              <h3 className="text-white text-base font-semibold mb-2">Cookies y analítica</h3>
              <p>
                Utilizamos Google Analytics para entender cómo los visitantes interactúan con
                nuestro sitio. Esta herramienta usa cookies que recopilan información anónima
                (páginas visitadas, tiempo de navegación, dispositivo). Puede rechazar las
                cookies desde el banner que aparece al ingresar al sitio.
              </p>
            </div>

            <div>
              <h3 className="text-white text-base font-semibold mb-2">Derechos ARCO</h3>
              <p>
                Usted tiene derecho a acceder, rectificar, cancelar u oponerse al tratamiento
                de sus datos personales. Para ejercer estos derechos, contáctenos por WhatsApp
                al 871 556 7420.
              </p>
            </div>

            <div>
              <h3 className="text-white text-base font-semibold mb-2">Cambios</h3>
              <p>
                Nos reservamos el derecho de actualizar este aviso de privacidad. La versión
                vigente estará siempre disponible en esta página.
              </p>
            </div>

            <p className="text-[#444] text-xs pt-4">
              Última actualización: septiembre 2026
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
