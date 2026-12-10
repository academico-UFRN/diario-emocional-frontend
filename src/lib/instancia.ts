export const INSTANCIA_STORAGE_KEY = "diario-emocional-instancia";

export const INSTANCIAS = [
	"estudantes",
	"profissionais-saude",
	"musculacao",
] as const;

export type Instancia = (typeof INSTANCIAS)[number];

export const CONFIGURACAO_INSTANCIA: Record<
	Instancia,
	{ nome: string; rotaSugestoes: string }
> = {
	estudantes: {
		nome: "Estudantes",
		rotaSugestoes: "/sugestoes-estudante",
	},
	"profissionais-saude": {
		nome: "Profissionais da saúde",
		rotaSugestoes: "/sugestoes-profissional-saude",
	},
	musculacao: {
		nome: "Musculação",
		rotaSugestoes: "/sugestoes-musculacao",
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
