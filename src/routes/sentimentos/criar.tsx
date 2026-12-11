import { useMutation } from "@tanstack/react-query";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import type { AxiosError } from "axios";
import { criarAvaliacao } from "@/api/avaliacao-sentimento/avalicao-sentimento.service";
import type {
	AvaliacaoInputPorInstancia,
	AvaliacaoPorInstancia,
} from "@/api/avaliacao-sentimento/schema";
import type { ErrorResponse } from "@/api/schemas";
import { Heading } from "@/components/-/typography";
import { buttonVariants } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { obterUsuarioId } from "@/lib/auth";
import { CONFIGURACAO_INSTANCIA, obterInstanciaSalva } from "@/lib/instancia";
import { queryClient } from "@/lib/react-query";
import { FormEmotion } from "./-components/form";
import { FormMusculacao } from "./-components/form-musculacao";
import { FormProfissionalSaude } from "./-components/form-profissional-saude";

export const Route = createFileRoute("/sentimentos/criar")({
	component: RouteComponent,
});

function RouteComponent() {
	const useQueryClient = queryClient;
	const navigate = useNavigate();
	const usuarioId = obterUsuarioId();
	const instancia = obterInstanciaSalva();

	const { mutate, isPending, isSuccess } = useMutation({
		mutationFn: (dados: AvaliacaoInputPorInstancia) => {
			if (!instancia) {
				throw new Error("Selecione uma instância para salvar a avaliação.");
			}
			return criarAvaliacao({
				instancia,
				usuarioId,
				dados,
			});
		},
		onSuccess: (newEvaluation) => {
			useQueryClient.setQueryData<AvaliacaoPorInstancia[]>(
				["avaliacoes", instancia, usuarioId],
				(currentEvaluations = []) => [newEvaluation, ...currentEvaluations],
			);
			useQueryClient.invalidateQueries({
				queryKey: ["avaliacoes", instancia, usuarioId],
			});
			useQueryClient.invalidateQueries({ queryKey: ["streak-period"] });
			toast.add({
				title: "Sucesso",
				description: "Avaliação adicionada com sucesso.",
				type: "success",
			});
			window.setTimeout(() => {
				void navigate({
					to: "/sentimentos",
				});
			}, 350);
		},
		onError: (error: AxiosError<ErrorResponse>) => {
			toast.add({
				title:
					error.response?.data?.status && error.response?.data?.error
						? `${error.response?.data?.status} - ${error.response?.data?.error}`
						: "Erro",
				description:
					error.response?.data?.message ||
					`Ocorreu um erro ao adicionar a avaliação: ${error.message}`,
				type: "error",
			});
		},
	});

	if (!instancia) {
		return (
			<main className="flex flex-col gap-4 p-4 max-w-270 w-full mx-auto">
				<p role="alert" className="text-sm text-destructive">
					Nenhuma instância selecionada.
				</p>
			</main>
		);
	}

	const configuracao = CONFIGURACAO_INSTANCIA[instancia];

	return (
		<main className="flex flex-col gap-8 p-4 max-w-270 w-full mx-auto">
			<header className="flex flex-col gap-4">
				<div className="flex flex-wrap items-center justify-between gap-4">
					<div>
						<Heading as="h1" variant="h1">
							{new Date().toLocaleDateString("pt-BR", {
								day: "2-digit",
								month: "2-digit",
								year: "numeric",
							})}
						</Heading>
						<p className="mt-2 text-muted-foreground">
							{configuracao.tituloAvaliacao} — {configuracao.descricaoAvaliacao}
						</p>
					</div>
					<Link
						to="/sentimentos"
						className={buttonVariants({ variant: "outline" })}
					>
						Voltar
					</Link>
				</div>
			</header>

			{instancia === "estudantes" && (
				<FormEmotion
					onSubmit={(dados) => mutate(dados)}
					isPending={isPending}
					isSuccess={isSuccess}
				/>
			)}
			{instancia === "profissionais-saude" && (
				<FormProfissionalSaude
					onSubmit={(dados) => mutate(dados)}
					isPending={isPending}
					isSuccess={isSuccess}
				/>
			)}
			{instancia === "musculacao" && (
				<FormMusculacao
					onSubmit={(dados) => mutate(dados)}
					isPending={isPending}
					isSuccess={isSuccess}
				/>
			)}
		</main>
	);
}
