export default function AnnouncementBar({ variant = "navy" }) {
  const bgClass = variant === "green" ? "bg-brighte-green" : "bg-brighte-navy";

  return (
    <div className={`${bgClass} text-white text-xs text-center py-2 px-4`}>
      <span className="text-white/90">
        Phone lines busy. Email us at{" "}
        <a
          href="mailto:hello@solvanta.com.au"
          className="underline underline-offset-2 hover:text-white transition-colors"
        >
          hello@solvanta.com.au
        </a>
      </span>
    </div>
  );
}
