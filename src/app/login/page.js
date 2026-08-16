import AnnouncementBar from "@/components/AnnouncementBar";
import Header from "@/components/Header";
import LoginOptions from "@/components/login/LoginOptions";

export const metadata = {
  title: "Login | Brighte",
  description:
    "Log in to your Brighte account as a customer, vendor, or enterprise partner.",
};

export default function LoginPage() {
  return (
    <>
      <AnnouncementBar variant="green" />
      <Header variant="green" />
      <main>
        <LoginOptions />
      </main>
    </>
  );
}
