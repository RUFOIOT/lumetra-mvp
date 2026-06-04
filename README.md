# 🛡️ LUMETRA — Ciberseguridad con Inteligencia Artificial

> Plataforma de ciberseguridad que detecta y bloquea amenazas en tiempo real, de forma automatizada. Garantizando protección total 24h.

[![Deploy Status](https://img.shields.io/badge/deploy-live-brightgreen)](https://solecita-ia.github.io/LUMETRA/)
[![React](https://img.shields.io/badge/React-18-61dafb)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5-646cff)](https://vitejs.dev)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3-38bdf8)](https://tailwindcss.com)

## 🚀 Demo en Vivo

**[https://solecita-ia.github.io/LUMETRA/](https://solecita-ia.github.io/LUMETRA/)**

Credenciales demo: `demo` / `lumetra2024`

---

## 🎯 El Problema

Las empresas ecuatorianas (especialmente PYMEs) son víctimas crecientes de ciberataques:
- Los sistemas tradicionales son **reactivos**, no preventivos
- Los hackers actúan **horas antes** de ser detectados
- Las pérdidas promedio por ataque: **$200,000 USD**
- El 60% de las PYMEs atacadas **cierran en 6 meses**

## 💡 La Solución: LUMETRA

Una plataforma de ciberseguridad **proactiva** con IA que:

1. **Detecta amenazas en tiempo real** — antes de que causen daño
2. **Bloquea automáticamente** sin intervención humana  
3. **Aprende y evoluciona** con cada ataque nuevo
4. **Es accesible para PYMEs** — desde $49/mes

---

## ✨ Características del MVP

### 🏠 Landing Page
- Hero con contador de amenazas en tiempo real
- Terminal de logs en vivo simulada
- Showcase de características con IA
- Planes de precios transparentes
- Partículas animadas con canvas

### 🔐 Dashboard de Seguridad
- **Score de seguridad** en tiempo real (0-100)
- **Mapa global de amenazas** con ataques animados en SVG
- **Feed de amenazas en vivo** con actualización automática
- **Gráficas** de tráfico de red (AreaChart + BarChart)
- **Distribución** de tipos de ataque (PieChart)

### 🤖 AI Assistant
- Chat conversacional con respuestas contextuales
- Análisis de vulnerabilidades, malware, phishing, DDoS
- Preguntas rápidas predefinidas
- Interfaz tipo chatbot con animaciones

### 🔍 Scanner de Amenazas
- Scan de **URLs/dominios**
- Scan de **direcciones IP**  
- Scan de **hashes de archivos**
- 10 motores de detección simulados
- Resultados con nivel de riesgo y recomendaciones IA

### 🌐 Monitor de Red
- Tráfico entrante/saliente en tiempo real
- Lista de endpoints con estado
- Latencia y paquetes bloqueados

### 📊 Reportes & Compliance
- ISO 27001, NIST, GDPR, SOC2, PCI DSS
- Generación automática de PDF
- Historial de reportes mensuales

### 🔔 Centro de Alertas
- Sistema de alertas con severidad (CRITICAL/HIGH/MEDIUM/LOW)
- Marcar como leídas / descartar
- Alertas en tiempo real

---

## 🛠️ Stack Tecnológico

| Categoría | Tecnología |
|-----------|-----------|
| Frontend | React 18 + Vite 5 |
| Styling | TailwindCSS 3 + CSS custom |
| Routing | React Router 6 |
| Charts | Recharts 2 |
| Animations | Framer Motion + CSS |
| Icons | Lucide React |
| Deploy | GitHub Pages + GitHub Actions |

---

## 🚀 Instalación Local

```bash
# Clonar el repositorio
git clone https://github.com/solecita-IA/LUMETRA.git
cd LUMETRA

# Instalar dependencias
npm install

# Servidor de desarrollo
npm run dev

# Build para producción
npm run build
```

---

## 📁 Estructura del Proyecto

```
src/
├── pages/
│   ├── Landing.jsx          # Landing page pública
│   ├── Login.jsx            # Autenticación con scan IA
│   ├── DashboardLayout.jsx  # Layout del panel
│   └── dashboard/
│       ├── Overview.jsx     # Vista principal con KPIs
│       ├── Threats.jsx      # Feed de amenazas
│       ├── Scanner.jsx      # Scanner de URLs/IPs/hashes
│       ├── Network.jsx      # Monitor de red
│       ├── Reports.jsx      # Reportes y compliance
│       ├── Alerts.jsx       # Centro de alertas
│       └── DashSettings.jsx # Configuración
├── components/
│   ├── layout/Sidebar.jsx
│   └── dashboard/
│       ├── ThreatMapSVG.jsx # Mapa mundial animado
│       └── AIAssistant.jsx  # Chat IA
└── data/
    └── threats.js           # Generadores de datos mock
```

---

## 🎯 Mercado Objetivo

- **PYMEs ecuatorianas** (principal)
- Emprendedores digitales
- Instituciones educativas
- Empresas del sector salud y fintech

## 💰 Modelo de Negocio

| Plan | Precio | Target |
|------|--------|--------|
| Starter | $49/mes | Startups, 10 endpoints |
| Business | $199/mes | PYMEs, 100 endpoints |
| Enterprise | Custom | Corporaciones |

**TAM Ecuador**: $85M · **SAM (PYMEs)**: $23M · **SOM año 1**: $2.3M

---

## 🌍 Impacto Social (ODS)

- **ODS 9**: Industria, Innovación e Infraestructura digital
- **ODS 8**: Trabajo decente y crecimiento económico (protegiendo empresas)
- **ODS 17**: Alianzas para lograr los objetivos (red de inteligencia compartida)

---

## 👥 Equipo

Proyecto desarrollado para Hackathon 2024 🇪🇨

---

*LUMETRA — Iluminando la oscuridad digital* 🛡️
