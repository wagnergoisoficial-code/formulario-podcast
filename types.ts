export interface DadosConvidado {
  podcastName: string;
  nomeApresentador: string;
  emailApresentador: string; // E-mail para onde vai a resposta (Host)
  
  // Seção 1: Boas-vindas e Dados (O Protagonista)
  nomeCompleto: string;
  nomeArtistico: string;
  email: string; // Novo: E-mail do convidado para cópia (CC)
  idade: string;
  telefone: string;
  localizacao: string; // Cidade/Estado EUA
  instagram: string; 
  fotoConvidado?: string; // Foto para Thumbnails/Marketing
  biografia: string; // Mini bio
  restricoesAlimentares: string; // Novo: Guest Experience (Café, Água, Alergias)
  
  // Seção 2: A Jornada (Raízes e Pilares)
  origem: string; // Brasil
  anosNosEUA: string; // Transição
  profissao: string;
  atividadeAtual: string;
  
  // Seção 3: Estratégia (O Ouro)
  perguntas: string; // 15-20 tópicos
  topicosAEVitar: string; 
  
  // Seção 4: Jurídico (Segurança)
  aceitouPolitica: boolean;
  data: string;
  menorDeIdade: boolean;
  nomeResponsavel: string;
  presencaConfirmada: string;
}

// Adiciona o tipo MensagemChat para o componente AssistenteJuridico.
export interface MensagemChat {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}