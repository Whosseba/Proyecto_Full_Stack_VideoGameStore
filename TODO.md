# Tareas para implementar opción de cierre de sesión en Perfil

1. Editar gamestore-frontend/src/contexts/UserContext.jsx:
  - Añadir función logout que limpia estado user y localStorage.
  - Exponer función logout en contexto para consumidores.

2. Editar gamestore-frontend/src/pages/Perfil.jsx:
  - Importar función logout desde useUser.
  - Añadir botón "Cerrar sesión" en vista perfil (no edición).
  - Configurar el botón para llamar logout y redirigir a página principal '/'.

3. Probar funcionalidad de cierre de sesión en la aplicación.

4. Realizar pruebas de redirección y limpieza de estado.
