# 2. 🪾 Quarterly feedback features - Parallelize tasks with agents (difficulty: high)

> Estás en la versión de dificultad alta, sin pistas. Si te atascas, pasa a la versión guiada con `./cly change 2 -d low`: esa versión trae una explicación de cómo evitamos colisiones entre agentes e instancias de la aplicación, y el paso a paso de cómo trabajar con worktrees más detallado.

## Reto

Implementa las tres features que han salido del último análisis de feedback trimestral:

- [Reseñas de producto](docs/features/01-review-pdp.md)
- [Solicitar devoluciones](docs/features/02-return-request.md)
- [Recogida en tienda](docs/features/03-store-pickup.md)

Cada stakeholder defiende la suya y las tres "tienen que salir ya", así que vamos a intentar sacarlas en paralelo para ser builders 10x.

## Qué hay que hacer

Aprovecharemos para explorar distintos flujos de trabajo y así ver qué aporta cada uno. De esta forma podremos comparar y decidir cuál es el más adecuado para cada caso en un futuro. Implementa cada una de las features con un flujo de trabajo diferente.

Cada flujo de trabajo viene determinado por las siguientes skills de la carpeta `.agents/skills/`. Tanto VS Code como OpenCode reconocen las skills de esta carpeta de forma nativa:

- [`/goal`](.agents/skills/goal/SKILL.md)
- [`/create-plan`](.agents/skills/create-plan/SKILL.md) y [`/execute-plan`](.agents/skills/execute-plan/SKILL.md)
- [`/grill-me`](.agents/skills/grill-me/SKILL.md)

Deberás ejecutar por tanto:

- `/goal` para `docs/features/01-review-pdp.md`.
- `/create-plan` y `/execute-plan` para `docs/features/02-return-request.md`.
- `/grill-me` para `docs/features/03-store-pickup.md`.

El problema a la hora de paralelizar el desarrollo de features es que los distintos agentes con los que interaccionamos en cada una de las 3 sesiones puede sobrescribir los cambios del resto. Usaremos Git Worktrees para evitarlo.

El siguiente problema que se da al paralelizar es que a pesar de que con Git Worktrees los agentes ya no se sobrescriben entre sí, las instancias de la aplicación sí que se pueden solapar.

En este ejercicio ya está configurado un mecanismo para evitar que esto pase. Si te fijas, cada vez que creas un nuevo worktree, la aplicación se inicializa sin solaparse con el resto que puedas tener en otros worktrees.

¿Sabrías determinar qué mecanismo se ha implementado para evitar que las instancias de la aplicación se solapen?

Dependiendo de la herramienta que uses, el proceso para crear worktrees puede ser más manual o más transparente:

### Git Worktrees con VS Code (Agents Window)

> Actualiza VS Code a la última versión: la integracion de Agents Window con Git Worktrees es reciente y puede no estar disponible en versiones antiguas.

VS Code crea el Git Worktree de forma transparente al enviar el primer prompt de una sesión.

1. Asegúrate de haber abierto VS Code con la carpeta `current-exercise/` como la raíz de trabajo.
2. Abre la "Agents Window" de VS Code.
3. En Windows, selecciona el entorno remoto WSL.
4. Selecciona la opción para trabajar en un 'Worktree'.
5. Lanza el prompt de la primera feature.
6. Abre conversaciones nuevas y lanza los prompts de las otras features.

### Git Worktrees con OpenCode

A diferencia de VS Code, en OpenCode los worktrees se crean de forma manual.

1. Crea un worktree por cada feature desde `current-exercise/`. Cada uno te dirá la URL en la que ha quedado corriendo su app ya que lo que sí mantenemos es el mecanismo que evita que se solapen las instancias de la aplicación.
2. Abre una sesión de OpenCode en cada worktree.
3. Lanza en cada sesión el prompt de la feature correspondiente.

## Restricción

Para poder cumplir con el objetivo didáctico, no se puede repartir el trabajo entre miembros del equipo.
Cada persona debe empezar a implementar las tres features, ya sea trabajando en grupo o de forma individual.

## Entregable

Salida del `./cly worktrees` mostrando las URLs de las tres apps funcionando en paralelo.

## Objetivos didácticos

- Usar worktrees como tooling operativo para paralelizar trabajo con IA sin que se solapen los cambios de los agentes, procesos ni bases de datos.
- Operar varios contextos de trabajo a la vez.
- Comparar flujos de implementación con distinto grado de interacción.
- Debatir en equipo cuándo compensa paralelizar y cuándo el coste cognitivo no sale a cuenta.

## Si te sobra tiempo

- Integra: fusiona las tres ramas en una y resuelve los conflictos hasta tener un build limpio. Desde `current-exercise/`:
  - `git branch` te lista las ramas.
  - `git merge <rama>` para cada una.
  - Si alguna rama implica cambios en el schema de la base de datos, `npm run db:reset` lo aplica a la base de datos principal.
  - Lanza `./cly start` para verificar que todo funciona.
- Conecta devoluciones y tienda: permite también devolver en tienda, no solo a domicilio.
