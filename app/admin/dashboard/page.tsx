'use client';

import React from 'react';
import { LayoutDashboard, Package, Users, DollarSign, Search, TrendingUp, LogOut } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Dashboard() {
  const router = useRouter();

  // Dados falsos para simular pedidos (depois virão do banco de dados)
  const pedidosRecentes = [
    { id: '#79931', cliente: 'Felipe Gomes', itens: 'Oversized Lobo Creme (G)', total: 119.90, status: 'Pago', data: 'Hoje, 14:30' },
    { id: '#79930', cliente: 'Ana Souza', itens: 'Compressão Armor (M)', total: 89.90, status: 'Enviado', data: 'Ontem, 18:15' },
    { id: '#79929', cliente: 'Carlos Silva', itens: 'Oversized Jesus (G), Regata (M)', total: 209.80, status: 'Pendente', data: '21/11/2025' },
  ];

  return (
    <div className="min-h-screen bg-[#09090b] text-white font-sans flex">
      
      {/* === MENU LATERAL (SIDEBAR ADMIN) === */}
      <aside className="w-64 border-r border-gray-800 bg-black hidden md:flex flex-col p-6">
        <div className="mb-10 flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center font-bold">F</div>
          <span className="font-bold text-lg tracking-widest">FOCUS ADMIN</span>
        </div>

        <nav className="space-y-2 flex-1">
  <button className="w-full flex items-center gap-3 bg-gray-900 text-white p-3 rounded-lg font-bold text-sm">
    <LayoutDashboard size={18} className="text-blue-500" />
    Visão Geral
  </button>
  
  <button 
    onClick={() => router.push('/admin/products')}
    className="w-full flex items-center gap-3 text-gray-400 hover:text-white hover:bg-gray-900 p-3 rounded-lg font-medium text-sm transition-colors"
  >
    <Package size={18} />
    Produtos / Estoque
  </button>

  <button className="w-full flex items-center gap-3 text-gray-400 hover:text-white hover:bg-gray-900 p-3 rounded-lg font-medium text-sm transition-colors">
    <Users size={18} />
    Clientes
  </button>
</nav>

        <button 
          onClick={() => router.push('/')}
          className="flex items-center gap-3 text-red-500 hover:bg-red-900/20 p-3 rounded-lg font-bold text-sm transition-colors mt-auto"
        >
          <LogOut size={18} />
          Sair do Sistema
        </button>
      </aside>

      <main className="flex-1 p-8 overflow-y-auto">
        
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-2xl font-bold">Dashboard</h1>
            <p className="text-gray-400 text-sm">Bem-vindo de volta, Admin.</p>
          </div>
          <div className="flex items-center gap-4">
             <div className="bg-gray-900 border border-gray-800 rounded-full px-4 py-2 flex items-center gap-2 text-sm text-gray-400">
                <Search size={16} />
                <input type="text" placeholder="Buscar pedido..." className="bg-transparent focus:outline-none" />
             </div>
             <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center font-bold">A</div>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl flex items-center gap-4">
            <div className="p-3 bg-green-500/10 rounded-lg text-green-500">
              <DollarSign size={24} />
            </div>
            <div>
              <p className="text-gray-400 text-sm">Faturamento Total</p>
              <p className="text-2xl font-bold">R$ 12.450,00</p>
            </div>
          </div>
          
          <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl flex items-center gap-4">
            <div className="p-3 bg-blue-500/10 rounded-lg text-blue-500">
              <Package size={24} />
            </div>
            <div>
              <p className="text-gray-400 text-sm">Pedidos Hoje</p>
              <p className="text-2xl font-bold">8</p>
            </div>
          </div>

          <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl flex items-center gap-4">
            <div className="p-3 bg-purple-500/10 rounded-lg text-purple-500">
              <TrendingUp size={24} />
            </div>
            <div>
              <p className="text-gray-400 text-sm">Taxa de Conversão</p>
              <p className="text-2xl font-bold">3.2%</p>
            </div>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
          <div className="p-6 border-b border-gray-800 flex justify-between items-center">
            <h2 className="font-bold text-lg">Pedidos Recentes</h2>
            <button className="text-sm text-blue-400 hover:underline">Ver todos</button>
          </div>
          
          <table className="w-full text-left text-sm text-gray-400">
            <thead className="bg-black text-gray-500 uppercase text-xs">
              <tr>
                <th className="p-4">ID Pedido</th>
                <th className="p-4">Cliente</th>
                <th className="p-4">Itens</th>
                <th className="p-4">Valor</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {pedidosRecentes.map((pedido) => (
                <tr key={pedido.id} className="hover:bg-gray-800/50 transition-colors">
                  <td className="p-4 font-mono text-white">{pedido.id}</td>
                  <td className="p-4 text-white font-bold">{pedido.cliente}</td>
                  <td className="p-4">{pedido.itens}</td>
                  <td className="p-4 text-white">R$ {pedido.total.toFixed(2)}</td>
                  <td className="p-4">
                    <span className={`
                      px-2 py-1 rounded text-xs font-bold border
                      ${pedido.status === 'Pago' ? 'bg-green-500/10 text-green-500 border-green-500/20' : 
                        pedido.status === 'Enviado' ? 'bg-blue-500/10 text-blue-500 border-blue-500/20' : 
                        'bg-yellow-500/10 text-yellow-500 border-yellow-500/20'}
                    `}>
                      {pedido.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </main>
    </div>
  );
}