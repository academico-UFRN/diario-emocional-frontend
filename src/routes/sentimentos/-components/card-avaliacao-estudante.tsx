import { Delete, Edit } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Link } from "@tanstack/react-router";
import type { AvaliacaoSentimento } from "@/api/avaliacao-sentimento/schema";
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
import { formatarTagLegivel, obterResumoDia } from "../-data/-data-avaliacao";
import {
	FREQUENCY_LABELS,
	GATILHOS,
	SENTIMENTOS,
} from "../-data/-data-emotion";

interface CardAvaliacaoEstudanteProps {
	avaliacao: AvaliacaoSentimento;
	onDelete: (id: number) => void;
	isDeleting?: boolean;
	isDeleteSuccess?: boolean;
}

export function CardAvaliacaoEstudante({
	avaliacao,
	onDelete,
	isDeleting,
	isDeleteSuccess,
}: CardAvaliacaoEstudanteProps) {
	const resumoDia = obterResumoDia(avaliacao.avaliacaoDia);

	return (
		<Card>
			<CardHeader className="flex flex-row items-center justify-between gap-4">
				<div className="flex items-center gap-4">
					<div className="size-12 flex items-center justify-center rounded-full bg-sky-500/15 text-2xl">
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

				<div className="flex flex-wrap gap-2">
					{avaliacao.sentimentos.map((sentimento) => {
						const feeling = SENTIMENTOS.find(
							(item) => item.id === sentimento.sentimento,
						);
						const intensidadeLabel =
							FREQUENCY_LABELS[sentimento.intensidade - 1] ||
							`Intensidade ${sentimento.intensidade}`;

						return (
							<Badge variant="secondary" key={sentimento.sentimento}>
								{feeling && (
									<HugeiconsIcon
										icon={feeling.icon}
										strokeWidth={3}
										color={feeling.primaryColor}
									/>
								)}
								<span className="flex items-center gap-1">
									{feeling
										? feeling.name.charAt(0).toUpperCase() +
											feeling.name.slice(1)
										: formatarTagLegivel(sentimento.sentimento)}
								</span>
								<span className="h-1 w-1 bg-muted-foreground rounded-full" />
								<span className="text-muted-foreground">
									{intensidadeLabel}
								</span>
							</Badge>
						);
					})}
				</div>

				{avaliacao.gatilhos && avaliacao.gatilhos.length > 0 && (
					<div className="flex flex-wrap gap-2">
						{avaliacao.gatilhos.map((gatilho) => {
							const gatilhoData = GATILHOS.find((item) => item.id === gatilho);

							return (
								<Badge variant="outline" key={gatilho}>
									{gatilhoData && (
										<HugeiconsIcon icon={gatilhoData.icon} strokeWidth={2} />
									)}
									<span>
										{gatilhoData
											? gatilhoData.name
											: formatarTagLegivel(gatilho)}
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
