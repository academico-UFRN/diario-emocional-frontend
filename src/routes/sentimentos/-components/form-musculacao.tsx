import { zodResolver } from "@hookform/resolvers/zod";
import { CheckIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Plus, X } from "lucide-react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
	type AvaliacaoMusculacaoInput,
	AvaliacaoMusculacaoInputSchema,
	INTENSIDADES_TREINO,
} from "@/api/avaliacao-sentimento/schema";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
	Field,
	FieldDescription,
	FieldError,
	FieldGroup,
	FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { cn } from "@/lib/utils";
import {
	ESCALA_ALIMENTACAO,
	ESCALA_DISPOSICAO,
	formatarDuracaoMinutos,
	formatarTagLegivel,
	INTENSIDADE_TREINO_CONFIG,
	MOTIVADORES_MUSCULACAO,
} from "../-data/-data-avaliacao";
import { ScaleSelector } from "./scale-selector";
import { CareComponent } from "./slider-feeling-status";

interface FormMusculacaoProps {
	initialValues?: Partial<AvaliacaoMusculacaoInput>;
	onSubmit: (data: AvaliacaoMusculacaoInput) => void;
	isPending?: boolean;
	isSuccess?: boolean;
	submitText?: string;
}

const MOTIVADORES_PREDEFINIDOS_IDS = new Set(
	MOTIVADORES_MUSCULACAO.map((item) => item.id),
);

