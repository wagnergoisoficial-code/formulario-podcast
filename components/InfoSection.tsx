import React from 'react';
import { ShieldCheck, MessageCircle, Cloud } from 'lucide-react';

const SecaoInformativa: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-navy-800/50 p-6 rounded-xl border border-white/10 flex flex-col items-center text-center transition-all hover:border-amber-400/50 hover:shadow-lg">
        <div className="w-12 h-12 bg-amber-400/10 text-amber-400 rounded-full flex items-center justify-center mb-4">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <h3 className="font-bold text-white mb-2">Menores de Idade</h3>
        <p className="text-sm text-slate-400">
          Entrevistando alguém menor de 18 anos? O termo <strong>precisa</strong> ser assinado pelos pais ou responsáveis legais.
        </p>
      </div>

      <div className="bg-navy-800/50 p-6 rounded-xl border border-white/10 flex flex-col items-center text-center transition-all hover:border-neon-cyan/50 hover:shadow-lg">
        <div className="w-12 h-12 bg-neon-cyan/10 text-neon-cyan rounded-full flex items-center justify-center mb-4">
          <MessageCircle className="w-6 h-6" />
        </div>
        <h3 className="font-bold text-white mb-2">Cortes Polêmicos</h3>
        <p className="text-sm text-slate-400">
          Vai postar algo impactante? Avise o convidado antes por WhatsApp para manter a boa relação, mesmo com o termo assinado.
        </p>
      </div>

      <div className="bg-navy-800/50 p-6 rounded-xl border border-white/10 flex flex-col items-center text-center transition-all hover:border-neon-pink/50 hover:shadow-lg">
        <div className="w-12 h-12 bg-neon-pink/10 text-neon-pink rounded-full flex items-center justify-center mb-4">
          <Cloud className="w-6 h-6" />
        </div>
        <h3 className="font-bold text-white mb-2">Armazenamento</h3>
        <p className="text-sm text-slate-400">
          Guarde os PDFs assinados ou planilhas de resposta em uma pasta segura na nuvem (Google Drive/Dropbox) para sempre.
        </p>
      </div>
    </div>
  );
};

export default SecaoInformativa;
