import {
	Dumbbell,
	Flame,
	Heart,
	type LucideIcon,
	Music,
	ShieldCheck,
	Sparkles,
	Target,
	TrendingUp,
	Users,
	Zap,
} from "lucide-react";
import type { IntensidadeTreino } from "@/api/avaliacao-sentimento/schema";

export interface ResumoDia {
	emoji: string;
	descricao: string;
}

export function obterResumoDia(avaliacaoDia: number): ResumoDia {
	switch (avaliacaoDia) {
		case 5:
			return { emoji: "😊", descricao: "Dia sensacional! ✨" };
		case 4:
			return { emoji: "🙂", descricao: "Dia muito bom!" };
		case 3:
			return { emoji: "😐", descricao: "Dia normal" };
		case 2:
			return { emoji: "🙁", descricao: "Dia ruim, vai ficar tudo bem!" };
		case 1:
			return { emoji: "😞", descricao: "Dia péssimo, mas cuide-se" };
		default:
			return { emoji: "❓", descricao: "Avaliação não informada" };
	}
}

export interface EscalaOption {
	valor: number;
	label: string;
	badgeClassName: string;
}

export const ESCALA_ESTRESSE: EscalaOption[] = [
	{
		valor: 1,
		label: "Muito baixo",
		badgeClassName:
			"border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200",
	},
	{
		valor: 2,
		label: "Baixo",
		badgeClassName:
			"border-lime-200 bg-lime-50 text-lime-800 dark:border-lime-900 dark:bg-lime-950/60 dark:text-lime-200",
	},
	{
		valor: 3,
		label: "Moderado",
		badgeClassName:
			"border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900 dark:bg-amber-950/60 dark:text-amber-200",
	},
	{
		valor: 4,
		label: "Alto",
		badgeClassName:
			"border-orange-200 bg-orange-50 text-orange-800 dark:border-orange-900 dark:bg-orange-950/60 dark:text-orange-200",
	},
	{
		valor: 5,
		label: "Muito alto",
		badgeClassName:
			"border-red-200 bg-red-50 text-red-800 dark:border-red-900 dark:bg-red-950/60 dark:text-red-200",
	},
];

export const ESCALA_SATISFACAO: EscalaOption[] = [
	{
		valor: 1,
		label: "Muito baixa",
		badgeClassName:
			"border-red-200 bg-red-50 text-red-800 dark:border-red-900 dark:bg-red-950/60 dark:text-red-200",
	},
	{
		valor: 2,
		label: "Baixa",
		badgeClassName:
			"border-orange-200 bg-orange-50 text-orange-800 dark:border-orange-900 dark:bg-orange-950/60 dark:text-orange-200",
	},
	{
		valor: 3,
		label: "Regular",
		badgeClassName:
			"border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900 dark:bg-amber-950/60 dark:text-amber-200",
	},
	{
		valor: 4,
		label: "Boa",
		badgeClassName:
			"border-lime-200 bg-lime-50 text-lime-800 dark:border-lime-900 dark:bg-lime-950/60 dark:text-lime-200",
	},
	{
		valor: 5,
		label: "Excelente",
		badgeClassName:
			"border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200",
	},
];

export const ESCALA_DISPOSICAO: EscalaOption[] = [
	{
		valor: 1,
		label: "Muito baixa",
		badgeClassName:
			"border-red-200 bg-red-50 text-red-800 dark:border-red-900 dark:bg-red-950/60 dark:text-red-200",
	},
	{
		valor: 2,
		label: "Baixa",
		badgeClassName:
			"border-orange-200 bg-orange-50 text-orange-800 dark:border-orange-900 dark:bg-orange-950/60 dark:text-orange-200",
	},
	{
		valor: 3,
		label: "Regular",
		badgeClassName:
			"border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900 dark:bg-amber-950/60 dark:text-amber-200",
	},
	{
		valor: 4,
		label: "Boa",
		badgeClassName:
			"border-lime-200 bg-lime-50 text-lime-800 dark:border-lime-900 dark:bg-lime-950/60 dark:text-lime-200",
	},
	{
		valor: 5,
		label: "Excelente",
		badgeClassName:
			"border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200",
	},
];

