# METRIX — Landing Publicidad (Índice de Impacto Publicitario · Querétaro)

Réplica pixel-perfect del prototipo de Figma **METRIX — Índice de Impacto Publicitario** desarrollada con **React + TypeScript + Vite + Tailwind CSS**.

## Características incluidas

- **Landing page completa (Desktop, Tablet y Móvil)**:
  - Header con logotipo `METRIX`, selector segmentado `Lonas | Bardas` (actualiza el titular principal dinámicamente) y CTA principal (`Conocer la sección ↗`), más barra fija inferior en vista móvil.
  - **Hero** con mapa vectorial interactivo de Querétaro (`Av. Universidad`, `Blvd. Bernardo Quintana`, `Av. 5 de Febrero`, polígono destacado **Sección 0536 · N.º 1** y pines bloqueados).
  - **01 / Cómo se calcula** (*Tres señales, un índice*): tarjetas de Exposición, Afinidad y Rentabilidad.
  - **02 / Entrega gratuita** (*Del mapa a tu WhatsApp*): banner verde pastel con CTA.
  - **Banner final oscuro** (*METRIX / Querétaro · Decide dónde aparecer*).
- **Flujo interactivo completo del prototipo**:
  - **Vista guiada (40 s)**: Modal *Así funciona METRIX* con recorrido paso a paso (`01 / Registro`, `02 / Visor`, `03 / PDF`).
  - **Registro de acceso gratuito**: Formulario de 7 campos con barra de progreso en tiempo real y autocompletado *Llenar con datos de demostración*.
  - **Tu mapa de impacto**: Vista de resultados con zoom `+`/`−`, desglose del índice (`Exposición 98/100`, `Afinidad 94/100`, `Rentabilidad 96/100`), 2 tramos sugeridos y envío simulado de PDF por WhatsApp.
  - **¿Qué sigue?**: Hub de profundización (`Top 5 · $99`, `Reporte completo`, `Demo de 30 minutos`, `Consultar competencia directa`).
  - **Pago simulado ($99 MXN)** y **Ranking Top 5 desbloqueado**: Pines interactivos `2`, `3`, `4` y `5` con tarjetas flotantes detalladas (`Sección 0481`, `0612`, `0479`, `0584`).
  - **Reporte completo**: Alternancia entre *Presidencia municipal · Querétaro* y *Diputación local · Distrito 04*.
  - **Competencia directa y Demo de 30 minutos**: Selección de horario de ejemplo y pantalla de confirmación.

> **Nota sobre datos y backend**: Al igual que el prototipo de Figma, todos los datos territoriales, el pago de `$99 MXN` y la reserva de demo son simulaciones interactivas en frontend sin cargos ni envío de datos reales.

## Stack tecnológico

- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite 6](https://vite.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Lucide React](https://lucide.dev/)

## Estructura del proyecto

```text
src/
├── components/
│   ├── ui/          # MetrixLogo, Button, SegmentedToggle
│   ├── layout/      # Navbar, MobileStickyBar
│   ├── map/         # QueretaroMap (SVG interactivo + zoom + pines Top 5)
│   ├── landing/     # HeroSection, FactorsSection, WhatsAppBanner, DarkCtaBanner
│   └── flows/       # GuidedTourModal, RegistrationView, ResultsMapView, NextStepsView,
│                    # CheckoutView, FullReportView, CompetitionView, DemoBookingView
├── data/            # mockData.ts (copys, secciones, factores, variantes)
├── types/           # metrix.ts (tipos TypeScript)
├── App.tsx
├── index.css
└── main.tsx
```

## Ejecución local

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Compilar para producción
npm run build

# Previsualizar build de producción
npm run preview
```
