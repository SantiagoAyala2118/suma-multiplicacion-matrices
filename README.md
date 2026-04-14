# MatrixLab

Una aplicación didáctica y visual para trabajar con operaciones de matrices: suma y multiplicación.

## ✨ Qué se hizo

- Se construyó una interfaz moderna y sencilla para ingresar dos matrices.
- Se implementó cálculo local directamente en el navegador.
- Se añadió la opción de procesar los datos en un backend Node.js con Express.
- También se creó un backend alternativo en Python usando Flask y NumPy.
- El sistema valida que las operaciones sean válidas antes de calcular el resultado.

## 🚀 Funcionalidades principales

- Sumar matrices con dimensiones iguales.
- Multiplicar matrices cuando las columnas de A coinciden con las filas de B.
- Elegir entre tres modos de cálculo:
  - `local`: se calcula en el navegador.
  - `node`: se envía la petición a un servidor Node.js.
  - `python`: se envía la petición a un servidor Flask.
- Mostrar el resultado en una grilla clara y fácil de leer.
- Mensajes de error cuando las dimensiones no permiten la operación.

## 🧩 Estructura del proyecto

- `client/index.html`: interfaz de usuario con formulario, validaciones y visualización de resultados.
- `server/js/`: backend Node.js para recibir matrices y devolver el resultado.
  - `app.js`: configuración del servidor Express.
  - `src/routes/`: define la ruta de cálculo.
  - `src/controllers/`: orquesta la operación solicitada.
  - `src/services/`: contiene la lógica de suma y multiplicación.
- `server/python/`: backend Python con Flask y NumPy para realizar la misma operación.

## 🛠️ Tecnologías usadas

- Frontend: HTML, JavaScript y Tailwind CSS.
- Backend Node.js: Express y CORS.
- Backend Python: Flask y NumPy.
- Comunicación: JSON entre cliente y servidor.

## ▶️ Cómo usarlo

1. Abrir `client/index.html` en el navegador.
2. Elegir cuántas filas y columnas tendrá cada matriz.
3. Seleccionar si se desea sumar o multiplicar.
4. Generar las grillas y completar los valores.
5. Elegir el modo de cálculo:
   - `Local` para que el navegador realice la operación.
   - `Node` para usar el servidor de Node.js.
   - `Python` para usar el servidor de Flask.
6. Hacer clic en `Calcular Resultado`.

## ▶️ Cómo correr el servidor Node.js

1. Abrir una terminal en `server/js`.
2. Ejecutar:

```bash
npm install
npm run dev
```

3. El servidor quedará disponible en `http://localhost:3000`.

## ▶️ Cómo correr el servidor Python

1. Activar el entorno virtual en `server/python/env`.
2. Instalar dependencias si no están disponibles:

```bash
pip install -r requeriments.txt
```

3. Ejecutar:

```bash
python app.py
```

4. El servidor quedará disponible en `http://localhost:5000`.

## 💡 Valor del proyecto

Este sistema muestra una solución completa para aprender álgebra lineal básica con una experiencia práctica. Permite comparar fácilmente el cálculo directo en el navegador con el envío de datos a diferentes servidores, lo que hace al proyecto muy útil para entender cómo se comunican frontend y backend.

## 📌 Notas finales

El proyecto está pensado para ser simple, claro y didáctico. Cada módulo cumple una función concreta y permite demostrar de forma visual cómo operan las matrices en distintas tecnologías.
