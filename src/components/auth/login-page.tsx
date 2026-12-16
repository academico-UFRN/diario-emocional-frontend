import { useState, type FormEvent } from "react";
import axios from "axios";
import {
	ArrowRight,
	BookHeart,
	Dumbbell,
	GraduationCap,
	LockKeyhole,
	Sparkles,
	Stethoscope,
	type LucideIcon,
} from "lucide-react";
import {
	criarUsuario,
	loginUsuario,
	registrarInstancia,
} from "@/api/usuario/usuario.service";
import type { ErrorResponse } from "@/api/schemas";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { salvarUsuarioId } from "@/lib/auth";
import {
	INSTANCIA_API,
	limparInstancia,
	obterInstanciaSalva,
	salvarInstancia,
	type Instancia,
} from "@/lib/instancia";

const opcoesInstancia: {
	id: Instancia;
	nome: string;
	descricao: string;
	icon: LucideIcon;
	classes: string;
	iconClasses: string;
	activeClasses: string;
}[] = [
	{
		id: "estudantes",
		nome: "Estudantes",
		descricao: "Um espaço para acompanhar a rotina e o bem-estar nos estudos.",
		icon: GraduationCap,
		classes: "border-sky-200 bg-sky-50 text-sky-900",
		iconClasses: "bg-sky-100 text-sky-700",
		activeClasses: "ring-sky-500 border-sky-500",
	},
	{
		id: "profissionais-saude",
		nome: "Profissionais da saúde",
		descricao: "Ferramentas de cuidado emocional para quem cuida de outras pessoas.",
		icon: Stethoscope,
		classes: "border-emerald-200 bg-emerald-50 text-emerald-950",
		iconClasses: "bg-emerald-100 text-emerald-700",
		activeClasses: "ring-emerald-500 border-emerald-500",
	},
	{
		id: "musculacao",
		nome: "Musculação",
		descricao: "Acompanhe seu bem-estar enquanto constrói hábitos de treino.",
		icon: Dumbbell,
		classes: "border-orange-200 bg-orange-50 text-orange-950",
		iconClasses: "bg-orange-100 text-orange-700",
		activeClasses: "ring-orange-500 border-orange-500",
	},
];

interface LoginPageProps {
	onLogin: (usuarioId: number) => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
	const [instancia, setInstancia] = useState<Instancia | null>(obterInstanciaSalva);
	const [instanciaEscolhida, setInstanciaEscolhida] = useState<Instancia | null>(instancia);
	const [nome, setNome] = useState("");
	const [senha, setSenha] = useState("");
	const [nomeCadastro, setNomeCadastro] = useState("");
	const [senhaCadastro, setSenhaCadastro] = useState("");
	const [confirmarSenhaCadastro, setConfirmarSenhaCadastro] = useState("");
	const [erro, setErro] = useState<string | null>(null);
	const [isPending, setIsPending] = useState(false);
	const [modoCadastro, setModoCadastro] = useState(false);

	function confirmarInstancia() {
		if (!instanciaEscolhida) {
			return;
		}

		salvarInstancia(instanciaEscolhida);
		setInstancia(instanciaEscolhida);
	}

	function trocarInstancia() {
		limparInstancia();
		setInstancia(null);
		setInstanciaEscolhida(null);
		setModoCadastro(false);
		setErro(null);
	}

	async function registrarInstanciaSelecionada(usuarioId: number): Promise<boolean> {
		if (!instancia) {
			setErro("Selecione uma instância antes de continuar.");
			return false;
		}

		try {
			await registrarInstancia(usuarioId, INSTANCIA_API[instancia]);
			return true;
		} catch {
			return false;
		}
	}

	async function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		setErro(null);
		setIsPending(true);

