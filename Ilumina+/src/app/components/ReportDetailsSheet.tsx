import { motion, AnimatePresence } from "motion/react";
import { X, MapPin, Clock, Camera, CheckCircle2, AlertCircle } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

interface ReportDetailsSheetProps {
  isOpen: boolean;
  onClose: () => void;
  report: {
    id: number;
    address: string;
    type: string;
    typeLabel: string;
    status: string;
    statusLabel: string;
    date: string;
    image: string;
    protocol?: string;
  } | null;
}

const statusTimeline = [
  { status: "sent", label: "Relato Enviado", icon: CheckCircle2 },
  { status: "analyzing", label: "Prefeitura Analisando", icon: AlertCircle },
  { status: "onway", label: "Equipe a Caminho", icon: Camera },
  { status: "resolved", label: "Problema Resolvido", icon: CheckCircle2 },
];

export default function ReportDetailsSheet({ isOpen, onClose, report }: ReportDetailsSheetProps) {
  if (!report) return null;

  const currentStepIndex = report.status === "resolved" ? 3 : 1;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40"
            onClick={onClose}
          />

          {/* Bottom Sheet */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.5 }}
            onDragEnd={(e, { offset, velocity }) => {
              if (offset.y > 100 || velocity.y > 500) {
                onClose();
              }
            }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed inset-x-0 bottom-0 bg-white rounded-t-3xl z-50 max-h-[85vh] flex flex-col shadow-2xl"
          >
            {/* Handle */}
            <div className="flex justify-center pt-3 pb-2">
              <div className="w-12 h-1.5 bg-gray-300 rounded-full" />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between px-6 pb-4 border-b border-gray-100">
              <h2 className="text-xl text-gray-900">Detalhes do Relato</h2>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-auto px-6 py-6 space-y-6">
              {/* Imagem em destaque */}
              <div className="w-full h-64 rounded-2xl overflow-hidden bg-gray-100 shadow-lg">
                <ImageWithFallback
                  src={report.image}
                  alt={report.typeLabel}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Informações principais */}
              <div>
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="text-lg text-gray-900 mb-1">{report.address}</h3>
                    <p className="text-sm text-gray-600">{report.typeLabel}</p>
                  </div>
                  <span
                    className={`px-3 py-1.5 rounded-full text-sm whitespace-nowrap ${
                      report.status === "resolved"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {report.statusLabel}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Clock className="w-4 h-4" />
                  {report.date}
                </div>

                {report.protocol && (
                  <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                    <p className="text-xs text-gray-600 mb-1">Protocolo</p>
                    <p className="text-sm text-[#1E40AF]">{report.protocol}</p>
                  </div>
                )}
              </div>

              {/* Timeline de Status */}
              <div>
                <h4 className="text-sm text-gray-600 mb-4">Acompanhamento</h4>
                <div className="space-y-4">
                  {statusTimeline.map((step, index) => {
                    const isCompleted = index <= currentStepIndex;
                    const isCurrent = index === currentStepIndex;

                    return (
                      <div key={step.status} className="flex items-start gap-4">
                        {/* Ícone e linha */}
                        <div className="flex flex-col items-center">
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center ${
                              isCompleted
                                ? "bg-[#1E40AF] text-white"
                                : "bg-gray-100 text-gray-400"
                            } ${isCurrent ? "ring-4 ring-blue-100" : ""}`}
                          >
                            <step.icon className="w-5 h-5" />
                          </div>
                          {index < statusTimeline.length - 1 && (
                            <div
                              className={`w-0.5 h-8 mt-2 ${
                                isCompleted ? "bg-[#1E40AF]" : "bg-gray-200"
                              }`}
                            />
                          )}
                        </div>

                        {/* Label */}
                        <div className="flex-1 pt-2">
                          <p
                            className={`text-sm ${
                              isCompleted ? "text-gray-900" : "text-gray-400"
                            }`}
                          >
                            {step.label}
                          </p>
                          {isCurrent && (
                            <p className="text-xs text-gray-500 mt-1">Em andamento...</p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Mensagem de agradecimento se resolvido */}
              {report.status === "resolved" && (
                <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-green-900 mb-1">
                        Problema resolvido com sucesso!
                      </p>
                      <p className="text-xs text-green-700">
                        Obrigado por contribuir para uma cidade mais iluminada e segura.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
