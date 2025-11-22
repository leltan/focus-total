'use client';

import React, { useState, useEffect } from 'react';
import { ShieldCheck, MapPin, CreditCard, User, CheckCircle, ChevronLeft, Copy, Home } from 'lucide-react';
import Link from 'next/link';

export default function Checkout() {
  const [step, setStep] = useState(1);
  const [pedidoId, setPedidoId] = useState('');

  useEffect(() => {
    setPedidoId('#' + Math.floor(Math.random() * 100000).toString());
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-blue-500 selection:text-white pb-20">
      
      {step !== 4 && (
        <header className="border-b border-gray-800 bg-black py-6">
          <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
            <Link href="/" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
              <ChevronLeft size={20} />
              <span className="text-sm font-bold">Voltar para a Loja</span>
            </Link>
            <h1 className="text-2xl font-black tracking-widest text-white">FOCUS <span className="text-blue-600">TOTAL</span></h1>
            <div className="flex items-center gap-2 text-green-500 text-xs font-bold uppercase tracking-wide">
              <ShieldCheck size={16} />
              Compra Segura
            </div>
          </div>
        </header>
      )}

      <main className="max-w-6xl mx-auto px-6 mt-8">
        
        {step === 4 ? (
          <div className="min-h-[80vh] flex flex-col items-center justify-center text-center animate-in fade-in zoom-in duration-500">
            <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mb-6 shadow-[0_0_50px_rgba(34,197,94,0.5)]">
              <CheckCircle size={48} className="text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tighter">PEDIDO CONFIRMADO!</h1>
            <p className="text-gray-400 text-lg max-w-md mb-8">
              Obrigado pela compra. Enviamos os detalhes e o código de rastreio para o seu e-mail.
            </p>
            
            <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl mb-8 w-full max-w-sm">
              <p className="text-xs text-gray-500 uppercase font-bold mb-2">Número do Pedido</p>
              <p className="text-3xl font-mono text-blue-400 tracking-widest">{pedidoId}</p>
            </div>

            <Link href="/">
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-xl transition-all hover:scale-105 flex items-center gap-2">
                <Home size={20} />
                VOLTAR PARA A LOJA
              </button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            <div className="lg:col-span-2">
              
              <div className="flex justify-between mb-8 relative">
                <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-800 -z-10 rounded"></div>
                <div 
                  className="absolute top-1/2 left-0 h-1 bg-blue-600 -z-10 rounded transition-all duration-500"
                  style={{ width: step === 1 ? '0%' : step === 2 ? '50%' : '100%' }}
                ></div>
                
                {[1, 2, 3].map((s) => (
                  <div key={s} className="flex flex-col items-center gap-2 bg-[#050505] px-2">
                    <div className={`
                      w-10 h-10 rounded-full flex items-center justify-center font-bold border-2 transition-all duration-300
                      ${step >= s ? 'bg-blue-600 border-blue-600 text-white' : 'bg-black border-gray-700 text-gray-500'}
                    `}>
                      {step > s ? <CheckCircle size={20} /> : s}
                    </div>
                    <span className={`text-xs font-bold ${step >= s ? 'text-blue-400' : 'text-gray-600'}`}>
                      {s === 1 ? 'IDENTIFICAÇÃO' : s === 2 ? 'ENTREGA' : 'PAGAMENTO'}
                    </span>
                  </div>
                ))}
              </div>

              {step === 1 && (
                <div className="animate-in fade-in slide-in-from-left-4 duration-500">
                  <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <User className="text-blue-500" /> Dados Pessoais
                  </h2>
                  <form className="space-y-4">
                    <input type="email" placeholder="Seu melhor E-mail" className="w-full bg-gray-900 border border-gray-800 p-4 rounded-lg focus:border-blue-500 focus:outline-none text-white placeholder-gray-500" />
                    <div className="grid grid-cols-2 gap-4">
                      <input type="text" placeholder="Nome" className="bg-gray-900 border border-gray-800 p-4 rounded-lg focus:border-blue-500 focus:outline-none" />
                      <input type="text" placeholder="Sobrenome" className="bg-gray-900 border border-gray-800 p-4 rounded-lg focus:border-blue-500 focus:outline-none" />
                    </div>
                    <input type="text" placeholder="CPF" className="w-full bg-gray-900 border border-gray-800 p-4 rounded-lg focus:border-blue-500 focus:outline-none" />
                    
                    <button type="button" onClick={() => setStep(2)} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-lg mt-4 transition-transform active:scale-95">
                      IR PARA A ENTREGA
                    </button>
                  </form>
                </div>
              )}

              {step === 2 && (
                <div className="animate-in fade-in slide-in-from-left-4 duration-500">
                  <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <MapPin className="text-blue-500" /> Endereço de Entrega
                  </h2>
                  <form className="space-y-4">
                    <div className="flex gap-4">
                      <input type="text" placeholder="CEP" className="w-1/3 bg-gray-900 border border-gray-800 p-4 rounded-lg focus:border-blue-500 focus:outline-none" />
                      <a href="#" className="text-sm text-blue-400 flex items-center underline">Busca</a>
                    </div>
                    <input type="text" placeholder="Endereço" className="w-full bg-gray-900 border border-gray-800 p-4 rounded-lg focus:border-blue-500 focus:outline-none" />
                    <div className="grid grid-cols-2 gap-4">
                      <input type="text" placeholder="Número" className="bg-gray-900 border border-gray-800 p-4 rounded-lg focus:border-blue-500 focus:outline-none" />
                      <input type="text" placeholder="Bairro" className="bg-gray-900 border border-gray-800 p-4 rounded-lg focus:border-blue-500 focus:outline-none" />
                    </div>

                    <div className="flex gap-4 mt-6">
                      <button type="button" onClick={() => setStep(1)} className="w-1/3 border border-gray-700 text-gray-300 font-bold py-4 rounded-lg hover:bg-gray-800">
                        VOLTAR
                      </button>
                      <button type="button" onClick={() => setStep(3)} className="w-2/3 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-lg transition-transform active:scale-95">
                        IR PARA PAGAMENTO
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {step === 3 && (
                <div className="animate-in fade-in slide-in-from-left-4 duration-500">
                  <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <CreditCard className="text-blue-500" /> Forma de Pagamento
                  </h2>
                  
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <button className="border-2 border-blue-600 bg-blue-900/20 p-6 rounded-xl flex flex-col items-center gap-3 transition-all">
                      <img src="https://logopng.com.br/logos/pix-106.png" className="w-8 invert" alt="Pix" />
                      <span className="font-bold">PIX (5% OFF)</span>
                    </button>
                    <button className="border border-gray-700 bg-gray-900 p-6 rounded-xl flex flex-col items-center gap-3 opacity-50 cursor-not-allowed">
                      <CreditCard className="w-8 text-gray-400" />
                      <span className="font-bold text-gray-400">Cartão</span>
                    </button>
                  </div>

                  <div className="bg-gray-900 p-6 rounded-xl border border-gray-800 text-center space-y-4">
                    <p className="text-gray-400 text-sm">Escaneie o QR Code abaixo</p>
                    <div className="w-48 h-48 bg-white mx-auto rounded-lg flex items-center justify-center">
                      <img src="https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg" alt="QR Code" className="w-40 h-40" />
                    </div>
                    <div className="flex items-center justify-center gap-2 text-blue-400 cursor-pointer hover:text-blue-300">
                      <Copy size={14} />
                      <span className="text-xs font-bold">COPIAR CÓDIGO PIX</span>
                    </div>
                    <p className="text-white font-bold text-lg pt-4 border-t border-gray-800">Total: R$ 119,90</p>
                    
                    <button 
                      onClick={() => setStep(4)} 
                      className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-lg mt-4 animate-pulse"
                    >
                      JÁ FIZ O PAGAMENTO
                    </button>
                  </div>
                  
                  <button type="button" onClick={() => setStep(2)} className="w-full mt-4 text-gray-500 text-sm hover:text-white underline">
                        Voltar para endereço
                  </button>
                </div>
              )}
            </div>

            <div className="lg:col-span-1">
              <div className="bg-gray-900 rounded-xl p-6 border border-gray-800 sticky top-8">
                <h3 className="font-bold text-lg mb-6 pb-4 border-b border-gray-800 text-gray-200">RESUMO DO PEDIDO</h3>
                
                <div className="flex gap-4 mb-6">
                  <div className="w-16 h-20 bg-gray-800 rounded overflow-hidden">
                    <img src="/img/camisa-frente-lobo-creme.jpg" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">Oversized Lobo Creme</p>
                    <p className="text-xs text-gray-400 mt-1">Tam: G | Qtd: 1</p>
                    <p className="text-sm font-bold text-blue-400 mt-1">R$ 119,90</p>
                  </div>
                </div>

                <div className="space-y-3 text-sm text-gray-400 border-t border-gray-800 pt-4">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>R$ 119,90</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Frete</span>
                    <span className="text-green-500 font-bold">GRÁTIS</span>
                  </div>
                </div>

                <div className="flex justify-between items-end mt-6 pt-6 border-t border-gray-800">
                  <span className="text-gray-400 font-bold">TOTAL</span>
                  <div className="text-right">
                    <span className="text-2xl font-black text-white block">R$ 119,90</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}