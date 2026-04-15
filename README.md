#Node.js trabaja con #Asincronos
# Node no se queda esperando respuestas... sigue trabajando

console.log("inicio)
setTimeout(() => {
    console.log("Respuesta del servidor");
}, 2000);
console.log ("fin")
- inicio
- fin
- respuesta del servidor
# No bloqueante
- Node puede atender muchas versiones al mismo tiempo
- Ideal para conectar con APIs + REACT
# NPM
- EXPRESS -> Esto descarga codigo base listo para usar
# Estructura general de Node.js
- node_modules
- package.json
- servidor.js
# Auto guardado
- node --watch server.js