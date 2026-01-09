import React, { useState } from 'react';
import { Copy, Check, ExternalLink } from 'lucide-react';

const CopiaRapida: React.FC = () => {
  const [copiado, setCopiado] = useState(false);

  const textoParaCopiar = `"Ao prosseguir e participar da gravação do Podcast 'A Trilha', eu autorizo de forma gratuita e definitiva o uso da minha imagem e voz captadas durante o episódio. Estou ciente de que este material poderá ser utilizado na íntegra ou através de 'cortes' para divulgação em redes sociais (Instagram, TikTok, YouTube, etc.) e plataformas de streaming. Declaro que as informações compartilhadas são de minha responsabilidade e que não receberei remuneração financeira pela cessão destes direitos."`;

  const handleCopy = () => {
    navigator.clipboard.writeText(textoParaCopiar);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2000);
  };

  return (
    <div className="bg-navy-800/50 rounded-xl border border-white/10 overflow-hidden">
      <div className="p-6">
        <p className="text-sm text-slate-400 mb-4">
          Use este texto em um campo de "Descrição" ou como checkbox obrigatório em seu formulário de onboarding (Google Forms, Typeform, etc.).
        </p>
        
        <div className="bg-navy-950/50 p-4 rounded-lg border border-white/10 relative group">
          <p className="text-slate-300 italic text-sm leading-relaxed pr-8">
            {textoParaCopiar}
          </p>
          <div className="mt-4 flex items-center gap-2 text-sm font-medium text-slate-200">
            <input type="checkbox" checked readOnly className="rounded text-neon-cyan focus:ring-neon-cyan/50 bg-navy-950 border-slate-600" />
            <span>Li e concordo com os termos acima.</span>
          </div>

          <button
            onClick={handleCopy}
            className="absolute top-2 right-2 p-2 bg-navy-900 rounded-lg border border-white/10 shadow-sm hover:bg-navy-800 transition-all"
            title="Copiar texto"
          >
            {copiado ? (
              <Check className="w-4 h-4 text-green-400" />
            ) : (
              <Copy className="w-4 h-4 text-slate-400" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CopiaRapida;
