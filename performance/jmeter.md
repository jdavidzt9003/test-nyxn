# Análisis de Carga (JMeter)

Para validar ese SLA (P95 < 400ms, 0% errores, 500 usuarios con ramp-up de 2 min), las dos métricas fundamentales a configurar en el reporte serían:

* Response Time Percentile (Percentil 95 - "Pct1 Resp Time"): Configurar el listener/reporte (ej. Aggregate Report o Summary Report en JMeter) para mostrar específicamente el percentil 95, no solo el promedio. El promedio puede ocultar picos de latencia que afecten a una parte significativa de los usuarios; el P95 garantiza que el 95% de las peticiones cumplan el umbral de 400ms, descartando outliers extremos sin ignorar la experiencia de la mayoría.
* Error % (Tasa de Error): Configurar el reporte para capturar el porcentaje de transacciones fallidas (códigos HTTP 4xx/5xx, timeouts, assertion failures). Esta métrica debe mantenerse en 0.0% durante toda la prueba, ya que un sistema puede cumplir el SLA de tiempo de respuesta pero estar fallando silenciosamente bajo carga (por ejemplo, devolviendo errores rápidos en lugar de respuestas lentas), lo cual invalidaría la prueba de capacidad real.

Adicionalmente conviene asegurarse de que el Thread Group esté configurado correctamente con 500 hilos y un ramp-up period de 120 segundos, para que las métricas anteriores se midan en condiciones de carga sostenida y no durante el "calentamiento" inicial.

### Pipeline (CI/CD)

Mantenimiento de Pipeline (YAML)
Para garantizar que los reportes se guarden como artefactos incluso si los tests fallan, debes agregar un paso usando actions/upload-artifact@v4 con la condición if: always(). Sin esta condición, el paso se omitiría tan pronto como npx playwright test retorne un código de salida distinto de cero, ya que por defecto GitHub Actions detiene la ejecución de pasos subsecuentes ante un fallo.

```yml
steps:
  - uses: actions/checkout@v4
  - name: Setup Node
    uses: actions/setup-node@v4
    with: { node-version: 20 }
  - name: Run Tests
    run: npm ci && npx playwright test

  - name: Upload Test Report
    if: always()
    uses: actions/upload-artifact@v4
    with:
      name: playwright-report
      path: playwright-report/
      retention-days: 30#
```