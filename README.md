# Sistema de Menú "La Pirámide" 🌮

**Autor:** Samuel Ramirez Bueno

Este proyecto es una simulación de un Punto de Venta (POS) diseñando el menu para el restaurante "La Pirámide", ubicado en Cholula, Puebla. Está construido 100% en **TypeScript** y ejecutado sobre **Deno**.

El objetivo principal de este código es modelar de manera eficiente la estructura del menú del restaurante (con sus productos individuales y paquetes de desayunos) utilizando dos patrones de diseño fundamentales en la ingeniería de software: **Composite** y **Factory Method**.

##  Arquitectura y Patrones de Diseño

El código se encuentra modularizado en la carpeta `src/` y se divide en dos lógicas principales:

### 1. Patrón Composite (Estructura de Árbol)
Ubicado en `src/composite/`. Nos permite tratar de manera idéntica tanto a los platillos individuales como a los combos complejos que agrupan varios platillos.
- **`ComponenteMenu`:** La interfaz/clase base abstracta de la cual heredan todos los elementos del menú. Define las reglas generales (como calcular el precio).
- **`ProductoIndividual`:** Representa las "hojas" del árbol (ej. un Café, un Jugo). No pueden contener otros elementos.
- **`PaqueteCombo`:** Representa los nodos compuestos (ej. el Desayuno Turista completo). Es un contenedor que agrupa internamente múltiples `ProductoIndividual` u otros combos, y es capaz de sumar dinámicamente sus precios si es necesario.

### 2. Patrón Factory Method (Creación Automatizada)
Ubicado en `src/factory/`. Delega la responsabilidad de instanciar y ensamblar los combos a "fábricas" especializadas. Así, el código principal (cliente) nunca tiene que hacer los `new` manualmente.
- **`FabricaPaquetes`:** Creador base que define el método abstracto para construir la orden.
- **Fábricas Concretas:** (ej. `FabricaDesayunoTurista`, `FabricaDesayunoCampirano`). Son clases especializadas encargadas de construir combos específicos basados estrictamente en los datos reales del PDF de "La Pirámide", ensamblando el árbol Composite listo para entregarse.

## 🚀 Cómo ejecutar el proyecto

Este proyecto está construido respetando los estándares modernos de ES Modules, por lo que requiere [Deno](https://deno.land/) para ejecutarse.

Para probar el código y simular las peticiones de diferentes órdenes, abre tu consola en la raíz de la carpeta `src/` y ejecuta el siguiente comando:

```bash
deno run main.ts
```

Esto generará en consola los objetos tipados representando cada uno de los desayunos solicitados al Punto de Venta.
