import Link from "next/link";

export const metadata = {
  title: "Enterprise Login | Solvanta",
  description: "Enterprise login portal for Solvanta partners.",
};

export default function EnterpriseLoginPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 bg-white">
      <h1 className="text-2xl font-bold text-brighte-navy mb-2">Enterprise login</h1>
      <p className="text-brighte-grey text-center mb-8 max-w-sm">
        Authentication is not configured for this demo. This is a marketing-site placeholder.
      </p>
      <Link
        href="/login"
        className="text-sm font-semibold text-brighte-green hover:underline"
      >
        ← Back to login options
      </Link>
    </div>
  );
}
