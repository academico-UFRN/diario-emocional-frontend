import { zodResolver } from "@hookform/resolvers/zod";
import { CheckIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Controller, useForm } from "react-hook-form";
import {
	type AvaliacaoProfissionalSaudeInput,
	AvaliacaoProfissionalSaudeInputSchema,
} from "@/api/avaliacao-sentimento/schema";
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
import { ESCALA_ESTRESSE, ESCALA_SATISFACAO } from "../-data/-data-avaliacao";
import { ScaleSelector } from "./scale-selector";
import { CareComponent } from "./slider-feeling-status";

interface FormProfissionalSaudeProps {
	initialValues?: Partial<AvaliacaoProfissionalSaudeInput>;
	onSubmit: (data: AvaliacaoProfissionalSaudeInput) => void;
	isPending?: boolean;
	isSuccess?: boolean;
	submitText?: string;
}

export function FormProfissionalSaude({
	initialValues,
	onSubmit,
	isPending,
	isSuccess,
	submitText = "Salvar",
}: FormProfissionalSaudeProps) {
	const form = useForm<AvaliacaoProfissionalSaudeInput>({
		resolver: zodResolver(AvaliacaoProfissionalSaudeInputSchema),
		defaultValues: {
			avaliacaoDia: 3,
			tempoPlantaoHoras: 8,
			pacientesAtendidos: 0,
			nivelEstresse: 3,
			nivelSatisfacaoTrabalho: 3,
			textoLivre: "",
			...initialValues,
		},
	});

	const textoLivreLength = form.watch("textoLivre")?.length ?? 0;

	return (
		<form
			id="create-profissional-saude-form"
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

			<div className="grid gap-6 sm:grid-cols-2">
				<FieldGroup>
					<Controller
						name="tempoPlantaoHoras"
						control={form.control}
						render={({ field, fieldState }) => (
							<Field data-invalid={fieldState.invalid}>
								<FieldLabel htmlFor="tempoPlantaoHoras">
									Tempo de plantão (horas) *
								</FieldLabel>
								<Input
									id="tempoPlantaoHoras"
									type="number"
									inputMode="numeric"
									min={0}
									max={24}
									step={1}
									aria-invalid={fieldState.invalid}
									value={Number.isNaN(field.value) ? "" : field.value}
									onChange={(event) => {
										const raw = event.target.value;
										field.onChange(raw === "" ? Number.NaN : Number(raw));
									}}
									onBlur={field.onBlur}
									placeholder="Ex.: 12"
								/>
								<FieldDescription>
									Informe entre 0 e 24 horas de jornada.
								</FieldDescription>
								<FieldError>{fieldState.error?.message}</FieldError>
							</Field>
						)}
					/>
				</FieldGroup>

				<FieldGroup>
					<Controller
						name="pacientesAtendidos"
						control={form.control}
						render={({ field, fieldState }) => (
							<Field data-invalid={fieldState.invalid}>
								<FieldLabel htmlFor="pacientesAtendidos">
									Pacientes atendidos *
								</FieldLabel>
								<Input
									id="pacientesAtendidos"
									type="number"
									inputMode="numeric"
									min={0}
									step={1}
									aria-invalid={fieldState.invalid}
									value={Number.isNaN(field.value) ? "" : field.value}
									onChange={(event) => {
										const raw = event.target.value;
										field.onChange(raw === "" ? Number.NaN : Number(raw));
									}}
									onBlur={field.onBlur}
									placeholder="Ex.: 20"
								/>
								<FieldDescription>
									Quantidade total de atendimentos no plantão.
								</FieldDescription>
								<FieldError>{fieldState.error?.message}</FieldError>
							</Field>
						)}
					/>
				</FieldGroup>
			</div>

			<FieldGroup>
				<Controller
					name="nivelEstresse"
					control={form.control}
					render={({ field, fieldState }) => (
						<Field data-invalid={fieldState.invalid}>
							<FieldLabel htmlFor="nivelEstresse">
								Qual foi seu nível de estresse hoje? *
							</FieldLabel>
							<ScaleSelector
								id="nivelEstresse"
								value={field.value}
								onChange={field.onChange}
								options={ESCALA_ESTRESSE}
								ariaLabel="Nível de estresse"
							/>
							<FieldError>{fieldState.error?.message}</FieldError>
						</Field>
					)}
				/>
			</FieldGroup>

			<FieldGroup>
				<Controller
					name="nivelSatisfacaoTrabalho"
					control={form.control}
					render={({ field, fieldState }) => (
						<Field data-invalid={fieldState.invalid}>
							<FieldLabel htmlFor="nivelSatisfacaoTrabalho">
								Como está sua satisfação com o trabalho hoje? *
							</FieldLabel>
							<ScaleSelector
								id="nivelSatisfacaoTrabalho"
								value={field.value}
								onChange={field.onChange}
								options={ESCALA_SATISFACAO}
								ariaLabel="Satisfação com o trabalho"
							/>
							<FieldError>{fieldState.error?.message}</FieldError>
						</Field>
					)}
				/>
			</FieldGroup>

			<FieldGroup>
				<Controller
					name="textoLivre"
					control={form.control}
					render={({ field, fieldState }) => (
						<Field data-invalid={fieldState.invalid}>
							<FieldLabel htmlFor="textoLivre">
								Quer registrar alguma observação sobre o plantão?
							</FieldLabel>
							<Textarea
								id="textoLivre"
								maxLength={250}
								placeholder="Ex.: Plantão intenso na emergência, equipe colaborativa..."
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
