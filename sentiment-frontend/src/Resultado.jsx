const emociones = ["tristeza", "alegría", "amor", "enojo", "miedo", "sorpresa"];

export default function Resultado({ sentimiento }) {
  if (sentimiento === null) return null;

  return (
    <div className="mt-6 text-center bg-[#e0e7ff] rounded-lg py-4 shadow">
      <h3 className="text-lg font-medium text-[#1e3a8a]">Sentimiento detectado:</h3>
      <p className="text-2xl font-bold text-[#4338ca] mt-2">{emociones[sentimiento]}</p>
    </div>
  );
}
