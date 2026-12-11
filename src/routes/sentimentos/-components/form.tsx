import { zodResolver } from "@hookform/resolvers/zod";
import { CheckIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Controller, useForm } from "react-hook-form";
import {
	type AvaliacaoSentimentoInput,
	AvaliacaoSentimentoInputSchema,
} from "@/api/avaliacao-sentimento/schema";
import { Button } from "@/components/ui/button";
import {
	Field,
	FieldDescription,
	FieldError,
	FieldGroup,
	FieldLabel,
} from "@/components/ui/field";
import { Slider } from "@/components/ui/slider";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { GATILHOS } from "../-data/-data-emotion";
import { EspecificFeelingsComponent } from "./form-criar-sentimentos";
import { CareComponent } from "./slider-feeling-status";

interface FormEmotionProps {
	initialValues?: Partial<AvaliacaoSentimentoInput>;
	onSubmit: (data: AvaliacaoSentimentoInput) => void;
	isPending?: boolean;
	isSuccess?: boolean;
	submitText?: string;
}

export const FormEmotion = ({
	initialValues,
	onSubmit,
	isPending,
	isSuccess,
	submitText = "Salvar",
}: FormEmotionProps) => {
	const form = useForm<AvaliacaoSentimentoInput>({
		resolver: zodResolver(AvaliacaoSentimentoInputSchema),
		defaultValues: {
			avaliacaoDia: 3,
			sentimentos: [],
			gatilhos: [],
			textoLivre: "",
			...initialValues,
		},
	});

	const textoLivreLength = form.watch("textoLivre")?.length ?? 0;

	return (
		<form
			id="create-feeling-form"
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
							<FieldLabel htmlFor="feeling">Como está o dia hoje?</FieldLabel>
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

			<EspecificFeelingsComponent form={form} />

			<FieldGroup>
				<Controller
					name="gatilhos"
					control={form.control}
					render={({ field, fieldState }) => (
						<Field data-invalid={fieldState.invalid}>
							<FieldLabel htmlFor="gatilhos">
								Selecione os gatilhos que podem ter influenciado seus
								sentimentos hoje:
							</FieldLabel>
							<ToggleGroup
								multiple
								variant="outline"
								className="flex-wrap justify-start gap-2"
								value={field.value?.map(String) ?? []}
								onValueChange={(values) => field.onChange(values.map(String))}
							>
								{GATILHOS.map((item) => (
									<ToggleGroupItem
										key={item.id}
										value={item.id}
										aria-label={item.name}
										className="data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
									>
										<HugeiconsIcon
											icon={item.icon}
											strokeWidth={2}
											className="size-5"
										/>
										{item.name}
									</ToggleGroupItem>
								))}
							</ToggleGroup>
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
								Quer compartilhar mais sobre seus sentimentos hoje?
							</FieldLabel>
							<Textarea
								id="textoLivre"
								maxLength={250}
								placeholder="Escreva uma breve observação sobre o seu dia..."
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
};
