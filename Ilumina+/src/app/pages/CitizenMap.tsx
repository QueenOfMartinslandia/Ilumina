import { useState } from "react";
import { useNavigate } from "react-router";
import {
  MapPin,
  Plus,
  User,
  List,
  Crosshair,
  Clock,
  CheckCircle2,
  AlertCircle,
  Moon,
  Sun,
  Lightbulb,
  Award,
  Settings,
  Bell,
  Info,
  LogOut,
  ChevronRight,
  TrendingUp,
  Camera,
  Search
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent } from "../components/ui/card";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import SearchOverlay from "../components/SearchOverlay";
import ReportDetailsSheet from "../components/ReportDetailsSheet";
import PhotoPickerSheet from "../components/PhotoPickerSheet";
import { motion } from "motion/react";

// Mock data para relatórios do usuário
const userReports = [
  {
    id: 1,
    address: "Av. Paulista, 1000",
    type: "dark",
    typeLabel: "Ponto Escuro",
    status: "pending",
    statusLabel: "Em Análise",
    date: "Ontem, 19:30",
    protocol: "ILU-2026-001534",
    image: "https://images.unsplash.com/photo-1562115941-5bac1177afde?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwc3RyZWV0JTIwbm8lMjBsaWdodHxlbnwxfHx8fDE3NzU2NTk2NDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 2,
    address: "Rua Augusta, 500",
    type: "broken",
    typeLabel: "Lâmpada Queimada",
    status: "resolved",
    statusLabel: "Resolvido",
    date: "15/03/2026",
    protocol: "ILU-2026-001425",
    image: "https://images.unsplash.com/photo-1647678803694-a3bd223e4414?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicm9rZW4lMjBzdHJlZXRsaWdodCUyMHBvbGV8ZW58MXx8fHwxNzc1NjU5NjQxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 3,
    address: "Rua das Flores, 123",
    type: "daylight",
    typeLabel: "Luz Acesa de Dia",
    status: "pending",
    statusLabel: "Em Análise",
    date: "10/03/2026",
    protocol: "ILU-2026-001398",
    image: "https://images.unsplash.com/photo-1690178795492-3a8b1a7f935c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJlZXQlMjBsaWdodCUyMG5pZ2h0JTIwY2l0eXxlbnwxfHx8fDE3NzU2NTk2NDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
];

export default function CitizenMap() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"map" | "reports" | "profile">("map");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedReport, setSelectedReport] = useState<typeof userReports[0] | null>(null);
  const [isPhotoPickerOpen, setIsPhotoPickerOpen] = useState(false);
  const [filterStatus, setFilterStatus] = useState<"all" | "pending" | "resolved">("all");

  // Função para renderizar o conteúdo baseado na aba ativa
  const renderContent = () => {
    if (activeTab === "reports") {
      return renderReportsTab();
    } else if (activeTab === "profile") {
      return renderProfileTab();
    } else {
      return renderMapTab();
    }
  };

  // Aba de Mapa
  const renderMapTab = () => (
    <>
      {/* Barra de pesquisa */}
      <div className="bg-white p-4 shadow-sm z-10">
        <div className="max-w-2xl mx-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 z-10" />
            <Input
              type="text"
              placeholder="Buscar endereço ou local..."
              className="w-full pl-10 h-11 rounded-xl border-gray-200 cursor-pointer"
              onFocus={() => setIsSearchOpen(true)}
              readOnly
            />
          </div>
        </div>
      </div>

      {/* Mapa simulado com pontos */}
      <div className="flex-1 relative overflow-hidden">
        {/* Background do mapa (dark mode) */}
        <div className="absolute inset-0 bg-[#1F2937]">
          {/* Grid pattern para simular mapa */}
          <div className="absolute inset-0 opacity-20">
            <svg width="100%" height="100%">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#fff" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>

          {/* Ruas simuladas */}
          <svg className="absolute inset-0 w-full h-full">
            <line x1="10%" y1="30%" x2="90%" y2="30%" stroke="#374151" strokeWidth="4" />
            <line x1="10%" y1="50%" x2="90%" y2="50%" stroke="#374151" strokeWidth="6" />
            <line x1="10%" y1="70%" x2="90%" y2="70%" stroke="#374151" strokeWidth="4" />
            <line x1="30%" y1="10%" x2="30%" y2="90%" stroke="#374151" strokeWidth="4" />
            <line x1="50%" y1="10%" x2="50%" y2="90%" stroke="#374151" strokeWidth="4" />
            <line x1="70%" y1="10%" x2="70%" y2="90%" stroke="#374151" strokeWidth="5" />
          </svg>

          {/* Pontos de relato no mapa */}
          <div className="absolute top-[35%] left-[40%] w-6 h-6 bg-[#FCD34D] rounded-full shadow-lg shadow-yellow-500/50 animate-pulse" />
          <div className="absolute top-[55%] left-[60%] w-6 h-6 bg-[#FCD34D] rounded-full shadow-lg shadow-yellow-500/50" />
          <div className="absolute top-[65%] left-[35%] w-6 h-6 bg-[#10B981] rounded-full shadow-lg shadow-green-500/50" />
          <div className="absolute top-[25%] left-[70%] w-5 h-5 bg-[#EF4444] rounded-full shadow-lg shadow-red-500/50 animate-pulse" />
          <div className="absolute top-[75%] left-[55%] w-5 h-5 bg-[#FCD34D] rounded-full shadow-lg shadow-yellow-500/50" />

          {/* Ponto de localização atual do usuário */}
          <div className="absolute top-[50%] left-[50%] transform -translate-x-1/2 -translate-y-1/2">
            <div className="relative">
              <div className="absolute inset-0 bg-[#1E40AF] rounded-full animate-ping opacity-75 w-8 h-8" />
              <div className="relative bg-[#1E40AF] rounded-full w-4 h-4 border-4 border-white shadow-lg" />
            </div>
          </div>

          {/* Botão de Centralizar Localização */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="absolute bottom-28 right-6 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-shadow"
          >
            <Crosshair className="w-6 h-6 text-[#1E40AF]" />
          </motion.button>

          {/* Legenda */}
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 bg-[#FCD34D] rounded-full" />
              <span className="text-xs text-gray-700">Relatados</span>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 bg-[#10B981] rounded-full" />
              <span className="text-xs text-gray-700">Resolvidos</span>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 bg-[#EF4444] rounded-full" />
              <span className="text-xs text-gray-700">Urgente</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[#1E40AF] rounded-full" />
              <span className="text-xs text-gray-700">Você</span>
            </div>
          </div>
        </div>

        {/* Botão flutuante para novo relato */}
        <motion.button
          onClick={() => navigate("/relatar")}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="absolute bottom-24 right-6 bg-[#FCD34D] text-[#1F2937] rounded-full p-4 shadow-2xl hover:scale-110 transition-transform duration-200 group z-10"
        >
          <Plus className="w-8 h-8" strokeWidth={2.5} />
          <span className="absolute bottom-full right-0 mb-2 bg-[#1F2937] text-white px-3 py-1 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
            Relatar Problema
          </span>
        </motion.button>
      </div>
    </>
  );

  // Aba de Relatos
  const renderReportsTab = () => {
    const filteredReports =
      filterStatus === "all"
        ? userReports
        : userReports.filter((r) => r.status === filterStatus);

    return (
      <>
        {/* Header */}
        <div className="bg-[#1E40AF] text-white p-4 shadow-md">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-xl mb-1">Meus Relatos</h2>
            <p className="text-sm text-white/80">Acompanhe o status dos seus pedidos</p>
          </div>
        </div>

        {/* Filtros */}
        <div className="bg-white p-4 border-b border-gray-200">
          <div className="max-w-2xl mx-auto flex gap-2 overflow-x-auto">
            <button
              onClick={() => setFilterStatus("all")}
              className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-colors ${
                filterStatus === "all"
                  ? "bg-[#1E40AF] text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Todos
            </button>
            <button
              onClick={() => setFilterStatus("pending")}
              className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-colors ${
                filterStatus === "pending"
                  ? "bg-[#FCD34D] text-gray-900"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Pendentes
            </button>
            <button
              onClick={() => setFilterStatus("resolved")}
              className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-colors ${
                filterStatus === "resolved"
                  ? "bg-[#10B981] text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Resolvidos
            </button>
          </div>
        </div>

        {/* Lista de Relatos */}
        <div className="flex-1 bg-gray-50 overflow-auto">
          <div className="max-w-2xl mx-auto p-4 space-y-3">
            {filteredReports.map((report) => (
              <motion.div
                key={report.id}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                <Card
                  className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => setSelectedReport(report)}
                >
                  <CardContent className="p-0">
                <div className="flex gap-3 p-4">
                  {/* Thumbnail */}
                  <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                    <ImageWithFallback
                      src={report.image}
                      alt={report.typeLabel}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <h3 className="text-sm text-gray-900 truncate pr-2">
                        {report.address}
                      </h3>
                      <span
                        className={`text-xs px-2 py-1 rounded-full whitespace-nowrap ${
                          report.status === "resolved"
                            ? "bg-green-100 text-green-700"
                            : report.status === "pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {report.statusLabel}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 mb-2">
                      {report.type === "dark" && (
                        <Moon className="w-4 h-4 text-gray-500" />
                      )}
                      {report.type === "broken" && (
                        <Lightbulb className="w-4 h-4 text-gray-500" />
                      )}
                      {report.type === "daylight" && (
                        <Sun className="w-4 h-4 text-gray-500" />
                      )}
                      <span className="text-xs text-gray-600">{report.typeLabel}</span>
                    </div>

                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <Clock className="w-3 h-3" />
                      {report.date}
                    </div>
                  </div>
                </div>

                {/* Progress bar para status pending */}
                {report.status === "pending" && (
                  <div className="px-4 pb-4">
                    <div className="bg-gray-200 rounded-full h-1.5 overflow-hidden">
                      <div className="bg-[#FCD34D] h-full w-2/3 rounded-full animate-pulse" />
                    </div>
                    <p className="text-xs text-gray-500 mt-1">Equipe analisando...</p>
                  </div>
                )}

                {/* Mensagem de sucesso para resolved */}
                {report.status === "resolved" && (
                  <div className="px-4 pb-4 flex items-center gap-2 text-green-600">
                    <CheckCircle2 className="w-4 h-4" />
                    <p className="text-xs">Problema resolvido! Obrigado por contribuir.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Empty State */}
      {filteredReports.length === 0 && (
        <div className="flex flex-col items-center justify-center h-full px-6 text-center">
          <div className="bg-[#FCD34D]/10 rounded-full p-6 mb-4">
            <Lightbulb className="w-16 h-16 text-[#FCD34D]" />
          </div>
          <h3 className="text-xl text-gray-900 mb-2">Nenhum relato encontrado</h3>
          <p className="text-gray-600 mb-6">
            Não há relatos com este filtro.
          </p>
        </div>
      )}
    </div>
  </>
);
};

  // Aba de Perfil
  const renderProfileTab = () => (
    <>
      {/* Header com gradiente */}
      <div className="bg-gradient-to-br from-[#1E40AF] to-[#1E3A8A] text-white p-6 pb-20 shadow-md">
        <div className="max-w-2xl mx-auto text-center">
          {/* Avatar */}
          <div className="relative w-24 h-24 rounded-full mx-auto mb-4 border-4 border-white shadow-xl overflow-hidden bg-gray-200">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1724435811349-32d27f4d5806?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjBhdmF0YXIlMjBwcm9maWxlfGVufDF8fHx8MTc3NTY0NTAxNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Perfil"
              className="w-full h-full object-cover"
            />
            {/* Botão de editar foto */}
            <button
              onClick={() => setIsPhotoPickerOpen(true)}
              className="absolute bottom-0 right-0 bg-[#1E40AF] rounded-full p-2 border-2 border-white shadow-lg hover:bg-[#1E3A8A] transition-colors"
            >
              <Camera className="w-4 h-4 text-white" />
            </button>
          </div>
          <h2 className="text-2xl mb-1">Maria Silva</h2>
          <p className="text-sm text-white/80">maria.silva@email.com</p>
        </div>
      </div>

      {/* Conteúdo */}
      <div className="flex-1 bg-gray-50 overflow-auto -mt-12">
        <div className="max-w-2xl mx-auto px-4 pb-8">
          {/* Card de Conquistas/Gamificação */}
          <Card className="mb-6 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Award className="w-5 h-5 text-[#FCD34D]" />
                <h3 className="text-lg text-gray-900">Seu Impacto</h3>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="bg-blue-50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-2">
                    <List className="w-8 h-8 text-[#1E40AF]" />
                  </div>
                  <p className="text-2xl text-gray-900 mb-1">15</p>
                  <p className="text-xs text-gray-600">Relatos Feitos</p>
                </div>

                <div className="text-center">
                  <div className="bg-green-50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-2">
                    <CheckCircle2 className="w-8 h-8 text-[#10B981]" />
                  </div>
                  <p className="text-2xl text-gray-900 mb-1">10</p>
                  <p className="text-xs text-gray-600">Resolvidos</p>
                </div>

                <div className="text-center">
                  <div className="bg-yellow-50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-2">
                    <TrendingUp className="w-8 h-8 text-[#FCD34D]" />
                  </div>
                  <p className="text-2xl text-gray-900 mb-1">85%</p>
                  <p className="text-xs text-gray-600">Taxa Sucesso</p>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Contribuição para a cidade</span>
                  <button
                    onClick={() => navigate("/ranking")}
                    className="text-[#10B981] flex items-center gap-1 hover:underline"
                  >
                    <span className="text-lg">🏆</span> Top 10%
                  </button>
                </div>
              </div>

              {/* Badges de Gamificação */}
              <div className="mt-4 pt-4 border-t border-gray-100">
                <h4 className="text-sm text-gray-600 mb-3">Conquistas</h4>
                <div className="flex gap-3 overflow-x-auto pb-2">
                  <div className="flex flex-col items-center min-w-[60px]">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center shadow-lg mb-1">
                      <span className="text-2xl">🌟</span>
                    </div>
                    <span className="text-xs text-gray-600 text-center">Iniciante</span>
                  </div>
                  <div className="flex flex-col items-center min-w-[60px]">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center shadow-lg mb-1">
                      <span className="text-2xl">🤝</span>
                    </div>
                    <span className="text-xs text-gray-600 text-center">Colaborador</span>
                  </div>
                  <div className="flex flex-col items-center min-w-[60px]">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center shadow-lg mb-1">
                      <span className="text-2xl">🛡️</span>
                    </div>
                    <span className="text-xs text-gray-600 text-center">Guardião</span>
                  </div>
                  <div className="flex flex-col items-center min-w-[60px]">
                    <div className="w-14 h-14 rounded-full bg-gray-200 flex items-center justify-center shadow-md mb-1">
                      <span className="text-2xl opacity-30">🔒</span>
                    </div>
                    <span className="text-xs text-gray-400 text-center">Bloqueado</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Menu de Configurações */}
          <Card className="shadow-lg">
            <CardContent className="p-0">
              <button
                onClick={() => navigate("/perfil/editar")}
                className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors border-b border-gray-100"
              >
                <div className="flex items-center gap-3">
                  <User className="w-5 h-5 text-gray-600" />
                  <span className="text-gray-900">Meus Dados</span>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>

              <button
                onClick={() => navigate("/notificacoes")}
                className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors border-b border-gray-100"
              >
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Bell className="w-5 h-5 text-gray-600" />
                    <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
                  </div>
                  <span className="text-gray-900">Notificações</span>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>

              <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <Settings className="w-5 h-5 text-gray-600" />
                  <span className="text-gray-900">Configurações</span>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>

              <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <Info className="w-5 h-5 text-gray-600" />
                  <span className="text-gray-900">Sobre o App</span>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>

              <button
                onClick={() => navigate("/login")}
                className="w-full flex items-center justify-between p-4 hover:bg-red-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <LogOut className="w-5 h-5 text-red-600" />
                  <span className="text-red-600">Sair</span>
                </div>
                <ChevronRight className="w-5 h-5 text-red-400" />
              </button>
            </CardContent>
          </Card>

          <p className="text-center text-xs text-gray-500 mt-6">
            Versão 1.0.0 • Ilumina+ © 2026
          </p>
        </div>
      </div>
    </>
  );

  return (
    <div className="flex flex-col h-screen bg-white">
      {/* Renderizar conteúdo baseado na aba ativa */}
      {renderContent()}

      {/* Navegação inferior (Tabs) */}
      <div className="bg-white border-t border-gray-200 px-4 py-2 safe-area-bottom shadow-lg">
        <div className="flex justify-around items-center max-w-2xl mx-auto">
          <button
            onClick={() => setActiveTab("map")}
            className={`flex flex-col items-center py-2 px-4 rounded-lg transition-colors ${
              activeTab === "map" ? "text-[#1E40AF] bg-blue-50" : "text-gray-500"
            }`}
          >
            <MapPin className="w-6 h-6 mb-1" />
            <span className="text-xs">Mapa</span>
          </button>

          <button
            onClick={() => setActiveTab("reports")}
            className={`flex flex-col items-center py-2 px-4 rounded-lg transition-colors ${
              activeTab === "reports" ? "text-[#1E40AF] bg-blue-50" : "text-gray-500"
            }`}
          >
            <List className="w-6 h-6 mb-1" />
            <span className="text-xs">Meus Relatos</span>
          </button>

          <button
            onClick={() => setActiveTab("profile")}
            className={`flex flex-col items-center py-2 px-4 rounded-lg transition-colors ${
              activeTab === "profile" ? "text-[#1E40AF] bg-blue-50" : "text-gray-500"
            }`}
          >
            <User className="w-6 h-6 mb-1" />
            <span className="text-xs">Perfil</span>
          </button>
        </div>
      </div>

      {/* Overlays e Sheets */}
      <SearchOverlay
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSelectLocation={(location) => {
          setSearchQuery(location);
        }}
      />

      <ReportDetailsSheet
        isOpen={selectedReport !== null}
        onClose={() => setSelectedReport(null)}
        report={selectedReport}
      />

      <PhotoPickerSheet
        isOpen={isPhotoPickerOpen}
        onClose={() => setIsPhotoPickerOpen(false)}
        onSelectOption={(option) => {
          console.log("Selected:", option);
          // Aqui você implementaria a lógica de câmera/galeria
        }}
      />
    </div>
  );
}