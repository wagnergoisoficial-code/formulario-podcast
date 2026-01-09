import React, { useState, useRef, useEffect } from 'react';
import { DadosConvidado } from '../types';
import PainelAssinatura from './SignaturePad';
import { Printer, User, MapPin, Check, X, Copy, Download, Link as LinkIcon, Instagram, Globe, ShieldCheck, Video, Upload, AlertTriangle,  MicOff, BookOpen, Heart, Coffee, Phone, Send, Sparkles, Camera, Image as ImageIcon, Mail, FileDown, Edit2, AtSign } from 'lucide-react';
import { LOGO_URL } from '../constants';

const DocumentoFormal: React.FC = () => {
  const [data, setData] = useState<DadosConvidado>({
    podcastName: 'A Trilha',
    nomeApresentador: 'Wagner Gois',
    emailApresentador: 'wagnergoisoficial@gmail.com', // Padrão, pode ser alterado via URL
    nomeCompleto: '',
    nomeArtistico: '',
    email: '',
    idade: '',
    telefone: '',
    localizacao: '',
    instagram: '',
    fotoConvidado: '',
    biografia: '',
    restricoesAlimentares: '',
    origem: '',
    anosNosEUA: '',
    profissao: '',
    atividadeAtual: '',
    perguntas: '',
    topicosAEVitar: '',
    aceitouPolitica: false,
    data: new Date().toLocaleDateString('pt-BR'),
    menorDeIdade: false,
    nomeResponsavel: '',
    presencaConfirmada: '',
  });
  
  const [assinatura, setAssinatura] = useState<string | null>(null);
  const [logoCustomizada, setLogoCustomizada] = useState<string | null>(null);
  const [camposTocados, setCamposTocados] = useState<Record<string, boolean>>({});
  const [copiaSucesso, setCopiaSucesso] = useState(false);
  const [linkCopiado, setLinkCopiado] = useState(false);
  const [progresso, setProgresso] = useState(0);
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);

  // Carrega parâmetros da URL ao montar
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const updates: Partial<DadosConvidado> = {};
    let hasUpdates = false;

    if (params.get('podcastName')) {
        updates.podcastName = params.get('podcastName') || '';
        hasUpdates = true;
    }
    
    if (params.get('nomeApresentador')) {
        updates.nomeApresentador = params.get('nomeApresentador') || '';
        hasUpdates = true;
    }

    if (params.get('emailApresentador')) {
        updates.emailApresentador = params.get('emailApresentador') || '';
        hasUpdates = true;
    }

    if (hasUpdates) {
        setData(prev => ({ ...prev, ...updates }));
    }
  }, []);

  // Calcula o Progresso
  useEffect(() => {
    const camposObrigatorios = ['nomeCompleto', 'email', 'idade', 'telefone', 'localizacao', 'instagram', 'biografia', 'origem', 'anosNosEUA', 'perguntas', 'presencaConfirmada'];
    let camposPreenchidos = camposObrigatorios.filter(field => !!data[field as keyof DadosConvidado]).length;
    
    // Progresso ponderado
    if (data.aceitouPolitica) camposPreenchidos += 1;
    if (assinatura) camposPreenchidos += 1;
    if (data.fotoConvidado) camposPreenchidos += 1; // Foto conta pontos
    
    const pesoTotal = camposObrigatorios.length + 3; 
    const porcentagem = Math.min(100, Math.round((camposPreenchidos / pesoTotal) * 100));
    
    setProgresso(porcentagem);
  }, [data, assinatura]);

  const handlePrint = () => {
    window.print();
  };
  
  const gerarCorpoEmail = () => {
    return `
Olá, equipe do Podcast A Trilha!

Seguem minhas informações de onboarding preenchidas.
O contrato assinado está em anexo neste e-mail (PDF gerado automaticamente).

--- DADOS DO CONVIDADO ---

NOME COMPLETO: ${data.nomeCompleto}
NOME ARTÍSTICO: ${data.nomeArtistico || 'N/A'}
E-MAIL: ${data.email}
IDADE: ${data.idade}
CELULAR: ${data.telefone}
LOCALIZAÇÃO: ${data.localizacao}
INSTAGRAM: ${data.instagram}

--- A JORNADA ---

ORIGEM: ${data.origem}
TEMPO NOS EUA: ${data.anosNosEUA}
HISTÓRIA: ${data.biografia}

--- FÁBRICA DE VIRAIS ---

TEMAS E PERGUNTAS SUGERIDAS:
${data.perguntas}

TÓPICOS A EVITAR:
${data.topicosAEVitar || 'Nenhum especificado.'}

--- JURÍDICO ---

CONFIRMAÇÃO DE PRESENÇA: ${data.presencaConfirmada === 'yes' ? 'SIM' : 'NÃO'}
MENOR DE IDADE: ${data.menorDeIdade ? `SIM (Responsável: ${data.nomeResponsavel})` : 'NÃO'}
ACEITE DO CÓDIGO DE CONDUTA: SIM

-------------------------
Este e-mail foi gerado automaticamente pelo formulário de onboarding.
    `;
  };


  const handleSubmit = () => {
    setEnviando(true);
    
    const subject = `Onboarding A Trilha: ${data.nomeCompleto}`;
    const body = gerarCorpoEmail();
    
    // Configura o link mailto com destinatário (Host) e Cópia (Convidado)
    const mailtoLink = `mailto:${data.emailApresentador}?cc=${data.email}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    // Abre o cliente de e-mail do usuário
    window.location.href = mailtoLink;

    setEnviando(false);
    setEnviado(true);
    
    // Aciona o download do PDF para o usuário anexar
    setTimeout(() => {
      handlePrint();
    }, 1000); // Dá um segundo para o cliente de e-mail começar a abrir
  };

  const handleCopy = async () => {
    if (previewRef.current) {
        try {
            await navigator.clipboard.writeText(previewRef.current.innerText);
            setCopiaSucesso(true);
            setTimeout(() => setCopiaSucesso(false), 2000);
        } catch (err) {
            console.error('Falha ao copiar', err);
        }
    }
  };

  const handleDownloadTxt = () => {
    if (previewRef.current) {
        const text = previewRef.current.innerText;
        const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `Termo_${data.nomeCompleto.replace(/\s+/g, '_') || 'Convidado'}.txt`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
  };

  const handleCopyLink = () => {
    const url = new URL(window.location.href);
    url.searchParams.set('podcastName', data.podcastName);
    url.searchParams.set('nomeApresentador', data.nomeApresentador);
    // Não expomos o email na URL de cópia padrão para privacidade, a menos que seja intencional
    // url.searchParams.set('emailApresentador', data.emailApresentador); 
    navigator.clipboard.writeText(url.toString());
    setLinkCopiado(true);
    setTimeout(() => setLinkCopiado(false), 2000);
  };

  const handleBlur = (field: keyof DadosConvidado) => {
    setCamposTocados(prev => ({ ...prev, [field]: true }));
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoCustomizada(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGuestPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setData(prev => ({ ...prev, fotoConvidado: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const formatarTelefone = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length === 0) return '';
    if (numbers.length <= 3) return `(${numbers}`;
    if (numbers.length <= 6) return `(${numbers.slice(0, 3)}) ${numbers.slice(3)}`;
    return `(${numbers.slice(0, 3)}) ${numbers.slice(3, 6)}-${numbers.slice(6, 10)}`;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatarTelefone(e.target.value);
    if (formatted.length <= 14) { 
        setData({ ...data, telefone: formatted });
    }
  };

  const getErrors = () => {
    const errors: Record<string, string> = {};
    if (!data.nomeCompleto.trim()) errors.nomeCompleto = "Nome completo é obrigatório";
    if (!data.email.trim()) errors.email = "E-mail é obrigatório";
    if (!data.idade.trim()) errors.idade = "Obrigatório";
    if (!data.telefone.trim()) errors.telefone = "Obrigatório";
    if (!data.localizacao.trim()) errors.localizacao = "Obrigatório";
    if (!data.presencaConfirmada) errors.presencaConfirmada = "Confirmação necessária";
    if (!data.aceitouPolitica) errors.aceitouPolitica = "Aceite do código de conduta necessário";
    return errors;
  };

  const errors = getErrors();
  const hasErrors = Object.keys(errors).length > 0;
  const isComplete = !hasErrors && assinatura;

  const getInputClass = (field: keyof DadosConvidado, isTextArea = false) => {
    const baseClass = `w-full bg-navy-950/50 border rounded-lg text-slate-200 placeholder-slate-500 outline-none transition-all duration-300 backdrop-blur-sm
      focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan/50 focus:shadow-neon-cyan hover:border-white/20`;
    
    const spacing = isTextArea ? "p-4" : "h-12 px-4";
    const hasError = camposTocados[field] && errors[field];
    const borderClass = hasError ? "border-neon-pink text-neon-pink" : "border-white/10";
    
    return `${baseClass} ${spacing} ${borderClass}`;
  };

  const SectionHeader: React.FC<{ title: string; subtitle: string; icon: React.ReactNode, colorClass?: string }> = ({ title, subtitle, icon, colorClass = "text-neon-cyan" }) => (
    <div className="mb-8">
      <div className="flex items-center gap-3 mb-2">
        <div className={`p-2 rounded-lg bg-white/5 ${colorClass}`}>
          {icon}
        </div>
        <h2 className="text-xl md:text-2xl font-display font-bold text-white tracking-wide uppercase">{title}</h2>
      </div>
      <p className="text-slate-400 text-sm md:text-base border-l-2 border-white/10 pl-4">{subtitle}</p>
    </div>
  );

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 lg:gap-12 relative">
      
      {/* =================================================================================
          COLUNA ESQUERDA: FORMULÁRIO INTERATIVO
          ================================================================================= */}
      <div className="space-y-12">
        
        {/* CABEÇALHO FIXO E BARRA DE PROGRESSO */}
        <div className="sticky top-20 z-30 bg-navy-900/90 backdrop-blur-md pt-6 pb-4 -mx-4 px-4 sm:px-8 border-b border-white/5">
            {/* Cabeçalho do Podcast */}
            <div className="flex flex-col items-center gap-4 text-center mb-6">
                 {/* Upload da Logo */}
                 <label htmlFor="logo-upload" className="relative w-24 h-24 rounded-xl cursor-pointer group shrink-0 shadow-lg shadow-black/30">
                     <img 
                         src={logoCustomizada || LOGO_URL} 
                         alt="Podcast Logo" 
                         className="w-full h-full object-cover rounded-xl border-2 border-white/10"
                     />
                     <div className="absolute inset-0 bg-black/60 rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                         <Edit2 className="w-8 h-8 text-white" />
                     </div>
                     <input id="logo-upload" type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
                 </label>

                 {/* Input do Nome do Podcast */}
                 <input 
                   type="text" 
                   value={data.podcastName} 
                   onChange={e => setData({...data, podcastName: e.target.value})}
                   className="text-3xl text-center font-display font-black text-white uppercase tracking-tighter bg-transparent w-full max-w-sm focus:outline-none focus:bg-white/5 rounded-md px-2"
                 />
                 
                 {/* Textos: Host e Boas-vindas */}
                 <div className="w-full max-w-lg">
                     <div className="flex items-center justify-center gap-2 text-gold-400 text-sm font-bold uppercase tracking-widest mb-3">
                        <span>Apresentador:</span>
                        <input 
                          type="text" 
                          value={data.nomeApresentador} 
                          onChange={e => setData({...data, nomeApresentador: e.target.value})}
                          className="bg-transparent focus:outline-none focus:bg-white/5 rounded-md px-2 py-1 font-bold text-gold-400"
                        />
                    </div>
                     <p className="text-slate-400 text-sm leading-relaxed border-t border-white/10 pt-4 mt-4">
                        É uma honra ter você conosco. Sua história é o combustível da nossa trilha. Vamos preparar um episódio lendário.
                     </p>
                 </div>
            </div>

            {/* Barra de Progresso */}
            <div className="flex justify-between text-xs font-bold uppercase tracking-widest mb-2">
                <span className="text-neon-cyan">Progresso do Onboarding</span>
                <span className={progresso === 100 ? "text-neon-cyan" : "text-slate-500"}>{progresso}%</span>
            </div>
            <div className="h-1.5 w-full bg-navy-800 rounded-full overflow-hidden">
                <div 
                    className="h-full bg-gradient-to-r from-neon-cyan to-neon-pink transition-all duration-500 shadow-[0_0_10px_rgba(0,210,255,0.5)]" 
                    style={{ width: `${progresso}%` }}
                />
            </div>
        </div>

        {/* SEÇÃO 1: DADOS PESSOAIS */}
        <section className="bg-navy-800/50 p-8 rounded-2xl border border-white/5 relative overflow-hidden group hover:border-white/10 transition-colors">
          <div className="absolute top-0 right-0 w-32 h-32 bg-neon-cyan/5 rounded-bl-full pointer-events-none" />
          
          <div className="space-y-6">
            
            {/* Upload da Foto do Convidado */}
            <div className="bg-navy-950/30 p-4 rounded-xl border border-white/5">
                <div className="flex items-start gap-4 flex-col md:flex-row">
                    <div className="shrink-0 w-full md:w-auto flex justify-center">
                        <div className={`w-32 h-32 rounded-xl border-2 border-dashed flex items-center justify-center overflow-hidden relative transition-all ${data.fotoConvidado ? 'border-neon-pink shadow-[0_0_15px_rgba(188,19,254,0.3)]' : 'border-slate-600 bg-navy-900/50'}`}>
                            {data.fotoConvidado ? (
                                <img src={data.fotoConvidado} alt="Foto Convidado" className="w-full h-full object-cover" />
                            ) : (
                                <div className="text-center p-2">
                                    <Camera className="w-8 h-8 text-slate-500 mx-auto mb-2" />
                                    <span className="text-[10px] text-slate-500 uppercase font-bold block">Sua Foto</span>
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="flex-1 w-full">
                        <label className="text-xs font-bold text-neon-pink uppercase tracking-wider mb-2 flex items-center gap-2">
                            <ImageIcon size={14}/> Foto para Divulgação (Thumbnails/Cartazes)
                        </label>
                        <p className="text-[11px] text-slate-400 mb-4 leading-relaxed">
                            Carregue uma foto sua em alta qualidade (rosto visível). Nossa equipe usará para criar a arte do episódio, thumbnails e cartazes de divulgação.
                        </p>
                        <label className="cursor-pointer w-full md:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 bg-neon-pink/10 hover:bg-neon-pink/20 border border-neon-pink/50 rounded-lg text-xs font-bold text-neon-pink transition-all">
                            <Upload size={14} />
                            {data.fotoConvidado ? 'Trocar Foto' : 'Carregar Minha Foto'}
                            <input type="file" accept="image/*" onChange={handleGuestPhotoUpload} className="hidden" />
                        </label>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Nome Completo *</label>
                    <input type="text" value={data.nomeCompleto} onChange={e => setData({...data, nomeCompleto: e.target.value})} onBlur={() => handleBlur('nomeCompleto')} className={getInputClass('nomeCompleto')} placeholder="Seu nome oficial" />
                 </div>
                 <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Nome Artístico / Como ser chamado</label>
                    <input type="text" value={data.nomeArtistico} onChange={e => setData({...data, nomeArtistico: e.target.value})} className={getInputClass('nomeArtistico')} placeholder="Ex: O Rei do Networking" />
                 </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2"><Mail size={12}/> E-mail do Convidado *</label>
                    <input type="email" value={data.email} onChange={e => setData({...data, email: e.target.value})} onBlur={() => handleBlur('email')} className={getInputClass('email')} placeholder="Para receber a cópia" />
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Celular / WhatsApp *</label>
                    <input type="tel" value={data.telefone} onChange={handlePhoneChange} onBlur={() => handleBlur('telefone')} className={getInputClass('telefone')} placeholder="(555) 000-0000" />
                </div>
            </div>
             
             <div className="grid grid-cols-2 gap-6">
                 <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Idade *</label>
                    <input type="number" value={data.idade} onChange={e => setData({...data, idade: e.target.value})} onBlur={() => handleBlur('idade')} className={getInputClass('idade')} placeholder="Anos" />
                </div>
             </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2"><MapPin size={12}/> Localização Atual *</label>
                    <input type="text" value={data.localizacao} onChange={e => setData({...data, localizacao: e.target.value})} onBlur={() => handleBlur('localizacao')} className={getInputClass('localizacao')} placeholder="Cidade / Estado" />
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2"><Instagram size={12}/> Instagram *</label>
                    <input type="text" value={data.instagram} onChange={e => setData({...data, instagram: e.target.value})} onBlur={() => handleBlur('instagram')} className={getInputClass('instagram')} placeholder="@seu_perfil" />
                </div>
            </div>
            
            <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2"><Coffee size={12} className="text-gold-400"/> Experiência do Convidado</label>
                <input 
                    type="text" 
                    value={data.restricoesAlimentares} 
                    onChange={e => setData({...data, restricoesAlimentares: e.target.value})} 
                    className={getInputClass('restricoesAlimentares')} 
                    placeholder="O que não pode faltar? (Café, água, alergias...)" 
                />
            </div>
          </div>
        </section>

        {/* SEÇÃO 2: A JORNADA */}
        <section className="bg-navy-800/50 p-8 rounded-2xl border border-white/5 relative overflow-hidden hover:border-white/10 transition-colors">
          <SectionHeader 
            title="A Jornada" 
            subtitle="Raízes, desafios e pilares. Toda lenda tem um começo."
            icon={<Globe size={20} />}
            colorClass="text-neon-pink"
          />

           <div className="space-y-6">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Origem (Brasil) *</label>
                    <input type="text" value={data.origem} onChange={e => setData({...data, origem: e.target.value})} onBlur={() => handleBlur('origem')} className={getInputClass('origem')} placeholder="Cidade e Estado" />
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Tempo nos EUA *</label>
                    <input type="text" value={data.anosNosEUA} onChange={e => setData({...data, anosNosEUA: e.target.value})} onBlur={() => handleBlur('anosNosEUA')} className={getInputClass('anosNosEUA')} placeholder="Ex: 5 anos" />
                </div>
             </div>
             
             <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Sua História *</label>
                <textarea 
                    value={data.biografia} 
                    onChange={e => setData({...data, biografia: e.target.value})} 
                    onBlur={() => handleBlur('biografia')}
                    className={getInputClass('biografia', true)} 
                    rows={4} 
                    placeholder="Conte-nos resumidamente sobre sua transição e os maiores desafios superados..." 
                />
             </div>
           </div>
        </section>

        {/* SEÇÃO 3: ESTRATÉGIA */}
        <section className="bg-navy-800/50 p-8 rounded-2xl border border-white/5 relative overflow-hidden hover:border-white/10 transition-colors">
          <SectionHeader 
            title="Fábrica de Virais" 
            subtitle="Ajude-nos a extrair o ouro. Liste temas estratégicos para cortes de alto engajamento."
            icon={<Video size={20} />}
            colorClass="text-gold-400"
          />
          
          <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Temas e Perguntas Sugeridas *</label>
                <textarea 
                    value={data.perguntas}
                    onChange={e => setData({...data, perguntas: e.target.value})}
                    onBlur={() => handleBlur('perguntas')}
                    rows={8}
                    className={getInputClass('perguntas', true)}
                    placeholder={`Liste de 15 a 20 temas ou perguntas:\n\n1. O maior erro que cometi...\n2. O segredo para...\n3. Minha visão sobre...`}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                    <MicOff size={12} className="text-neon-pink" /> Tópicos a Evitar (Linhas Vermelhas)
                </label>
                <textarea
                    value={data.topicosAEVitar}
                    onChange={e => setData({...data, topicosAEVitar: e.target.value})}
                    onBlur={() => handleBlur('topicosAEVitar')}
                    rows={3}
                    className={getInputClass('topicosAEVitar', true)}
                    placeholder="Existem assuntos delicados ou que você prefere não abordar? (Família, política, ex-relacionamentos, etc.)"
                />
              </div>
          </div>
        </section>
        
        {/* SEÇÃO EXTRA: REGRAS BÁSICAS */}
        <section className="bg-navy-800/50 p-8 rounded-2xl border border-white/5 relative overflow-hidden hover:border-white/10 transition-colors">
          <SectionHeader
            title="Regras Básicas do Podcast"
            subtitle="Para garantir um ambiente seguro e respeitoso para todos."
            icon={<BookOpen size={20} />}
            colorClass="text-gold-400"
          />
          <ul className="space-y-4 text-slate-300">
            <li className="flex items-start gap-3 p-3 bg-navy-950/40 rounded-md border-l-2 border-neon-pink">
              <X className="w-5 h-5 text-neon-pink shrink-0 mt-1" />
              <span><strong>Proibido Agressão Física:</strong> Qualquer forma de violência física é inaceitável e resultará na interrupção imediata da gravação.</span>
            </li>
            <li className="flex items-start gap-3 p-3 bg-navy-950/40 rounded-md border-l-2 border-neon-pink">
              <X className="w-5 h-5 text-neon-pink shrink-0 mt-1" />
              <span><strong>Linguagem Respeitosa:</strong> Evitar palavras de baixo calão e linguagem ofensiva para manter o nível profissional da conversa.</span>
            </li>
            <li className="flex items-start gap-3 p-3 bg-navy-950/40 rounded-md border-l-2 border-neon-pink">
              <X className="w-5 h-5 text-neon-pink shrink-0 mt-1" />
              <span><strong>Sem Ofensas Pessoais:</strong> O debate de ideias é bem-vindo, mas ataques e ofensas pessoais diretas a qualquer indivíduo não serão tolerados.</span>
            </li>
          </ul>
        </section>

        {/* SEÇÃO 4: JURÍDICO E ASSINATURA */}
        <section className="bg-navy-800/50 p-8 rounded-2xl border border-white/5 relative overflow-hidden hover:border-white/10 transition-colors">
          <SectionHeader 
            title="Formalização e Jurídico" 
            subtitle="Segurança e transparência para ambas as partes."
            icon={<ShieldCheck size={20} />}
            colorClass="text-slate-200"
          />

           {/* Checkbox do Código de Conduta */}
           <div className="mb-6 bg-gradient-to-r from-navy-950 to-navy-900 p-6 rounded-lg border border-white/5">
                <h4 className="text-sm font-bold text-gold-400 uppercase mb-4 flex items-center gap-2">
                    <AlertTriangle size={16}/> Código de Conduta e Autorização *
                </h4>
                <div 
                    onClick={() => setData({...data, aceitouPolitica: !data.aceitouPolitica})}
                    className="flex items-start gap-4 cursor-pointer group"
                >
                    <div className={`mt-1 w-6 h-6 rounded border flex items-center justify-center shrink-0 transition-all duration-300 ${data.aceitouPolitica ? 'bg-gold-500 border-gold-500 text-black scale-110' : 'border-slate-500 bg-transparent group-hover:border-gold-400'}`}>
                        {data.aceitouPolitica && <Check size={16} />}
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed">
                        Declaro autorizar o uso de minha imagem e voz para o Podcast 'A Trilha'. Confirmo ter ciência das normas de conduta do programa (respeito e integridade).
                    </p>
                </div>
           </div>
           
           {/* Lógica para Menor de Idade */}
           <div className="mb-6">
                <div className="flex items-center gap-3 cursor-pointer select-none mb-3" onClick={() => setData({...data, menorDeIdade: !data.menorDeIdade})}>
                    <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${data.menorDeIdade ? 'bg-neon-pink border-neon-pink text-white' : 'border-slate-600 bg-transparent'}`}>
                        {data.menorDeIdade && <Check size={14} />}
                    </div>
                    <label className="text-sm font-medium text-slate-300">O convidado é menor de 18 anos?</label>
                </div>
                {data.menorDeIdade && (
                    <div className="pl-8 space-y-2 animate-fade-in">
                        <label className="text-xs font-bold text-neon-pink uppercase tracking-wider">Nome do Responsável Legal</label>
                        <input type="text" value={data.nomeResponsavel} onChange={e => setData({...data, nomeResponsavel: e.target.value})} className={getInputClass('nomeResponsavel')} placeholder="Nome completo do pai/mãe" />
                    </div>
                )}
           </div>

            {/* Confirmação de Presença */}
            <div className="mb-8">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-3">Confirmação de Presença na Gravação *</label>
                <div className="flex flex-col sm:flex-row gap-4">
                    <div onClick={() => setData({...data, presencaConfirmada: 'yes'})} className={`flex-1 p-4 rounded-lg border-2 flex items-center gap-3 cursor-pointer transition-all ${data.presencaConfirmada === 'yes' ? 'bg-neon-cyan/10 border-neon-cyan' : 'border-white/10 hover:border-white/30'}`}>
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${data.presencaConfirmada === 'yes' ? 'border-neon-cyan' : 'border-slate-500'}`}>
                           {data.presencaConfirmada === 'yes' && <div className="w-2.5 h-2.5 bg-neon-cyan rounded-full" />}
                        </div>
                        <span className={`font-bold ${data.presencaConfirmada === 'yes' ? 'text-neon-cyan' : 'text-slate-300'}`}>Sim, confirmo minha presença</span>
                    </div>
                    <div onClick={() => setData({...data, presencaConfirmada: 'no'})} className={`flex-1 p-4 rounded-lg border-2 flex items-center gap-3 cursor-pointer transition-all ${data.presencaConfirmada === 'no' ? 'bg-neon-pink/10 border-neon-pink' : 'border-white/10 hover:border-white/30'}`}>
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${data.presencaConfirmada === 'no' ? 'border-neon-pink' : 'border-slate-500'}`}>
                            {data.presencaConfirmada === 'no' && <div className="w-2.5 h-2.5 bg-neon-pink rounded-full" />}
                        </div>
                        <span className={`font-bold ${data.presencaConfirmada === 'no' ? 'text-neon-pink' : 'text-slate-300'}`}>Não, preciso reagendar</span>
                    </div>
                </div>
            </div>

           {/* Assinatura */}
           <div>
               <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">Assinatura Digital *</label>
               <PainelAssinatura onEnd={setAssinatura} onClear={() => setAssinatura(null)} />
               <p className="text-xs text-slate-500 mt-2">Assine com o mouse ou o dedo. A assinatura confirma a veracidade das informações e o aceite dos termos.</p>
           </div>
        </section>

        {/* SEÇÃO DE ENVIO */}
        <section>
          {enviado ? (
            <div className="bg-green-500/10 border border-green-500 text-green-300 p-6 rounded-lg text-center">
              <Check className="w-12 h-12 mx-auto mb-4 bg-green-500/20 p-2 rounded-full" />
              <h3 className="font-bold text-xl text-white mb-2">Onboarding Enviado!</h3>
              <p className="text-sm">Obrigado! Suas informações foram enviadas. Lembre-se de anexar o documento que foi baixado no e-mail. Mal podemos esperar para gravar com você!</p>
            </div>
          ) : (
            <div className="space-y-4">
              <button 
                onClick={handleSubmit}
                disabled={!isComplete || enviando}
                className={`w-full h-14 flex items-center justify-center gap-3 text-lg font-bold uppercase tracking-wider rounded-lg transition-all duration-300 transform
                  ${isComplete 
                    ? 'bg-gradient-to-r from-gold-500 to-gold-400 text-navy-950 hover:shadow-gold-glow hover:scale-105' 
                    : 'bg-slate-700/50 text-slate-500 cursor-not-allowed'}`
                }
              >
                {enviando ? (
                  <>
                    <Sparkles size={20} className="animate-pulse-fast" />
                    Gerando Documento...
                  </>
                ) : (
                   <>
                     <Send size={20} />
                     Finalizar e Enviar Onboarding
                   </>
                )}
              </button>
              {hasErrors && !enviado && (
                 <p className="text-xs text-center text-neon-pink/80">
                    * Por favor, preencha todos os campos obrigatórios e adicione sua assinatura para continuar.
                 </p>
              )}
            </div>
          )}
        </section>
      </div>
      
      {/* =================================================================================
          COLUNA DIREITA: VISUALIZAÇÃO DO DOCUMENTO
          ================================================================================= */}
      <div className="hidden xl:block sticky top-20 self-start">
        <div id="printable-area" ref={previewRef} className="bg-navy-800 p-8 rounded-2xl border border-white/10 text-slate-300 text-sm leading-relaxed space-y-8 print:shadow-none print:border-none print:p-10">
          
          <header className="flex flex-col items-center text-center pb-6 border-b border-white/10">
              <img src={logoCustomizada || LOGO_URL} alt="Logo" className="w-20 h-20 object-cover rounded-lg mb-4 shadow-lg shadow-black/30" />
              <h1 className="text-2xl font-display font-bold text-white uppercase tracking-wider">{data.podcastName}</h1>
              <p className="text-gold-400 text-xs font-semibold uppercase tracking-wider mt-1">Termo de Autorização e Onboarding</p>
              <div className="text-center mt-4 pt-4 border-t border-white/5 w-full">
                <p className="font-mono text-xs text-slate-500">
                  Data de Emissão: <span className="text-slate-300 font-bold">{data.data}</span>
                </p>
              </div>
          </header>

          <section>
            <h2 className="text-base font-bold text-neon-cyan uppercase tracking-wider mb-4 border-b-2 border-neon-cyan/20 pb-2">1. Identificação do Convidado</h2>
            <div className="grid grid-cols-2 gap-x-8 gap-y-3">
              <p><strong>Nome Completo:</strong> {data.nomeCompleto || '...'}</p>
              <p><strong>Nome Artístico:</strong> {data.nomeArtistico || 'N/A'}</p>
              <p><strong>E-mail:</strong> {data.email || '...'}</p>
              <p><strong>Idade:</strong> {data.idade || '...'}</p>
              <p><strong>Celular:</strong> {data.telefone || '...'}</p>
              <p><strong>Localização:</strong> {data.localizacao || '...'}</p>
              <p><strong>Instagram:</strong> {data.instagram || '...'}</p>
              {data.menorDeIdade && <p className="col-span-2 text-neon-pink"><strong>Responsável Legal:</strong> {data.nomeResponsavel || '...'}</p>}
            </div>
          </section>

          <section>
            <h2 className="text-base font-bold text-neon-cyan uppercase tracking-wider mb-4 border-b-2 border-neon-cyan/20 pb-2">2. Regras Básicas do Podcast</h2>
            <ul className="list-disc list-inside space-y-2 text-slate-400 text-xs">
              <li>É estritamente proibida qualquer forma de agressão física durante as gravações.</li>
              <li>Participantes devem manter uma linguagem respeitosa, evitando palavras de baixo calão e ofensas.</li>
              <li>Ataques e ofensas de cunho pessoal não são tolerados; o foco deve ser no debate de ideias.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-bold text-neon-cyan uppercase tracking-wider mb-4 border-b-2 border-neon-cyan/20 pb-2">3. Conteúdo da Entrevista</h2>
            <div className="space-y-3 text-xs">
              <div>
                <h3 className="font-bold text-slate-300 uppercase tracking-wider">Tópicos Sugeridos:</h3>
                <p className="text-slate-400 whitespace-pre-wrap mt-1">{data.perguntas || 'Não especificado.'}</p>
              </div>
              <div className="pt-2">
                <h3 className="font-bold text-slate-300 uppercase tracking-wider">Tópicos a Evitar:</h3>
                <p className="text-slate-400 whitespace-pre-wrap mt-1">{data.topicosAEVitar || 'Nenhum.'}</p>
              </div>
            </div>
          </section>
          
          <section>
            <h2 className="text-base font-bold text-neon-cyan uppercase tracking-wider mb-4 border-b-2 border-neon-cyan/20 pb-2">4. Autorização de Uso de Imagem e Voz</h2>
            <p className="text-xs text-slate-400 mb-2">Pelo presente instrumento, eu, <strong className="text-white">{data.nomeCompleto || '____________________'}</strong>, autorizo o Podcast <strong className="text-white">{data.podcastName}</strong>, representado por <strong className="text-white">{data.nomeApresentador || '____________________'}</strong>, a utilizar minha imagem, nome e voz, captados durante minha participação no episódio, de forma inteiramente gratuita, para os seguintes fins:</p>
            <ul className="list-disc list-inside space-y-2 text-slate-400 text-xs">
                <li>Publicação do episódio completo em plataformas de áudio e vídeo (Spotify, YouTube, etc.).</li>
                <li>Criação e divulgação de "cortes" (trechos do episódio) em redes sociais como Instagram, TikTok, Facebook, e outras mídias digitais.</li>
                <li>Uso em materiais de marketing e divulgação do podcast, incluindo thumbnails, cartazes e anúncios.</li>
            </ul>
            <p className="text-xs text-slate-400 mt-3">Esta autorização é concedida a título gratuito, abrangendo o uso da imagem em todo território nacional e no exterior, em todas as suas modalidades e sem limite de tempo ou número de utilizações.</p>
          </section>
          
          <section>
             <h2 className="text-base font-bold text-neon-cyan uppercase tracking-wider mb-4 border-b-2 border-neon-cyan/20 pb-2">5. Declaração e Concordância</h2>
             <div className="flex items-start gap-3 p-3 bg-navy-900/50 rounded-md text-xs">
                <Check className="w-8 h-8 text-green-400 shrink-0" />
                <p>Declaro que li e concordo com as regras de conduta do podcast. Afirmo que as informações prestadas são verdadeiras e que estou ciente de que a presente autorização é celebrada em caráter irrevogável e irretratável, não havendo nada a ser reclamado a título de direitos conexos à minha imagem, voz ou qualquer outro.</p>
             </div>
          </section>

          <footer className="pt-8">
            <div className="text-center">
              {assinatura ? (
                  <img src={assinatura} alt="Assinatura" className="h-16 mx-auto invert brightness-0" />
              ) : (
                <div className="h-16 w-full flex items-center justify-center text-slate-500">
                    (Espaço para assinatura)
                </div>
              )}
              <div className="w-3/4 h-px bg-white/20 mx-auto mt-1"></div>
              <p className="text-xs mt-2 font-bold">{data.nomeCompleto || 'Nome do Convidado'}</p>
            </div>
          </footer>
        </div>
        
        {/* Botões de Ação para a Pré-visualização */}
        <div className="mt-4 flex items-center justify-center gap-3">
            <button onClick={handlePrint} className="flex items-center gap-2 px-4 py-2 text-xs font-bold text-white bg-neon-cyan/10 border border-neon-cyan rounded-lg hover:bg-neon-cyan/20 transition-colors"><Printer size={14} /> Baixar PDF</button>
            <button onClick={handleDownloadTxt} className="flex items-center gap-2 px-4 py-2 text-xs font-bold text-white bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-colors"><FileDown size={14} /> Baixar .TXT</button>
            <button onClick={handleCopyLink} className={`flex items-center gap-2 px-4 py-2 text-xs font-bold text-white rounded-lg transition-colors ${linkCopiado ? 'bg-green-500/20 border border-green-500' : 'bg-white/5 border border-white/10 hover:bg-white/10'}`}>
                {linkCopiado ? <><Check size={14} /> Link Copiado!</> : <><LinkIcon size={14} /> Copiar Link do App</>}
            </button>
        </div>

      </div>

    </div>
  );
};

export default DocumentoFormal;