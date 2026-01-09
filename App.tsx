import React, { useState, useEffect } from 'react';
import DocumentoFormal from './components/FormalDocument';
import AssistenteJuridico from './components/LegalAssistant';
import CopiaRapida from './components/QuickCopy';
import SecaoInformativa from './components/InfoSection';
import { LOGO_URL } from './constants';

// =================================================================================
// PAINEL DO APRESENTADOR COMPONENT (definido em App.tsx to avoid new file)
// =================================================================================
const ModoApresentador: React.FC = () => {
  return (
    <div>
      <header className="text-center mb-12">
        <img src={LOGO_URL} alt="Logo A Trilha" className="w-24 h-24 mx-auto rounded-xl mb-4 shadow-lg shadow-black/50" />
        <h1 className="text-4xl font-display font-black text-white uppercase tracking-tighter">Painel do Apresentador</h1>
        <p className="mt-2 text-lg text-slate-400">Suas ferramentas para um onboarding de sucesso.</p>
      </header>

      <div className="mb-12">
        <SecaoInformativa />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <div className="space-y-8">
            <h2 className="text-2xl font-display font-bold text-white tracking-wide uppercase border-b-2 border-neon-cyan/20 pb-2">Assistente Jurídico (IA)</h2>
            <AssistenteJuridico />
        </div>
        <div className="space-y-8">
            <h2 className="text-2xl font-display font-bold text-white tracking-wide uppercase border-b-2 border-neon-cyan/20 pb-2">Texto Rápido para Formulários</h2>
            <CopiaRapida />
        </div>
      </div>
    </div>
  );
};


// =================================================================================
// APP COMPONENT (Main)
// =================================================================================
const App: React.FC = () => {
  const [modo, setModo] = useState<'convidado' | 'apresentador'>('convidado');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('modo') === 'apresentador') {
      setModo('apresentador');
    } else {
      setModo('convidado');
    }
  }, []);

  const renderContent = () => {
    if (modo === 'apresentador') {
      return <ModoApresentador />;
    }
    return <DocumentoFormal />;
  };

  return (
    <div className="min-h-screen bg-navy-900 text-slate-200 pb-12 overflow-x-hidden">
      {/* Efeito de Gradiente no Fundo */}
      <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-neon-cyan/5 rounded-full blur-[120px]" />
          <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-neon-pink/5 rounded-full blur-[100px]" />
      </div>

      {/* Cabeçalho Premium */}
      <header className="relative z-10 border-b border-white/5 bg-navy-900/80 backdrop-blur-md sticky top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
            <p className="font-display text-xl font-bold uppercase tracking-wider text-white">
                A Trilha Podcast
            </p>
           <div className="text-sm text-gold-400 font-bold uppercase tracking-widest">
            {modo === 'apresentador' ? 'Painel do Apresentador' : 'Experiência do Convidado'}
           </div>
        </div>
      </header>

      {/* Conteúdo Principal */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 lg:mt-12 animate-fade-in">
        {renderContent()}
      </main>
      
      <footer className="mt-20 text-center text-slate-600 text-sm pb-8 relative z-10">
        <p>&copy; {new Date().getFullYear()} A Trilha Podcast. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
};

export default App;
