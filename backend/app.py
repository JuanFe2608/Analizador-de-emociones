from flask import Flask, request, jsonify
from flask_cors import CORS  
import joblib
import json

app = Flask(__name__)

# Cargar modelo y vectorizador
modelo = joblib.load('modelo_entrenado.pkl')
vectorizador = joblib.load('vectorizer.pkl')
CORS(app, origins=["http://localhost:5173"])
@app.route('/analizar', methods=['POST'])
def analizar():
    data = request.get_json()
    texto = data.get("comentario")

    if not texto:
        return jsonify({'error': 'No se recibió texto'}), 400

    vector = vectorizador.transform([texto])
    prediccion = modelo.predict(vector)

    return jsonify({'sentimiento': int(prediccion[0])})

@app.route('/estadisticas', methods=['GET'])
def estadisticas():
    import json
    try:
        with open("metricas_modelo.json", "r") as f:
            data = json.load(f)
        return jsonify(data)
    except FileNotFoundError:
        return jsonify({"error": "Archivo de métricas no encontrado"}), 404


if __name__ == '__main__':
    app.run(debug=True)

