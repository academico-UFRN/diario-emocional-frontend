import { z } from "zod";
import type { Instancia } from "@/lib/instancia";

// Schemas Base
export const UsuarioSchema = z.object({
	id: z.number(),
});

export const SentimentoSchema = z.object({
	sentimento: z.string().min(1, "O sentimento não pode ser vazio"),
	intensidade: z
		.number()
		.int()
		.min(1, "A intensidade deve ser de 1 a 10")
		.max(10, "A intensidade deve ser de 1 a 10"),
});

const AvaliacaoDiaSchema = z
	.number({ message: "Informe a avaliação do dia" })
	.int("A avaliação do dia deve ser um número inteiro")
	.min(1, "A avaliação do dia deve ser entre 1 e 5")
	.max(5, "A avaliação do dia deve ser entre 1 e 5");

const TextoLivreInputSchema = z
	.string()
	.max(250, "O texto livre não pode ultrapassar 250 caracteres")
	.optional();

const TextoLivreResponseSchema = z.string().nullable().optional();

// 1. Instância: Estudantes (/avaliar-sentimentos)
export const AvaliacaoSentimentoSchema = z.object({
	id: z.number(),
	dataRegistro: z.string(),
	avaliacaoDia: AvaliacaoDiaSchema,
	sentimentos: z
		.array(SentimentoSchema)
		.min(1, "Selecione pelo menos um sentimento"),
	gatilhos: z.array(z.string()).optional(),
	usuario: UsuarioSchema.optional(),
	textoLivre: TextoLivreResponseSchema,
});

export const AvaliacaoSentimentoInputSchema = z.object({
	avaliacaoDia: AvaliacaoDiaSchema,
	sentimentos: z
		.array(SentimentoSchema)
		.min(1, "Selecione pelo menos um sentimento"),
	gatilhos: z.array(z.string()).optional(),
	textoLivre: TextoLivreInputSchema,
});

// 2. Instância: Profissionais da Saúde (/avaliacoes/profissional-saude)
export const AvaliacaoProfissionalSaudeSchema = z.object({
	id: z.number(),
	dataRegistro: z.string(),
	usuarioId: z.number(),
	avaliacaoDia: AvaliacaoDiaSchema,
	tempoPlantaoHoras: z
		.number({ message: "Informe o tempo de plantão em horas" })
		.int("Informe um número inteiro de horas")
		.min(0, "O tempo de plantão deve ser entre 0 e 24 horas")
		.max(24, "O tempo de plantão deve ser entre 0 e 24 horas"),
	pacientesAtendidos: z
		.number({ message: "Informe o número de pacientes atendidos" })
		.int("Informe um número inteiro de pacientes")
		.min(0, "O número de pacientes atendidos deve ser maior ou igual a 0"),
	nivelEstresse: z
		.number({ message: "Informe o nível de estresse" })
		.int("O nível de estresse deve ser um número inteiro")
		.min(1, "O nível de estresse deve ser entre 1 e 5")
		.max(5, "O nível de estresse deve ser entre 1 e 5"),
	nivelSatisfacaoTrabalho: z
		.number({ message: "Informe a satisfação com o trabalho" })
		.int("A satisfação com o trabalho deve ser um número inteiro")
		.min(1, "A satisfação com o trabalho deve ser entre 1 e 5")
		.max(5, "A satisfação com o trabalho deve ser entre 1 e 5"),
	textoLivre: TextoLivreResponseSchema,
});

export const AvaliacaoProfissionalSaudeInputSchema = z.object({
	avaliacaoDia: AvaliacaoDiaSchema,
	tempoPlantaoHoras: z
		.number({ message: "Informe o tempo de plantão em horas" })
		.int("Informe um número inteiro de horas")
		.min(0, "O tempo de plantão deve ser entre 0 e 24 horas")
		.max(24, "O tempo de plantão deve ser entre 0 e 24 horas"),
	pacientesAtendidos: z
		.number({ message: "Informe o número de pacientes atendidos" })
		.int("Informe um número inteiro de pacientes")
		.min(0, "O número de pacientes atendidos deve ser maior ou igual a 0"),
	nivelEstresse: z
		.number({ message: "Informe o nível de estresse" })
		.int("O nível de estresse deve ser um número inteiro")
		.min(1, "O nível de estresse deve ser entre 1 e 5")
		.max(5, "O nível de estresse deve ser entre 1 e 5"),
	nivelSatisfacaoTrabalho: z
		.number({ message: "Informe a satisfação com o trabalho" })
		.int("A satisfação com o trabalho deve ser um número inteiro")
		.min(1, "A satisfação com o trabalho deve ser entre 1 e 5")
		.max(5, "A satisfação com o trabalho deve ser entre 1 e 5"),
	textoLivre: TextoLivreInputSchema,
});

