# Estrategia con Claude Code + MCP

### Objetivo

Detectar automáticamente cambios en la estructura JSON que rompieron los selectores o mapeos de objetos.

``` Json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem"]
    },
    "github": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"]
    }
  }
}
```

### Prompt

Eres un experto QA Engeenier y analiza el siguiente archivo:

artifacts/pipeline.log

Identifica los errores causados por cambios en la estructura JSON
de las respuestas del servicio.

Busca los archivos:

pages/
mappers/
fixtures/

Compara los campos utilizados por los selectores y mapeadores
contra la nueva estructura detectada en el log.

Realiza las correcciones necesarias en los archivos afectados.

Genera un resumen indicando:

1. Archivos modificados.
2. Campos antiguos.
3. Campos nuevos.
4. Riesgo de regresión.
5. Diff aplicado.

Aplica directamente los cambios sobre el repositorio local.