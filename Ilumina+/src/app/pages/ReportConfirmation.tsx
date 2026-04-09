import { useNavigate } from "react-router";
import { CheckCircle2, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "../components/ui/button";
import { useEffect } from "react";

export default function ReportConfirmation() {
  const navigate = useNavigate();

  useEffect(() => {
    // Confetti effect simulation
    const timer = setTimeout(() => {
      // Auto redirect after some time (optional)
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1E40AF] to-[#1E3A8A] flex items-center justify-center px-4">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="max-w-md w-full"
      >
        {/* Success Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="flex justify-center mb-6"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-[#10B981] blur-3xl opacity-50 rounded-full" />
            <CheckCircle2 className="w-24 h-24 text-[#10B981] relative z-10" strokeWidth={1.5} />
          </div>
        </motion.div>

        {/* Success Message */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl text-white mb-3">
            Relato Enviado!
          </h1>
          <p className="text-white/80 text-lg">
            Obrigado por iluminar nossa cidade
          </p>
        </motion.div>

        {/* Info Card */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="bg-white rounded-2xl p-6 shadow-2xl mb-6"
        >
          <div className="flex items-start gap-3 mb-4">
            <div className="bg-[#FCD34D] p-2 rounded-lg">
              <MapPin className="w-5 h-5 text-[#1F2937]" />
            </div>
            <div className="flex-1">
              <h3 className="text-sm text-gray-500 mb-1">Número do Protocolo</h3>
              <p className="text-lg text-gray-900">#ILU-{Math.floor(Math.random() * 10000).toString().padStart(4, '0')}</p>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-4">
            <h3 className="text-sm text-gray-500 mb-2">Próximos Passos</h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-sm text-gray-700">
                <span className="w-1.5 h-1.5 bg-[#1E40AF] rounded-full" />
                Análise da equipe (até 24h)
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-700">
                <span className="w-1.5 h-1.5 bg-[#1E40AF] rounded-full" />
                Envio de equipe técnica
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-700">
                <span className="w-1.5 h-1.5 bg-[#1E40AF] rounded-full" />
                Notificação de resolução
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="space-y-3"
        >
          <Button
            onClick={() => navigate("/mapa")}
            className="w-full bg-white text-[#1E40AF] hover:bg-gray-100 py-6 rounded-xl shadow-lg"
          >
            Voltar para o Mapa
          </Button>
          
          <button
            onClick={() => navigate("/relatar")}
            className="w-full text-white/80 hover:text-white py-3 text-sm"
          >
            Fazer outro relato
          </button>
        </motion.div>

        {/* Decorative elements */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="absolute top-10 right-10 w-32 h-32 bg-[#FCD34D] rounded-full blur-3xl opacity-20"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: 1,
          }}
          className="absolute bottom-10 left-10 w-40 h-40 bg-[#10B981] rounded-full blur-3xl opacity-20"
        />
      </motion.div>
    </div>
  );
}
