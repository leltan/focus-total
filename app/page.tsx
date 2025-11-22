'use client';

import React, { useState } from 'react';
import { Heart, Menu, X, ShoppingBag, Search, Trash2, Plus, Minus } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface ProdutoProps {
  id: number;
  nome: string;
  preco: number;
  estoque: number;
  categoria: string;
  imgFrente: string;
  imgCostas: string;
}

interface CartItem extends ProdutoProps {
  quantidade: number;
}

const produtos: ProdutoProps[] = [
  {
    id: 1,
    nome: "Oversized Lobo Creme",
    preco: 119.90,
    estoque: 50,
    categoria: "oversized",
    imgFrente: "/img/camisa-frente-lobo-creme.jpg", 
    imgCostas: "/img/camisa-costas-lobo-creme.jpg",
  },
  {
    id: 2,
    nome: "Oversized Lobo Azul",
    preco: 129.90,
    estoque: 30,
    categoria: "oversized",
    imgFrente: "/img/camisa-frente-lobo-azul.jpg", 
    imgCostas: "/img/camisa-costas-lobo-azul.jpg", 
  },
  {
    id: 3,
    nome: "Oversized Jesus Preta",
    preco: 139.90,
    estoque: 20,
    categoria: "oversized",
    imgFrente: "/img/camisa-frente-jesus-preta.jpg", 
    imgCostas: "/img/camisa-costas-jesus-preta.jpg", 
  },
  {
    id: 4,
    nome: "Compressão Armor Black",
    preco: 89.90,
    estoque: 15,
    categoria: "compressao",
    imgFrente: "/img/camisa-compressao-preta-frente.jpg", 
    imgCostas: "/img/camisa-compressao-preta-costas.jpg", 
  },
];

const categorias = [
  { nome: 'OVERSIZED', ativo: true },
  { nome: 'REGATAS', ativo: false },
  { nome: 'COMPRESSÃO', ativo: true },
  { nome: 'MOLETOM', ativo: false },
];

