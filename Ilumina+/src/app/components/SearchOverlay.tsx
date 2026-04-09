import { motion, AnimatePresence } from "motion/react";
import { Search, MapPin, Clock, X } from "lucide-react";
import { Input } from "../components/ui/input";

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSelectLocation: (location: string) => void;
}

const recentSearches = [
  { icon: MapPin, text: "Av. Paulista, 1000" },
  { icon: MapPin, text: "Rua Augusta, 500" },
  { icon: MapPin, text: "Praça da Sé" },
];

const suggestedLocations = [
  "Escola Municipal João XXIII",
  "Parque Ibirapuera",
  "Terminal Barra Funda",
  "Hospital das Clínicas",
];

export default function SearchOverlay({
  isOpen,
  onClose,
  searchQuery,
  onSearchChange,
  onSelectLocation,
}: SearchOverlayProps) {
  const handleSelectLocation = (location: string) => {
    onSelectLocation(location);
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

          {/* Overlay Content */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed inset-x-0 top-0 bottom-0 bg-white z-50 flex flex-col"
          >
            {/* Header com barra de pesquisa */}
            <div className="bg-white border-b border-gray-200 p-4 shadow-sm">
              <div className="flex items-center gap-3">
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="w-6 h-6 text-gray-600" />
                </button>
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Buscar endereço ou local..."
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className="pl-10 pr-4 h-11 rounded-xl border-gray-200 focus:border-[#1E40AF] focus:ring-[#1E40AF]"
                    autoFocus
                  />
                </div>
              </div>
            </div>

            {/* Conteúdo do overlay */}
            <div className="flex-1 overflow-auto bg-gray-50">
              {/* Buscas Recentes */}
              <div className="bg-white p-4 mb-2">
                <h3 className="text-sm text-gray-500 mb-3">Buscas Recentes</h3>
                <div className="space-y-2">
                  {recentSearches.map((item, index) => (
                    <button
                      key={index}
                      onClick={() => handleSelectLocation(item.text)}
                      className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors text-left"
                    >
                      <Clock className="w-5 h-5 text-gray-400 flex-shrink-0" />
                      <span className="text-gray-900 flex-1">{item.text}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Locais Sugeridos */}
              <div className="bg-white p-4">
                <h3 className="text-sm text-gray-500 mb-3">Locais Próximos</h3>
                <div className="space-y-2">
                  {suggestedLocations.map((location, index) => (
                    <button
                      key={index}
                      onClick={() => handleSelectLocation(location)}
                      className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors text-left"
                    >
                      <MapPin className="w-5 h-5 text-[#1E40AF] flex-shrink-0" />
                      <span className="text-gray-900 flex-1">{location}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Teclado simulado (iOS style) */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="bg-[#D1D5DB] p-2 border-t border-gray-300"
            >
              <div className="grid grid-cols-10 gap-1 mb-1">
                {["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"].map((key) => (
                  <button
                    key={key}
                    className="bg-white rounded h-10 text-gray-900 shadow-sm active:bg-gray-100"
                  >
                    {key}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-10 gap-1 mb-1">
                <div className="col-span-1"></div>
                {["a", "s", "d", "f", "g", "h", "j", "k", "l"].map((key) => (
                  <button
                    key={key}
                    className="bg-white rounded h-10 text-gray-900 shadow-sm active:bg-gray-100"
                  >
                    {key}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-10 gap-1">
                <button className="col-span-2 bg-[#ADB5BD] rounded h-10 text-gray-900 shadow-sm active:bg-gray-400 text-xs">
                  ⇧
                </button>
                {["z", "x", "c", "v", "b", "n", "m"].map((key) => (
                  <button
                    key={key}
                    className="bg-white rounded h-10 text-gray-900 shadow-sm active:bg-gray-100"
                  >
                    {key}
                  </button>
                ))}
                <button className="bg-[#ADB5BD] rounded h-10 text-gray-900 shadow-sm active:bg-gray-400 text-xs">
                  ⌫
                </button>
              </div>
              <div className="grid grid-cols-10 gap-1 mt-1">
                <button className="col-span-2 bg-[#ADB5BD] rounded h-10 text-gray-900 shadow-sm active:bg-gray-400 text-xs">
                  123
                </button>
                <button className="col-span-5 bg-white rounded h-10 text-gray-900 shadow-sm active:bg-gray-100">
                  espaço
                </button>
                <button className="col-span-3 bg-[#1E40AF] rounded h-10 text-white shadow-sm active:bg-[#1E3A8A]">
                  Buscar
                </button>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
