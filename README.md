# Iuvene · rediseño en Astro

Sitio estático en Astro 7 con todo el contenido de www.iuvene.mx (barrido del 30-nov-2026: menú, sitemap de páginas, sitemap de posts y páginas que solo salen en el sitemap).

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
```

- Contenido editable en `src/data/` (`site.ts`, `treatments.ts`, `posts.ts`).
- Se conservan las URL actuales (tratamientos en la raíz, posts en `/AAAA/MM/DD/slug/`) y hay redirecciones para duplicados (`/about/`, `/contact/`, `/electroporador/`, `/botox-clinic-mazatlan/`, etc.).
- Fuentes autoalojadas (Fraunces + Manrope). Schema.org MedicalClinic, FAQPage y BlogPosting. Sitemap automático.
- Logo: se usa el PNG original (blanco) de iuvene.mx; si no carga, se muestra una recreación en SVG (`src/components/Logo.astro`). Conviene copiar el archivo original a `public/`.
- Las fotos se cargan desde iuvene.mx; si no cargan se ve un degradado con el logotipo. Antes de publicar conviene copiarlas a `public/`.

## Auditoría de contenido (revisar con la clínica)

### No se pudo leer (el sitio rechazó la petición) → marcados "pendiente", sin texto inventado
- Mesoterapia facial, Radiofrecuencia, Drenaje linfático, Anti estrés, Cierre de costillas.
- Blog: «Diferencia entre Bótox, Xeomin y Dysport», «Precio de la toxina botulínica en Mazatlán», «Hilos de polidioxanona».
- Aviso de privacidad (falta el texto legal: responsable, correo para derechos ARCO, fecha).
- Páginas del sitemap no incluidas: /eliminacion-sudor-axila/, /cocktail-de-myers/, /suero-terapia-quelacion-y-desintoxicacion/, /celulas-madres/, /blefaroplastia/, /bichat/, /redes/. La hiperhidrosis quedó dentro de Toxina botulínica. ¿Siguen ofreciendo sueroterapia, Myers, células madre, blefaroplastia y bichectomía?

### Vencido o con errores
- **/odonto/** es una instalación de WordPress vacía («Hello world!»). Hay que borrarla.
- **/ortodoncia-convencional-e-invisible/** (2024) y la misión/visión mencionan servicios **odontológicos** que ya no aparecen. En el rediseño se quitó la palabra «odontológica»; confirmar.
- **Comentarios spam**: el post «Botox ¿qué es?» tiene cientos de comentarios con enlaces de descarga de música. Hay que eliminarlos o cerrar los comentarios.
- /checkout/ y /cart/ (WooCommerce sin uso) siguen en el sitemap.
- Slugs con errores de dedazo: `redensificion-con-hilos-pdo`, `encimas-faciales`; el menú en inglés apunta a `redensificacion-con-hilos-pdo`, que no existe (se agregó una redirección).
- Enzimas faciales: la meta descripción dice «enzimas recombinantes / papada», pero el texto habla de enzimas de frutas. Enzimas (corporal) habla de rostro y tiene un error sobre la tirosinasa.
- Unas 15 fichas (masajes, corporales, tatuaje, redensificación, contorno de ojos, BB Glow, peeling, dermaplaning, etc.) son textos genéricos de 2024 sin duración, sesiones, cuidados ni contraindicaciones. Se marcan como `basico` en `treatments.ts`.
- /dramildred/ no tiene biografía.

### Datos que faltan
- Correo electrónico de contacto (no aparece en ningún lado).
- Biografía, formación y **cédula profesional** de la Dra. Mildred Sánchez (es obligatoria para publicidad médica: COFEPRIS).
- URL de los videos de testimonios (solo hay miniaturas).
- Precios de los tratamientos: solo se publica la valoración de $500 MXN.
