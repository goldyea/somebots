import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import DashboardClient from "@/components/dashboard-client";

export default async function Dashboard() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <DashboardClient />
      <Footer />
    </div>
  );
}
