from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np

app = Flask(__name__)
# Configuramos el CORS igual que en Node
CORS(app, resources={r"/*": {"origins": "http://127.0.0.1:5500"}})

@app.route('/api/calculate', methods=['POST'])
def calculate():
    data = request.json
    # Convertimos las listas de JS a arrays de NumPy
    matrix_a = np.array(data.get('matrixA'))
    matrix_b = np.array(data.get('matrixB'))
    operation = data.get('operation')

    try:
        if operation == 'sum':
            # Suma directa: NumPy suma elemento por elemento
            result = matrix_a + matrix_b
        elif operation == 'mult':
            # El símbolo '@' es el operador de multiplicación de matrices en Python
            result = matrix_a @ matrix_b
        else:
            return jsonify({"error": "Operación no válida"}), 400

        # Convertimos el resultado de NumPy de vuelta a lista común para enviarlo
        return jsonify({"data": result.tolist()})

    except Exception as e:
        return jsonify({"error": str(e)}), 400

if __name__ == '__main__':
    # Flask corre por defecto en el puerto 5000
    app.run(port=5000, debug=True)