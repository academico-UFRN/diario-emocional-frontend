// src/routes/__root.tsx

import { createRootRoute, Link, Outlet } from "@tanstack/react-router";
import {
	Dumbbell,
	GraduationCap,
	LogOut,
	Stethoscope,
	type LucideIcon,
} from "lucide-react";
import { useState } from "react";
import { ModeToggle } from "@/components/-/mode-toggle";
import { StreakDialog } from "@/components/-/streak-dialog";
import { LoginPage } from "@/components/auth/login-page";
import { LembreteWatcher } from "@/components/lembrete-watcher";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/toast";
import { encerrarSessao, obterUsuarioIdSalvo } from "@/lib/auth";
import {
	CONFIGURACAO_INSTANCIA,
	obterInstanciaSalva,
	type Instancia,
} from "@/lib/instancia";
import { queryClient } from "@/lib/react-query";

export const Route = createRootRoute({
	component: RootComponent,
});

const identidadeVisual: Record<
	Instancia,
	{ icon: LucideIcon; classes: string; destaque: string }
> = {
	estudantes: {
		icon: GraduationCap,
		classes: "border-sky-200 bg-sky-50 text-sky-800",
		destaque: "border-b-2 border-b-sky-500",
	},
	"profissionais-saude": {
		icon: Stethoscope,
		classes: "border-emerald-200 bg-emerald-50 text-emerald-800",
		destaque: "border-b-2 border-b-emerald-500",
	},
	musculacao: {
		icon: Dumbbell,
		classes: "border-orange-200 bg-orange-50 text-orange-800",
		destaque: "border-b-2 border-b-orange-500",
	},
};

function RootComponent() {
	const [usuarioId, setUsuarioId] = useState(obterUsuarioIdSalvo);
	const instancia = obterInstanciaSalva();

	function handleLogout() {
		encerrarSessao();
		queryClient.clear();
		setUsuarioId(null);
	}

	if (usuarioId === null || !instancia) {
		return (
			<>
				<LoginPage onLogin={setUsuarioId} />
				<Toaster />
			</>
		);
	}

	const visual = identidadeVisual[instancia];
	const IconeInstancia = visual.icon;

	return (
		<div className="flex flex-col h-screen overflow-hidden">
			<div className={`flex gap-8 justify-between p-2 border-b items-center shrink-0 ${visual.destaque}`}>
				<nav className="flex gap-4 item-center">
					<Link
						to="/"
						className="p-1 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-full"
					>
						<img src="/logo.png" alt="Logo" className="h-4 w-4" />
					</Link>
					<Link to="/relatoDia" className="group flex flex-col relative p-0">
						Relato do dia
						<div className="group-[&.active]:bg-blue-500 h-1 w-0 group-[&.active]:w-full transition-all duration-300 absolute -bottom-3.5"></div>
					</Link>
					<Link to="/higieneSono" className="group flex flex-col relative p-0">
						Higiene do sono
						<div className="group-[&.active]:bg-blue-500 h-1 w-0 group-[&.active]:w-full transition-all duration-300 absolute -bottom-3.5"></div>
					</Link>
					<Link to="/rpd" className="group flex flex-col relative p-0">
						Registro de pensamentos
						<div className="group-[&.active]:bg-blue-500 h-1 w-0 group-[&.active]:w-full transition-all duration-300 absolute -bottom-3.5"></div>
					</Link>
					<Link to="/sentimentos" className="group flex flex-col relative p-0">
						{CONFIGURACAO_INSTANCIA[instancia].labelMenuAvaliacao}
						<div className="group-[&.active]:bg-blue-500 h-1 w-0 group-[&.active]:w-full transition-all duration-300 absolute -bottom-3.5"></div>
					</Link>
					<Link
						to="/cronograma-obrigatorio"
						className="group flex flex-col relative p-0"
					>
						Cronograma obrigatório
						<div className="group-[&.active]:bg-blue-500 h-1 w-0 group-[&.active]:w-full transition-all duration-300 absolute -bottom-3.5"></div>
					</Link>
					<Link to="/chat" className="group flex flex-col relative p-0">
						Método Socrático
						<div className="group-[&.active]:bg-blue-500 h-1 w-0 group-[&.active]:w-full transition-all duration-300 absolute -bottom-3.5"></div>
					</Link>
					<Link
						to="/sugestoes-saude-mental"
						className="group flex flex-col relative p-0"
					>
						Sugestões de saúde mental
						<div className="group-[&.active]:bg-blue-500 h-1 w-0 group-[&.active]:w-full transition-all duration-300 absolute -bottom-3.5"></div>
					</Link>
					<Link to="/usuario" className="group flex flex-col relative p-0">
						Usuário
						<div className="group-[&.active]:bg-blue-500 h-1 w-0 group-[&.active]:w-full transition-all duration-300 absolute -bottom-3.5"></div>
					</Link>
				</nav>

				<div className="flex items-center gap-2">
					<span
						className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold ${visual.classes}`}
						title={`Instância ativa: ${CONFIGURACAO_INSTANCIA[instancia].nome}`}
					>
						<IconeInstancia aria-hidden="true" className="size-4" />
						<span>{CONFIGURACAO_INSTANCIA[instancia].nome}</span>
					</span>
					<StreakDialog usuarioId={usuarioId} />
					<ModeToggle />
					<Button
						variant="ghost"
						size="icon"
						aria-label="Sair"
						title="Sair"
						onClick={handleLogout}
					>
						<LogOut aria-hidden="true" />
					</Button>
				</div>
			</div>
			<main className="flex flex-col flex-1 min-h-0 overflow-auto">
				<Outlet />
			</main>
			<LembreteWatcher />
			<Toaster />
		</div>
	);
}
