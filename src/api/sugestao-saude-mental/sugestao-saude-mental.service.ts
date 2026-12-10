import type { AxiosResponse } from "axios";
import { api } from "../axios";
import {
	CONFIGURACAO_INSTANCIA,
	type Instancia,
} from "@/lib/instancia";
import type { SolicitacaoSaudeMental } from "./schema";

function obterRotaSugestoes(instancia: Instancia): string {
	return CONFIGURACAO_INSTANCIA[instancia].rotaSugestoes;
}

export const CriarSolicitacaoSaudeMental = async (
	usuarioId: number,
	instancia: Instancia,
): Promise<SolicitacaoSaudeMental> => {
	const response: AxiosResponse<SolicitacaoSaudeMental> = await api.post(
		`${obterRotaSugestoes(instancia)}/${usuarioId}`,
	);

	return response.data;
};

export const ListarSolicitacoesSaudeMental = async (
	usuarioId: number,
	instancia: Instancia,
): Promise<SolicitacaoSaudeMental[]> => {
	const response: AxiosResponse<SolicitacaoSaudeMental[]> = await api.get(
		`${obterRotaSugestoes(instancia)}/${usuarioId}`,
	);

	return response.data;
};

export const BuscarSolicitacaoSaudeMental = async (
	usuarioId: number,
	solicitacaoId: number,
	instancia: Instancia,
): Promise<SolicitacaoSaudeMental> => {
	const response: AxiosResponse<SolicitacaoSaudeMental> = await api.get(
		`${obterRotaSugestoes(instancia)}/${usuarioId}/${solicitacaoId}`,
	);

	return response.data;
};