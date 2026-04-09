import { useState } from "react";
import { useNavigate } from "react-router";
import { 
  LayoutDashboard, 
  Map, 
  Wrench, 
  FileText, 
  AlertTriangle,
  Zap,
  Lightbulb,
  TrendingUp,
  Clock,
  CheckCircle2
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";

// Mock data
const stats = {
  activeReports: 24,
  monthlyConsumption: 85420,
  efficientLights: 1247,
  pendingMaintenance: 8,
};

const criticalPoints = [
  { id: 1, location: "Av. Paulista, 1000", type: "Ponto Escuro", waitTime: "2 dias", priority: "high" },
  { id: 2, location: "Rua Augusta, 500", type: "Lâmpada Queimada", waitTime: "1 dia", priority: "high" },
  { id: 3, location: "Av. Faria Lima, 2500", type: "Luz Acesa de Dia", waitTime: "3 horas", priority: "medium" },
  { id: 4, location: "Rua Consolação, 800", type: "Ponto Escuro", waitTime: "5 dias", priority: "critical" },
];

export default function ManagerDashboard() {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("overview");

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-[#1E40AF] text-white flex flex-col">
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <Lightbulb className="w-8 h-8 text-[#FCD34D]" />
            <div>
              <h1 className="text-xl">Ilumina+</h1>
              <p className="text-xs text-white/60">Painel Gestor</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4">
          <button
            onClick={() => setActiveSection("overview")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-colors ${
              activeSection === "overview" ? "bg-white/10 text-white" : "text-white/70 hover:bg-white/5"
            }`}
          >
            <LayoutDashboard className="w-5 h-5" />
            <span>Visão Geral</span>
          </button>

          <button
            onClick={() => navigate("/gestor/controle")}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 text-white/70 hover:bg-white/5 transition-colors"
          >
            <Map className="w-5 h-5" />
            <span>Mapa Ativo</span>
          </button>

          <button
            onClick={() => setActiveSection("maintenance")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-colors ${
              activeSection === "maintenance" ? "bg-white/10 text-white" : "text-white/70 hover:bg-white/5"
            }`}
          >
            <Wrench className="w-5 h-5" />
            <span>Manutenção</span>
          </button>

          <button
            onClick={() => setActiveSection("reports")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              activeSection === "reports" ? "bg-white/10 text-white" : "text-white/70 hover:bg-white/5"
            }`}
          >
            <FileText className="w-5 h-5" />
            <span>Relatórios</span>
          </button>
        </nav>

        <div className="p-4 border-t border-white/10">
          <div className="bg-white/5 rounded-lg p-3">
            <p className="text-xs text-white/60 mb-1">Status do Sistema</p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#10B981] rounded-full animate-pulse" />
              <span className="text-sm">Operacional</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <header className="bg-white border-b border-gray-200 px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl text-gray-900">Dashboard de Controle</h2>
              <p className="text-sm text-gray-500">Monitore e gerencie a iluminação urbana</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-600">
                {new Date().toLocaleDateString("pt-BR", { 
                  weekday: "long", 
                  year: "numeric", 
                  month: "long", 
                  day: "numeric" 
                })}
              </span>
            </div>
          </div>
        </header>

        <div className="p-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="border-l-4 border-l-[#EF4444]">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm text-gray-600">Relatos Ativos</CardTitle>
                <AlertTriangle className="w-5 h-5 text-[#EF4444]" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl text-gray-900 mb-1">{stats.activeReports}</div>
                <p className="text-xs text-gray-500">+3 nas últimas 24h</p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-[#FCD34D]">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm text-gray-600">Consumo Mensal</CardTitle>
                <Zap className="w-5 h-5 text-[#FCD34D]" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl text-gray-900 mb-1">{stats.monthlyConsumption.toLocaleString()} kWh</div>
                <p className="text-xs text-green-600 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  -12% vs mês anterior
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-[#10B981]">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm text-gray-600">Lâmpadas Eficientes</CardTitle>
                <Lightbulb className="w-5 h-5 text-[#10B981]" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl text-gray-900 mb-1">{stats.efficientLights}</div>
                <p className="text-xs text-gray-500">LED instaladas</p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-[#1E40AF]">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm text-gray-600">Pendente Manutenção</CardTitle>
                <Clock className="w-5 h-5 text-[#1E40AF]" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl text-gray-900 mb-1">{stats.pendingMaintenance}</div>
                <p className="text-xs text-gray-500">Requer atenção</p>
              </CardContent>
            </Card>
          </div>

          {/* Mapa de Calor e Pontos Críticos */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Mapa de Calor */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Map className="w-5 h-5 text-[#1E40AF]" />
                  Mapa de Calor - Áreas Críticas
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative bg-[#1F2937] rounded-xl overflow-hidden h-96">
                  {/* Grid background */}
                  <div className="absolute inset-0 opacity-10">
                    <svg width="100%" height="100%">
                      <defs>
                        <pattern id="grid-manager" width="30" height="30" patternUnits="userSpaceOnUse">
                          <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#fff" strokeWidth="0.5" />
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill="url(#grid-manager)" />
                    </svg>
                  </div>

                  {/* Heat zones */}
                  <div className="absolute top-[20%] left-[30%] w-40 h-40 bg-[#EF4444] rounded-full blur-3xl opacity-60" />
                  <div className="absolute top-[60%] left-[60%] w-32 h-32 bg-[#EF4444] rounded-full blur-3xl opacity-50" />
                  <div className="absolute top-[40%] left-[70%] w-24 h-24 bg-[#FCD34D] rounded-full blur-3xl opacity-40" />
                  <div className="absolute top-[70%] left-[20%] w-28 h-28 bg-[#FCD34D] rounded-full blur-2xl opacity-40" />

                  {/* Ruas */}
                  <svg className="absolute inset-0 w-full h-full">
                    <line x1="10%" y1="30%" x2="90%" y2="30%" stroke="#374151" strokeWidth="4" />
                    <line x1="10%" y1="50%" x2="90%" y2="50%" stroke="#374151" strokeWidth="6" />
                    <line x1="10%" y1="70%" x2="90%" y2="70%" stroke="#374151" strokeWidth="4" />
                    <line x1="30%" y1="10%" x2="30%" y2="90%" stroke="#374151" strokeWidth="4" />
                    <line x1="50%" y1="10%" x2="50%" y2="90%" stroke="#374151" strokeWidth="4" />
                    <line x1="70%" y1="10%" x2="70%" y2="90%" stroke="#374151" strokeWidth="5" />
                  </svg>

                  {/* Legend */}
                  <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-3 h-3 bg-[#EF4444] rounded-full" />
                      <span className="text-xs text-gray-700">Crítico</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-[#FCD34D] rounded-full" />
                      <span className="text-xs text-gray-700">Moderado</span>
                    </div>
                  </div>

                  <Button
                    onClick={() => navigate("/gestor/controle")}
                    className="absolute top-4 right-4 bg-[#1E40AF] hover:bg-[#1E3A8A]"
                  >
                    Ver Mapa Completo
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Pontos Críticos */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-[#EF4444]" />
                  Pontos Críticos
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {criticalPoints.map((point) => (
                    <div
                      key={point.id}
                      className="border border-gray-200 rounded-lg p-3 hover:shadow-md transition-shadow cursor-pointer"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <p className="text-sm text-gray-900 mb-1">{point.location}</p>
                          <p className="text-xs text-gray-500">{point.type}</p>
                        </div>
                        <span
                          className={`text-xs px-2 py-1 rounded-full ${
                            point.priority === "critical"
                              ? "bg-red-100 text-red-700"
                              : point.priority === "high"
                              ? "bg-orange-100 text-orange-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          {point.priority === "critical" ? "Crítico" : point.priority === "high" ? "Alto" : "Médio"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {point.waitTime}
                        </span>
                        <Button size="sm" variant="outline" className="text-xs h-7">
                          Ação
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