		try {
			const usuarioId = await loginUsuario({ nome: nome.trim(), senha });
			const instanciaRegistrada = await registrarInstanciaSelecionada(usuarioId);
			if (!instanciaRegistrada) {
				setErro(
					"Não foi possível registrar sua instância. Tente novamente antes de entrar.",
				);
				return;
			}

			salvarUsuarioId(usuarioId);
			onLogin(usuarioId);
		} catch (error) {
			if (axios.isAxiosError<ErrorResponse>(error)) {
				const status = error.response?.status;
				setErro(
					status === 400 || status === 401 || status === 403
						? "Nome ou senha incorretos. Confira os dados e tente novamente."
						: status && status >= 500
							? "O serviço está temporariamente indisponível. Tente novamente em instantes."
							: !error.response
								? "Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente."
								: "Não foi possível entrar agora. Tente novamente. Se o problema continuar, contate o suporte.",
				);
			} else {
				setErro("Não foi possível concluir o login. Tente novamente.");
			}
		} finally {
			setIsPending(false);
		}
	}

	async function handleCriarUsuario(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		setErro(null);
		setIsPending(true);

		try {
			if (!nomeCadastro.trim() || !senhaCadastro || !confirmarSenhaCadastro) {
				setErro("Preencha nome, senha e confirmação da senha.");
				return;
			}

			if (senhaCadastro !== confirmarSenhaCadastro) {
				setErro("A confirmação da senha não confere com a senha informada.");
				return;
			}

			const usuarioId = await criarUsuario({
				nome: nomeCadastro.trim(),
				senha: senhaCadastro,
			});

			const instanciaRegistrada = await registrarInstanciaSelecionada(usuarioId);
			if (!instanciaRegistrada) {
				setErro(
					"Seu usuário foi criado, mas não foi possível registrar a instância. Faça login com esse usuário para tentar novamente; não é necessário criar outra conta.",
				);
				return;
			}

			salvarUsuarioId(usuarioId);
			onLogin(usuarioId);
		} catch (error) {
			if (axios.isAxiosError<ErrorResponse>(error)) {
				const status = error.response?.status;
				setErro(
					status === 400
						? "Não foi possível criar o usuário. Verifique os dados e tente novamente."
						: status === 409
							? "Este nome de usuário já está em uso. Escolha outro."
							: status && status >= 500
								? "O serviço está temporariamente indisponível. Tente novamente em instantes."
								: !error.response
									? "Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente."
									: "Não foi possível criar o usuário agora. Tente novamente.",
				);
			} else {
				setErro("Não foi possível criar o usuário. Tente novamente.");
			}
		} finally {
			setIsPending(false);
		}
	}

	const renderFormularioLogin = () => (
		<form className="flex flex-col gap-5" onSubmit={handleSubmit}>
			<div className="flex flex-col gap-2">
				<label htmlFor="login-nome" className="text-sm font-medium">Nome</label>
				<Input
					id="login-nome"
					autoComplete="username"
					value={nome}
					onChange={(event) => setNome(event.target.value)}
					placeholder="Seu nome de usuário"
					required
					disabled={isPending}
					className="h-11 rounded-lg border-[#d6e1ed] bg-white px-3"
				/>
			</div>
			<div className="flex flex-col gap-2">
				<label htmlFor="login-senha" className="text-sm font-medium">Senha</label>
				<div className="relative">
					<LockKeyhole aria-hidden="true" className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#8295aa]" />
					<Input
						id="login-senha"
						type="password"
						autoComplete="current-password"
						value={senha}
						onChange={(event) => setSenha(event.target.value)}
						placeholder="Sua senha"
						required
						disabled={isPending}
						className="h-11 rounded-lg border-[#d6e1ed] bg-white pl-10"
					/>
				</div>
			</div>

			{erro && (
				<p role="alert" className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm leading-5 text-red-800">
					{erro}
				</p>
			)}

			<Button
				type="submit"
				disabled={isPending}
				className="mt-1 h-11 w-full justify-between rounded-lg bg-[#24558a] px-4 text-white hover:bg-[#1b456f]"
			>
				{isPending ? "Entrando..." : "Entrar"}
				<ArrowRight aria-hidden="true" className="size-4" />
			</Button>
			<Button
				type="button"
				variant="outline"
				disabled={isPending}
				onClick={() => setModoCadastro(true)}
				className="h-11 w-full rounded-lg border-[#d6e1ed] bg-white"
			>
				Criar usuário
			</Button>
		</form>
	);

	const renderFormularioCadastro = () => (
		<form className="flex flex-col gap-5" onSubmit={handleCriarUsuario}>
			<div className="flex flex-col gap-2">
				<label htmlFor="cadastro-nome" className="text-sm font-medium">Nome</label>
				<Input
					id="cadastro-nome"
					autoComplete="username"
					value={nomeCadastro}
					onChange={(event) => setNomeCadastro(event.target.value)}
					placeholder="Escolha um nome de usuário"
					required
					disabled={isPending}
					className="h-11 rounded-lg border-[#d6e1ed] bg-white px-3"
				/>
			</div>
			<div className="flex flex-col gap-2">
				<label htmlFor="cadastro-senha" className="text-sm font-medium">Senha</label>
				<div className="relative">
					<LockKeyhole aria-hidden="true" className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#8295aa]" />
					<Input
						id="cadastro-senha"
						type="password"
						autoComplete="new-password"
						value={senhaCadastro}
						onChange={(event) => setSenhaCadastro(event.target.value)}
						placeholder="Crie sua senha"
						required
						disabled={isPending}
						className="h-11 rounded-lg border-[#d6e1ed] bg-white pl-10"
					/>
				</div>
			</div>
			<div className="flex flex-col gap-2">
				<label htmlFor="cadastro-confirmar-senha" className="text-sm font-medium">Confirmar senha</label>
				<div className="relative">
					<LockKeyhole aria-hidden="true" className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#8295aa]" />
					<Input
						id="cadastro-confirmar-senha"
						type="password"
						autoComplete="new-password"
						value={confirmarSenhaCadastro}
						onChange={(event) => setConfirmarSenhaCadastro(event.target.value)}
						placeholder="Repita sua senha"
						required
						disabled={isPending}
						className="h-11 rounded-lg border-[#d6e1ed] bg-white pl-10"
					/>
				</div>
			</div>

			{erro && (
				<p role="alert" className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm leading-5 text-red-800">
					{erro}
				</p>
			)}

			<div className="flex gap-3">
				<Button
					type="button"
					variant="outline"
					disabled={isPending}
					onClick={() => {
						setModoCadastro(false);
						setErro(null);
					}}
					className="h-11 flex-1 rounded-lg border-[#d6e1ed] bg-white"
				>
					Voltar
				</Button>
				<Button
					type="submit"
					disabled={isPending}
					className="h-11 flex-1 rounded-lg bg-[#24558a] px-4 text-white hover:bg-[#1b456f]"
				>
					{isPending ? "Criando..." : "Criar conta"}
				</Button>
			</div>
		</form>
	);

	if (!instancia) {
		return (
			<main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#eff5fb] px-5 py-10 text-[#172d46]">
				<div
					aria-hidden="true"
					className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_14%_18%,rgba(164,199,235,0.48),transparent_36%),radial-gradient(ellipse_at_88%_82%,rgba(188,218,244,0.55),transparent_34%)]"
				/>
				<section className="relative w-full max-w-5xl rounded-2xl border border-[#d7e3f0] bg-[#fffefa]/95 p-6 shadow-[0_28px_80px_-48px_rgba(28,57,91,0.36)] sm:p-10">
					<div className="mx-auto max-w-2xl text-center">
						<span className="mx-auto flex size-12 items-center justify-center rounded-xl bg-[#183b63] text-white">
							<BookHeart aria-hidden="true" className="size-6" />
						</span>
						<p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#52749a]">
							Diário emocional
						</p>
						<h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
							Qual espaço combina com você?
						</h1>
						<p className="mt-3 text-sm leading-6 text-[#64768a] sm:text-base">
							Escolha sua instância para continuar. Os recursos gerais estão
							disponíveis em todas elas.
						</p>
					</div>

					<div className="mt-8 grid gap-4 md:grid-cols-3">
						{opcoesInstancia.map((opcao) => {
							const Icon = opcao.icon;
							const selecionada = instanciaEscolhida === opcao.id;

							return (
								<button
									key={opcao.id}
									type="button"
									aria-pressed={selecionada}
									onClick={() => setInstanciaEscolhida(opcao.id)}
									className={`rounded-xl border p-5 text-left transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${opcao.classes} ${selecionada ? `ring-2 ring-offset-2 ${opcao.activeClasses}` : ""}`}
								>
									<span className={`flex size-11 items-center justify-center rounded-lg ${opcao.iconClasses}`}>
										<Icon aria-hidden="true" className="size-5" />
									</span>
									<span className="mt-4 block text-lg font-semibold">{opcao.nome}</span>
									<span className="mt-2 block text-sm leading-6 opacity-80">
										{opcao.descricao}
									</span>
								</button>
							);
						})}
					</div>

					<div className="mt-7 flex justify-center">
						<Button
							type="button"
							disabled={!instanciaEscolhida}
							onClick={confirmarInstancia}
							className="h-11 min-w-52 justify-between rounded-lg bg-[#24558a] px-4 text-white hover:bg-[#1b456f]"
						>
							Continuar para entrar
							<ArrowRight aria-hidden="true" className="size-4" />
						</Button>
					</div>
				</section>
			</main>
		);
	}

	const nomeInstancia = {
		estudantes: "Estudantes",
		"profissionais-saude": "Profissionais da saúde",
		musculacao: "Musculação",
	}[instancia];

	return (
		<main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#eff5fb] px-5 py-10 text-[#172d46]">
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_14%_18%,rgba(164,199,235,0.48),transparent_36%),radial-gradient(ellipse_at_88%_82%,rgba(188,218,244,0.55),transparent_34%)]"
			/>
			<div className="relative grid w-full max-w-5xl overflow-hidden rounded-2xl border border-[#d7e3f0] bg-[#fffefa]/90 shadow-[0_28px_80px_-48px_rgba(28,57,91,0.36)] md:min-h-[590px] md:grid-cols-[1.05fr_0.95fr]">
				<section className="relative flex flex-col justify-between overflow-hidden bg-[#183b63] p-8 text-[#f4f8fd] md:p-8 lg:p-12">
					<div aria-hidden="true" className="absolute -right-20 -top-20 size-72 rounded-full border border-white/10" />
					<div aria-hidden="true" className="absolute -bottom-36 -left-24 size-96 rounded-full border border-white/10" />
					<div className="relative flex items-center gap-3">
						<span className="flex size-11 items-center justify-center rounded-xl bg-[#dceafb] text-[#183b63]">
							<BookHeart aria-hidden="true" className="size-5" />
						</span>
						<span className="text-sm font-semibold tracking-wide">DIÁRIO EMOCIONAL</span>
					</div>
					<div className="relative my-12 max-w-md">
						<p className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#c7dafa]">
							<Sparkles aria-hidden="true" className="size-4" />
							Um espaço para você
						</p>
						<h1 className="text-4xl font-semibold leading-tight md:text-4xl lg:text-5xl">
							Cuide das suas emoções.
						</h1>
						<p className="mt-5 max-w-sm text-base leading-7 text-[#d6e4f5]">
							Registre seus dias, perceba seus sentimentos e acompanhe seus hábitos com gentileza.
						</p>
					</div>
					<p className="relative text-xs text-[#c7dafa]">Seu diário, no seu tempo.</p>
				</section>

				<section className="flex items-center justify-center px-6 py-10 md:px-12">
					<div className="w-full max-w-sm">
						<div className="mb-8">
							<p className="text-sm font-medium text-[#52749a]">{modoCadastro ? "Crie sua conta" : "Que bom ter você aqui"}</p>
							<h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#172d46]">
								{modoCadastro ? "Cadastrar usuário" : "Entrar na sua conta"}
							</h2>
							<p className="mt-2 text-sm leading-6 text-[#64768a]">
								{modoCadastro ? "Defina seu nome de usuário e senha." : "Use seu nome e senha para continuar."}
							</p>
							<div className="mt-4 flex items-center justify-between rounded-lg border border-[#d7e3f0] bg-[#f6f9fc] px-3 py-2">
								<span className="text-sm text-[#405c79]">
									Instância: <strong>{nomeInstancia}</strong>
								</span>
								<button
									type="button"
									onClick={trocarInstancia}
									className="text-sm font-medium text-[#24558a] hover:underline"
								>
									Trocar
								</button>
							</div>
						</div>

						{modoCadastro ? renderFormularioCadastro() : renderFormularioLogin()}
					</div>
				</section>
			</div>
		</main>
	);
}