// 3. Instância: Musculação (/avaliacoes/musculacao)
export const INTENSIDADES_TREINO = [
	"LEVE",
	"MODERADA",
	"ALTA",
	"MUITO_ALTA",
] as const;

export const IntensidadeTreinoSchema = z.enum(INTENSIDADES_TREINO, {
	message: "Selecione a intensidade do treino",
});

export const AvaliacaoMusculacaoSchema = z.object({
	id: z.number(),
	dataRegistro: z.string(),
	usuarioId: z.number(),
	avaliacaoDia: AvaliacaoDiaSchema,
	tempoTreinoMinutos: z
		.number({ message: "Informe o tempo de treino em minutos" })
		.int("Informe um número inteiro de minutos")
		.min(0, "O tempo de treino deve ser entre 0 e 1440 minutos")
		.max(1440, "O tempo de treino deve ser entre 0 e 1440 minutos"),
	intensidadeTreino: IntensidadeTreinoSchema,
	motivadores: z.array(
		z.string().trim().min(1, "Os motivadores não podem estar vazios"),
	),
	disposicaoPosTreino: z
		.number({ message: "Informe a disposição pós-treino" })
		.int("A disposição pós-treino deve ser um número inteiro")
		.min(1, "A disposição pós-treino deve ser entre 1 e 5")
		.max(5, "A disposição pós-treino deve ser entre 1 e 5"),
	qualidadeAlimentacao: z
		.number({ message: "Informe a qualidade da alimentação" })
		.int("A qualidade da alimentação deve ser um número inteiro")
		.min(1, "A qualidade da alimentação deve ser entre 1 e 5")
		.max(5, "A qualidade da alimentação deve ser entre 1 e 5"),
	textoLivre: TextoLivreResponseSchema,
});

export const AvaliacaoMusculacaoInputSchema = z.object({
	avaliacaoDia: AvaliacaoDiaSchema,
	tempoTreinoMinutos: z
		.number({ message: "Informe o tempo de treino em minutos" })
		.int("Informe um número inteiro de minutos")
		.min(0, "O tempo de treino deve ser entre 0 e 1440 minutos")
		.max(1440, "O tempo de treino deve ser entre 0 e 1440 minutos"),
	intensidadeTreino: IntensidadeTreinoSchema,
	motivadores: z.array(
		z.string().trim().min(1, "Os motivadores não podem estar vazios"),
	),
	disposicaoPosTreino: z
		.number({ message: "Informe a disposição pós-treino" })
		.int("A disposição pós-treino deve ser um número inteiro")
		.min(1, "A disposição pós-treino deve ser entre 1 e 5")
		.max(5, "A disposição pós-treino deve ser entre 1 e 5"),
	qualidadeAlimentacao: z
		.number({ message: "Informe a qualidade da alimentação" })
		.int("A qualidade da alimentação deve ser um número inteiro")
		.min(1, "A qualidade da alimentação deve ser entre 1 e 5")
		.max(5, "A qualidade da alimentação deve ser entre 1 e 5"),
	textoLivre: TextoLivreInputSchema,
});

// Inferência de Tipos TypeScript
export type Usuario = z.infer<typeof UsuarioSchema>;
export type Sentimento = z.infer<typeof SentimentoSchema>;
export type IntensidadeTreino = z.infer<typeof IntensidadeTreinoSchema>;

export type AvaliacaoSentimento = z.infer<typeof AvaliacaoSentimentoSchema>;
export type AvaliacaoSentimentoInput = z.infer<
	typeof AvaliacaoSentimentoInputSchema
>;

export type AvaliacaoProfissionalSaude = z.infer<
	typeof AvaliacaoProfissionalSaudeSchema
>;
export type AvaliacaoProfissionalSaudeInput = z.infer<
	typeof AvaliacaoProfissionalSaudeInputSchema
>;

export type AvaliacaoMusculacao = z.infer<typeof AvaliacaoMusculacaoSchema>;
export type AvaliacaoMusculacaoInput = z.infer<
	typeof AvaliacaoMusculacaoInputSchema
>;

export interface AvaliacaoPorInstanciaMap {
	estudantes: {
		response: AvaliacaoSentimento;
		input: AvaliacaoSentimentoInput;
	};
	"profissionais-saude": {
		response: AvaliacaoProfissionalSaude;
		input: AvaliacaoProfissionalSaudeInput;
	};
	musculacao: {
		response: AvaliacaoMusculacao;
		input: AvaliacaoMusculacaoInput;
	};
}

export type AvaliacaoPorInstancia<I extends Instancia = Instancia> =
	AvaliacaoPorInstanciaMap[I]["response"];

export type AvaliacaoInputPorInstancia<I extends Instancia = Instancia> =
	AvaliacaoPorInstanciaMap[I]["input"];
