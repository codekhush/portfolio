type Props = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: "primary" | "ghost";
};

const base =
  "group inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-[color,background-color,border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5";

const variants = {
  primary:
    "bg-accent text-black shadow-[0_0_0_1px_rgb(16_185_129/0.4),0_8px_24px_-8px_rgb(16_185_129/0.55)] hover:bg-emerald-400 hover:shadow-[0_0_0_1px_rgb(52_211_153/0.6),0_10px_30px_-8px_rgb(16_185_129/0.7)]",
  ghost: "border border-line bg-card/80 text-fg backdrop-blur-sm hover:border-line-strong hover:bg-[#161616] hover:text-white",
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
