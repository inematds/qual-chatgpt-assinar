# ¿Qué plan de ChatGPT contratar?

[![¿Qué plan de ChatGPT contratar?](guia/assets/banner-es.jpg)](https://inematds.github.io/qual-chatgpt-assinar/guia/es/)

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

## Qué es

Quieres saber si vale la pena seguir pagando por ChatGPT. Plano pelo Uso es una calculadora para quienes tienen una cuenta personal. Compara cuánto usas el texto, las imágenes, la voz, las tareas proactivas y los archivos en 30 días. El resultado te muestra el plan más económico según los límites publicados o te indica dónde consultar un límite de uso. Basta con abrirla en el navegador.

- [Guía de uso](https://inematds.github.io/qual-chatgpt-assinar/guia/es/)
- [Abre la calculadora (en portugués)](https://inematds.github.io/qual-chatgpt-assinar/kit/)
- [Construir desde cero](PLAYBOOK.es.md)
- 🎬 Video. Consulta la sección Videos de la guía.
- 🎬 Video: [Tu uso decide tu plan de ChatGPT](https://www.youtube.com/watch?v=pXykchkKZpA) (explicativo, 2 min 42 s, en portugués)
- 🎬 Video: [¿Tus estudios necesitan un plan de pago de ChatGPT?](https://www.youtube.com/watch?v=Ne3IJXKWtiI) (Short, 48 s, en portugués)

## Pídele a tu IA

> Lee este kit y ayúdame a estimar mi uso de texto común, imágenes, voz, Dots y archivos en 30 días. Indica por separado el máximo uso de voz y el máximo de archivos en un período de 24 horas. Dime qué valores ingresar en la calculadora y qué límites consultar en mi cuenta. Pídeme solo las cantidades de uso.

## Cuánto cuesta

La guía y la calculadora son gratuitas, sin cobro por uso. Solo pagas si decides suscribirte: al 23/12/2026, en EE. UU., los planes iban de US$ 0 (Free) a US$ 500 al mes. Consulta el precio de tu región en el sitio oficial.

- **🧠 IA:** Opcional: pegas la solicitud lista en tu IA y ella te ayuda a estimar tu uso de 30 días. La conversación cuenta para el límite de tu plan.
- **⚙️ Programa, sin IA:** La calculadora funciona en tu navegador. Compara planes y precios sin usar IA y sin enviar lo que escribes.

## Qué incluye el kit

Este kit te ayuda a decidir si vale la pena pagar por ChatGPT según tu uso.

- **Calculadora en el navegador.** Evalúa las cinco actividades y compara los planes para encontrar el más económico.
- **Tabla de datos oficiales con fecha de consulta.** Reúne precios, límites publicados y fuentes que puedes consultar.
- **Alternativas gratuitas.** La calculadora sugiere Gemini Free y Claude Free para probar la misma tarea.
- **Playbook y pruebas.** Permiten reproducir el cálculo y actualizar la tabla.

## Datos oficiales

Consulta del **23/12/2026**. Precios mensuales de referencia en EE. UU., en dólares. El precio que se muestra en tu región puede variar.

| Plan | USD/mes |
| --- | ---: |
| Free | 0 |
| Go | 8 |
| Plus | 20 |
| Pro 100 | 100 |
| Pro 200 | 200 |
| Pro 500 | 500 |

- Precios y funciones, incluido el nivel para cuentas personales que ofrece Dots. [Tabla de planes](https://chatgpt.com/pricing/) · [Niveles de Pro](https://help.openai.com/en/articles/9793128-about-chatgpt-pro-tiers) · [Dots](https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/)
- OpenAI publica límites de 3 archivos por día en Free y de 180 minutos de voz en 24 horas en Go para el audio en la web y en dispositivos móviles. La cantidad de archivos que puedes subir puede reducirse en momentos de alta demanda. [Archivos](https://help.openai.com/en/articles/8555545-uploading-files-audio-and-videos-to-chatgpt) · [Voz](https://help.openai.com/en/articles/20001274-chatgpt-voice) Los planes pagos tienen un tope general de hasta 80 archivos cada 3 horas. Por debajo de ese tope, el volumen sigue sujeto al límite de tu cuenta.
- OpenAI aplica límites de uso compartidos en las cuentas Plus que cumplen los requisitos y en Pro. El porcentaje de uso no corresponde a una cantidad fija de imágenes, mensajes avanzados, tareas o minutos. [Límites de uso compartidos](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits)
- Opciones gratuitas para escribir, hacer preguntas y resumir. Usa la misma tarea para compararlas. [Gemini](https://gemini.google/subscriptions/) · [Claude](https://claude.com/pricing)
- Cobros en Brasil y otros mercados. [Facturación en varias monedas](https://help.openai.com/es-419/articles/10421635-multi-currency-billing)

## Instalación técnica

Abre [la calculadora en línea](https://inematds.github.io/qual-chatgpt-assinar/kit/) o descarga el repositorio y abre `kit/index.html` como archivo local. La página hace los cálculos en el navegador sin enviar ni guardar las cantidades ingresadas. La interfaz de la calculadora está en portugués.

- `kit/planos.json` es la fuente editable de datos oficiales. `kit/atualizar-dados.py` actualiza la copia que lee el navegador.
- `kit/calcular.js` valida los datos ingresados y compara funciones, picos de uso y precios. `kit/interface.js` muestra el resultado.
- `tests/calcular.test.js` cubre los casos de uso nulo, texto común, límite desconocido, plan sin la función, límites diarios y valores inválidos.

En Linux, el 23/12/2026, se ejecutaron 12 pruebas automatizadas y todas pasaron. La evaluación se basa en la documentación, sin probar ni contratar los planes.

## El proceso, de principio a fin

1. 🧠 Para usar la versión local, ejecuta `git clone https://github.com/inematds/qual-chatgpt-assinar.git` y `cd qual-chatgpt-assinar`.
2. 🧠 Abre `kit/index.html` en el navegador. Compara tu volumen de uso en 30 días. Consulta los límites variables y el precio local en tu cuenta.
3. ⚙️ Para mantener la tabla al día, revisa las páginas oficiales, edita `kit/planos.json` y ejecuta `python3 kit/atualizar-dados.py`.
4. ⚙️ Ejecuta `node --test tests/calcular.test.js` con Node.js 18 o posterior. Si cambió un límite oficial, revisa los casos de prueba relacionados y actualiza los resultados esperados.
5. 🧠 Usa el [playbook](PLAYBOOK.es.md) para reconstruir el kit. La hoja de ruta está en la [guía](https://inematds.github.io/qual-chatgpt-assinar/guia/es/#passos) y el kit funcional está en este repositorio.
