import AnnouncementBar from "@/components/AnnouncementBar";
import Header from "@/components/Header";
import LoanApplication from "@/components/apply/LoanApplication";
import AcknowledgementFooter from "@/components/AcknowledgementFooter";
import SiteFooter from "@/components/SiteFooter";

export const metadata = {
  title: "Apply | Home Energy Saver Loan | Solvanta",
  description:
    "Apply for the NSW Home Energy Saver Loan — 0% interest, no fees, funded by the NSW Government.",
};

export default function ApplyPage() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main>
        <LoanApplication />
      </main>
      <AcknowledgementFooter />
      <SiteFooter />
    </>
  );
}
