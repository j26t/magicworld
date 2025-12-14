import { BarChart3, ShoppingBag, Users, Star } from "lucide-react";

const stats = [
  {
    title: "Total Sales",
    value: "₦245,000",
    change: "+12%",
    icon: ShoppingBag,
  },
  {
    title: "New Customers",
    value: "58",
    change: "+8%",
    icon: Users,
  },
  {
    title: "Ratings",
    value: "4.8 / 5",
    change: "+3%",
    icon: Star,
  },
  {
    title: "Views",
    value: "3,420",
    change: "+15%",
    icon: BarChart3,
  },
];

export const AnalyticsCard = () => {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((item, index) => {
        const Icon = item.icon;

        return (
          <div
            key={index}
            className="p-6 rounded-2xl shadow-md bg-white border border-blue-200 hover:border-blue-400 transition"
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-gray-800">
                {item.title}
              </h2>
              <Icon className="w-8 h-8 text-blue-600" />
            </div>

            <p className="text-3xl font-bold text-blue-700">{item.value}</p>
            <p className="text-sm mt-2 text-green-600 font-medium">
              {item.change}
            </p>
          </div>
        );
      })}
    </div>
  );
};