# TypeScript Node Starter

Un proyecto mínimo con dos módulos TypeScript. Compila a JavaScript ESM y ejecuta un saludo en Node.js, con un nombre configurable por entorno.

## Requisitos

- Una versión LTS vigente de Node.js con npm; mínimo admitido: Node.js 22.21.0.
- Git para clonar y acceso al registro de npm para instalar las dependencias.
- Permisos de escritura en la carpeta de trabajo. No necesitás una cuenta en npm, credenciales ni permisos de administrador.

## Instalación

1. Cloná el repositorio y entrá en la carpeta. Estos comandos también funcionan en PowerShell.

```bash
git clone https://github.com/frenchita/typescript-node-starter.git
cd typescript-node-starter
```

2. Verificá que la terminal encuentre Node.js y npm.

```bash
node --version
npm --version
```

3. Instalá las dependencias de desarrollo desde la raíz del proyecto.

```bash
npm install
```

## Configuración

No hace falta crear un archivo de entorno para el primer arranque. Probá primero la salida por defecto de la sección siguiente si querés verificar el proyecto sin configuración local.

La única variable de `.env.example` es `GREETING_NAME`. Elegí el nombre que quieras mostrar; no se obtiene de ningún servicio. El valor de ejemplo es `Ada` y el valor por defecto del programa es `TypeScript`. Si la variable ya está definida en la terminal, Node le da prioridad sobre el valor de `.env`.

Para activar el ejemplo, copiá `.env.example` a `.env`. En Linux, macOS o WSL:

```bash
cp .env.example .env
```

En Windows con PowerShell:

```powershell
Copy-Item .env.example .env
```

## Ejecutar y verificar

Podés chequear los tipos sin generar archivos. Es opcional: el build también los chequea.

```bash
npm run check
```

Compilá el proyecto. Si termina bien, vas a encontrar `dist/index.js` y `dist/greet.js`.

```bash
npm run build
```

Ejecutá el JavaScript compilado.

```bash
npm start
```

Última línea esperada si no hay `.env` ni una variable definida en la terminal:

```text
Hola, TypeScript!
```

Si copiaste el archivo de ejemplo y la terminal no define la variable, la última línea esperada es:

```text
Hola, Ada!
```

Si cambiás un archivo de `src`, volvé a compilar antes de arrancar. Si solo cambiás `.env`, volvé a arrancar sin recompilar.

## Estructura del proyecto

```text
.
├── .env.example   Ejemplo de la variable opcional GREETING_NAME.
├── .gitignore     Excluye dependencias, salida compilada y entorno local.
├── package.json   Declara dependencias, versión mínima de Node y scripts.
├── README.md      Explica cómo instalar, compilar y ejecutar el ejemplo.
├── src/
│   ├── greet.ts   Exporta la función que formatea el saludo.
│   └── index.ts   Lee el entorno e imprime el saludo.
└── tsconfig.json  Configura resolución de módulos, chequeos y emisión.
```

## Solución de problemas

- `npm error code ENOENT` con una ruta a `package.json`: estás ejecutando npm fuera de la raíz del repositorio. Entrá en la carpeta que contiene el manifiesto y repetí la instalación o el script.
- `node: bad option: --env-file-if-exists=.env`: la terminal está usando una versión de Node demasiado vieja para esa opción. Pasá a una LTS vigente y verificá la versión en una terminal nueva.
- `TS2835: Relative import paths need explicit file extensions in ECMAScript imports`: si editaste el import de `src/index.ts`, restaurá el especificador `./greet.js`. Tiene que nombrar el archivo emitido, no el fuente.
- `Error: Cannot find module` con una ruta a `dist/index.js`: todavía no se generó el punto de entrada. Compilá desde la raíz y verificá que el build termine bien antes de arrancar.

## Licencia

Dominio público ([The Unlicense](https://unlicense.org)). Podés usar, copiar, modificar, distribuir y vender este código, para lo que quieras, sin pedir permiso y sin nombrar al autor. Ver [LICENSE](LICENSE).

---

📖 Tutorial completo: https://danielsegovia.com/tutoriales/crear-proyecto-typescript-desde-cero/
