import { useNavigate } from "react-router";
import { ArrowLeft, Award, TrendingUp, Star, Crown } from "lucide-react";
import { motion } from "motion/react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Card, CardContent } from "../components/ui/card";

const rankingData = [
  {
    position: 1,
    name: "Carlos Eduardo",
    reports: 120,
    avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=150",
    badge: "crown",
  },
  {
    position: 2,
    name: "Ana Paula Santos",
    reports: 98,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=150",
    badge: "medal",
  },
  {
    position: 3,
    name: "João Silva",
    reports: 87,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=150",
    badge: "medal",
  },
  {
    position: 4,
    name: "Fernanda Costa",
    reports: 76,
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=150",
  },
  {
    position: 5,
    name: "Rafael Oliveira",
    reports: 65,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=150",
  },
  {
    position: 6,
    name: "Juliana Ferreira",
    reports: 58,
    avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=150",
  },
  {
    position: 7,
    name: "Pedro Henrique",
    reports: 52,
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=150",
  },
  {
    position: 8,
    name: "Mariana Lima",
    reports: 47,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=150",
  },
  {
    position: 15,
    name: "Maria Silva",
    reports: 15,
    avatar: "https://images.unsplash.com/photo-1724435811349-32d27f4d5806?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=150",
    isCurrentUser: true,
  },
];

export default function Ranking() {
  const navigate = useNavigate();
  const topThree = rankingData.slice(0, 3);
  const rest = rankingData.slice(3);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#1E40AF] to-[#1E3A8A] text-white p-6 pb-20 shadow-md">
        <div className="max-w-2xl mx-auto">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-white/10 rounded-full transition-colors mb-4"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="text-center">
            <Award className="w-16 h-16 mx-auto mb-4 text-[#FCD34D]" />
            <h1 className="text-2xl mb-2">Ranking da Comunidade</h1>
            <p className="text-sm text-white/80">
              Os cidadãos que mais contribuíram para iluminar a cidade
            </p>
          </div>
        </div>
      </div>

      {/* Conteúdo */}
      <div className="flex-1 overflow-auto -mt-12">
        <div className="max-w-2xl mx-auto px-4 pb-8">
          {/* Pódio Top 3 */}
          <Card className="mb-6 shadow-lg overflow-hidden">
            <CardContent className="p-6 bg-gradient-to-br from-[#FCD34D]/10 to-white">
              <div className="flex items-end justify-center gap-4">
                {/* 2º Lugar */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="flex flex-col items-center"
                >
                  <div className="relative">
                    <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-gray-300 mb-2">
                      <ImageWithFallback
                        src={topThree[1]?.avatar || ""}
                        alt={topThree[1]?.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute -top-2 -right-2 bg-gray-300 text-white rounded-full w-8 h-8 flex items-center justify-center">
                      <span className="text-sm">2º</span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-900 text-center max-w-20 truncate">
                    {topThree[1]?.name.split(" ")[0]}
                  </p>
                  <p className="text-xs text-gray-600">{topThree[1]?.reports}</p>
                  <div className="mt-1 bg-gray-200 h-16 w-20 rounded-t-lg" />
                </motion.div>

                {/* 1º Lugar */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0 }}
                  className="flex flex-col items-center -mt-4"
                >
                  <div className="relative">
                    <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-[#FCD34D] mb-2 shadow-xl">
                      <ImageWithFallback
                        src={topThree[0]?.avatar || ""}
                        alt={topThree[0]?.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute -top-2 -right-2">
                      <Crown className="w-10 h-10 text-[#FCD34D] drop-shadow-lg" />
                    </div>
                  </div>
                  <p className="text-base text-gray-900 text-center max-w-24 truncate">
                    {topThree[0]?.name.split(" ")[0]}
                  </p>
                  <p className="text-sm text-gray-600">{topThree[0]?.reports}</p>
                  <div className="mt-1 bg-[#FCD34D] h-24 w-24 rounded-t-lg shadow-lg" />
                </motion.div>

                {/* 3º Lugar */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="flex flex-col items-center"
                >
                  <div className="relative">
                    <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-[#CD7F32] mb-2">
                      <ImageWithFallback
                        src={topThree[2]?.avatar || ""}
                        alt={topThree[2]?.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute -top-2 -right-2 bg-[#CD7F32] text-white rounded-full w-8 h-8 flex items-center justify-center">
                      <span className="text-sm">3º</span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-900 text-center max-w-20 truncate">
                    {topThree[2]?.name.split(" ")[0]}
                  </p>
                  <p className="text-xs text-gray-600">{topThree[2]?.reports}</p>
                  <div className="mt-1 bg-[#CD7F32] h-12 w-20 rounded-t-lg" />
                </motion.div>
              </div>
            </CardContent>
          </Card>

          {/* Lista do Restante */}
          <Card className="shadow-lg">
            <CardContent className="p-0">
              <div className="p-4 border-b border-gray-100">
                <h3 className="text-sm text-gray-600">Demais Posições</h3>
              </div>

              <div className="divide-y divide-gray-100">
                {rest.map((user, index) => (
                  <motion.div
                    key={user.position}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={`flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors ${
                      user.isCurrentUser ? "bg-blue-50 border-l-4 border-[#1E40AF]" : ""
                    }`}
                  >
                    {/* Posição */}
                    <div className="w-8 text-center">
                      <span
                        className={`text-lg ${
                          user.isCurrentUser ? "text-[#1E40AF]" : "text-gray-500"
                        }`}
                      >
                        {user.position}º
                      </span>
                    </div>

                    {/* Avatar */}
                    <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-gray-200">
                      <ImageWithFallback
                        src={user.avatar}
                        alt={user.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Info */}
                    <div className="flex-1">
                      <p
                        className={`text-sm ${
                          user.isCurrentUser ? "text-[#1E40AF]" : "text-gray-900"
                        }`}
                      >
                        {user.name}
                        {user.isCurrentUser && (
                          <span className="ml-2 text-xs bg-[#1E40AF] text-white px-2 py-0.5 rounded-full">
                            Você
                          </span>
                        )}
                      </p>
                      <p className="text-xs text-gray-600">{user.reports} relatos</p>
                    </div>

                    {/* Badge de trending se for usuário atual */}
                    {user.isCurrentUser && (
                      <div className="flex items-center gap-1 text-green-600">
                        <TrendingUp className="w-4 h-4" />
                        <span className="text-xs">+3</span>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Info Box */}
          <Card className="mt-6 bg-blue-50 border-blue-200 shadow-md">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <Star className="w-5 h-5 text-[#1E40AF] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-900 mb-1">
                    Continue contribuindo!
                  </p>
                  <p className="text-xs text-gray-600">
                    Você está no Top 15% da comunidade. Faça mais 5 relatos para subir para o
                    Top 10%.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
