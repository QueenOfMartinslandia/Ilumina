import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Camera, MapPin, Moon, Sun, Lightbulb } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";

export default function ReportForm() {
  const navigate = useNavigate();
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [location, setLocation] = useState("Av. Paulista, 1000 - São Paulo, SP");
  const [description, setDescription] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);

  const problemTypes = [
    {
      id: "dark",
      label: "Ponto Escuro",
      icon: Moon,
      description: "Local sem iluminação",
      color: "bg-[#EF4444]",
    },
    {
      id: "daylight",
      label: "Luz Acesa de Dia",
      icon: Sun,
      description: "Desperdício de energia",
      color: "bg-[#FCD34D]",
    },
    {
      id: "broken",
      label: "Lâmpada Queimada",
      icon: Lightbulb,
      description: "Necessita manutenção",
      color: "bg-[#F97316]",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedType) {
      navigate("/confirmacao");
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-[#1E40AF] text-white px-4 py-4 shadow-md">
        <div className="max-w-2xl mx-auto flex items-center gap-3">
          <button onClick={() => navigate("/mapa")} className="hover:bg-white/10 p-2 rounded-lg">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl">Novo Relato</h1>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="max-w-2xl mx-auto p-4 pb-8">
        {/* Seletor de Tipo de Problema */}
        <div className="mb-6">
          <label className="block mb-3 text-gray-700">
            Tipo de Problema
          </label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {problemTypes.map((type) => {
              const Icon = type.icon;
              return (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => setSelectedType(type.id)}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    selectedType === type.id
                      ? "border-[#1E40AF] bg-blue-50 shadow-lg scale-105"
                      : "border-gray-200 hover:border-gray-300 hover:shadow-md"
                  }`}
                >
                  <div className={`${type.color} w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-sm mb-1 text-gray-900">{type.label}</h3>
                  <p className="text-xs text-gray-500">{type.description}</p>
                </button>
              );
            })}
          </div>
          {selectedType && (
            <p className="mt-2 text-sm text-[#10B981] flex items-center gap-1">
              <span className="inline-block w-2 h-2 bg-[#10B981] rounded-full"></span>
              Tipo selecionado
            </p>
          )}
        </div>

        {/* Localização */}
        <div className="mb-6">
          <label className="block mb-2 text-gray-700">
            Localização
          </label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="pl-10"
              placeholder="Digite o endereço"
            />
          </div>
          <p className="mt-1 text-xs text-gray-500">
            📍 Localização atual detectada
          </p>
        </div>

        {/* Upload de Foto */}
        <div className="mb-6">
          <label className="block mb-2 text-gray-700">
            Foto (opcional)
          </label>
          <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-[#1E40AF] transition-colors cursor-pointer">
            <input
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
              className="hidden"
              id="photo-upload"
            />
            <label htmlFor="photo-upload" className="cursor-pointer">
              {photo ? (
                <div className="relative">
                  <img src={photo} alt="Preview" className="max-h-48 mx-auto rounded-lg" />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      setPhoto(null);
                    }}
                    className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600"
                  >
                    ✕
                  </button>
                </div>
              ) : (
                <>
                  <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Camera className="w-8 h-8 text-gray-400" />
                  </div>
                  <p className="text-sm text-gray-600 mb-1">Adicionar Foto</p>
                  <p className="text-xs text-gray-400">Toque para tirar uma foto ou escolher da galeria</p>
                </>
              )}
            </label>
          </div>
        </div>

        {/* Descrição */}
        <div className="mb-8">
          <label className="block mb-2 text-gray-700">
            Descrição (opcional)
          </label>
          <Textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Adicione detalhes sobre o problema..."
            rows={4}
            className="resize-none"
          />
        </div>

        {/* Botão de Envio */}
        <Button
          type="submit"
          disabled={!selectedType}
          className="w-full bg-[#1E40AF] hover:bg-[#1E3A8A] text-white py-6 rounded-xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Enviar Relato
        </Button>

        <p className="text-center text-xs text-gray-500 mt-4">
          Seu relato será analisado pela equipe de gestão em até 24 horas
        </p>
      </form>
    </div>
  );
}
