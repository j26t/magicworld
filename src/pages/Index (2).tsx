import { useState } from "react";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Plus } from "lucide-react";

import CategoryCard from "@/components/CategoryCard";
import ProductCard from "@/components/ProductCard";
import PostProductForm from "@/components/PostProductForm";

// Magic-World Assets
import foodImage from "@/assets/food-category.jpg";
import itemsImage from "@/assets/items-category.jpg";
import servicesImage from "@/assets/services-category.jpg";

const Index = () => {
  const [showPostForm, setShowPostForm] = useState(false);

  // MAGIC-WORLD CATEGORIES
  const categories = [
    {
      title: "Food & Kitchen",
      description: "Fresh food, homemade items, and groceries",
      image: foodImage,
      color: "food",
    },
    {
      title: "Products & Gadgets",
      description: "Phones, electronics, fashion, appliances",
      image: itemsImage,
      color: "items",
    },
    {
      title: "Services",
      description: "Tutoring, repairs, cleaning, rentals",
      image: servicesImage,
      color: "services",
    },
  ];

  // DEMO LISTINGS FOR MAGIC-WORLD
  const sampleProducts = [
    {
      title: "Fresh Organic Tomatoes (2lbs)",
      price: "$8.50",
      image: foodImage,
      category: "food",
      seller: "Green Valley Farm",
      location: "Downtown",
      isNew: true,
    },
    {
      title: "iPhone 13 – Excellent Condition",
      price: "$650",
      image: itemsImage,
      category: "items",
      seller: "TechSeller99",
      location: "North Side",
    },
    {
      title: "Professional Math Tutor",
      price: "$25/hr",
      image: servicesImage,
      category: "services",
      seller: "Sarah M.",
      location: "Central",
    },
    {
      title: "Homemade Chocolate Cookies (12pcs)",
      price: "$15",
      image: foodImage,
      category: "food",
      seller: "Baker’s Corner",
      location: "West District",
      isNew: true,
    },
  ];

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">

        {/* -------- NAVBAR -------- */}
        <Navbar />

        {/* -------- HERO SECTION (Magic-World Style) -------- */}
        <section className="relative w-full bg-gradient-to-br from-blue-700 to-blue-500 text-white py-24 px-6">
          <div className="container mx-auto text-center max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-4 drop-shadow-lg">
              Welcome to Magic-World 🌍
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-8">
              Buy, sell, and discover amazing products & services — all in one universal platform.
            </p>

            <Dialog open={showPostForm} onOpenChange={setShowPostForm}>
              <DialogTrigger asChild>
                <Button size="lg" className="bg-white text-blue-700 font-semibold hover:bg-blue-50">
                  <Plus className="mr-2 h-5 w-5" />
                  Post an Item
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <PostProductForm />
              </DialogContent>
            </Dialog>
          </div>
        </section>

        {/* -------- CATEGORIES -------- */}
        <section className="py-16 px-4">
          <div className="container mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Explore Categories</h2>
            <p className="text-muted-foreground text-lg mt-2">
              Everything you need — at your fingertips.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {categories.map((category, i) => (
              <CategoryCard
                key={i}
                {...category}
                className="animate-fade-in"
                style={{ animationDelay: ${i * 0.1} s } as React.CSSProperties}
              />
            ))}
          </div>
        </section>

        {/* -------- FEATURED PRODUCTS -------- */}
        <section className="py-16 px-4 bg-secondary/20">
          <div className="container mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Featured Listings</h2>
            <p className="text-muted-foreground mt-2">
              Fresh picks from trusted sellers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {sampleProducts.map((product, i) => (
              <ProductCard
                key={i}
                {...product}
                style={{ animationDelay: ${i * 0.1} s } as React.CSSProperties}
              />
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              View All Listings
            </Button>
          </div>
        </section>

        {/* -------- MOBILE POST BUTTON -------- */}
        <div className="fixed bottom-6 right-6 sm:hidden z-50">
          <Dialog open={showPostForm} onOpenChange={setShowPostForm}>
            <DialogTrigger asChild>
              <Button className="rounded-full w-14 h-14 shadow-xl bg-blue-600 text-white">
                <Plus className="h-6 w-6" />
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <PostProductForm />
            </DialogContent>
          </Dialog>
        </div>

        {/* -------- FOOTER (Magic-World Style) -------- */}
        <footer className="bg-blue-700 text-white py-10 px-4 mt-16">
          <div className="container mx-auto text-center">
            <h3 className="text-2xl font-bold mb-2">Magic-World 🌍</h3>
            <p className="text-white/80 mb-4">
              A universal marketplace connecting buyers and sellers everywhere.
            </p>
            <p className="text-white/60 text-sm">
              © 2025 Magic-World. All rights reserved.
            </p>
          </div>
        </footer>

      </div>
    </ProtectedRoute>
  );
};

export default Index;