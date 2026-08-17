import Image from "next/image";
import Link from "next/link";

export default function SolvantaLogo({
  className = "h-10 w-auto",
  priority = false,
  linked = true,
}) {
  const image = (
    <Image
      src="/images/solvanta-logo.png"
      alt="Solvanta"
      width={943}
      height={253}
      className={className}
      style={{ width: "auto" }}
      unoptimized
      priority={priority}
    />
  );

  if (!linked) {
    return image;
  }

  return (
    <Link href="/" className="inline-flex items-center shrink-0" aria-label="Solvanta home">
      {image}
    </Link>
  );
}
