'use client'

import { useState } from 'react';
import { ShoppingCart, Search, MapPin, Phone, Clock, Menu, X } from 'lucide-react';

export default function BoutiqueDospaes() {
  const [cart, setCart] = useState(0);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const produtos = [
    { 
      id: 1, 
      nome: 'Pão Francês Fresco', 
      preco: 8.90, 
      precoAntigo: 12.00, 
      categoria: 'Pães', 
      desconto: '26%',
      imagem: 'https://tse4.mm.bing.net/th/id/OIP.HPrFzL3erEqnBRq3xTGPJgHaE7?r=0&cb=thfvnextfalcon4&rs=1&pid=ImgDetMain&o=7&rm=3'
    },
    { 
      id: 2, 
      nome: 'Bolo de Chocolate Premium', 
      preco: 45.00, 
      precoAntigo: 60.00, 
      categoria: 'Bolos', 
      desconto: '25%',
      imagem: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=400&fit=crop'
    },
    { 
      id: 3, 
      nome: 'Croissant de Chocolate', 
      preco: 12.50, 
      categoria: 'Doces',
      imagem: 'https://thfvnext.bing.com/th/id/R.96de03003b055414647a1402642de2d9?rik=ri4aeY9qKvUDzw&pid=ImgRaw&r=0'
    },
    { 
      id: 4, 
      nome: 'Broa de Milho Caseira', 
      preco: 15.00, 
      categoria: 'Pães',
      imagem: 'https://thfvnext.bing.com/th/id/OIP.UllJGiQsm6rkvrM3KNhyywHaEK?r=0&o=7&cb=thfvnextfalcon4rm=3&rs=1&pid=ImgDetMain&o=7&rm=3'
    },
    { 
      id: 5, 
      nome: 'Torta de Fruta Sazonal', 
      preco: 55.00, 
      precoAntigo: 70.00,
      categoria: 'Tortas', 
      desconto: '21%',
      imagem: 'https://tse4.mm.bing.net/th/id/OIP.RWrjAGcAzsm8thjbKACbpAHaE8?r=0&cb=thfvnextfalcon4&rs=1&pid=ImgDetMain&o=7&rm=3'
    },
    { 
      id: 6, 
      nome: 'Pão de Queijo Mineiro', 
      preco: 18.00, 
      categoria: 'Salgados',
      imagem: 'https://thfvnext.bing.com/th/id/R.74f03f6e1ca8f12950a92307897c26de?rik=CTGGTS6rG%2fFvjw&pid=ImgRaw&r=0'
    },
    { 
      id: 7, 
      nome: 'Brigadeiro Gourmet', 
      preco: 5.50, 
      precoAntigo: 8.00, 
      categoria: 'Doces', 
      desconto: '31%',
      imagem: 'https://tse3.mm.bing.net/th/id/OIP.A7h9qIC9si-kMhyk8bUCywHaHa?r=0&cb=thfvnextfalcon4&rs=1&pid=ImgDetMain&o=7&rm=3'
    },
    { 
      id: 8, 
      nome: 'Bolo de Fubá com Goiabada', 
      preco: 38.00, 
      categoria: 'Bolos',
      imagem: 'https://cdn.casaeculinaria.com/wp-content/uploads/2023/03/15110829/Bolo-de-fuba-com-goiabada-1160x653.jpg'
    },
  ];

  const categorias = [
    { nome: 'Pães', emoji: '🥖' },
    { nome: 'Bolos', emoji: '🎂' },
    { nome: 'Doces', emoji: '🍪' },
    { nome: 'Salgados', emoji: '🥐' },
    { nome: 'Tortas', emoji: '🍰' },
  ];

  const produtosFiltrados = produtos.filter(p => {
    const matchSearch = p.nome.toLowerCase().includes(search.toLowerCase());
    const matchCategory = !selectedCategory || p.categoria === selectedCategory;
    return matchSearch && matchCategory;
  });

  const adicionarCarrinho = (nome) => {
    setCart(cart + 1);
    alert(`${nome} adicionado ao carrinho!`);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b-2 md:border-b-4" style={{ borderColor: '#2d5016' }}>
        <div className="w-full px-4 py-3 md:py-4">
          <div className="flex items-center justify-between mb-3 md:mb-4">
            <div className="flex items-center gap-2 md:gap-3 flex-1">
              <div className="text-2xl md:text-3xl">🥖</div>
              <div>
                <div className="text-lg md:text-2xl font-bold" style={{ color: '#2d5016' }}>Boutique dos Pães</div>
                <div className="text-xs md:text-sm" style={{ color: '#d97706' }}>Lavras - MG</div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-white px-2 md:px-4 py-2 rounded-full" style={{ backgroundColor: '#d97706' }}>
              <ShoppingCart size={18} className="md:w-5 md:h-5" />
              <span className="font-bold text-sm md:text-base">{cart}</span>
            </div>
          </div>

          {/* Busca */}
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Buscar pães, bolos..."
              className="w-full pl-10 pr-4 py-2 border-2 rounded-lg focus:outline-none text-sm md:text-base"
              style={{ borderColor: '#2d5016' }}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="text-white py-8 md:py-16 text-center px-4" style={{ backgroundColor: '#2d5016' }}>
        <h1 className="text-2xl md:text-4xl font-bold mb-2">Pão Fresco Todos os Dias</h1>
        <p className="text-sm md:text-lg mb-4 md:mb-6">Produtos de Qualidade Feitos com Amor em Lavras</p>
        <button
          onClick={() => document.getElementById('produtos').scrollIntoView({ behavior: 'smooth' })}
          className="text-white px-6 md:px-8 py-2 md:py-3 rounded-lg font-bold transition text-sm md:text-base" 
          style={{ backgroundColor: '#d97706' }}
        >
          Compre Agora
        </button>
      </section>

      {/* Categorias */}
      <section className="py-6 md:py-8 px-4" style={{ backgroundColor: '#f5f5f5' }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 md:mb-6">Categorias</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2 md:gap-4">
            {categorias.map((cat) => (
              <button
                key={cat.nome}
                onClick={() => setSelectedCategory(selectedCategory === cat.nome ? null : cat.nome)}
                className={`p-2 md:p-4 rounded-lg text-center transition transform hover:scale-105 ${
                  selectedCategory === cat.nome
                    ? 'text-white shadow-lg'
                    : 'bg-white text-gray-900 hover:shadow-md'
                }`}
                style={selectedCategory === cat.nome ? { backgroundColor: '#d97706' } : {}}
              >
                <div className="text-2xl md:text-3xl mb-1">{cat.emoji}</div>
                <p className="text-xs md:text-sm font-semibold">{cat.nome}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Produtos */}
      <section id="produtos" className="py-6 md:py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 md:mb-8">
            {selectedCategory ? selectedCategory : 'Todos os Produtos'}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
            {produtosFiltrados.map((produto) => (
              <div key={produto.id} className="bg-white border-2 rounded-lg overflow-hidden hover:shadow-lg transition transform hover:scale-105" style={{ borderColor: '#2d5016' }}>
                <div className="bg-gray-300 h-32 md:h-40 flex items-center justify-center text-gray-500 overflow-hidden">
                  <img 
                    src={produto.imagem} 
                    alt={produto.nome}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400x400?text=Imagem+não+encontrada';
                    }}
                  />
                </div>
                <div className="p-2 md:p-4">
                  {produto.desconto && (
                    <div className="inline-block text-white px-2 md:px-3 py-1 rounded text-xs font-bold mb-2" style={{ backgroundColor: '#d97706' }}>
                      {produto.desconto} OFF
                    </div>
                  )}
                  <h3 className="font-bold text-gray-900 text-xs md:text-sm mb-2 line-clamp-2">{produto.nome}</h3>
                  <div className="flex items-baseline gap-2 mb-3">
                    <span className="text-lg md:text-2xl font-bold" style={{ color: '#d97706' }}>R$ {produto.preco.toFixed(2)}</span>
                    {produto.precoAntigo && (
                      <span className="text-xs md:text-sm text-gray-500 line-through">R$ {produto.precoAntigo.toFixed(2)}</span>
                    )}
                  </div>
                  <button
                    onClick={() => adicionarCarrinho(produto.nome)}
                    className="w-full text-white py-2 rounded-lg font-bold transition hover:opacity-90 text-xs md:text-sm"
                    style={{ backgroundColor: '#2d5016' }}
                  >
                    Adicionar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Informações da Loja */}
      <section className="py-6 md:py-12 px-4 border-t-2" style={{ backgroundColor: '#f5f5f5', borderColor: '#2d5016' }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 md:mb-8">Visite Nossa Loja</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div className="flex gap-3 md:gap-4">
              <MapPin className="flex-shrink-0" size={24} style={{ color: '#d97706' }} />
              <div>
                <h3 className="font-bold text-gray-900 mb-1 md:mb-2 text-sm md:text-base">Endereço</h3>
                <p className="text-gray-600 text-xs md:text-sm">R Otacílio Negrão de lima, 411, Lavras, Minas Gerais, 37200-000<br />Lavras, MG</p>
              </div>
            </div>
            <div className="flex gap-3 md:gap-4">
              <Phone className="flex-shrink-0" size={24} style={{ color: '#d97706' }} />
              <div>
                <h3 className="font-bold text-gray-900 mb-1 md:mb-2 text-sm md:text-base">Telefone</h3>
                <p className="text-gray-600 text-xs md:text-sm"><a href="tel:+553598026307" className="hover:underline" style={{ color: '#d97706' }}>(35) 9 8802-6307</a></p>
              </div>
            </div>
            <div className="flex gap-3 md:gap-4">
              <Clock className="flex-shrink-0" size={24} style={{ color: '#d97706' }} />
              <div>
                <h3 className="font-bold text-gray-900 mb-1 md:mb-2 text-sm md:text-base">Horário</h3>
                <p className="text-gray-600 text-xs md:text-sm">Seg - Dom: 06:00 às 20:00<br /><span className="font-bold" style={{ color: '#2d5016' }}>Aberto agora</span></p>
              </div>
            </div>
          </div>
        </div>s
      </section>

      {/* Promoção */}
      <section className="text-white py-6 md:py-8 text-center px-4" style={{ backgroundColor: '#2d5016' }}>
        <h2 className="text-xl md:text-2xl font-bold mb-2">Promoção Especial</h2>
        <p className="mb-3 md:mb-4 text-sm md:text-base">Compre 3 produtos e ganhe 10% de desconto</p>
        <button 
          className="text-white px-6 md:px-8 py-2 md:py-2 rounded-lg font-bold transition text-sm md:text-base"
          style={{ backgroundColor: '#d97706' }}
        >
          Aproveitar Oferta
        </button>
      </section>

      {/* Footer */}
      <footer className="text-gray-300 py-6 md:py-8 px-4" style={{ backgroundColor: '#1a1a1a' }}>
        <div className="max-w-6xl mx-auto text-center">
          <p className="mb-3 md:mb-4 text-xs md:text-sm">© 2026 Boutique dos Pães. Todos os direitos reservados.</p>
          <div className="flex justify-center gap-3 md:gap-6 text-xs md:text-sm flex-wrap">
            <a href="#" className="hover:text-white transition">Política de Privacidade</a>
            <a href="#" className="hover:text-white transition">Termos de Uso</a>
            <a href="#" className="hover:text-white transition">Contato</a>
          </div>
        </div>
      </footer>
    </div>
  )
}