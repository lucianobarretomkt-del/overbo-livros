import React, { useState } from 'react';
import {
  Music,
  BookOpen,
  Heart,
  CloudRain,
  Sparkles,
  Shield,
  Lightbulb,
  Crown,
  ScrollText,
  ArrowRight,
} from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import heroImage from '../assets/davi-harpa-jerusalem.webp';

const books = [
  { number: 'Livro I', range: 'Salmos 1–41', theme: 'O homem bem-aventurado e o Rei sofredor', note: 'Abre com os dois caminhos e apresenta Davi em luta, confiança e vitória.' },
  { number: 'Livro II', range: 'Salmos 42–72', theme: 'A sede da alma e o Reino que floresce', note: 'Lamentos, sede de Deus e a esperança de um rei justo para todas as nações.' },
  { number: 'Livro III', range: 'Salmos 73–89', theme: 'A crise da fé e a fidelidade em meio às ruínas', note: 'Asafe questiona, o santuário responde; a aliança é lembrada mesmo na dor.' },
  { number: 'Livro IV', range: 'Salmos 90–106', theme: 'O Senhor reina, de geração em geração', note: 'Moisés abre o livro lembrando que Deus é o refúgio eterno do Seu povo.' },
  { number: 'Livro V', range: 'Salmos 107–150', theme: 'A Palavra celebrada e o louvor final', note: 'A jornada termina em aleluia: tudo quanto tem fôlego louve ao Senhor.' },
];

const types = [
  {
    id: 'louvor',
    title: 'Louvor',
    icon: Music,
    color: 'bg-primary',
    textColor: 'text-primary',
    description: 'Salmos que exaltam quem Deus é e o que Ele fez. São o coração da adoração de Israel e ensinam a alma a começar olhando para cima.',
    examples: 'Salmos 8, 19, 100, 150',
  },
  {
    id: 'lamento',
    title: 'Lamento',
    icon: CloudRain,
    color: 'bg-slate-700',
    textColor: 'text-slate-700',
    description: 'Orações honestas de dor, espera e perguntas sem resposta fácil. Deus não pede uma fé maquiada: Ele recebe o choro e o transforma em confiança.',
    examples: 'Salmos 13, 42, 88, 137',
  },
  {
    id: 'gratidao',
    title: 'Gratidão',
    icon: Heart,
    color: 'bg-rose-500',
    textColor: 'text-rose-500',
    description: 'Cânticos de quem foi livrado e volta para agradecer em público. A memória da graça recebida vira testemunho para a próxima geração.',
    examples: 'Salmos 30, 34, 107, 116',
  },
  {
    id: 'confianca',
    title: 'Confiança',
    icon: Shield,
    color: 'bg-amber-500',
    textColor: 'text-amber-600',
    description: 'Declarações de descanso em Deus no meio do perigo. O salmista não nega a ameaça; ele afirma que o Pastor é maior que o vale.',
    examples: 'Salmos 23, 46, 91, 121',
  },
  {
    id: 'sabedoria',
    title: 'Sabedoria',
    icon: Lightbulb,
    color: 'bg-emerald-600',
    textColor: 'text-emerald-600',
    description: 'Reflexões sobre os dois caminhos, a brevidade da vida e o prazer na Lei do Senhor. São a escola diária da alma.',
    examples: 'Salmos 1, 37, 73, 119',
  },
];

const featured = [
  { ref: 'Salmo 1', title: 'Os Dois Caminhos', text: 'A porta de entrada do hinário: a felicidade de quem medita na Palavra dia e noite, como árvore plantada junto às águas.' },
  { ref: 'Salmo 23', title: 'O Pastor', text: 'O salmo mais amado da história. Nada falta, o vale não assusta e a bondade acompanha todos os dias.' },
  { ref: 'Salmo 51', title: 'O Arrependimento', text: 'Davi depois da queda: um coração quebrantado e contrito Deus não despreza. O caminho de volta sempre existe.' },
  { ref: 'Salmo 91', title: 'O Refúgio', text: 'A habitação no esconderijo do Altíssimo e o descanso debaixo das asas do Onipotente.' },
  { ref: 'Salmo 119', title: 'A Palavra', text: 'O maior capítulo da Bíblia: 176 versículos celebrando a Lei do Senhor como lâmpada para os pés.' },
  { ref: 'Salmo 150', title: 'O Aleluia Final', text: 'O hinário termina em festa: trombeta, harpa, tamborim e dança. Tudo quanto tem fôlego louve ao Senhor.' },
];