function Sidebar({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  return (
    <aside className={`
      fixed top-0 left-0 h-full bg-black border-r border-blue-900/30 z-50 transition-transform duration-300 w-72
      ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0
    `}>
      <button onClick={onClose} className="md:hidden absolute top-4 right-4 text-white">
        <X />
      </button>

      <div className="p-8 flex flex-col items-center border-b border-blue-900/20">
        <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-gray-700 shadow-[0_0_20px_rgba(0,0,255,0.1)]">
          <img src="/img/logo.jpg" alt="Focus Total" className="w-full h-full object-cover" />
        </div>
        <h1 className="mt-4 text-2xl font-black tracking-[0.2em] text-white">FOCUS</h1>
        <h2 className="text-sm font-bold tracking-[0.4em] text-blue-600">TOTAL</h2>
      </div>

      <nav className="p-6 space-y-6">
        {categorias.map((cat) => (
          <div key={cat.nome} className="group cursor-pointer">
            {cat.ativo ? (
              <p className="text-white text-lg font-bold hover:text-blue-400 hover:pl-2 transition-all duration-300 border-l-2 border-transparent hover:border-blue-500 pl-0">
                {cat.nome}
              </p>
            ) : (
              <div className="flex justify-between items-center text-gray-700 cursor-not-allowed">
                <p className="font-bold text-sm">{cat.nome}</p>
                <span className="text-[9px] border border-gray-800 px-1 rounded text-gray-600">ESGOTADO</span>
              </div>
            )}
          </div>
        ))}
      </nav>
    </aside>
  );
}

function CartDrawer({ isOpen, onClose, cartItems, onRemove, onUpdateQty }: any) {
  const router = useRouter();
  const total = cartItems.reduce((acc: number, item: CartItem) => acc + (item.preco * item.quantidade), 0);

  return (
    <>
      {isOpen && (
        <div onClick={onClose} className="fixed inset-0 bg-black/80 z-[60] backdrop-blur-sm transition-opacity" />
      )}

      <aside className={`
        fixed top-0 right-0 h-full w-full md:w-[450px] bg-[#0a0a0a] border-l border-blue-900/30 z-[70] 
        transition-transform duration-300 shadow-2xl
        ${isOpen ? 'translate-x-0' : 'translate-x-full'}
      `}>
        <div className="flex flex-col h-full">
          
          <div className="p-6 border-b border-gray-800 flex justify-between items-center bg-black">
            <h2 className="text-xl font-black tracking-wider text-white flex items-center gap-2">
              SEU CARRINHO <span className="text-blue-500">({cartItems.length})</span>
            </h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-800 rounded-full text-white">
              <X />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-gray-500 opacity-50">
                <ShoppingBag size={64} className="mb-4" />
                <p>Seu carrinho está vazio</p>
              </div>
            ) : (
              cartItems.map((item: CartItem) => (
                <div key={item.id} className="flex gap-4 bg-gray-900/50 p-4 rounded-xl border border-gray-800">
                  <img src={item.imgFrente} alt={item.nome} className="w-20 h-24 object-cover rounded-lg" />
                  
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-bold text-sm text-gray-200">{item.nome}</h3>
                      <p className="text-xs text-gray-400 uppercase mt-1">Tamanho: G</p>
                    </div>
                    <div className="flex justify-between items-end">
                      <p className="font-bold text-blue-400">R$ {item.preco.toFixed(2)}</p>
                      
                      <div className="flex items-center gap-3 bg-black rounded-lg px-2 py-1 border border-gray-800">
                        <button onClick={() => onUpdateQty(item.id, -1)} className="text-gray-400 hover:text-white"><Minus size={14}/></button>
                        <span className="text-xs font-bold w-4 text-center">{item.quantidade}</span>
                        <button onClick={() => onUpdateQty(item.id, 1)} className="text-gray-400 hover:text-white"><Plus size={14}/></button>
                      </div>
                    </div>
                  </div>
                  
                  <button onClick={() => onRemove(item.id)} className="text-gray-600 hover:text-red-500 self-start">
                    <Trash2 size={18} />
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="p-6 bg-black border-t border-gray-800">
            <div className="flex justify-between items-center mb-6">
              <span className="text-gray-400">Subtotal</span>
              <span className="text-2xl font-black text-white">R$ {total.toFixed(2)}</span>
            </div>
            
            <button 
              onClick={() => router.push('/checkout')}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl tracking-widest transition-all hover:scale-[1.02] shadow-[0_0_20px_rgba(37,99,235,0.3)]"
            >
              FINALIZAR COMPRA
            </button>
          </div>

        </div>
      </aside>
    </>
  );
}

function ProdutoCard({ produto, onAdd }: { produto: ProdutoProps, onAdd: (p: ProdutoProps) => void }) {
  const [hover, setHover] = useState(false);

  return (
    <div className="group relative bg-gray-900 rounded-xl overflow-hidden border border-transparent hover:border-blue-900/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,0,0,0.5)] flex flex-col">
      <button className="absolute top-3 right-3 z-10 bg-black/50 p-2 rounded-full text-white hover:bg-white hover:text-red-600 transition-colors">
        <Heart size={18} />
      </button>

      <div 
        className="aspect-[3/4] overflow-hidden cursor-pointer relative"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <img 
          src={hover ? produto.imgCostas : produto.imgFrente} 
          alt={produto.nome}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </div>

      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-gray-300 font-bold text-sm tracking-wide uppercase">{produto.nome}</h3>
        <div className="mt-auto pt-4 flex items-center justify-between">
          <span className="text-white font-bold text-lg">R$ {produto.preco.toFixed(2)}</span>
          <button 
            onClick={() => onAdd(produto)}
            className="bg-blue-700 hover:bg-blue-600 text-white p-2 rounded-lg transition-colors shadow-lg shadow-blue-900/20 active:scale-95"
          >
            <ShoppingBag size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (produto: ProdutoProps) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === produto.id);
      if (existing) {
        return prev.map(item => item.id === produto.id ? { ...item, quantidade: item.quantidade + 1 } : item);
      }
      return [...prev, { ...produto, quantidade: 1 }];
    });
    setCartOpen(true);
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQty = (id: number, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.quantidade + delta;
        return newQty > 0 ? { ...item, quantidade: newQty } : item;
      }
      return item;
    }));
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-blue-500 selection:text-white">
      
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <CartDrawer 
        isOpen={cartOpen} 
        onClose={() => setCartOpen(false)} 
        cartItems={cart}
        onRemove={removeFromCart}
        onUpdateQty={updateQty}
      />

      <main className="md:ml-72 min-h-screen p-6 md:p-12 transition-all duration-300">
        
        <div className="md:hidden flex justify-between items-center mb-8">
          <button onClick={() => setSidebarOpen(true)} className="p-2 border border-gray-800 rounded">
            <Menu />
          </button>
          <span className="font-black text-xl tracking-widest">FOCUS</span>
          <button onClick={() => setCartOpen(true)} className="relative">
            <ShoppingBag />
            {cart.length > 0 && <span className="absolute -top-1 -right-1 bg-blue-600 w-4 h-4 rounded-full text-[10px] flex items-center justify-center">{cart.length}</span>}
          </button>
        </div>

        <header className="hidden md:flex justify-between items-center mb-16">
          <div className="relative w-96">
            <Search className="absolute left-3 top-3 text-gray-500 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Buscar produtos..." 
              className="w-full bg-gray-900 border border-gray-800 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-all"
            />
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right">
              <p className="text-xs text-gray-400">Bem-vindo,</p>
              <p className="font-bold text-sm">Visitante</p>
            </div>
            <button 
              onClick={() => setCartOpen(true)}
              className="relative p-3 bg-gray-900 rounded-full hover:bg-gray-800 transition-transform hover:scale-105"
            >
               <ShoppingBag className="w-5 h-5 text-blue-400" />
               {cart.length > 0 && (
                 <span className="absolute top-0 right-0 w-4 h-4 bg-blue-600 rounded-full border-2 border-black text-[10px] flex items-center justify-center font-bold">
                   {cart.length}
                 </span>
               )}
            </button>
          </div>
        </header>

        <div className="mb-12 border-b border-gray-800 pb-6">
          <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter">
            COLEÇÃO <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-400">OVERSIZED</span>
          </h2>
          <p className="text-gray-500 mt-2 max-w-xl">
            Modelagem ampla, tecido premium e design urbano. A definição de conforto e estilo street.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {produtos.map((produto) => (
            <ProdutoCard key={produto.id} produto={produto} onAdd={addToCart} />
          ))}
        </div>

      </main>
    </div>
  );
}