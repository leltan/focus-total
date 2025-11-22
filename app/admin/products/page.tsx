'use client';

import React, { useState } from 'react';
import { LayoutDashboard, Package, Users, LogOut, Search, Plus, Edit, Trash2, X, Save, Upload } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function AdminProducts() {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [produtos, setProdutos] = useState([
    { id: 1, nome: "Oversized Lobo Creme", preco: 119.90, estoque: 50, categoria: "oversized", imagem: "/img/camisa-frente-lobo-creme.jpg" },
    { id: 2, nome: "Oversized Lobo Azul", preco: 129.90, estoque: 30, categoria: "oversized", imagem: "/img/camisa-frente-lobo-azul.jpg" },
    { id: 3, nome: "Oversized Jesus Preta", preco: 139.90, estoque: 20, categoria: "oversized", imagem: "/img/camisa-frente-jesus-preta.jpg" },
    { id: 4, nome: "Compressão Armor Black", preco: 89.90, estoque: 15, categoria: "compressao", imagem: "/img/camisa-compressao-preta-frente.jpg" },
  ]);

  // Adicionamos 'categoria' aqui no estado inicial
  const [novoProduto, setNovoProduto] = useState({ 
    nome: '', 
    preco: '', 
    estoque: '', 
    categoria: 'oversized', // Valor padrão
    imgFrente: null as string | null,
    imgCostas: null as string | null
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>, tipo: 'frente' | 'costas') => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      if (tipo === 'frente') setNovoProduto({ ...novoProduto, imgFrente: url });
      else setNovoProduto({ ...novoProduto, imgCostas: url });
    }
  };

  const handleSalvar = (e: React.FormEvent) => {
    e.preventDefault();
    const produtoCriado = {
      id: Date.now(),
      nome: novoProduto.nome,
      preco: Number(novoProduto.preco),
      estoque: Number(novoProduto.estoque),
      categoria: novoProduto.categoria, // Agora salva a categoria escolhida
      imagem: novoProduto.imgFrente || '/img/logo.jpg' 
    };
    
    setProdutos([...produtos, produtoCriado]);
    setIsModalOpen(false);
    // Limpa o formulário mantendo oversized como padrão
    setNovoProduto({ nome: '', preco: '', estoque: '', categoria: 'oversized', imgFrente: null, imgCostas: null });
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-white font-sans flex">
      
      <aside className="w-64 border-r border-gray-800 bg-black hidden md:flex flex-col p-6">
        <div className="mb-10 flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center font-bold">F</div>
          <span className="font-bold text-lg tracking-widest">FOCUS ADMIN</span>
        </div>

        <nav className="space-y-2 flex-1">
          <button 
            onClick={() => router.push('/admin/dashboard')}
            className="w-full flex items-center gap-3 text-gray-400 hover:text-white hover:bg-gray-900 p-3 rounded-lg font-medium text-sm transition-colors"
          >
            <LayoutDashboard size={18} />
            Visão Geral
          </button>
          <button className="w-full flex items-center gap-3 bg-gray-900 text-white p-3 rounded-lg font-bold text-sm">
            <Package size={18} className="text-blue-500" />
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

      <main className="flex-1 p-8 overflow-y-auto relative">
        
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-2xl font-bold">Gerenciar Produtos</h1>
            <p className="text-gray-400 text-sm">Edite preços e estoque da sua loja.</p>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 text-sm transition-colors"
          >
             <Plus size={16} />
             Novo Produto
          </button>
        </header>

        <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
          <div className="p-4 border-b border-gray-800 flex gap-4">
            <div className="bg-black border border-gray-800 rounded-lg px-4 py-2 flex items-center gap-2 text-sm text-gray-400 flex-1">
                <Search size={16} />
                <input type="text" placeholder="Buscar camisa..." className="bg-transparent focus:outline-none w-full" />
             </div>
          </div>
          
          <table className="w-full text-left text-sm text-gray-400">
            <thead className="bg-black text-gray-500 uppercase text-xs">
              <tr>
                <th className="p-4">Imagem</th>
                <th className="p-4">Nome do Produto</th>
                <th className="p-4">Categoria</th>
                <th className="p-4">Preço</th>
                <th className="p-4">Estoque</th>
                <th className="p-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {produtos.map((produto) => (
                <tr key={produto.id} className="hover:bg-gray-800/50 transition-colors">
                  <td className="p-4">
                    <div className="w-12 h-12 bg-gray-800 rounded overflow-hidden border border-gray-700">
                        <img src={produto.imagem} alt="" className="w-full h-full object-cover" />
                    </div>
                  </td>
                  <td className="p-4 text-white font-bold">{produto.nome}</td>
                  <td className="p-4 text-gray-400 uppercase text-xs font-bold">{produto.categoria}</td>
                  <td className="p-4 text-green-400 font-mono">R$ {produto.preco.toFixed(2)}</td>
                  <td className="p-4">
                    <span className={`
                        px-2 py-1 rounded text-xs font-bold border
                        ${produto.estoque > 20 ? 'bg-green-500/10 text-green-500 border-green-500/20' : 
                          produto.estoque > 0 ? 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20' :
                          'bg-red-500/10 text-red-500 border-red-500/20'}
                    `}>
                        {produto.estoque} un
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex justify-end gap-2">
                        <button className="p-2 hover:bg-blue-500/20 text-blue-500 rounded transition-colors">
                            <Edit size={18} />
                        </button>
                        <button className="p-2 hover:bg-red-500/20 text-red-500 rounded transition-colors">
                            <Trash2 size={18} />
                        </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {isModalOpen && (
          <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
            <div className="bg-gray-900 border border-gray-800 w-full max-w-lg rounded-2xl p-6 shadow-2xl animate-in fade-in zoom-in duration-300 max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-white">Cadastrar Novo Produto</h2>
                <button onClick={() => setIsModalOpen(false)} className="text-gray-500 hover:text-white">
                  <X />
                </button>
              </div>

              <form onSubmit={handleSalvar} className="space-y-4">
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <span className="text-xs text-gray-400 font-bold uppercase">Foto Frente</span>
                    <label className="border-2 border-dashed border-gray-700 bg-black rounded-lg h-32 flex flex-col items-center justify-center cursor-pointer hover:border-blue-500 transition-colors overflow-hidden relative group">
                      <input type="file" className="hidden" onChange={(e) => handleImageChange(e, 'frente')} accept="image/*" />
                      {novoProduto.imgFrente ? (
                        <img src={novoProduto.imgFrente} className="w-full h-full object-cover" />
                      ) : (
                        <>
                          <Upload className="text-gray-500 mb-2 group-hover:text-blue-500" />
                          <span className="text-xs text-gray-600 group-hover:text-blue-500">Selecionar</span>
                        </>
                      )}
                    </label>
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs text-gray-400 font-bold uppercase">Foto Costas</span>
                    <label className="border-2 border-dashed border-gray-700 bg-black rounded-lg h-32 flex flex-col items-center justify-center cursor-pointer hover:border-blue-500 transition-colors overflow-hidden relative group">
                      <input type="file" className="hidden" onChange={(e) => handleImageChange(e, 'costas')} accept="image/*" />
                      {novoProduto.imgCostas ? (
                        <img src={novoProduto.imgCostas} className="w-full h-full object-cover" />
                      ) : (
                        <>
                          <Upload className="text-gray-500 mb-2 group-hover:text-blue-500" />
                          <span className="text-xs text-gray-600 group-hover:text-blue-500">Selecionar</span>
                        </>
                      )}
                    </label>
                  </div>
                </div>

                {/* --- NOVO CAMPO DE CATEGORIA --- */}
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Categoria</label>
                  <select
                    value={novoProduto.categoria}
                    onChange={(e) => setNovoProduto({...novoProduto, categoria: e.target.value})}
                    className="w-full bg-black border border-gray-800 rounded-lg p-3 text-white focus:border-blue-500 focus:outline-none appearance-none"
                  >
                    <option value="oversized">Oversized</option>
                    <option value="regatas">Regatas</option>
                    <option value="compressao">Compressão</option>
                    <option value="moletom">Moletom</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-1">Nome do Produto</label>
                  <input 
                    type="text" 
                    required
                    value={novoProduto.nome}
                    onChange={(e) => setNovoProduto({...novoProduto, nome: e.target.value})}
                    className="w-full bg-black border border-gray-800 rounded-lg p-3 text-white focus:border-blue-500 focus:outline-none"
                    placeholder="Ex: Camisa Oversized Nova"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Preço (R$)</label>
                    <input 
                      type="number" 
                      required
                      value={novoProduto.preco}
                      onChange={(e) => setNovoProduto({...novoProduto, preco: e.target.value})}
                      className="w-full bg-black border border-gray-800 rounded-lg p-3 text-white focus:border-blue-500 focus:outline-none"
                      placeholder="0.00"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Estoque</label>
                    <input 
                      type="number" 
                      required
                      value={novoProduto.estoque}
                      onChange={(e) => setNovoProduto({...novoProduto, estoque: e.target.value})}
                      className="w-full bg-black border border-gray-800 rounded-lg p-3 text-white focus:border-blue-500 focus:outline-none"
                      placeholder="0"
                    />
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <button 
                    type="button" 
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 bg-gray-800 hover:bg-gray-700 text-white font-bold py-3 rounded-lg transition-colors"
                  >
                    Cancelar
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    <Save size={18} />
                    Salvar Produto
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}