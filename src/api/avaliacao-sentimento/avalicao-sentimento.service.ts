import { CONFIGURACAO_INSTANCIA, type Instancia } from "@/lib/instancia";
import { api } from "../axios";
import type {
	AvaliacaoInputPorInstancia,
	AvaliacaoPorInstancia,
	AvaliacaoSentimento,
	AvaliacaoSentimentoInput,
} from "./schema";

function obterRotaAvaliacoes(instancia: Instancia): string {
	return CONFIGURACAO_INSTANCIA[instancia].rotaAvaliacoes;
}

export interface CriarAvaliacaoInstanciaParams<
	I extends Instancia = Instancia,
> {
	instancia: I;
	usuarioId: number;
	dados: AvaliacaoInputPorInstancia<I>;
}

export interface EditarAvaliacaoInstanciaParams<
	I extends Instancia = Instancia,
> {
	instancia: I;
	usuarioId: number;
	id: number;
	dados: AvaliacaoInputPorInstancia<I>;
}

export interface DeletarAvaliacaoInstanciaParams {
	instancia: Instancia;
	usuarioId: number;
	id: number;
}

// POST {rotaAvaliacoes}/{usuarioId}
export const criarAvaliacao = async <I extends Instancia>({
	instancia,
	usuarioId,
	dados,
}: CriarAvaliacaoInstanciaParams<I>): Promise<AvaliacaoPorInstancia<I>> => {
	const { data } = await api.post<AvaliacaoPorInstancia<I>>(
		`${obterRotaAvaliacoes(instancia)}/${usuarioId}`,
		dados,
	);
	return data;
};

// GET {rotaAvaliacoes}/{usuarioId}
export const listarAvaliacoes = async <I extends Instancia>(
	instancia: I,
	usuarioId: number,
): Promise<AvaliacaoPorInstancia<I>[]> => {
	const { data } = await api.get<AvaliacaoPorInstancia<I>[]>(
		`${obterRotaAvaliacoes(instancia)}/${usuarioId}`,
	);
	return data;
};

// GET {rotaAvaliacoes}/{usuarioId}/{id}
export const obterAvaliacao = async <I extends Instancia>(
	instancia: I,
	usuarioId: number,
	id: number,
): Promise<AvaliacaoPorInstancia<I>> => {
	const { data } = await api.get<AvaliacaoPorInstancia<I>>(
		`${obterRotaAvaliacoes(instancia)}/${usuarioId}/${id}`,
	);
	return data;
};

// PUT {rotaAvaliacoes}/{usuarioId}/{id}
export const editarAvaliacao = async <I extends Instancia>({
	instancia,
	usuarioId,
	id,
	dados,
}: EditarAvaliacaoInstanciaParams<I>): Promise<AvaliacaoPorInstancia<I>> => {
	const { data } = await api.put<AvaliacaoPorInstancia<I>>(
		`${obterRotaAvaliacoes(instancia)}/${usuarioId}/${id}`,
		dados,
	);
	return data;
};

// DELETE {rotaAvaliacoes}/{usuarioId}/{id}
export const deletarAvaliacao = async ({
	instancia,
	usuarioId,
	id,
}: DeletarAvaliacaoInstanciaParams): Promise<void> => {
	await api.delete(`${obterRotaAvaliacoes(instancia)}/${usuarioId}/${id}`);
};

// Wrappers retrocompatíveis para a instância de estudantes
export interface CriarAvaliacaoParams {
	usuarioId: number;
	dados: AvaliacaoSentimentoInput;
}

export interface EditarAvaliacaoParams {
	usuarioId: number;
	id: number;
	dados: AvaliacaoSentimentoInput;
}

export interface DeletarAvaliacaoParams {
	usuarioId: number;
	id: number;
}

export const criarAvaliacaoSentimento = ({
	usuarioId,
	dados,
}: CriarAvaliacaoParams): Promise<AvaliacaoSentimento> =>
	criarAvaliacao({ instancia: "estudantes", usuarioId, dados });

export const listarAvaliacoesSentimento = (
	usuarioId: number,
): Promise<AvaliacaoSentimento[]> => listarAvaliacoes("estudantes", usuarioId);

export const obterAvaliacaoSentimento = (
	usuarioId: number,
	id: number,
): Promise<AvaliacaoSentimento> => obterAvaliacao("estudantes", usuarioId, id);

export const editarAvaliacaoSentimento = ({
	usuarioId,
	id,
	dados,
}: EditarAvaliacaoParams): Promise<AvaliacaoSentimento> =>
	editarAvaliacao({ instancia: "estudantes", usuarioId, id, dados });

export const deletarAvaliacaoSentimento = ({
	usuarioId,
	id,
}: DeletarAvaliacaoParams): Promise<void> =>
	deletarAvaliacao({ instancia: "estudantes", usuarioId, id });
