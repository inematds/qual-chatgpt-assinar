# Construir Plano pelo Uso

Vas a armar un comparador local de planes personales de ChatGPT. Usa los datos de tu mes, distingue los límites numéricos de los que dependen de la cuenta y ordena las opciones por precio.

```mermaid
flowchart LR
  T["Tabla oficial revisada"] --> J["Datos locales"]
  F["Uso de 30 días"] --> C["Comparar por plan"]
  J --> C
  C --> R["Opción más económica y límites por verificar"]
```

## Requisitos

Un navegador con JavaScript. Usa Git para copiar los archivos, Python 3 para generar la tabla local y Node.js 18 o posterior para ejecutar las pruebas. La configuración es gratuita y no requiere una cuenta de servicio. Se probó en Linux el 23/12/2026.

## Estructura mínima

```text
kit/
  index.html          Formulario y ayuda
  planos.json         Datos oficiales editables
  planos.js           Copia generada que se carga sin servidor
  atualizar-dados.py  Generación de la copia local
  calcular.js        Reglas de comparación por plan
  interface.js       Presentación del cálculo en el navegador
tests/
  calcular.test.js   Casos de prueba automatizados
```

## De la carpeta vacía al cálculo

1. 🧠 En una carpeta vacía, copia los archivos del kit y de la suite de pruebas.

   ```bash
   git clone https://github.com/inematds/qual-chatgpt-assinar.git fonte
   cp -R fonte/kit fonte/tests fonte/guia .
   ```

   Verifica con `ls kit/planos.json tests/calcular.test.js`. Deben aparecer los dos archivos.

2. 🧠 Lee las fuentes en [planos.json](kit/planos.json). Para actualizar los datos, vuelve a consultar las fuentes y luego cambia la fecha. Usa el precio mensual de un solo mercado. Trata como variable cualquier cuota cuya unidad no se haya publicado y conserva el período de los límites medidos en horas.

   Solicitud opcional para la IA:

   > Compara este archivo con las páginas oficiales que se indican en él. Enumera los precios y límites que cambiaron e indica de qué parte de la fuente proviene cada cambio. Deja abiertos los límites cuya cantidad no se haya publicado. Pídeme que revise los cambios antes de modificar los datos.

3. ⚙️ Genera la copia que el navegador carga localmente.

   ```bash
   python3 kit/atualizar-dados.py
   node --check kit/planos.js
   ```

   Los dos comandos deben terminar sin errores. El script [atualizar-dados.py](kit/atualizar-dados.py) actualiza `kit/planos.js`.

4. ⚙️ Verifica las reglas.

   ```bash
   node --test tests/calcular.test.js
   ```

   Al 23/12/2026, se espera que pasen los 12 casos. La lógica de [calcular.js](kit/calcular.js) descarta los planes que carecen de alguna función necesaria o cuyos límites quedan por debajo del uso indicado. El resultado incluye las cuotas que requieren confirmación. [interface.js](kit/interface.js) explica cada decisión.

5. 🧠 Abre `kit/index.html` en el navegador. Con 120 mensajes comunes y el resto de los campos en cero, debería aparecer Free. Con 12 archivos en el mes y un pico de 4 en 24 horas, el resultado debería indicar que el uso supera el límite de Free y mostrar Go como el primer plan por verificar. Usa “Limpar” (Borrar) para volver a empezar.

## Mantenimiento

Revisa manualmente la tabla cuando OpenAI cambie los planes. Compara las dos tablas en el historial de Git y ejecuta la suite de pruebas. La interfaz ignora los campos que dejas en cero. Si usas varios archivos en un mismo día, abre el campo de picos e ingresa la mayor cantidad de archivos que usaste en un período de 24 horas.

Para crear una versión para otro mercado, confirma los precios locales e identifica las funciones disponibles en ese mercado antes de ordenar los planes por precio. Conserva la fuente y la fecha de la nueva tabla.