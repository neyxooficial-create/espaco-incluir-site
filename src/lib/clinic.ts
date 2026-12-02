/**
 * Conteúdo oficial da clínica. Textos, nomes e fotos vêm daqui.
 * Itens com `ativo: false` ficam ocultos.
 */

export const SITE_URL = "https://oespacoincluir.com.br";

export const clinic = {
  name: "Espaço Incluir",
  initials: "EI",
  cityLine: "Aimorés · Minas Gerais",
  whatsapp: {
    e164: "553399308345",
    display: "(33) 9930-8345",
    telephone: "+55-33-9930-8345",
    message: "Olá! Gostaria de agendar uma avaliação no Espaço Incluir.",
  },
  address: {
    street: "Avenida Doutor Renato Barbuto, 109",
    neighborhood: "Residencial Nilton Freire Sampaio",
    city: "Aimorés",
    state: "MG",
    mapsQuery:
      "Espaço Incluir, Avenida Doutor Renato Barbuto, 109, Residencial Nilton Freire Sampaio, Aimorés - MG",
  },
  hours: {
    days: "Segunda a sexta",
    time: "13h às 18h",
    opens: "13:00",
    closes: "18:00",
  },
  insurance: ["Unimed", "Cassi", "Particulares"],
} as const;

export const especialidades = [
  {
    nome: "Psicopedagogia",
    texto:
      "Avaliamos o que está travando a aprendizagem e acompanhamos de perto, com um plano terapêutico feito para cada pessoa.",
    ativo: true,
  },
  {
    nome: "Psicologia",
    texto:
      "Um espaço seguro para crianças, adolescentes e famílias falarem do que sentem e serem ouvidos com cuidado.",
    ativo: true,
  },
  {
    nome: "Fonoaudiologia",
    texto:
      "Cuidamos da linguagem, da fala, da comunicação e das funções orais, respeitando o ritmo de cada um.",
    ativo: true,
  },
  {
    nome: "Psicanálise",
    texto:
      "Uma escuta atenta para entender os sintomas, as relações e a história de quem chega até nós.",
    ativo: true,
  },
  {
    nome: "Terapia ABA",
    texto:
      "Intervenção baseada na Análise do Comportamento Aplicada, com objetivos claros e muito respeito pela criança.",
    ativo: true,
  },
  {
    nome: "TCC",
    texto:
      "Terapia cognitivo-comportamental para lidar melhor com emoções, pensamentos e atitudes do dia a dia.",
    ativo: true,
  },
] as const;

export const equipe = [
  {
    titulo: "Dra.",
    nome: "Érica Vial",
    rotulo: "DIREÇÃO CLÍNICA",
    funcao: "Psicopedagoga e psicanalista · Mestrado",
    texto:
      "Referência da casa, atende em psicopedagogia e psicanálise. Tem mestrado e uma escuta atenta ao desenvolvimento de cada pessoa.",
    foto: "/images/team/erica-vial.jpg",
    ativo: true,
  },
  {
    titulo: "",
    nome: "Maria das Graças",
    rotulo: "",
    funcao: "Psicóloga",
    texto:
      "Atende crianças, adolescentes e famílias com uma escuta segura, respeitando o tempo de cada um.",
    foto: "/images/team/maria-das-gracas.jpg",
    ativo: true,
  },
  {
    titulo: "",
    nome: "Rebeca Romilly",
    rotulo: "",
    funcao: "Fonoaudióloga",
    texto:
      "Cuida da linguagem, da fala e da comunicação, acompanhando cada paciente no seu próprio ritmo.",
    foto: "/images/team/rebeca-romilly.jpg",
    ativo: true,
  },
] as const;

export const audiences = [
  {
    id: "tea",
    title: "Autismo · TEA",
    text: "Acompanhamento especializado que respeita o tempo e o jeito de se comunicar de cada pessoa.",
  },
  {
    id: "tdah",
    title: "TDAH",
    text: "Apoio para a atenção, a organização e a autorregulação no dia a dia.",
  },
  {
    id: "aprendizagem",
    title: "Aprendizagem",
    text: "Ajuda com os transtornos e as dificuldades que aparecem na vida escolar.",
  },
  {
    id: "neuro",
    title: "Neurodesenvolvimento",
    text: "Um olhar completo sobre o desenvolvimento, da infância à adolescência.",
  },
] as const;

export const faqs = [
  {
    q: "Quais especialidades vocês atendem?",
    a: "Psicopedagogia, psicologia, fonoaudiologia, psicanálise, terapia ABA e TCC (terapia cognitivo-comportamental).",
  },
  {
    q: "Vocês aceitam convênio?",
    a: "Sim. Atendemos Unimed e Cassi, além de consultas particulares.",
  },
  {
    q: "Qual o horário de atendimento?",
    a: "De segunda a sexta, das 13h às 18h.",
  },
  {
    q: "Onde fica a clínica?",
    a: "Na Avenida Doutor Renato Barbuto, 109, no Residencial Nilton Freire Sampaio, em Aimorés (MG).",
  },
  {
    q: "Como faço para agendar?",
    a: "É só mandar uma mensagem no WhatsApp ou preencher o formulário aqui do site.",
  },
  {
    q: "Vocês atendem em Libras e Braille?",
    a: "Sim. Nos comunicamos em Libras e em Braille, para que todo mundo possa ser atendido.",
  },
] as const;

export type EquipeItem = (typeof equipe)[number];
export type EspecialidadeItem = (typeof especialidades)[number];

export function activeTeam() {
  return equipe.filter((person) => person.ativo);
}

export function activeSpecialties() {
  return especialidades.filter((item) => item.ativo);
}

export function displayName(person: { titulo: string; nome: string }) {
  return [person.titulo, person.nome].filter(Boolean).join(" ");
}

export function mapsHref() {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    clinic.address.mapsQuery,
  )}`;
}

export function mapsEmbedSrc() {
  return `https://maps.google.com/maps?q=${encodeURIComponent(clinic.address.mapsQuery)}&z=17&output=embed`;
}

export function whatsappHref(message: string = clinic.whatsapp.message) {
  const text = encodeURIComponent(message);
  const phone = clinic.whatsapp.e164.trim();
  if (!phone) return `https://wa.me/?text=${text}`;
  return `https://wa.me/${phone}?text=${text}`;
}

export function specialtyWhatsappHref(nome: string) {
  return whatsappHref(`Olá! Gostaria de agendar um atendimento de ${nome} no Espaço Incluir.`);
}

export function scheduleMessage(fields: {
  nome: string;
  idade: string;
  especialidade: string;
  convenio: string;
  periodo: string;
}) {
  const lines = ["Olá! Gostaria de agendar um atendimento no Espaço Incluir."];
  if (fields.nome.trim()) lines.push(`Responsável: ${fields.nome.trim()}`);
  if (fields.idade.trim()) lines.push(`Idade: ${fields.idade.trim()}`);
  if (fields.especialidade.trim()) lines.push(`Especialidade: ${fields.especialidade.trim()}`);
  if (fields.convenio.trim()) lines.push(`Atendimento: ${fields.convenio.trim()}`);
  if (fields.periodo.trim()) lines.push(`Melhor dia ou período: ${fields.periodo.trim()}`);
  return lines.join("\n");
}
