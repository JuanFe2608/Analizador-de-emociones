import { useState } from 'react';

export default function ComentarioForm({ onResultado }) {
  const [comentario, setComentario] = useState("");

  const enviarComentario = async () => {
    const res = await fetch("http://localhost:5000/analizar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ comentario })
    });
    const data = await res.json();
    onResultado(data.sentimiento);
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4 text-[#1e3a8a]">Escribe un comentario</h2>
      <textarea
        rows="4"
        value={comentario}
        onChange={(e) => setComentario(e.target.value)}
        className="w-full p-3 rounded-md border border-[#a5b4fc] focus:outline-none focus:ring-2 focus:ring-[#6366f1] bg-white/90 shadow-inner"
        placeholder="Ej: Me encantó este producto"
      />
      <button
        onClick={enviarComentario}
        className="mt-4 bg-[#6366f1] hover:bg-[#4f46e5] text-white font-semibold px-6 py-2 rounded-md shadow transition"
      >
        Analizar
      </button>
    </div>
  );
}
