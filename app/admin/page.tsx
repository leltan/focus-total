'use client';

import React, { useState } from 'react';
import { Lock, ArrowRight, AlertCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function AdminLogin() {
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState(false);
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // AQUI VOCÊ DEFINE SUA SENHA (Por enquanto é "1234")
    if (senha === '1234') {
      router.push('/admin/dashboard');
    } else {
      setErro(true);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="bg-gray-900 border border-gray-800 p-8 rounded-2xl w-full max-w-md shadow-2xl">
        
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-blue-900/30 rounded-full flex items-center justify-center mb-4 border border-blue-500/30">
            <Lock className="text-blue-500 w-8 h-8" />
          </div>
          <h1 className="text-2xl font-black text-white tracking-widest">ÁREA RESTRITA</h1>
          <p className="text-gray-500 text-sm mt-2">Acesso exclusivo para administradores</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <input 
              type="password" 
              placeholder="Digite a senha de acesso" 
              value={senha}
              onChange={(e) => {
                setSenha(e.target.value);
                setErro(false);
              }}
              className="w-full bg-black border border-gray-700 text-white p-4 rounded-xl focus:border-blue-500 focus:outline-none transition-all text-center tracking-widest text-lg"
            />
          </div>

          {erro && (
            <div className="flex items-center justify-center gap-2 text-red-500 text-sm animate-pulse">
              <AlertCircle size={16} />
              <span>Senha incorreta!</span>
            </div>
          )}

          <button 
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 group"
          >
            ENTRAR NO SISTEMA
            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <div className="mt-8 text-center">
            <a href="/" className="text-gray-600 text-xs hover:text-gray-400 transition-colors">
                ← Voltar para a loja
            </a>
        </div>

      </div>
    </div>
  );
}