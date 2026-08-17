import AnnouncementBar from "@/components/AnnouncementBar";
import Header from "@/components/Header";
import AcknowledgementFooter from "@/components/AcknowledgementFooter";
import SiteFooter from "@/components/SiteFooter";

function humanize(segment) {
  return (segment || "")
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const segments = Array.isArray(slug) ? slug : [slug];
  const title = humanize(segments[segments.length - 1] || "Solvanta");
  return { title: `${title} | Solvanta` };
}

export default async function GenericPage({ params }) {
  const { slug } = await params;
  const segments = Array.isArray(slug) ? slug : [slug];
  const title = humanize(segments[segments.length - 1] || "Solvanta");

  return (
    <>
      <AnnouncementBar variant="green" />
      <Header variant="green" />
      <main className="flex-1 flex items-center justify-center px-6 py-24">
        <div className="text-center max-w-lg">
          <h1 className="text-3xl md:text-4xl font-extrabold text-brighte-navy tracking-tight mb-4">
            {title}
          </h1>
          <p className="text-brighte-grey leading-relaxed">
            This page is part of the Solvanta demo. Full content for this section
            is coming soon.
          </p>
        </div>
      </main>
      <AcknowledgementFooter />
      <SiteFooter />
    </>
  );
}
