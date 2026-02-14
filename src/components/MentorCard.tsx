import { Mentor } from "@/data/mentors";

interface MentorCardProps {
  mentor: Mentor;
  onBook: (name: string) => void;
}

const MentorCard = ({ mentor, onBook }: MentorCardProps) => (
  <div className="rounded-xl border border-border bg-card/50 p-5 text-center flex flex-col items-center transition-all duration-300 hover:shadow-xl hover:shadow-primary/15 hover:-translate-y-1 group">
    <div className="relative">
      <img
        src={mentor.image}
        alt={mentor.name}
        className="w-24 h-24 rounded-full object-cover border-2 border-primary mb-4 transition-transform duration-300 group-hover:scale-110"
      />
      <div className="absolute inset-0 rounded-full border-2 border-primary/0 group-hover:border-accent transition-colors duration-300" />
    </div>
    <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">{mentor.name}</h3>
    <p className="text-sm text-primary font-medium">{mentor.college}</p>
    <p className="text-sm text-muted-foreground mt-1">{mentor.subject}</p>
    <button
      onClick={() => onBook(`Session with ${mentor.name}`)}
      className="mt-4 px-4 py-2 rounded-md border border-primary text-primary text-sm font-semibold hover:bg-primary hover:text-primary-foreground transition-all duration-300 active:scale-95"
    >
      Book Session
    </button>
  </div>
);

export default MentorCard;
