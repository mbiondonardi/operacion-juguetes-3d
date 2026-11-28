# Operación Juguetes

![Portada de Operación Juguetes](assets/portada.png)

Juego 3D de sigilo en primera persona con estética cartoon y atmósfera de suspenso liviano, desarrollado con **Three.js**, **Web Audio API** y **Vite**.

> **Demo en vivo (jugar en el navegador):** [https://mbiondonardi.github.io/operacion-juguetes-3d/](https://mbiondonardi.github.io/operacion-juguetes-3d/)

Sos **Tomi**, un chico del barrio cansado de que los vecinos **Don Ernesto y Doña Pocha** se queden con cada juguete que cae en su jardín. Tu misión es infiltrarte en su casa de cinco niveles (sótano, planta baja, primer piso, segundo piso y ático), recuperar **3 juguetes** sorteados en cada partida y volver a la entrada de autos, donde tu amigo **Facu** te espera con las bicicletas.

---

## Características principales

- **Casa explorable de 5 niveles y múltiples rutas de infiltración:** sótano, planta baja, primer y segundo piso, ático, garaje y patio trasero. Podés entrar rompiendo una ventana, subiendo por una escalera al balcón, forzando el portón del garaje, encontrando la llave en una maceta, bajando por el pozo al túnel secreto, trepando la enredadera, cayendo por la chimenea o entrando por el tragaluz del ático, conductos de ventilación y pasadizos secretos.
- **IA con estados y roles diferenciados:**
  - **Don Ernesto:** patrulla toda la casa, investiga ruidos, revisa escondites, traba puertas temporalmente y baja al garaje a restaurar la luz cuando bajás la llave del tablero.
  - **Doña Pocha:** vigila el primer piso armada con un lanzarredes; si te acierta, te inmoviliza durante 3 segundos y alerta a Don Ernesto.
  - **Dos perros guardianes:** custodian el patio; ven poco, pero escuchan al doble de distancia y te rastrean si salís con olor a basura.
- **Ciclo Día / Noche y cortes de luz:** elegí jugar de día, de noche (con linterna, tormentas y relámpagos) o al azar. De noche podés cortar la electricidad desde el tablero del garaje para reducir la visión de los vecinos.
- **Habilidades temporales y walkie-talkie:** encontrá la zanahoria (visión de un juguete a través de paredes), las botas de lana (pasos silenciosos) o la bebida energética (velocidad aumentada), y pedile pistas progresivas a Facu con `T`.
- **Dificultad, ajustes y récords personales:** tres niveles de dificultad (*Fácil*, *Normal* y *Difícil*), panel de ajustes en tiempo real (sensibilidad del mouse, volumen general y de música, FOV, bordes toon, pantalla completa) y guardado local de mejores tiempos y estadísticas en `localStorage`.
- **Audio espacial y música adaptativa por capas:** pasos dependientes de la superficie (madera, cerámica, alfombra, pasto, chapa), oclusión por paredes, reverberación por zona y música dinámica que responde al nivel de peligro, todo sintetizado en tiempo real con **Web Audio API** (con opción de alternar efectos grabados CC0 o 100 % procedurales).

---

## Controles

| Tecla / Entrada | Acción |
| --- | --- |
| `W` `A` `S` `D` | Moverse |
| `Mouse` | Mirar (Pointer Lock) |
| `Shift` | Correr (genera más ruido) |
| `Espacio` | Saltar (permite subir sobre muebles) |
| `C` (mantener) | Agacharse (sigiloso y permite pasar por conductos) |
| `E` | Interactuar: puertas, rejillas, escondites, juguetes, habilidades, entradas, tablero de luz y teléfono |
| `T` | Pedir una pista más precisa a Facu por el walkie-talkie |
| `F` | Prender / apagar la linterna (modo noche) |
| `M` | Silenciar / activar el audio |
| `B` | Activar / desactivar bordes de dibujo animado (*OutlineEffect*) |
| `Esc` | Pausa |

---

## Cómo ejecutarlo

Requiere **Node.js 18+** y un navegador moderno con soporte para **WebGL** y **Pointer Lock** (Chrome, Edge o Firefox).

```bash
# 1. Instalar dependencias
npm install

# 2. Levantar el servidor de desarrollo
npm run dev
```

Abrí `http://localhost:5173` en tu navegador.

### Scripts disponibles

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo de Vite con recarga rápida |
| `npm run build` | Genera el bundle optimizado para producción en `dist/` |
| `npm run preview` | Previsualiza localmente el build generado en `dist/` |

---

## Arquitectura técnica

El proyecto está organizado en módulos ES sin frameworks de UI externos, separando la definición de datos del escenario, la lógica de juego, la IA, el motor de audio y la interfaz HTML/CSS:

```text
operacion-juguetes/
├── index.html              # Pantallas, HUD, menú de ajustes y pantalla de carga
├── style.css               # Estilos de interfaz, overlays de escondite y efectos visuales
├── vite.config.js          # Configuración de Vite
├── assets/
│   └── portada.png         # Ilustración de portada
├── public/
│   ├── favicon.svg         # Ícono de pestaña
│   ├── models/             # Modelos GLB (muebles y naturaleza, Kenney CC0)
│   └── sonidos/            # Efectos OGG opcionales (Kenney CC0)
└── src/
    ├── main.js             # Punto de entrada
    ├── Game.js             # Orquestador principal, loop, estados, luces y eventos
    ├── Config.js           # Dificultades, ajustes y persistencia de récords (localStorage)
    ├── Player.js           # Física en primera persona, colisiones AABB, salto y escondites
    ├── UI.js               # Controlador de pantallas, HUD, barra de carga y ajustes
    ├── Enemigo.js          # Clase base de IA: máquina de estados, visión, oído y pathfinding BFS
    ├── Dueno.js            # Don Ernesto (patrulla multinivel, traba puertas, tablero de luz)
    ├── Abuela.js / Red.js  # Doña Pocha y física/puntería del lanzarredes
    ├── Perro.js            # Perros del patio (alta audición, detección de olor)
    ├── Personajes.js       # Geometría procedural y texturas de tela de los personajes
    ├── House.js            # Construcción 3D de la casa, colisiones, suelo y línea de visión
    ├── HouseData.js        # Agregador de niveles, escaleras, techos y zonas
    ├── datos/              # Definición data-driven de cada piso, patio y catálogo de muebles
    ├── Exterior.js         # Jardín, cerco, vecindario, cielo y nubes
    ├── Entradas.js         # Rutas de ingreso principales (ventana, escalera, portón, llave)
    ├── EntradasNuevas.js   # Chimenea, ventanita del sótano, gatera, enredadera y tragaluz
    ├── Door.js             # Puertas con bisagra, rejillas, tablas y pasadizo secreto
    ├── Escondites.js       # Tabla de reglas y vistas para cada tipo de escondite
    ├── Especiales.js       # Trampilla/escalera plegable del ático y pozo al túnel secreto
    ├── Items.js            # Catálogo de 8 juguetes 3D procedurales y sorteo de objetivos
    ├── Habilidades.js      # Zanahoria, botas de lana y bebida energética
    ├── Walkie.js           # Sistema progresivo de pistas en 3 niveles
    ├── Escape.js           # Punto de extracción junto a Facu y las bicicletas
    ├── Turno.js            # Configuración data-driven de Día/Noche y linternas
    ├── Lamparas.js         # Pool dinámico de 6 luces puntuales cercanas al jugador
    ├── Atmosfera.js        # Haces de luz en piso, gotas, lluvia y partículas de polvo
    ├── CorteDeLuz.js       # Tablero eléctrico del garaje y reacción de luces
    ├── Sustos.js           # Eventos ambientales de suspenso (maniquí, muñeca, teléfono, etc.)
    ├── Decoracion.js       # Marcos, lámparas, telarañas, goteras y telas en movimiento
    ├── Cuadros.js          # Atlas procedural en Canvas 2D con 16 cuadros
    ├── Materials.js        # Materiales toon de 3 tonos con contraste adaptable
    ├── Texturas.js         # Generador procedural de texturas (madera, tejas, empapelados)
    ├── Models.js           # Carga GLTF y ajuste automático al bounding box de colisión
    ├── Optimizar.js        # Fusión de geometrías estáticas por material y piso
    ├── Efectos.js          # Animaciones de recolección y destellos
    ├── Noise.js            # Propagación de ruido por radio para alertar enemigos
    ├── Audio.js            # Efectos sintetizados con Web Audio API
    ├── Sonido.js           # Espacialización 3D (PannerNode), oclusión y eco por habitación
    ├── SonidosGrabados.js  # Carga y reproducción de audios grabados alternativos
    ├── Ambiente.js         # Paisaje sonoro, latidos y respiración del jugador
    ├── Musica.js           # Secuenciador procedural de música adaptativa por capas
    └── Cinematica.js / Escenas.js # Motor y guiones de cinemáticas (intro, victoria, derrotas)
```

### Decisiones técnicas destacadas

- **Física ligera AABB + raycast de piso:** el jugador y los enemigos se resuelven eje por eje contra bounding boxes para deslizarse suavemente contra paredes; las escaleras utilizan rampas invisibles para evitar físicas costosas de escalones.
- **Optimización de draw calls y luces:** las mallas estáticas (paredes, pisos, muebles y decoración) se combinan por material (`Optimizar.js`). Para evitar recompilaciones de shaders en tiempo real, las luces nunca se agregan ni eliminan en ejecución: se modula su intensidad y un pool de 6 `PointLight` se reubica hacia las lámparas más cercanas (`Lamparas.js`).
- **Assets con fallback procedural:** cada mueble o árbol se construye primero con su volumen de colisión y luego se sustituye por el modelo `.glb` ajustado exactamente a esa caja (`Models.js`).
- **Renderizado estilizado:** materiales `MeshToonMaterial` con gradiente de 3 pasos combinado con `OutlineEffect` (alternable en tiempo real).

---

## Créditos y licencias de assets

- **Modelos 3D:** [Kenney.nl](https://kenney.nl) — *Furniture Kit* y *Nature Kit* (licencia CC0 / Dominio público, licencias incluidas en `public/models/`).
- **Sonidos grabados opcionales:** [Kenney.nl](https://kenney.nl) — *Impact Sounds* y *RPG Audio* (licencia CC0 / Dominio público, licencias incluidas en `public/sonidos/`).
- **Código, arquitectura, personajes, juguetes, texturas procedurales, música y síntesis de audio:** desarrollados en JavaScript con Three.js y Web Audio API.
