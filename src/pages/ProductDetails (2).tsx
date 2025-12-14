import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import Navbar from "@/components/Navbar";
import { RatingCard } from "@/components/RatingCard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, MapPin, MessageSquare, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

interface Product {
  id: string;
  title: string;
  description: string | null;
  price: number;
  category: string;
  image_url: string | null;
  location: string | null;
  seller_id: string;
  video_url: string | null;
  video_caption: string | null;
}

interface Rating {
  rating: number;
  review: string | null;
  user_id: string;
  created_at: string;
}

const ProductDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [ratings, setRatings] = useState<Rating[]>([]);
  const [userRating, setUserRating] = useState<Rating | undefined>();
  const [averageRating, setAverageRating] = useState(0);
  const [loading, setLoading] = useState(true);
  const [startingChat, setStartingChat] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>(null);

  const handleStartChat = async () => {
    if (!currentUser) {
      navigate('/auth');
      return;
    }

    if (currentUser.id === product?.seller_id) {
      toast({
        title: 'Cannot chat',
        description: 'You cannot chat with yourself',
        variant: 'destructive',
      });
      return;
    }

    setStartingChat(true);
    try {
      // Check if conversation already exists
      const { data: existingConv, error: checkError } = await supabase
        .from('conversations')
        .select('id')
        .eq('product_id', id!)
        .eq('buyer_id', currentUser.id)
        .eq('seller_id', product!.seller_id)
        .maybeSingle();

      if (checkError) throw checkError;

      if (existingConv) {
        navigate(`/chat/${existingConv.id}`);
        return;
      }

      // Create new conversation
      const { data: newConv, error: createError } = await supabase
        .from('conversations')
        .insert({
          product_id: id!,
          buyer_id: currentUser.id,
          seller_id: product!.seller_id,
        })
        .select()
        .single();

      if (createError) throw createError;

      navigate(`/chat/${newConv.id}`);
    } catch (error: any) {
      console.error('Error starting chat:', error);
      toast({
        title: 'Error',
        description: 'Failed to start conversation',
        variant: 'destructive',
      });
    } finally {
      setStartingChat(false);
    }
  };

  const fetchProductDetails = async () => {
    if (!id) return;

    try {
      // Track view
      const { data: { user } } = await supabase.auth.getUser();
      setCurrentUser(user);
      if (user) {
        await supabase.from("product_views").insert({
          product_id: id,
          viewer_id: user.id
        });
      }

      // Fetch product
      const { data: productData, error: productError } = await supabase
        .from("products")
        .select("*")
        .eq("id", id)
        .single();

      if (productError) throw productError;
      setProduct(productData);

      // Fetch ratings
      const { data: ratingsData, error: ratingsError } = await supabase
        .from("ratings")
        .select("*")
        .eq("product_id", id)
        .order("created_at", { ascending: false });

      if (ratingsError) throw ratingsError;
      setRatings(ratingsData || []);

      // Calculate average
      if (ratingsData && ratingsData.length > 0) {
        const avg = ratingsData.reduce((sum, r) => sum + r.rating, 0) / ratingsData.length;
        setAverageRating(Number(avg.toFixed(1)));
      }

      // Find user's rating
      if (user) {
        const userRatingData = ratingsData?.find(r => r.user_id === user.id);
        setUserRating(userRatingData);
      }
    } catch (error) {
      console.error("Error fetching product details:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProductDetails();
  }, [id]);

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-background">
          <Navbar />
          <main className="container mx-auto px-4 py-8">
            <p>Loading...</p>
          </main>
        </div>
      </ProtectedRoute>
    );
  }

  if (!product) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-background">
          <Navbar />
          <main className="container mx-auto px-4 py-8">
            <p>Product not found</p>
          </main>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Product Details */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <CardTitle className="text-3xl">{product.title}</CardTitle>
                      <div className="flex items-center gap-2">
                        <Badge>{product.category}</Badge>
                        {averageRating > 0 && (
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-primary text-primary" />
                            <span className="font-semibold">{averageRating}</span>
                            <span className="text-sm text-muted-foreground">
                              ({ratings.length} {ratings.length === 1 ? "rating" : "ratings"})
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-3xl font-bold text-primary">
                        ${product.price}
                      </div>
                      {currentUser && currentUser.id !== product.seller_id && (
                        <Button
                          onClick={handleStartChat}
                          disabled={startingChat}
                          size="sm"
                        >
                          {startingChat ? (
                            <>
                              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                              Starting...
                            </>
                          ) : (
                            <>
                              <MessageSquare className="mr-2 h-4 w-4" />
                              Chat with Seller
                            </>
                          )}
                        </Button>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {product.image_url && (
                    <img
                      src={product.image_url}
                      alt={product.title}
                      className="w-full h-64 object-cover rounded-lg"
                    />
                  )}
                  {product.video_url && (
                    <div className="space-y-2">
                      <video
                        src={product.video_url}
                        controls
                        className="w-full h-64 object-cover rounded-lg"
                      />
                      {product.video_caption && (
                        <p className="text-sm text-muted-foreground italic">
                          {product.video_caption}
                        </p>
                      )}
                    </div>
                  )}
                  {product.description && (
                    <div>
                      <h3 className="font-semibold mb-2">Description</h3>
                      <p className="text-muted-foreground">{product.description}</p>
                    </div>
                  )}
                  {product.location && (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>{product.location}</span>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Reviews Section */}
              <Card>
                <CardHeader>
                  <CardTitle>Customer Reviews</CardTitle>
                  <CardDescription>
                    {ratings.length === 0 
                      ? "No reviews yet. Be the first to review!" 
                      : `${ratings.length} ${ratings.length === 1 ? "review" : "reviews"}`
                    }
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {ratings.map((rating) => (
                    <div key={rating.user_id} className="border-b pb-4 last:border-0">
                      <div className="flex items-center gap-2 mb-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`h-4 w-4 ${
                              star <= rating.rating
                                ? "fill-primary text-primary"
                                : "text-muted-foreground"
                            }`}
                          />
                        ))}
                        <span className="text-sm text-muted-foreground">
                          {new Date(rating.created_at).toLocaleDateString()}
                        </span>
                      </div>
                      {rating.review && (
                        <p className="text-sm text-muted-foreground">{rating.review}</p>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Rating Card */}
            <div>
              <RatingCard
                productId={product.id}
                productTitle={product.title}
                existingRating={userRating ? {
                  rating: userRating.rating,
                  review: userRating.review
                } : undefined}
                onRatingSubmitted={fetchProductDetails}
              />
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
};

export default ProductDetails;