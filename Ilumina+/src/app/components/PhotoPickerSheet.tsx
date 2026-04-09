import { motion, AnimatePresence } from "motion/react";
import { Camera, Image as ImageIcon, X } from "lucide-react";

interface PhotoPickerSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectOption: (option: "camera" | "gallery") => void;
}

export default function PhotoPickerSheet({
  isOpen,
  onClose,
  onSelectOption,
}: PhotoPickerSheetProps) {
  const handleSelect = (option: "camera" | "gallery") => {
    onSelectOption(option);
    onClose();
  };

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
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed inset-x-0 bottom-0 bg-white rounded-t-3xl z-50 shadow-2xl"
          >
            {/* Handle */}
            <div className="flex justify-center pt-3 pb-2">
              <div className="w-12 h-1.5 bg-gray-300 rounded-full" />
            </div>

            {/* Header */}
            <div className="px-6 pb-4 border-b border-gray-100">
              <h2 className="text-lg text-gray-900 text-center">Alterar Foto de Perfil</h2>
            </div>

            {/* Options */}
            <div className="p-4 space-y-2">
              <button
                onClick={() => handleSelect("camera")}
                className="w-full flex items-center gap-4 p-4 hover:bg-gray-50 rounded-xl transition-colors text-left"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Camera className="w-6 h-6 text-[#1E40AF]" />
                </div>
                <div className="flex-1">
                  <p className="text-base text-gray-900">Tirar Foto</p>
                  <p className="text-sm text-gray-500">Use a câmera do dispositivo</p>
                </div>
              </button>

              <button
                onClick={() => handleSelect("gallery")}
                className="w-full flex items-center gap-4 p-4 hover:bg-gray-50 rounded-xl transition-colors text-left"
              >
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <ImageIcon className="w-6 h-6 text-purple-600" />
                </div>
                <div className="flex-1">
                  <p className="text-base text-gray-900">Escolher da Galeria</p>
                  <p className="text-sm text-gray-500">Selecione uma foto existente</p>
                </div>
              </button>
            </div>

            {/* Cancel Button */}
            <div className="p-4 border-t border-gray-100">
              <button
                onClick={onClose}
                className="w-full p-4 text-gray-600 hover:bg-gray-50 rounded-xl transition-colors"
              >
                Cancelar
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
