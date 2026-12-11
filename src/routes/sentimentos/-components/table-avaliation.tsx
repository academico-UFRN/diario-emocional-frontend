import { Sad01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useMutation, useQuery } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import {
	deletarAvaliacao,
	listarAvaliacoes,
} from "@/api/avaliacao-sentimento/avalicao-sentimento.service";
import type {
	AvaliacaoMusculacao,
	AvaliacaoProfissionalSaude,
	AvaliacaoSentimento,
} from "@/api/avaliacao-sentimento/schema";
import type { ErrorResponse } from "@/api/schemas";
import { toast } from "@/components/ui/toast";
import { obterUsuarioId } from "@/lib/auth";
import { obterInstanciaSalva } from "@/lib/instancia";
import { queryClient } from "@/lib/react-query";
import { CardAvaliacaoEstudante } from "./card-avaliacao-estudante";
import { CardAvaliacaoMusculacao } from "./card-avaliacao-musculacao";
import { CardAvaliacaoProfissionalSaude } from "./card-avaliacao-profissional-saude";
import { CardSkeleton } from "./skeleton-card";

export const TableAvaliation = () => {
	const useQueryClient = queryClient;
	const usuarioId = obterUsuarioId();
	const instancia = obterInstanciaSalva();

	const { data, isPending, isError, error } = useQuery({
		queryKey: ["avaliacoes", instancia, usuarioId],
		queryFn: () => {
			if (!instancia) {
				throw new Error("Selecione uma instância para carregar as avaliações.");
			}
			return listarAvaliacoes(instancia, usuarioId);
		},
		enabled: instancia !== null,
		staleTime: 1000 * 60 * 5,
	});

	const mutateDelete = useMutation({
		mutationFn: deletarAvaliacao,
		onSuccess: () => {
			useQueryClient.invalidateQueries({
				queryKey: ["avaliacoes", instancia, usuarioId],
			});
			useQueryClient.invalidateQueries({ queryKey: ["streak-period"] });
			toast.add({
				title: "Sucesso",
				description: "Avaliação excluída com sucesso.",
				type: "success",
			});
		},
		onError: (deleteError: AxiosError<ErrorResponse>) => {
			toast.add({
				title: "Erro",
				description:
					deleteError.response?.data?.message ||
					"Não foi possível excluir a avaliação.",
				type: "error",
			});
		},
	});

	function handleDelete(id: number): void {
		if (!instancia) return;
		mutateDelete.mutate({ instancia, usuarioId, id });
	}

	if (!instancia) {
		return (
			<p role="alert" className="text-sm text-destructive">
				Nenhuma instância selecionada.
			</p>
		);
	}

	if (isPending) {
		return <CardSkeleton />;
	}

	if (isError) {
		return (
			<p
				role="alert"
				className="rounded-md border border-destructive/40 p-4 text-sm text-destructive"
			>
				Não foi possível carregar as avaliações: {error.message}
			</p>
		);
	}

	if (!data || data.length === 0) {
		return (
			<div className="flex h-80 flex-col items-center justify-center gap-4">
				<HugeiconsIcon
					icon={Sad01Icon}
					strokeWidth={2}
					className="text-muted-foreground"
				/>
				<p className="text-muted-foreground">Nenhuma avaliação encontrada.</p>
			</div>
		);
	}

	return (
		<div className="flex flex-col gap-4">
			{data.map((avaliacao) => {
				if (instancia === "estudantes") {
					return (
						<CardAvaliacaoEstudante
							key={avaliacao.id}
							avaliacao={avaliacao as AvaliacaoSentimento}
							onDelete={handleDelete}
							isDeleting={mutateDelete.isPending}
							isDeleteSuccess={mutateDelete.isSuccess}
						/>
					);
				}

				if (instancia === "profissionais-saude") {
					return (
						<CardAvaliacaoProfissionalSaude
							key={avaliacao.id}
							avaliacao={avaliacao as AvaliacaoProfissionalSaude}
							onDelete={handleDelete}
							isDeleting={mutateDelete.isPending}
							isDeleteSuccess={mutateDelete.isSuccess}
						/>
					);
				}

				return (
					<CardAvaliacaoMusculacao
						key={avaliacao.id}
						avaliacao={avaliacao as AvaliacaoMusculacao}
						onDelete={handleDelete}
						isDeleting={mutateDelete.isPending}
						isDeleteSuccess={mutateDelete.isSuccess}
					/>
				);
			})}
		</div>
	);
};
