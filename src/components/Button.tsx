type Props = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: "primary" | "dark" | "light";
  size?: "sm" | "md";
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-md font-display font-semibold uppercase tracking-wider transition-colors duration-200";

const sizes = { sm: "px-4 py-2.5 text-[11px]", md: "px-6 py-3.5 text-xs" };

const variants = {
  primary: "bg-orange-grad text-white shadow-[0_8px_24px_-10px_rgb(204_74_18/0.8)] hover:brightness-110",
  dark: "bg-card text-white hover:bg-card-hover",
  light: "bg-white text-[#1a1a1a] hover:bg-white/90",
};

export default function Button({ variant = "primary", size = "md", className = "", children, ...rest }: Props) {
  const external = rest.href?.startsWith("http");
  return (
    <a
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {children}
    </a>
  );
}
