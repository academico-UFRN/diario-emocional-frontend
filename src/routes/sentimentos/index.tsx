import { PlusIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Heading } from "@/components/-/typography";
import { buttonVariants } from "@/components/ui/button";
import { CONFIGURACAO_INSTANCIA, obterInstanciaSalva } from "@/lib/instancia";
import { TableAvaliation } from "./-components/table-avaliation";

export const Route = createFileRoute("/sentimentos/")({
	component: RouteComponent,
});

function RouteComponent() {
	const instancia = obterInstanciaSalva() ?? "estudantes";
	const configuracao = CONFIGURACAO_INSTANCIA[instancia];

	return (
		<main className="flex flex-col gap-8 p-4 max-w-270 w-full mx-auto">
			<header className="flex flex-col gap-4">
				<div className="flex flex-wrap items-center justify-between gap-4">
					<Heading as="h1" variant="h3">
						{configuracao.tituloAvaliacao}
					</Heading>
					<Link
						to="/sentimentos/criar"
						className={buttonVariants({ variant: "default", size: "lg" })}
					>
						<HugeiconsIcon icon={PlusIcon} strokeWidth={2} />
						Adicionar Nova Avaliação
					</Link>
				</div>
				<p className="text-muted-foreground">
					{configuracao.descricaoAvaliacao}
				</p>
			</header>

			<TableAvaliation />
		</main>
	);
}
