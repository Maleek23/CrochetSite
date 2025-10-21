import { useParams, Link } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Product } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ShoppingBag, ArrowLeft, Heart, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const [quantity, setQuantity] = useState(1);
  const [isLiked, setIsLiked] = useState(false);
  const { toast } = useToast();

  const { data: product, isLoading } = useQuery<Product>({
    queryKey: ["/api/products", id],
  });

  const addToCartMutation = useMutation({
    mutationFn: async () => {
      let sessionId = localStorage.getItem("sessionId");
      if (!sessionId) {
        sessionId = crypto.randomUUID();
        localStorage.setItem("sessionId", sessionId);
      }
      
      return apiRequest("POST", "/api/cart", {
        productId: id,
        quantity,
        sessionId,
      });
    },
    onSuccess: () => {
      const sessionId = localStorage.getItem("sessionId") || "";
      queryClient.invalidateQueries({ queryKey: ["/api/cart", sessionId] });
      toast({
        title: "Added to cart!",
        description: `${quantity} × ${product?.name} added to your yarn ball.`,
      });
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!isLoading && !product) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-accent/5 flex items-center justify-center py-20">
        <div className="text-center">
          <h2 className="font-accent text-3xl sm:text-4xl font-bold mb-4">Product Not Found</h2>
          <p className="text-lg text-muted-foreground mb-8">
            This product doesn't exist or may have been removed
          </p>
          <Link href="/shop">
            <Button data-testid="button-back-to-shop-error">Back to Shop</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-accent/5 py-12 sm:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link href="/shop">
            <Button variant="ghost" data-testid="button-back-to-shop">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Shop
            </Button>
          </Link>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="overflow-hidden p-8">
              <div className="relative aspect-square rounded-lg overflow-hidden">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  data-testid="img-product-detail"
                />
              </div>
            </Card>
          </motion.div>

          {/* Product Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col"
          >
            <div className="mb-4">
              <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider">
                {product.category}
              </span>
            </div>

            <h1
              className="font-accent text-4xl sm:text-5xl lg:text-6xl font-bold mb-4"
              data-testid="text-product-name"
            >
              {product.name}
            </h1>

            <p
              className="text-lg text-muted-foreground mb-8"
              data-testid="text-product-description"
            >
              {product.description}
            </p>

            <div className="mb-8">
              <div className="flex items-baseline gap-4">
                <span
                  className="font-accent text-5xl font-bold text-primary"
                  data-testid="text-product-price"
                >
                  ${product.price}
                </span>
              </div>
            </div>

            {/* Features */}
            <Card className="p-6 mb-8">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1">Handcrafted Quality</h3>
                    <p className="text-sm text-muted-foreground">
                      Each piece is carefully made by hand with attention to every detail
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Heart className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1">Made with Love</h3>
                    <p className="text-sm text-muted-foreground">
                      Crafted with care and passion in every stitch
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Quantity Selector */}
            <div className="mb-8">
              <label className="block text-sm font-semibold mb-3">Quantity</label>
              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  data-testid="button-decrease-quantity"
                >
                  -
                </Button>
                <span
                  className="text-xl font-semibold min-w-[3rem] text-center"
                  data-testid="text-quantity"
                >
                  {quantity}
                </span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(quantity + 1)}
                  data-testid="button-increase-quantity"
                >
                  +
                </Button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-4 mt-auto">
              <Button
                size="lg"
                className="flex-1 text-lg px-8 py-6"
                onClick={() => addToCartMutation.mutate()}
                disabled={addToCartMutation.isPending}
                data-testid="button-add-to-cart"
              >
                <ShoppingBag className="mr-2 h-5 w-5" />
                {addToCartMutation.isPending ? "Adding..." : "Add to Cart"}
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="px-6"
                onClick={() => setIsLiked(!isLiked)}
                data-testid="button-like"
              >
                <Heart
                  className={`h-5 w-5 ${
                    isLiked ? "fill-primary text-primary" : ""
                  }`}
                />
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
