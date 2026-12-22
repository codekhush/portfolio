type Props = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: "primary" | "ghost";
};

const base =
  "inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-[color,background-color,border-color,transform] duration-200 hover:-translate-y-0.5";

const variants = {
  primary: "bg-accent text-black hover:bg-emerald-400",
  ghost: "border border-line bg-card text-fg hover:border-line-strong hover:text-white",
};

export default function Button({ variant = "ghost", className = "", children, ...rest }: Props) {
  const external = rest.href?.startsWith("http");
  return (
    <a
      className={`${base} ${variants[variant]} ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {children}
    </a>
  );
}
