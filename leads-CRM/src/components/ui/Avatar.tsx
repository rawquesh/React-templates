import { getInitials } from "@/utils/formatters";

interface AvatarProps {
	name: string;
	src?: string | null;
	size?: "xs" | "sm" | "md" | "lg" | "xl";
	color?: string;
}

const sizes = {
	xs: "w-6 h-6 text-[10px]",
	sm: "w-8 h-8 text-xs",
	md: "w-10 h-10 text-sm",
	lg: "w-12 h-12 text-base",
	xl: "w-16 h-16 text-lg",
};

export function Avatar({ name, src, size = "md", color = "#3b82f6" }: AvatarProps) {
	return (
		<div
			className={[
				"rounded-full flex items-center justify-center font-semibold flex-shrink-0",
				sizes[size],
			].join(" ")}
			style={{ backgroundColor: `${color}20`, color }}
		>
			{src ? (
				<img src={src} alt={name} className="w-full h-full rounded-full object-cover" />
			) : (
				getInitials(name)
			)}
		</div>
	);
}

interface AvatarGroupProps {
	avatars: { name: string; src?: string | null; color?: string }[];
	max?: number;
	size?: AvatarProps["size"];
}

export function AvatarGroup({ avatars, max = 4, size = "sm" }: AvatarGroupProps) {
	const visible = avatars.slice(0, max);
	const remaining = avatars.length - max;
	const sizes_map = { xs: "w-6 h-6 text-[10px]", sm: "w-8 h-8 text-xs", md: "w-10 h-10 text-sm", lg: "w-12 h-12 text-base", xl: "w-16 h-16 text-lg" };

	return (
		<div className="flex items-center">
			{visible.map((av, i) => (
				<div
					key={i}
					className={[
						"rounded-full flex items-center justify-center font-semibold border-2 border-[var(--color-surface)] flex-shrink-0",
						sizes_map[size],
						"-ml-2 first:ml-0",
					].join(" ")}
					style={{ backgroundColor: `${av.color ?? "#3b82f6"}20`, color: av.color ?? "#3b82f6", zIndex: visible.length - i }}
				>
					{av.src ? (
						<img src={av.src} alt={av.name} className="w-full h-full rounded-full object-cover" />
					) : (
						getInitials(av.name)
					)}
				</div>
			))}
			{remaining > 0 && (
				<div
					className={[
						"rounded-full flex items-center justify-center font-semibold border-2 border-[var(--color-surface)] -ml-2 bg-[var(--color-bg-tertiary)] text-[var(--color-text-muted)]",
						sizes_map[size],
					].join(" ")}
				>
					+{remaining}
				</div>
			)}
		</div>
	);
}
