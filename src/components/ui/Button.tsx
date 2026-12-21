import Link from "next/link";

const variants = {
  solid: "bg-primary text-white hover:bg-primary/90 border-2 border-primary",
  outline: "bg-transparent text-primary border-2 border-primary hover:bg-primary hover:text-white",
  "outline-secondary": "bg-transparent text-secondary border-2 border-secondary hover:bg-secondary hover:text-black",
  "outline-black": "bg-transparent text-black border-2 border-black/50 hover:bg-black/70 hover:text-white",
};

type ButtonProps = {
  label: string;
  variant?: keyof typeof variants;
  className?: string;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
};

export default function Button({ label, variant = "solid", className = "", href, onClick, type = "button", disabled = false }: ButtonProps) {
  const classes = `w-fit px-12 xl:px-4! py-2 transition-all duration-500 cursor-pointer text-[4vw] md:text-[3vw] xl:text-[1vw] font-medium inline-flex items-center justify-center gap-2 group ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes} aria-label={label}>
        <span>{label}</span>
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes} aria-label={label}>
      <span>{label}</span>
    </button>
  );
}
