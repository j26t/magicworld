import { ProtectedRoute } from "@/components/ProtectedRoute";
import { AnalyticsCard } from "@/components/AnalyticsCard";
import Navbar from "@/components/Navbar";

const SellerAnalytics = () => {
  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-blue-50">
        <Navbar />
        <main className="container mx-auto px-4 py-10">
          <h1 className="text-4xl font-bold text-blue-800 mb-2">
            Magic World Analytics
          </h1>

          <p className="text-gray-600 mb-8">
            Track your store performance and customer engagement.
          </p>

          <AnalyticsCard />
        </main>
      </div>
    </ProtectedRoute>
  );
};

export default SellerAnalytics;