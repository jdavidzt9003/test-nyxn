## Solución

2. Bloque Teórico y Calidad Ágil (30 Minutos recomendados)
Responde de manera concreta basado en los estándares de ISTQB y metodologías ágiles:
Pregunta 2.1: Gestión de Contratos y Flujos en el Sprint
Durante la planificación de un Sprint, se asigna una Historia de Usuario para automatizar el nuevo
backend transaccional de NYXN, pero el equipo de desarrollo aún no despliega los endpoints finales.

* ¿Cómo aplicarías el concepto de Pruebas Tempranas (Early Testing) para automatizar sin
depender del despliegue del backend?

Las pruebas de software y automatización se puede aplicar basado en el shift left testing, con prácticas como la TDD, BDD e incluso la ATDD. 

En automatización se pueden probar el contrato de la api, por ejemplo con herramientas como Postman y swagger sin depender del desarrollo.

Otra parte fundamental antes de; es la prueba estatica a las hu y documentación asociada al desarrollo del sprint e involucrar al equipos en sesiones de refinamiento, planning, daily, identificando así cuellos de botella y ambiguedades en etapas temprana del desarrollo.

* Define qué requerirías en el Definition of Ready (DoR) para aceptar la HU y qué automatizaciones
mínimas exigirías en el Definition of Done (DoD).

La Historia de Usuario no debería entrar al Sprint sin cumplir los siguientes criterios:

Funcionales
* Historia redactada bajo INVEST
* Criterios de aceptación claros
*  Reglas de negocio documentadas
* Casos positivos y negativos identificados

Técnicos

* Contrato API definido (Swagger/OpenAPI)
* Códigos HTTP esperados
* Ambientes definidos con despliegue de infraestructura

Calidad
* Casos de prueba identificados
* Riesgos conocidos documentados
* Dependencias externas identificadas

Definition of Done (DoD)

La Historia solo puede cerrarse si cumple:

Desarrollo
* Código implementado
* Despliegue en ambiente de pruebas
* Pull Request aprobado
* Code Review completado

Automatización
API
* Happy Path automatizado
* Validaciones negativas automatizadas
* Validación de esquema JSON
* Validación de persistencia en BD

UI

* Flujo E2E automatizado
* Evidencias generadas

Calidad
* Sin defectos críticos abiertos
* Pipeline CI/CD exitoso
* Reportes publicados