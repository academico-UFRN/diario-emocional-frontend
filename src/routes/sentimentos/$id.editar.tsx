import { useMutation, useQuery } from "@tanstack/react-query";
import {
	createFileRoute,
	Link,
	redirect,
	useNavigate,
} from "@tanstack/react-router";
import type { AxiosError } from "axios";
import {
	editarAvaliacao,
	obterAvaliacao,
} from "@/api/avaliacao-sentimento/avalicao-sentimento.service";
import type {
	AvaliacaoInputPorInstancia,
	AvaliacaoMusculacao,
	AvaliacaoMusculacaoInput,
	AvaliacaoProfissionalSaude,
	AvaliacaoProfissionalSaudeInput,
	AvaliacaoSentimento,
	AvaliacaoSentimentoInput,
} from "@/api/avaliacao-sentimento/schema";
import type { ErrorResponse } from "@/api/schemas";
import { Heading } from "@/components/-/typography";
import { buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "@/components/ui/toast";
import { obterUsuarioId } from "@/lib/auth";
import { formatarDataFeed } from "@/lib/date-fns";
import { CONFIGURACAO_INSTANCIA, obterInstanciaSalva } from "@/lib/instancia";
import { queryClient } from "@/lib/react-query";
import { FormEmotion } from "./-components/form";
import { FormMusculacao } from "./-components/form-musculacao";
import { FormProfissionalSaude } from "./-components/form-profissional-saude";
import { FormSkeleton } from "./-components/skeleton-form";

export const Route = createFileRoute("/sentimentos/$id/editar")({
	loader: ({ params }) => {
		const id = Number(params.id);

		if (!Number.isInteger(id) || id < 1) {
			throw redirect({
				to: "/sentimentos",
			});
		}
		return { id };
	},
	component: RouteComponent,
});

function RouteComponent() {
	const useQueryClient = queryClient;
	const { id } = Route.useLoaderData();
	const navigate = useNavigate();
	const usuarioId = obterUsuarioId();
	const instancia = obterInstanciaSalva();

	const { mutate, isPending, isSuccess } = useMutation({
		mutationFn: (dados: AvaliacaoInputPorInstancia) => {
			if (!instancia) {
				throw new Error("Selecione uma instância para editar a avaliação.");
			}
			return editarAvaliacao({
				instancia,
				usuarioId,
				id,
				dados,
			});
		},
		onSuccess: async () => {
			await useQueryClient.invalidateQueries({
				queryKey: ["avaliacoes", instancia, usuarioId],
			});
			await useQueryClient.invalidateQueries({
				queryKey: ["avaliacao", instancia, usuarioId, id],
			});
			toast.add({
				title: "Sucesso",
				description: "Avaliação editada com sucesso.",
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
					`Ocorreu um erro ao editar a avaliação: ${error.message}`,
				type: "error",
			});
		},
	});

	const {
		data,
		isSuccess: isQuerySuccess,
		isPending: isQueryPending,
		isError,
		error,
	} = useQuery({
		queryKey: ["avaliacao", instancia, usuarioId, id],
		queryFn: () => {
			if (!instancia) {
				throw new Error("Selecione uma instância para carregar a avaliação.");
			}
			return obterAvaliacao(instancia, usuarioId, id);
		},
		enabled: instancia !== null,
		staleTime: 1000 * 60 * 5,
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

	if (isQueryPending) {
		return (
			<main className="flex flex-col gap-8 p-4 max-w-270 w-full mx-auto">
				<header className="flex flex-col gap-4">
					<Skeleton className="h-12 w-72 max-w-full" />
					<Skeleton className="h-4 w-full max-w-2xl" />
				</header>
				<FormSkeleton />
			</main>
		);
	}

	if (isError) {
		return (
			<main className="flex flex-col gap-6 p-4 max-w-270 w-full mx-auto">
				<p
					role="alert"
					className="rounded-md border border-destructive/40 p-4 text-sm text-destructive"
				>
					Não foi possível carregar a avaliação: {error.message}
				</p>
				<div>
					<Link
						to="/sentimentos"
						className={buttonVariants({ variant: "outline" })}
					>
						Voltar às avaliações
					</Link>
				</div>
			</main>
		);
	}

	if (!isQuerySuccess || !data) {
		return null;
	}

	const configuracao = CONFIGURACAO_INSTANCIA[instancia];

	return (
		<main className="flex flex-col gap-8 p-4 max-w-270 w-full mx-auto">
			<header className="flex flex-wrap items-center justify-between gap-4">
				<div>
					<Heading as="h1" variant="h1">
						{formatarDataFeed(data.dataRegistro)}
					</Heading>
					<p className="mt-2 text-muted-foreground">
						Editar {configuracao.tituloAvaliacao.toLowerCase()} (
						{data.dataRegistro})
					</p>
				</div>
				<Link
					to="/sentimentos"
					className={buttonVariants({ variant: "outline" })}
				>
					Voltar
				</Link>
			</header>

			{instancia === "estudantes" &&
				(() => {
					const avaliacao = data as AvaliacaoSentimento;
					const initialValues: AvaliacaoSentimentoInput = {
						avaliacaoDia: avaliacao.avaliacaoDia,
						sentimentos: avaliacao.sentimentos,
						gatilhos: avaliacao.gatilhos ?? [],
						textoLivre: avaliacao.textoLivre ?? "",
					};
					return (
						<FormEmotion
							onSubmit={(dados) => mutate(dados)}
							initialValues={initialValues}
							isPending={isPending}
							isSuccess={isSuccess}
							submitText="Salvar alterações"
						/>
					);
				})()}

			{instancia === "profissionais-saude" &&
				(() => {
					const avaliacao = data as AvaliacaoProfissionalSaude;
					const initialValues: AvaliacaoProfissionalSaudeInput = {
						avaliacaoDia: avaliacao.avaliacaoDia,
						tempoPlantaoHoras: avaliacao.tempoPlantaoHoras,
						pacientesAtendidos: avaliacao.pacientesAtendidos,
						nivelEstresse: avaliacao.nivelEstresse,
						nivelSatisfacaoTrabalho: avaliacao.nivelSatisfacaoTrabalho,
						textoLivre: avaliacao.textoLivre ?? "",
					};
					return (
						<FormProfissionalSaude
							onSubmit={(dados) => mutate(dados)}
							initialValues={initialValues}
							isPending={isPending}
							isSuccess={isSuccess}
							submitText="Salvar alterações"
						/>
					);
				})()}

			{instancia === "musculacao" &&
				(() => {
					const avaliacao = data as AvaliacaoMusculacao;
					const initialValues: AvaliacaoMusculacaoInput = {
						avaliacaoDia: avaliacao.avaliacaoDia,
						tempoTreinoMinutos: avaliacao.tempoTreinoMinutos,
						intensidadeTreino: avaliacao.intensidadeTreino,
						motivadores: avaliacao.motivadores ?? [],
						disposicaoPosTreino: avaliacao.disposicaoPosTreino,
						qualidadeAlimentacao: avaliacao.qualidadeAlimentacao,
						textoLivre: avaliacao.textoLivre ?? "",
					};
					return (
						<FormMusculacao
							onSubmit={(dados) => mutate(dados)}
							initialValues={initialValues}
							isPending={isPending}
							isSuccess={isSuccess}
							submitText="Salvar alterações"
						/>
					);
				})()}
		</main>
	);
}
