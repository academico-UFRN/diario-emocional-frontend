import { Delete, Edit } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Link } from "@tanstack/react-router";
import { Dumbbell, Timer, Utensils, Zap } from "lucide-react";
import type { AvaliacaoMusculacao } from "@/api/avaliacao-sentimento/schema";
import { DialogDestructive } from "@/components/-/dialog-destructive";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { formatarDataFeed } from "@/lib/date-fns";
import {
	ESCALA_ALIMENTACAO,
	ESCALA_DISPOSICAO,
	formatarDuracaoMinutos,
	formatarTagLegivel,
	INTENSIDADE_TREINO_CONFIG,
	MOTIVADORES_MUSCULACAO,
	obterOpcaoEscala,
	obterResumoDia,
} from "../-data/-data-avaliacao";

interface CardAvaliacaoMusculacaoProps {
	avaliacao: AvaliacaoMusculacao;
	onDelete: (id: number) => void;
	isDeleting?: boolean;
	isDeleteSuccess?: boolean;
}

export function CardAvaliacaoMusculacao({
	avaliacao,
	onDelete,
	isDeleting,
	isDeleteSuccess,
}: CardAvaliacaoMusculacaoProps) {
	const resumoDia = obterResumoDia(avaliacao.avaliacaoDia);
	const intensidade = INTENSIDADE_TREINO_CONFIG[avaliacao.intensidadeTreino];
	const disposicao = obterOpcaoEscala(
		ESCALA_DISPOSICAO,
		avaliacao.disposicaoPosTreino,
	);
	const alimentacao = obterOpcaoEscala(
		ESCALA_ALIMENTACAO,
		avaliacao.qualidadeAlimentacao,
	);

	return (
		<Card>
			<CardHeader className="flex flex-row items-center justify-between gap-4">
				<div className="flex items-center gap-4">
					<div className="size-12 flex items-center justify-center rounded-full bg-orange-500/15 text-2xl">
						{resumoDia.emoji}
					</div>
					<div>
						<CardTitle>{formatarDataFeed(avaliacao.dataRegistro)}</CardTitle>
						<CardDescription>{resumoDia.descricao}</CardDescription>
					</div>
				</div>
				<div className="flex flex-wrap items-center justify-end gap-2">
					<Badge variant="outline" className={intensidade.badgeClassName}>
						Treino {intensidade.label.toLowerCase()}
					</Badge>
					<Badge variant="outline">Nota {avaliacao.avaliacaoDia}/5</Badge>
				</div>
			</CardHeader>

			<CardContent className="flex flex-col gap-4">
				{avaliacao.textoLivre?.trim() && (
					<p className="whitespace-pre-wrap text-sm">{avaliacao.textoLivre}</p>
				)}
				<div className="h-px w-full bg-border rounded-full" />

				<dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
					<div className="rounded-2xl border bg-muted/30 p-3">
						<dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
							<Timer aria-hidden="true" className="size-3.5" />
							Tempo de treino
						</dt>
						<dd className="mt-1.5 text-base font-semibold">
							{formatarDuracaoMinutos(avaliacao.tempoTreinoMinutos)}
							{avaliacao.tempoTreinoMinutos >= 60 && (
								<span className="ml-1 text-xs font-normal text-muted-foreground">
									({avaliacao.tempoTreinoMinutos} min)
								</span>
							)}
						</dd>
					</div>

					<div className="rounded-2xl border bg-muted/30 p-3">
						<dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
							<Dumbbell aria-hidden="true" className="size-3.5" />
							Intensidade
						</dt>
						<dd className="mt-1.5">
							<Badge variant="outline" className={intensidade.badgeClassName}>
								{intensidade.label}
							</Badge>
						</dd>
					</div>

					<div className="rounded-2xl border bg-muted/30 p-3">
						<dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
							<Zap aria-hidden="true" className="size-3.5" />
							Disposição pós-treino
						</dt>
						<dd className="mt-1.5">
							<Badge variant="outline" className={disposicao.badgeClassName}>
								{disposicao.label} ({avaliacao.disposicaoPosTreino}/5)
							</Badge>
						</dd>
					</div>

					<div className="rounded-2xl border bg-muted/30 p-3">
						<dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
							<Utensils aria-hidden="true" className="size-3.5" />
							Qualidade da alimentação
						</dt>
						<dd className="mt-1.5">
							<Badge variant="outline" className={alimentacao.badgeClassName}>
								{alimentacao.label} ({avaliacao.qualidadeAlimentacao}/5)
							</Badge>
						</dd>
					</div>
				</dl>

				{avaliacao.motivadores && avaliacao.motivadores.length > 0 && (
					<div className="flex flex-wrap gap-2">
						{avaliacao.motivadores.map((motivador) => {
							const motivadorData = MOTIVADORES_MUSCULACAO.find(
								(item) => item.id === motivador,
							);
							const Icone = motivadorData?.icon;

							return (
								<Badge variant="secondary" key={motivador}>
									{Icone && <Icone aria-hidden="true" className="size-3.5" />}
									<span>
										{motivadorData
											? motivadorData.name
											: formatarTagLegivel(motivador)}
									</span>
								</Badge>
							);
						})}
					</div>
				)}

				<div className="h-px w-full bg-border rounded-full" />
			</CardContent>

			<CardFooter className="flex justify-end gap-2">
				<Link
					className={`border! border-border! ${buttonVariants({
						variant: "outline",
						size: "icon-lg",
					})}`}
					to="/sentimentos/$id/editar"
					params={{ id: String(avaliacao.id) }}
					aria-label="Editar avaliação"
					title="Editar avaliação"
				>
					<HugeiconsIcon icon={Edit} strokeWidth={2} />
				</Link>
				<DialogDestructive
					title="Deseja deletar essa avaliação?"
					description="Esta ação não pode ser desfeita."
					triggerNode={<HugeiconsIcon icon={Delete} strokeWidth={2} />}
					confirmNode={<HugeiconsIcon icon={Delete} strokeWidth={2} />}
					onConfirm={() => onDelete(avaliacao.id)}
					isPending={isDeleting}
					isSuccess={isDeleteSuccess}
				/>
			</CardFooter>
		</Card>
	);
}
