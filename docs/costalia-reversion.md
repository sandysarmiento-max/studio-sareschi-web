# Reversión de Costalia V2.6.5

El punto anterior a esta publicación es `d9d76af966739dda53412dba9aeb3ae7dbdfd8cf`, guardado en la rama `respaldo-produccion-antes-costalia-d9d76af`. Incluye Folia Studio 48.9.10.1.

1. Si Costalia V2.6.5 todavía abre, exportar un respaldo JSON antes de revertir. Guardarlo con el nombre de la versión y la fecha.
2. En Vercel, aplicar **Instant Rollback** al despliegue anterior del commit `d9d76af`. Si ya no es el despliegue inmediatamente anterior, desplegar un commit que revierta únicamente el cambio de Costalia. Mantener Folia Studio activa.
3. Abrir Costalia desde el mismo dominio y perfil. Si el navegador conserva una pestaña de otra versión, cerrarla y volver a abrir la aplicación. No borrar los datos del sitio, el almacenamiento del navegador ni los respaldos.
4. La versión anterior abre su último estado guardado en `aralCostosDataV1`. Los cambios hechos bajo V2.6.5 siguen en `aralCostosDataV2` y reaparecen cuando se vuelve a desplegar V2. No importar una copia de V2 en la versión anterior.
5. Si una usuaria trabaja durante la reversión, exportar también un JSON desde la versión anterior antes de volver a V2. Los dos estados se guardan por separado. No se combinan automáticamente. Para recuperar una copia, usar la función **Importar** de la versión correspondiente en un perfil de prueba antes de reemplazar datos de trabajo.
6. Alinear GitHub con el despliegue al revertir el commit de Costalia en `main`. Verificar el acceso de Costalia y Folia Studio en el dominio de producción.