export function FormMusculacao({
	initialValues,
	onSubmit,
	isPending,
	isSuccess,
	submitText = "Salvar",
}: FormMusculacaoProps) {
	const [novoMotivador, setNovoMotivador] = useState("");

	const form = useForm<AvaliacaoMusculacaoInput>({
		resolver: zodResolver(AvaliacaoMusculacaoInputSchema),
		defaultValues: {
			avaliacaoDia: 3,
			tempoTreinoMinutos: 60,
			intensidadeTreino: "MODERADA",
			motivadores: [],
			disposicaoPosTreino: 3,
			qualidadeAlimentacao: 3,
			textoLivre: "",
			...initialValues,
		},
	});

	const tempoTreinoMinutos = form.watch("tempoTreinoMinutos");
	const textoLivreLength = form.watch("textoLivre")?.length ?? 0;

	return (
		<form
			id="create-musculacao-form"
			onSubmit={form.handleSubmit(onSubmit)}
			className="flex flex-col gap-8"
		>
			<FieldGroup>
				<Controller
					name="avaliacaoDia"
					control={form.control}
					render={({ field, fieldState }) => (
						<Field data-invalid={fieldState.invalid}>
							<CareComponent value={field.value ?? 3} />
							<FieldLabel htmlFor="avaliacaoDia">
								Como foi o seu dia no geral? *
							</FieldLabel>
							<Slider
								min={1}
								max={5}
								step={1}
								value={[field.value ?? 3]}
								onValueChange={(vals) => {
									const next = Array.isArray(vals) ? vals[0] : vals;
									if (typeof next === "number") {
										field.onChange(next);
									}
								}}
							/>
							<FieldError>{fieldState.error?.message}</FieldError>
						</Field>
					)}
				/>
			</FieldGroup>

			<FieldGroup>
				<Controller
					name="tempoTreinoMinutos"
					control={form.control}
					render={({ field, fieldState }) => (
						<Field data-invalid={fieldState.invalid}>
							<FieldLabel htmlFor="tempoTreinoMinutos">
								Tempo de treino (minutos) *
							</FieldLabel>
							<Input
								id="tempoTreinoMinutos"
								type="number"
								inputMode="numeric"
								min={0}
								max={1440}
								step={1}
								aria-invalid={fieldState.invalid}
								value={Number.isNaN(field.value) ? "" : field.value}
								onChange={(event) => {
									const raw = event.target.value;
									field.onChange(raw === "" ? Number.NaN : Number(raw));
								}}
								onBlur={field.onBlur}
								placeholder="Ex.: 60"
							/>
							<FieldDescription>
								{Number.isFinite(tempoTreinoMinutos) && tempoTreinoMinutos >= 0
									? `Duração estimada: ${formatarDuracaoMinutos(tempoTreinoMinutos)} (entre 0 e 1440 min).`
									: "Informe entre 0 e 1440 minutos."}
							</FieldDescription>
							<FieldError>{fieldState.error?.message}</FieldError>
						</Field>
					)}
				/>
			</FieldGroup>

			<FieldGroup>
				<Controller
					name="intensidadeTreino"
					control={form.control}
					render={({ field, fieldState }) => (
						<Field data-invalid={fieldState.invalid}>
							<FieldLabel htmlFor="intensidadeTreino">
								Intensidade do treino *
							</FieldLabel>
							<fieldset
								id="intensidadeTreino"
								aria-label="Intensidade do treino"
								className="grid gap-3 border-0 p-0 sm:grid-cols-2 lg:grid-cols-4"
							>
								{INTENSIDADES_TREINO.map((opcao) => {
									const config = INTENSIDADE_TREINO_CONFIG[opcao];
									const selected = field.value === opcao;

									return (
										<button
											key={opcao}
											type="button"
											aria-pressed={selected}
											onClick={() => field.onChange(opcao)}
											className={cn(
												"flex flex-col items-start gap-1 rounded-2xl border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
												selected
													? cn(
															"ring-2 ring-primary/40 shadow-sm",
															config.badgeClassName,
														)
													: "border-border bg-background hover:bg-muted/60 text-foreground",
											)}
										>
											<span className="text-sm font-semibold">
												{config.label}
											</span>
											<span className="text-xs opacity-80">
												{config.descricao}
											</span>
										</button>
									);
								})}
							</fieldset>
							<FieldError>{fieldState.error?.message}</FieldError>
						</Field>
					)}
				/>
			</FieldGroup>

			<FieldGroup>
				<Controller
					name="disposicaoPosTreino"
					control={form.control}
					render={({ field, fieldState }) => (
						<Field data-invalid={fieldState.invalid}>
							<FieldLabel htmlFor="disposicaoPosTreino">
								Disposição pós-treino *
							</FieldLabel>
							<ScaleSelector
								id="disposicaoPosTreino"
								value={field.value}
								onChange={field.onChange}
								options={ESCALA_DISPOSICAO}
								ariaLabel="Disposição pós-treino"
							/>
							<FieldError>{fieldState.error?.message}</FieldError>
						</Field>
					)}
				/>
			</FieldGroup>

			<FieldGroup>
				<Controller
					name="qualidadeAlimentacao"
					control={form.control}
					render={({ field, fieldState }) => (
						<Field data-invalid={fieldState.invalid}>
							<FieldLabel htmlFor="qualidadeAlimentacao">
								Qualidade da alimentação hoje *
							</FieldLabel>
							<ScaleSelector
								id="qualidadeAlimentacao"
								value={field.value}
								onChange={field.onChange}
								options={ESCALA_ALIMENTACAO}
								ariaLabel="Qualidade da alimentação"
							/>
							<FieldError>{fieldState.error?.message}</FieldError>
						</Field>
					)}
				/>
			</FieldGroup>

			<FieldGroup>
				<Controller
					name="motivadores"
					control={form.control}
					render={({ field, fieldState }) => {
						const selecionados = field.value ?? [];
						const selecionadosPredefinidos = selecionados.filter((item) =>
							MOTIVADORES_PREDEFINIDOS_IDS.has(item),
						);
						const selecionadosPersonalizados = selecionados.filter(
							(item) => !MOTIVADORES_PREDEFINIDOS_IDS.has(item),
						);

						function adicionarPersonalizado() {
							const texto = novoMotivador.trim();
							if (!texto) return;
							if (!selecionados.includes(texto)) {
								field.onChange([...selecionados, texto]);
							}
							setNovoMotivador("");
						}

						function removerPersonalizado(item: string) {
							field.onChange(selecionados.filter((atual) => atual !== item));
						}

						return (
							<Field data-invalid={fieldState.invalid}>
								<FieldLabel htmlFor="motivadores">
									O que motivou seu treino hoje?
								</FieldLabel>
								<ToggleGroup
									multiple
									variant="outline"
									className="flex-wrap justify-start gap-2"
									value={selecionadosPredefinidos}
									onValueChange={(values) => {
										const predefinidos = values.map(String);
										field.onChange([
											...predefinidos,
											...selecionadosPersonalizados,
										]);
									}}
								>
									{MOTIVADORES_MUSCULACAO.map((item) => {
										const Icone = item.icon;
										return (
											<ToggleGroupItem
												key={item.id}
												value={item.id}
												aria-label={item.name}
												className="data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
											>
												<Icone aria-hidden="true" className="size-4" />
												{item.name}
											</ToggleGroupItem>
										);
									})}
								</ToggleGroup>

								{selecionadosPersonalizados.length > 0 && (
									<div className="flex flex-wrap gap-2 pt-1">
										{selecionadosPersonalizados.map((item) => (
											<Badge
												key={item}
												variant="secondary"
												className="gap-1.5 pr-1.5"
											>
												<span>{formatarTagLegivel(item)}</span>
												<button
													type="button"
													onClick={() => removerPersonalizado(item)}
													aria-label={`Remover motivador ${item}`}
													className="rounded-full p-0.5 hover:bg-muted-foreground/20"
												>
													<X aria-hidden="true" className="size-3" />
												</button>
											</Badge>
										))}
									</div>
								)}

								<div className="flex gap-2 pt-1">
									<Input
										id="novoMotivador"
										value={novoMotivador}
										onChange={(event) => setNovoMotivador(event.target.value)}
										onKeyDown={(event) => {
											if (event.key === "Enter") {
												event.preventDefault();
												adicionarPersonalizado();
											}
										}}
										placeholder="Adicionar outro motivador (opcional)"
									/>
									<Button
										type="button"
										variant="outline"
										onClick={adicionarPersonalizado}
										disabled={!novoMotivador.trim()}
									>
										<Plus aria-hidden="true" className="size-4" />
										Adicionar
									</Button>
								</div>
								<FieldError>{fieldState.error?.message}</FieldError>
							</Field>
						);
					}}
				/>
			</FieldGroup>

			<FieldGroup>
				<Controller
					name="textoLivre"
					control={form.control}
					render={({ field, fieldState }) => (
						<Field data-invalid={fieldState.invalid}>
							<FieldLabel htmlFor="textoLivre">
								Quer anotar algo sobre o treino ou recuperação?
							</FieldLabel>
							<Textarea
								id="textoLivre"
								maxLength={250}
								placeholder="Ex.: Boa progressão no supino, alongamento no final..."
								{...field}
								value={field.value ?? ""}
							/>
							<FieldDescription>
								{textoLivreLength}/250 caracteres
							</FieldDescription>
							<FieldError>{fieldState.error?.message}</FieldError>
						</Field>
					)}
				/>
			</FieldGroup>

			<div className="flex justify-end">
				<Button type="submit" disabled={isPending}>
					{isPending ? (
						<Spinner />
					) : isSuccess ? (
						<HugeiconsIcon icon={CheckIcon} strokeWidth={2} />
					) : (
						submitText
					)}
				</Button>
			</div>
		</form>
	);
}
