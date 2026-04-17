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
				"rounded-full flex items-center justify-center font-semibold shrink-0",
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
