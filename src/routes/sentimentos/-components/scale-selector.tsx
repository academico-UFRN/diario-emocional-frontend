import { cn } from "@/lib/utils";
import type { EscalaOption } from "../-data/-data-avaliacao";

interface ScaleSelectorProps {
	id: string;
	value: number;
	onChange: (value: number) => void;
	options: EscalaOption[];
	ariaLabel: string;
}

export function ScaleSelector({
	id,
	value,
	onChange,
	options,
	ariaLabel,
}: ScaleSelectorProps) {
	return (
		<fieldset
			id={id}
			aria-label={ariaLabel}
			className="grid grid-cols-2 gap-2 border-0 p-0 sm:grid-cols-5"
		>
			{options.map((option) => {
				const selected = value === option.valor;
				return (
					<button
						key={option.valor}
						type="button"
						aria-pressed={selected}
						onClick={() => onChange(option.valor)}
						className={cn(
							"flex flex-col items-center justify-center gap-1 rounded-2xl border px-3 py-3 text-center transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
							selected
								? cn("ring-2 ring-primary/40 shadow-sm", option.badgeClassName)
								: "border-border bg-background hover:bg-muted/60 text-foreground",
						)}
					>
						<span className="text-lg font-bold leading-none">
							{option.valor}
						</span>
						<span className="text-xs font-medium leading-tight">
							{option.label}
						</span>
					</button>
				);
			})}
		</fieldset>
	);
}