const authors = [
  { name: 'Davi', detail: 'O doce salmista de Israel, autor da maior parte do hinário.' },
  { name: 'Asafe', detail: 'Mestre de canto do templo, voz da crise e da restauração da fé.' },
  { name: 'Filhos de Corá', detail: 'Família de levitas que transformou serviço em poesia e sede de Deus.' },
  { name: 'Moisés e Salomão', detail: 'Do deserto ao palácio: a eternidade de Deus e a sabedoria do rei.' },
];

const PsalmsPage = () => {
  const [activeType, setActiveType] = useState(0);

  return (
    <div className="bg-bg min-h-screen">
      <Header />

      <main>
        {/* Abertura */}
        <header className="relative bg-bg-dark min-h-[80vh] flex flex-col justify-center overflow-hidden animate-fade-in py-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--primary-dark)_0%,var(--bg-dark)_70%)] opacity-30 z-0"></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="text-left">
                <div className="flex justify-start mb-6">
                  <div className="p-4 border-2 border-primary rounded-full bg-bg-dark/50 inline-flex">
                    <Music size={48} className="text-primary" />
                  </div>
                </div>

                <h1 className="text-5xl md:text-6xl font-serif text-text-on-dark mb-6 leading-tight">
                  Salmos: <span className="text-primary">O Hinário</span><br /> da Alma
                </h1>

                <p className="text-xl text-text-muted font-light leading-relaxed mb-10 max-w-2xl">
                  Cento e cinquenta cânticos que atravessam séculos carregando cada emoção humana diante de Deus: do choro da noite ao aleluia da manhã.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="btn btn-primary text-lg" onClick={() => document.getElementById('tipos').scrollIntoView({ behavior: 'smooth' })}>
                    Explorar os Salmos
                  </button>
                  <button className="btn bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-white text-lg" onClick={() => document.getElementById('destaques').scrollIntoView({ behavior: 'smooth' })}>
                    Salmos Marcantes
                  </button>
                </div>
              </div>

              <div className="relative animate-fade-in delay-200 mt-10 lg:mt-0">
                <div className="absolute -inset-1 bg-gradient-to-r from-primary to-primary-light rounded-2xl blur opacity-30"></div>
                <img
                  src={heroImage}
                  alt="Davi tocando harpa ao amanhecer diante de Jerusalém"
                  className="relative w-full rounded-2xl shadow-2xl border border-primary/20 object-cover"
                />
                <div className="absolute -bottom-4 -right-4 bg-bg-dark/80 backdrop-blur-sm border border-primary/20 p-4 rounded-xl shadow-lg max-w-xs text-sm text-text-muted">
                  <span className="text-primary font-bold block mb-1">O Doce Salmista</span>
                  Davi, o pastor que virou rei sem nunca largar a harpa.
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Fundamento: os cinco livros */}
        <section className="py-24 bg-bg">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="flex justify-center mb-6">
                <BookOpen size={56} className="text-primary" />
              </div>
              <h2 className="text-4xl font-serif font-bold text-text-primary mb-4">Cinco Livros, Uma Jornada</h2>
              <p className="max-w-2xl mx-auto text-text-secondary text-lg">
                O livro de Salmos é dividido em cinco coleções, espelhando os cinco livros de Moisés. Cada uma termina em doxologia, e a jornada inteira caminha do lamento ao louvor.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {books.map((book, index) => (
                <div key={book.number} className={`card animate-fade-in border-t-4 border-primary ${index === 4 ? 'md:col-span-2 lg:col-span-1' : ''}`}>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-serif font-bold text-text-primary">{book.number}</h3>
                    <span className="px-3 py-1 rounded-full bg-primary-bg text-primary font-semibold text-sm">{book.range}</span>
                  </div>
                  <h4 className="text-primary font-semibold text-lg mb-3">{book.theme}</h4>
                  <p className="text-text-secondary leading-relaxed">{book.note}</p>
                </div>
              ))}

              <div className="card animate-fade-in bg-bg-dark border border-primary/20 flex flex-col justify-center">
                <Sparkles size={36} className="text-primary mb-4" />
                <h3 className="text-2xl font-serif font-bold text-white mb-3">150 cânticos, uma só voz</h3>
                <p className="text-text-muted leading-relaxed">
                  Escritos ao longo de séculos, os salmos foram o livro de oração de Israel, de Jesus e da Igreja em todos os tempos.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Interativo: tipos de salmo */}
        <section id="tipos" className="py-24 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="flex justify-center mb-6">
                <ScrollText size={56} className="text-primary" />
              </div>
              <h2 className="text-4xl font-serif font-bold text-text-primary mb-4">As Vozes da Alma</h2>
              <p className="max-w-2xl mx-auto text-text-secondary text-lg">
                Cada estação da vida tem um salmo. Clique nos tipos para entender como Deus recebe cada oração.
              </p>
            </div>

            <div className="flex flex-col md:flex-row gap-8 justify-center items-stretch">
              <div className="flex flex-col gap-4 flex-1 min-w-[300px]">
                {types.map((type, index) => {
                  const Icon = type.icon;
                  const isActive = activeType === index;
                  return (
                    <div
                      key={type.id}
                      onClick={() => setActiveType(index)}
                      className={`p-5 rounded-xl border-2 cursor-pointer flex items-center gap-4 transition-all duration-300 ${
                        isActive ? 'border-primary bg-primary-bg shadow-md' : 'border-border-light bg-transparent hover:border-primary/30'
                      }`}
                    >
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${isActive ? 'bg-primary text-white' : 'bg-bg text-text-muted'}`}>
                        <Icon size={24} />
                      </div>
                      <h3 className={`m-0 text-2xl font-serif font-bold transition-colors ${isActive ? 'text-primary' : 'text-text-secondary'}`}>
                        {type.title}
                      </h3>
                    </div>
                  );
                })}
              </div>

              <div className="flex-[1.5] min-w-[300px] relative min-h-[320px]">
                {types.map((type, index) => {
                  const Icon = type.icon;
                  return (
                    <div
                      key={type.id}
                      className={`card absolute inset-0 flex flex-col justify-center transition-all duration-500 ease-in-out border-2 border-border-light ${
                        activeType === index ? 'opacity-100 visible translate-y-0 z-10' : 'opacity-0 invisible translate-y-8 z-0'
                      }`}
                    >
                      <div className="flex items-center gap-6 mb-6">
                        <div className={`${type.color} p-4 rounded-full text-white shadow-lg`}>
                          <Icon size={48} />
                        </div>
                        <h3 className={`text-4xl font-serif font-bold ${type.textColor}`}>{type.title}</h3>
                      </div>
                      <p className="text-xl text-text-secondary leading-relaxed mb-6">{type.description}</p>
                      <p className="text-primary font-semibold">Para começar: {type.examples}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Galeria de salmos marcantes */}
        <section id="destaques" className="py-24 bg-bg">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-serif font-bold text-text-primary mb-4">Salmos Marcantes</h2>
              <p className="max-w-2xl mx-auto text-text-secondary text-lg">
                Seis portas de entrada para o hinário. Cada um deles já sustentou gerações inteiras.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featured.map((psalm) => (
                <div key={psalm.ref} className="card animate-fade-in hover:-translate-y-1 transition-transform duration-300">
                  <span className="inline-block px-3 py-1 rounded-full bg-primary-bg text-primary font-bold text-sm mb-4">{psalm.ref}</span>
                  <h3 className="text-2xl font-serif font-bold text-text-primary mb-3">{psalm.title}</h3>
                  <p className="text-text-secondary leading-relaxed">{psalm.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {authors.map((author) => (
                <div key={author.name} className="text-center px-4">
                  <div className="mx-auto w-14 h-14 bg-primary-bg rounded-full flex items-center justify-center mb-4">
                    <Crown className="text-primary" size={26} />
                  </div>
                  <h3 className="text-xl font-serif font-bold text-text-primary mb-2">{author.name}</h3>
                  <p className="text-text-secondary text-sm leading-relaxed">{author.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Fechamento */}
        <section className="py-24 bg-bg-dark text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <Music size={56} className="text-primary mx-auto mb-8" />
            <h2 className="text-4xl font-serif font-bold mb-6">Do Lamento ao Louvor</h2>
            <p className="text-xl text-text-muted font-light leading-relaxed mb-10">
              O livro começa com um homem meditando na Palavra e termina com tudo quanto tem fôlego louvando ao Senhor.
              Essa também pode ser a jornada da sua alma, um salmo por dia.
            </p>
            <a href="https://app.overboevivo.com.br" className="btn btn-primary text-lg px-8 py-4">
              Começar o Devocional
              <ArrowRight size={20} />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default PsalmsPage;
