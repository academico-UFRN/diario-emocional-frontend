import { Delete, Edit } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Link } from "@tanstack/react-router";
import { Activity, Clock3, HeartHandshake, Users } from "lucide-react";
import type { AvaliacaoProfissionalSaude } from "@/api/avaliacao-sentimento/schema";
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
	ESCALA_ESTRESSE,
	ESCALA_SATISFACAO,
	obterOpcaoEscala,
	obterResumoDia,
} from "../-data/-data-avaliacao";

interface CardAvaliacaoProfissionalSaudeProps {
	avaliacao: AvaliacaoProfissionalSaude;
	onDelete: (id: number) => void;
	isDeleting?: boolean;
	isDeleteSuccess?: boolean;
}

export function CardAvaliacaoProfissionalSaude({
	avaliacao,
	onDelete,
	isDeleting,
	isDeleteSuccess,
}: CardAvaliacaoProfissionalSaudeProps) {
	const resumoDia = obterResumoDia(avaliacao.avaliacaoDia);
	const estresse = obterOpcaoEscala(ESCALA_ESTRESSE, avaliacao.nivelEstresse);
	const satisfacao = obterOpcaoEscala(
		ESCALA_SATISFACAO,
		avaliacao.nivelSatisfacaoTrabalho,
	);

	return (
		<Card>
			<CardHeader className="flex flex-row items-center justify-between gap-4">
				<div className="flex items-center gap-4">
					<div className="size-12 flex items-center justify-center rounded-full bg-emerald-500/15 text-2xl">
						{resumoDia.emoji}
					</div>
					<div>
						<CardTitle>{formatarDataFeed(avaliacao.dataRegistro)}</CardTitle>
						<CardDescription>{resumoDia.descricao}</CardDescription>
					</div>
				</div>
				<Badge variant="outline">Nota {avaliacao.avaliacaoDia}/5</Badge>
			</CardHeader>

			<CardContent className="flex flex-col gap-4">
				{avaliacao.textoLivre?.trim() && (
					<p className="whitespace-pre-wrap text-sm">{avaliacao.textoLivre}</p>
				)}
				<div className="h-px w-full bg-border rounded-full" />

				<dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
					<div className="rounded-2xl border bg-muted/30 p-3">
						<dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
							<Clock3 aria-hidden="true" className="size-3.5" />
							Tempo de plantão
						</dt>
						<dd className="mt-1.5 text-base font-semibold">
							{avaliacao.tempoPlantaoHoras}h
						</dd>
					</div>

					<div className="rounded-2xl border bg-muted/30 p-3">
						<dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
							<Users aria-hidden="true" className="size-3.5" />
							Pacientes atendidos
						</dt>
						<dd className="mt-1.5 text-base font-semibold">
							{avaliacao.pacientesAtendidos}{" "}
							<span className="text-xs font-normal text-muted-foreground">
								{avaliacao.pacientesAtendidos === 1 ? "paciente" : "pacientes"}
							</span>
						</dd>
					</div>

					<div className="rounded-2xl border bg-muted/30 p-3">
						<dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
							<Activity aria-hidden="true" className="size-3.5" />
							Nível de estresse
						</dt>
						<dd className="mt-1.5 flex items-center gap-2">
							<Badge variant="outline" className={estresse.badgeClassName}>
								{estresse.label} ({avaliacao.nivelEstresse}/5)
							</Badge>
						</dd>
					</div>

					<div className="rounded-2xl border bg-muted/30 p-3">
						<dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
							<HeartHandshake aria-hidden="true" className="size-3.5" />
							Satisfação no trabalho
						</dt>
						<dd className="mt-1.5 flex items-center gap-2">
							<Badge variant="outline" className={satisfacao.badgeClassName}>
								{satisfacao.label} ({avaliacao.nivelSatisfacaoTrabalho}/5)
							</Badge>
						</dd>
					</div>
				</dl>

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
