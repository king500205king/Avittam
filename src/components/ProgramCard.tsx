import { Program } from "@/data/programs";

interface ProgramCardProps {
  program: Program;
  onBook: (name: string) => void;
}

const ProgramCard = ({ program, onBook }: ProgramCardProps) => (
  <div
    className={`relative rounded-xl border p-6 flex flex-col transition-all duration-300 hover:shadow-xl hover:shadow-primary/15 hover:-translate-y-1 group ${
      program.popular
        ? "border-primary bg-card animate-glow-pulse"
        : "border-border bg-card/50 hover:border-primary/50"
    }`}
  >
    {program.popular && (
      <span className="absolute -top-3 left-4 bg-gold-gradient text-primary-foreground text-xs font-bold px-3 py-1 rounded-full animate-float">
        ⭐ Most Popular
      </span>
    )}
    <h3 className="text-lg font-bold text-foreground mt-1 group-hover:text-primary transition-colors">{program.name}</h3>
    <p className="text-sm text-muted-foreground mt-2 flex-1">{program.description}</p>
    <div className="mt-4 flex items-center justify-between">
      <span className="text-xl font-bold text-primary">{program.price}</span>
      <button
        onClick={() => onBook(program.name)}
        className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-all hover:shadow-md hover:shadow-primary/30 active:scale-95"
      >
        Buy Now
      </button>
    </div>
  </div>
);

export default ProgramCard;
