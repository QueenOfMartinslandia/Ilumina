import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Power, Clock, MapPin, Calendar, Users } from "lucide-react";
import { Button } from "../components/ui/button";
import { Switch } from "../components/ui/switch";
import { Input } from "../components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";

type LightPost = {
  id: string;
  location: string;
  status: "on" | "off";
  lastMaintenance: string;
  reports: number;
  schedule?: {
    onTime: string;
    offTime: string;
  };
};

const mockPosts: LightPost[] = [
  {
    id: "P-001",
    location: "Av. Paulista, 1000",
    status: "on",
    lastMaintenance: "15/03/2026",
    reports: 3,
    schedule: { onTime: "18:00", offTime: "06:00" },
  },
  {
    id: "P-002",
    location: "Rua Augusta, 500",
    status: "off",
    lastMaintenance: "20/02/2026",
    reports: 5,
    schedule: { onTime: "18:00", offTime: "06:00" },
  },
  {
    id: "P-003",
    location: "Av. Faria Lima, 2500",
    status: "on",
    lastMaintenance: "10/03/2026",
    reports: 1,
    schedule: { onTime: "18:00", offTime: "06:00" },
  },
];

export default function ManagerControl() {
  const navigate = useNavigate();
  const [selectedPost, setSelectedPost] = useState<LightPost | null>(null);
  const [posts, setPosts] = useState<LightPost[]>(mockPosts);

  const togglePost = (postId: string) => {
    setPosts(
      posts.map((post) =>
        post.id === postId ? { ...post, status: post.status === "on" ? "off" : "on" } : post
      )
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/gestor")}
              className="hover:bg-gray-100 p-2 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-6 h-6 text-gray-700" />
            </button>
            <div>
              <h1 className="text-2xl text-gray-900">Controle Remoto</h1>
              <p className="text-sm text-gray-500">Gerencie postes e zonas individualmente</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-600">Sistema IoT Conectado</span>
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          </div>
        </div>
      </header>

      <div className="flex h-[calc(100vh-73px)]">
        {/* Mapa Interativo */}
        <div className="flex-1 relative">
          <div className="absolute inset-0 bg-[#1F2937] overflow-hidden">
            {/* Grid */}
            <div className="absolute inset-0 opacity-10">
              <svg width="100%" height="100%">
                <defs>
                  <pattern id="grid-control" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#fff" strokeWidth="0.5" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid-control)" />
              </svg>
            </div>

            {/* Ruas */}
            <svg className="absolute inset-0 w-full h-full">
              <line x1="10%" y1="30%" x2="90%" y2="30%" stroke="#374151" strokeWidth="6" />
              <line x1="10%" y1="50%" x2="90%" y2="50%" stroke="#374151" strokeWidth="8" />
              <line x1="10%" y1="70%" x2="90%" y2="70%" stroke="#374151" strokeWidth="6" />
              <line x1="30%" y1="10%" x2="30%" y2="90%" stroke="#374151" strokeWidth="5" />
              <line x1="50%" y1="10%" x2="50%" y2="90%" stroke="#374151" strokeWidth="5" />
              <line x1="70%" y1="10%" x2="70%" y2="90%" stroke="#374151" strokeWidth="6" />
            </svg>

            {/* Postes Interativos */}
            <div
              onClick={() => setSelectedPost(posts[0])}
              className={`absolute top-[35%] left-[40%] cursor-pointer group ${
                selectedPost?.id === "P-001" ? "z-20" : "z-10"
              }`}
            >
              <div className="relative">
                {posts[0].status === "on" && (
                  <div className="absolute -inset-8 bg-[#FCD34D] rounded-full blur-2xl opacity-40 animate-pulse" />
                )}
                <div
                  className={`relative w-4 h-4 rounded-full border-2 transition-all ${
                    posts[0].status === "on"
                      ? "bg-[#FCD34D] border-[#FCD34D] shadow-lg shadow-yellow-500/50"
                      : "bg-gray-600 border-gray-500"
                  } ${selectedPost?.id === "P-001" ? "scale-150" : "group-hover:scale-125"}`}
                />
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-white px-2 py-1 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap text-xs">
                  {posts[0].id} - {posts[0].location}
                </div>
              </div>
            </div>

            <div
              onClick={() => setSelectedPost(posts[1])}
              className={`absolute top-[55%] left-[60%] cursor-pointer group ${
                selectedPost?.id === "P-002" ? "z-20" : "z-10"
              }`}
            >
              <div className="relative">
                {posts[1].status === "on" && (
                  <div className="absolute -inset-8 bg-[#FCD34D] rounded-full blur-2xl opacity-40 animate-pulse" />
                )}
                <div
                  className={`relative w-4 h-4 rounded-full border-2 transition-all ${
                    posts[1].status === "on"
                      ? "bg-[#FCD34D] border-[#FCD34D] shadow-lg shadow-yellow-500/50"
                      : "bg-gray-600 border-gray-500"
                  } ${selectedPost?.id === "P-002" ? "scale-150" : "group-hover:scale-125"}`}
                />
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-white px-2 py-1 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap text-xs">
                  {posts[1].id} - {posts[1].location}
                </div>
              </div>
            </div>

            <div
              onClick={() => setSelectedPost(posts[2])}
              className={`absolute top-[65%] left-[35%] cursor-pointer group ${
                selectedPost?.id === "P-003" ? "z-20" : "z-10"
              }`}
            >
              <div className="relative">
                {posts[2].status === "on" && (
                  <div className="absolute -inset-8 bg-[#FCD34D] rounded-full blur-2xl opacity-40 animate-pulse" />
                )}
                <div
                  className={`relative w-4 h-4 rounded-full border-2 transition-all ${
                    posts[2].status === "on"
                      ? "bg-[#FCD34D] border-[#FCD34D] shadow-lg shadow-yellow-500/50"
                      : "bg-gray-600 border-gray-500"
                  } ${selectedPost?.id === "P-003" ? "scale-150" : "group-hover:scale-125"}`}
                />
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-white px-2 py-1 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap text-xs">
                  {posts[2].id} - {posts[2].location}
                </div>
              </div>
            </div>

            {/* Instruções */}
            {!selectedPost && (
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 text-white">
                  <MapPin className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p className="text-lg mb-2">Clique em um poste para controlar</p>
                  <p className="text-sm opacity-70">Selecione postes individuais no mapa</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Painel Lateral de Controle */}
        {selectedPost && (
          <div className="w-96 bg-white border-l border-gray-200 overflow-auto">
            <div className="p-6">
              {/* Header do Painel */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-xl text-gray-900 mb-1">{selectedPost.id}</h2>
                  <p className="text-sm text-gray-500 flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {selectedPost.location}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedPost(null)}
                  className="text-gray-400 hover:text-gray-600 text-xl"
                >
                  ✕
                </button>
              </div>

              {/* Controle Liga/Desliga */}
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Power className="w-5 h-5 text-[#1E40AF]" />
                    Controle Remoto
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-700 mb-1">Status Atual</p>
                      <p
                        className={`text-lg ${
                          selectedPost.status === "on" ? "text-green-600" : "text-gray-500"
                        }`}
                      >
                        {selectedPost.status === "on" ? "Ligado" : "Desligado"}
                      </p>
                    </div>
                    <Switch
                      checked={selectedPost.status === "on"}
                      onCheckedChange={() => togglePost(selectedPost.id)}
                      className="scale-125"
                    />
                  </div>
                  <Button
                    onClick={() => togglePost(selectedPost.id)}
                    className="w-full mt-4 bg-[#1E40AF] hover:bg-[#1E3A8A]"
                  >
                    {selectedPost.status === "on" ? "Desligar Agora" : "Ligar Agora"}
                  </Button>
                </CardContent>
              </Card>

              {/* Agendamento */}
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Clock className="w-5 h-5 text-[#1E40AF]" />
                    Agendamento Automático
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm text-gray-600 mb-2 block">Horário de Acionamento</label>
                      <Input
                        type="time"
                        defaultValue={selectedPost.schedule?.onTime}
                        className="w-full"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-gray-600 mb-2 block">Horário de Desligamento</label>
                      <Input
                        type="time"
                        defaultValue={selectedPost.schedule?.offTime}
                        className="w-full"
                      />
                    </div>
                    <Button variant="outline" className="w-full">
                      Salvar Agendamento
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Histórico e Info */}
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-[#1E40AF]" />
                    Informações
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="text-sm text-gray-600">Última Manutenção</span>
                      <span className="text-sm text-gray-900">{selectedPost.lastMaintenance}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="text-sm text-gray-600">Relatos Recebidos</span>
                      <span className="text-sm text-gray-900">{selectedPost.reports}</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="text-sm text-gray-600">Tipo de Lâmpada</span>
                      <span className="text-sm text-green-600">LED 150W</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Ação de Manutenção */}
              <Button
                variant="outline"
                className="w-full border-[#10B981] text-[#10B981] hover:bg-green-50"
              >
                <Users className="w-4 h-4 mr-2" />
                Enviar Equipe de Manutenção
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