export const ESCALA_ALIMENTACAO: EscalaOption[] = [
	{
		valor: 1,
		label: "Péssima",
		badgeClassName:
			"border-red-200 bg-red-50 text-red-800 dark:border-red-900 dark:bg-red-950/60 dark:text-red-200",
	},
	{
		valor: 2,
		label: "Ruim",
		badgeClassName:
			"border-orange-200 bg-orange-50 text-orange-800 dark:border-orange-900 dark:bg-orange-950/60 dark:text-orange-200",
	},
	{
		valor: 3,
		label: "Regular",
		badgeClassName:
			"border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900 dark:bg-amber-950/60 dark:text-amber-200",
	},
	{
		valor: 4,
		label: "Boa",
		badgeClassName:
			"border-lime-200 bg-lime-50 text-lime-800 dark:border-lime-900 dark:bg-lime-950/60 dark:text-lime-200",
	},
	{
		valor: 5,
		label: "Excelente",
		badgeClassName:
			"border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200",
	},
];

export function obterOpcaoEscala(
	escala: EscalaOption[],
	valor: number,
): EscalaOption {
	return (
		escala.find((item) => item.valor === valor) ?? {
			valor,
			label: `${valor}/5`,
			badgeClassName: "border-border bg-muted text-foreground",
		}
	);
}

export const INTENSIDADE_TREINO_CONFIG: Record<
	IntensidadeTreino,
	{ label: string; descricao: string; badgeClassName: string }
> = {
	LEVE: {
		label: "Leve",
		descricao: "Esforço confortável, foco em técnica ou recuperação.",
		badgeClassName:
			"border-sky-200 bg-sky-50 text-sky-800 dark:border-sky-900 dark:bg-sky-950/60 dark:text-sky-200",
	},
	MODERADA: {
		label: "Moderada",
		descricao: "Ritmo constante com bom controle de carga.",
		badgeClassName:
			"border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200",
	},
	ALTA: {
		label: "Alta",
		descricao: "Treino desafiador, próximo ao limite das séries.",
		badgeClassName:
			"border-orange-200 bg-orange-50 text-orange-800 dark:border-orange-900 dark:bg-orange-950/60 dark:text-orange-200",
	},
	MUITO_ALTA: {
		label: "Muito alta",
		descricao: "Exigência máxima de força, volume ou intensidade.",
		badgeClassName:
			"border-red-200 bg-red-50 text-red-800 dark:border-red-900 dark:bg-red-950/60 dark:text-red-200",
	},
};

export interface MotivadorOption {
	id: string;
	name: string;
	icon: LucideIcon;
}

export const MOTIVADORES_MUSCULACAO: MotivadorOption[] = [
	{
		id: "PROGRESSAO_DE_CARGA",
		name: "Progressão de carga",
		icon: TrendingUp,
	},
	{
		id: "SAUDE",
		name: "Saúde e bem-estar",
		icon: Heart,
	},
	{
		id: "ENERGIA_POS_TRABALHO",
		name: "Energia pós-trabalho",
		icon: Zap,
	},
	{
		id: "ALIVIO_ESTRESSE",
		name: "Alívio do estresse",
		icon: Sparkles,
	},
	{
		id: "TREINO_COM_PARCEIRO",
		name: "Treino com parceiro",
		icon: Users,
	},
	{
		id: "DISCIPLINA",
		name: "Disciplina e rotina",
		icon: ShieldCheck,
	},
	{
		id: "ESTETICA",
		name: "Estética",
		icon: Flame,
	},
	{
		id: "PREPARACAO_FISICA",
		name: "Preparação física",
		icon: Dumbbell,
	},
	{
		id: "METAS_PESSOAIS",
		name: "Metas pessoais",
		icon: Target,
	},
	{
		id: "MUSICA",
		name: "Música e foco",
		icon: Music,
	},
];

export function formatarTagLegivel(valor: string): string {
	const limpo = valor.trim().replaceAll("_", " ");
	if (!limpo) return valor;
	return limpo.charAt(0).toUpperCase() + limpo.slice(1).toLowerCase();
}

export function formatarDuracaoMinutos(minutos: number): string {
	if (minutos <= 0) return "0 min";
	const horas = Math.floor(minutos / 60);
	const resto = minutos % 60;
	if (horas === 0) return `${resto} min`;
	if (resto === 0) return `${horas}h`;
	return `${horas}h ${resto}min`;
}
