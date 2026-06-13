# NYXN - Prueba Técnica Quality Control Engineer (Semi-Senior)

## Información General

Este repositorio contiene la solución completa de la prueba técnica propuesta por **NYXN** para el cargo de **Quality Control Engineer (Semi-Senior)**.

La estructura fue organizada por secciones para facilitar la revisión de cada uno de los puntos solicitados en el ejercicio, manteniendo una separación clara entre los componentes teóricos, automatización, IA Generativa y análisis de rendimiento.

---

# Estructura del Repositorio

```text
.
├── istqb/
│   └── agil.md
│
├── playwright/
│   ├── pages/
│   ├── tests/
│   ├── querys/
config.ts
│
├── api/
│   ├── TestOrder.py
│
├── AI/
│   └── reto.md
│
├── performance/
│   ├── jmeter.md
│
└── README.md
```

---

# Punto 2 - Bloque Teórico y Calidad Ágil

Ubicación:

```text
/istqb
```

Contenido:

- Aplicación de Early Testing según ISTQB.
- Estrategia para automatizar sin depender del despliegue del backend.
- Definition of Ready (DoR).
- Definition of Done (DoD).

---

# Punto 3 - Automatización Core

## Parte A - UI Automation (Playwright)

Ubicación:

```text
/playwright
```

### Tecnologías

- Playwright
- TypeScript
- Page Object Model (POM)

### Implementaciones realizadas

#### Reto 1 - Optimización de Sesión

Se implementó reutilización de sesión mediante:

- Storage State
- Persistencia de autenticación
- Eliminación de login gráfico repetitivo

Archivos relevantes:

```text
playwright/playwright.config.ts
```

---

#### Reto 2 - Mocking de Red

Se implementó interceptación de peticiones para:

```http
/api/v1/orders
```

Simulando:

```http
503 Service Unavailable
```

Validando que la interfaz muestre correctamente la alerta controlada definida para el usuario.

Archivos relevantes:

```text
playwright/tests/mock.spec.ts
```

---

### Patrón utilizado

Se respetó el patrón:

```text
Page Object Model (POM)
```

Con separación entre:

- Tests
- Pages

---

## Parte B - API Testing

Ubicación:

```text
/api
```

### Implementaciones realizadas

Automatización del endpoint:

```http
POST /api/v1/orders
```

Incluyendo:

- Validación HTTP 201 Created.
- Validación de esquema JSON.
- Validación de datos de respuesta.
- Consulta de persistencia en base de datos.

### Componentes incluidos

```text
api/
├── tests/
```

---

# Punto 4 - IA Generativa y MCP

Ubicación:

```text
/AI
```

Contenido:

- Estrategia de uso de Claude Code.
- Integración mediante Model Context Protocol (MCP).
- Ejemplo de configuración de servidores MCP.
- Prompt utilizado para análisis de logs.
- Estrategia de autocorrección de mapeos y objetos afectados por cambios en contratos JSON.

Objetivo:

- Analizar errores del pipeline.
- Detectar cambios estructurales.
- Corregir automáticamente archivos afectados.
- Generar evidencia de los cambios realizados.

---

# Punto 5 - Performance y CI/CD

Ubicación:

```text
/performance
```

Contenido:

## Performance Testing

Análisis de:

- 500 usuarios concurrentes.
- Ramp-up de 2 minutos.
- SLA de respuesta.

Métricas evaluadas:

- Percentil 95 (P95).
- Tasa de error (Error Rate).

---

## CI/CD

Incluye propuesta de mejora para GitHub Actions:

- Persistencia de reportes.
- Publicación de artefactos.
- Conservación de evidencias incluso cuando los tests fallan.

Archivos relacionados:

```text
performance/jmeter.md
```

---

# Stack Tecnológico

| Componente | Tecnología |
|------------|------------|
| UI Automation | Playwright |
| Lenguaje UI | TypeScript |
| Patrón UI | Page Object Model (POM) |
| API Testing | Pytest  |
| Validación JSON | JSON Schema |
| IA Generativa | Claude Code |
| MCP | Model Context Protocol |
| Performance | Apache JMeter |
| CI/CD | GitHub Actions |
| Metodología | Agile |
| Estándar de Calidad | ISTQB Foundation Level |

---

# Consideraciones

- La solución fue organizada siguiendo la estructura de evaluación planteada por NYXN.
- Se priorizó la claridad, mantenibilidad y separación de responsabilidades.
- Las respuestas teóricas y prácticas se encuentran desacopladas para facilitar su revisión individual.
- Se aplicaron buenas prácticas de automatización, diseño de pruebas y calidad de software alineadas con ISTQB y enfoques modernos de QA Engineering.

---

**Autor:** David Zaraza  
**Prueba Técnica:** NYXN - Quality Control Engineer (Semi-Senior)  
**Framework Corporativo:** Tech to the Nth Power (2026)s