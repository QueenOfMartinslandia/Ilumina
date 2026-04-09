import { useNavigate } from "react-router";
import { ArrowLeft, CheckCircle2, AlertCircle, Truck, MessageSquare, Bell } from "lucide-react";
import { motion } from "motion/react";
import { Card, CardContent } from "../components/ui/card";

const notifications = [
  {
    id: 1,
    type: "resolved",
    icon: CheckCircle2,
    iconColor: "text-green-600",
    bgColor: "bg-green-50",
    title: "Problema resolvido!",
    message: "Seu relato na Av. Paulista, 1000 foi resolvido pela equipe.",
    time: "2 horas atrás",
    protocol: "ILU-2026-001534",
  },
  {
    id: 2,
    type: "onway",
    icon: Truck,
    iconColor: "text-blue-600",
    bgColor: "bg-blue-50",
    title: "Equipe a caminho",
    message: "A equipe de manutenção está indo até a Rua Augusta, 500.",
    time: "5 horas atrás",
    protocol: "ILU-2026-001425",
  },
  {
    id: 3,
    type: "analyzing",
    icon: AlertCircle,
    iconColor: "text-yellow-600",
    bgColor: "bg-yellow-50",
    title: "Em análise",
    message: "A prefeitura está analisando seu relato na Rua das Flores, 123.",
    time: "1 dia atrás",
    protocol: "ILU-2026-001398",
  },
  {
    id: 4,
    type: "message",
    icon: MessageSquare,
    iconColor: "text-purple-600",
    bgColor: "bg-purple-50",
    title: "Nova mensagem da prefeitura",
    message: 'A prefeitura respondeu: "Obrigado pelo relato. Vamos verificar."',
    time: "2 dias atrás",
    protocol: "ILU-2026-001320",
  },
  {
    id: 5,
    type: "resolved",
    icon: CheckCircle2,
    iconColor: "text-green-600",
    bgColor: "bg-green-50",
    title: "Problema resolvido!",
    message: "Seu relato na Rua XV de Novembro foi resolvido.",
    time: "3 dias atrás",
    protocol: "ILU-2026-001285",
  },
  {
    id: 6,
    type: "analyzing",
    icon: AlertCircle,
    iconColor: "text-yellow-600",
    bgColor: "bg-yellow-50",
    title: "Relato recebido",
    message: "Seu relato foi recebido e está em análise.",
    time: "4 dias atrás",
    protocol: "ILU-2026-001256",
  },
];

export default function Notifications() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-[#1E40AF] text-white p-4 shadow-md">
        <div className="max-w-2xl mx-auto flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="flex-1">
            <h1 className="text-xl">Notificações</h1>
            <p className="text-sm text-white/80">Acompanhe suas atualizações</p>
          </div>
          <Bell className="w-6 h-6" />
        </div>
      </div>

      {/* Lista de Notificações */}
      <div className="flex-1 overflow-auto">
        <div className="max-w-2xl mx-auto p-4 space-y-3">
          {notifications.map((notification, index) => (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-0">
                  <div className="flex gap-3 p-4">
                    {/* Ícone */}
                    <div
                      className={`w-12 h-12 rounded-full ${notification.bgColor} flex items-center justify-center flex-shrink-0`}
                    >
                      <notification.icon className={`w-6 h-6 ${notification.iconColor}`} />
                    </div>

                    {/* Conteúdo */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-1">
                        <h3 className="text-sm text-gray-900">{notification.title}</h3>
                        <span className="text-xs text-gray-500 whitespace-nowrap ml-2">
                          {notification.time}
                        </span>
                      </div>

                      <p className="text-sm text-gray-600 mb-2">{notification.message}</p>

                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-500">Protocolo:</span>
                        <span className="text-xs text-[#1E40AF]">
                          {notification.protocol}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Indicador de não lida (primeiras 2) */}
                  {index < 2 && (
                    <div className="absolute top-4 right-4 w-2 h-2 bg-[#1E40AF] rounded-full" />
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Empty State (comentado para mostrar dados) */}
        {/* {notifications.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full px-6 text-center">
            <div className="bg-gray-100 rounded-full p-6 mb-4">
              <Bell className="w-16 h-16 text-gray-400" />
            </div>
            <h3 className="text-xl text-gray-900 mb-2">Nenhuma notificação</h3>
            <p className="text-gray-600">
              Você será notificado sobre atualizações dos seus relatos
            </p>
          </div>
        )} */}
      </div>
    </div>
  );
}
