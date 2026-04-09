import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { User, Mail, Lock, Eye, EyeOff, CheckCircle2 } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";

export default function Register() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();

    // Validação simples
    if (formData.password !== formData.confirmPassword) {
      alert("As senhas não coincidem");
      return;
    }

    // Simulação de cadastro bem-sucedido
    navigate("/mapa");
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-[#1E40AF] via-[#1E3A8A] to-[#1E40AF]">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex-1 flex flex-col items-center justify-center p-6 py-12"
      >
        {/* Logo e Header */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center mb-6"
        >
          <div className="w-20 h-20 bg-[#FCD34D] rounded-3xl mx-auto mb-4 flex items-center justify-center shadow-2xl">
            <svg width="40" height="40" viewBox="0 0 48 48" fill="none">
              <path
                d="M24 8L20 20H14L20 28L16 40L32 24H26L30 12L24 8Z"
                fill="#1E40AF"
                stroke="#1E40AF"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <h1 className="text-2xl text-white mb-1">Criar Conta</h1>
          <p className="text-white/80 text-sm">Junte-se e ajude a iluminar a cidade</p>
        </motion.div>

        {/* Card de Cadastro */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="w-full max-w-md"
        >
          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <form onSubmit={handleRegister} className="space-y-4">
              {/* Campo de Nome */}
              <div className="space-y-2">
                <Label htmlFor="name" className="text-sm text-gray-700">
                  Nome Completo
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    id="name"
                    type="text"
                    placeholder="Maria Silva"
                    value={formData.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    className="pl-10 h-12 rounded-xl border-gray-200 focus:border-[#1E40AF] focus:ring-[#1E40AF]"
                    required
                  />
                </div>
              </div>

              {/* Campo de Email */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm text-gray-700">
                  E-mail
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="seu@email.com"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    className="pl-10 h-12 rounded-xl border-gray-200 focus:border-[#1E40AF] focus:ring-[#1E40AF]"
                    required
                  />
                </div>
              </div>

              {/* Campo de Senha */}
              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm text-gray-700">
                  Senha
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Mínimo 6 caracteres"
                    value={formData.password}
                    onChange={(e) => handleChange("password", e.target.value)}
                    className="pl-10 pr-10 h-12 rounded-xl border-gray-200 focus:border-[#1E40AF] focus:ring-[#1E40AF]"
                    required
                    minLength={6}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Campo de Confirmar Senha */}
              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-sm text-gray-700">
                  Confirmar Senha
                </Label>
                <div className="relative">
                  <CheckCircle2 className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Digite a senha novamente"
                    value={formData.confirmPassword}
                    onChange={(e) => handleChange("confirmPassword", e.target.value)}
                    className="pl-10 pr-10 h-12 rounded-xl border-gray-200 focus:border-[#1E40AF] focus:ring-[#1E40AF]"
                    required
                    minLength={6}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Termos de Uso */}
              <div className="flex items-start gap-2 pt-2">
                <input
                  type="checkbox"
                  id="terms"
                  required
                  className="mt-1 w-4 h-4 text-[#1E40AF] border-gray-300 rounded focus:ring-[#1E40AF]"
                />
                <label htmlFor="terms" className="text-xs text-gray-600">
                  Concordo com os{" "}
                  <button type="button" className="text-[#1E40AF] hover:underline">
                    Termos de Uso
                  </button>{" "}
                  e{" "}
                  <button type="button" className="text-[#1E40AF] hover:underline">
                    Política de Privacidade
                  </button>
                </label>
              </div>

              {/* Botão de Criar Conta */}
              <Button
                type="submit"
                className="w-full h-12 bg-[#FCD34D] hover:bg-[#FCD34D]/90 text-[#1E40AF] rounded-xl text-base shadow-lg hover:shadow-xl transition-all duration-200 mt-6"
              >
                Criar Conta
              </Button>
            </form>

            {/* Link para Login */}
            <div className="mt-6 text-center">
              <span className="text-sm text-gray-600">Já tem conta? </span>
              <button
                type="button"
                onClick={() => navigate("/login")}
                className="text-sm text-[#1E40AF] hover:underline"
              >
                Fazer login
              </button>
            </div>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-white/60 text-xs mt-6 text-center"
        >
          Ilumina+ © 2026 • Versão 1.0.0
        </motion.p>
      </motion.div>
    </div>
  );
}
