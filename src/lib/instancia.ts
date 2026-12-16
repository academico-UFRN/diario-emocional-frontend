export const INSTANCIA_STORAGE_KEY = "diario-emocional-instancia";

export const INSTANCIAS = [
	"estudantes",
	"profissionais-saude",
	"musculacao",
] as const;

export type Instancia = (typeof INSTANCIAS)[number];

export type InstanciaApi =
	| "ESTUDANTE"
	| "PROFISSIONAL_SAUDE"
	| "MUSCULACAO";

export const INSTANCIA_API: Record<Instancia, InstanciaApi> = {
	estudantes: "ESTUDANTE",
	"profissionais-saude": "PROFISSIONAL_SAUDE",
	musculacao: "MUSCULACAO",
};

export const CONFIGURACAO_INSTANCIA: Record<
	Instancia,
	{
		nome: string;
		rotaSugestoes: string;
		rotaAvaliacoes: string;
		tituloAvaliacao: string;
		descricaoAvaliacao: string;
		labelMenuAvaliacao: string;
	}
> = {
	estudantes: {
		nome: "Estudantes",
		rotaSugestoes: "/sugestoes-estudante",
		rotaAvaliacoes: "/avaliar-sentimentos",
		tituloAvaliacao: "Avaliação de Sentimentos",
		descricaoAvaliacao:
			"Registre seu estado emocional e acompanhe sua evolução ao longo do tempo.",
		labelMenuAvaliacao: "Avaliação de sentimentos",
	},
	"profissionais-saude": {
		nome: "Profissionais da saúde",
		rotaSugestoes: "/sugestoes-profissional-saude",
		rotaAvaliacoes: "/avaliacoes/profissional-saude",
		tituloAvaliacao: "Avaliação de Plantão",
		descricaoAvaliacao:
			"Registre sua jornada, atendimentos, nível de estresse e satisfação no trabalho.",
		labelMenuAvaliacao: "Avaliação de plantão",
	},
	musculacao: {
		nome: "Musculação",
		rotaSugestoes: "/sugestoes-musculacao",
		rotaAvaliacoes: "/avaliacoes/musculacao",
		tituloAvaliacao: "Avaliação de Treino",
		descricaoAvaliacao:
			"Registre seu treino, intensidade, disposição pós-treino e qualidade da alimentação.",
		labelMenuAvaliacao: "Avaliação de treino",
	},
};

export function obterInstanciaSalva(): Instancia | null {
	const instancia = localStorage.getItem(INSTANCIA_STORAGE_KEY);

	return INSTANCIAS.find((opcao) => opcao === instancia) ?? null;
}

export function salvarInstancia(instancia: Instancia): void {
	localStorage.setItem(INSTANCIA_STORAGE_KEY, instancia);
}

export function limparInstancia(): void {
	localStorage.removeItem(INSTANCIA_STORAGE_KEY);
}

export function obterUrlApiInstancia(instancia: Instancia | null): string {
	const urlPadrao = import.meta.env.VITE_API_URL || "http://localhost:8080";

	switch (instancia) {
		case "estudantes":
			return import.meta.env.VITE_API_URL_ESTUDANTES || urlPadrao;
		case "profissionais-saude":
			return import.meta.env.VITE_API_URL_PROFISSIONAIS_SAUDE || urlPadrao;
		case "musculacao":
			return import.meta.env.VITE_API_URL_MUSCULACAO || urlPadrao;
		default:
			return urlPadrao;
	}
}
