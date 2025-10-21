import { motion } from "framer-motion";
import { Product } from "@shared/schema";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Heart } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";

export function ProductCard({ product }: { product: Product }) {
  const [isLiked, setIsLiked] = useState(false);
  const { toast } = useToast();

  const addToCartMutation = useMutation({
    mutationFn: async () => {
      let sessionId = localStorage.getItem("sessionId");
      if (!sessionId) {
        sessionId = crypto.randomUUID();
        localStorage.setItem("sessionId", sessionId);
      }
      
      return apiRequest("POST", "/api/cart", {
        productId: product.id,
        quantity: 1,
        sessionId,
      });
    },
    onSuccess: () => {
      const sessionId = localStorage.getItem("sessionId") || "";
      queryClient.invalidateQueries({ queryKey: ["/api/cart", sessionId] });
      toast({
        title: "Added to cart!",
        description: `${product.name} has been added to your yarn ball.`,
      });
    },
  });

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCartMutation.mutate();
  };

  return (
    <Link href={`/product/${product.id}`}>
      <Card className="group overflow-hidden hover-elevate active-elevate-2 transition-all duration-300 cursor-pointer h-full">
        <div className="relative overflow-hidden aspect-square">
          <motion.img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            data-testid={`img-product-${product.id}`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Floating Like Button */}
          <motion.button
            className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm p-2 rounded-full shadow-md hover-elevate"
            onClick={(e) => {
              e.preventDefault();
              setIsLiked(!isLiked);
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            data-testid={`button-like-${product.id}`}
          >
            <Heart
              className={`h-5 w-5 transition-colors ${
                isLiked ? "fill-primary text-primary" : "text-muted-foreground"
              }`}
            />
          </motion.button>

          {/* Quick Add Button */}
          <motion.div
            className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            onClick={handleAddToCart}
          >
            <Button
              size="sm"
              className="w-full"
              disabled={addToCartMutation.isPending}
              data-testid={`button-quick-add-${product.id}`}
            >
              {addToCartMutation.isPending ? (
                "Adding..."
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4 mr-2" />
                  Quick Add
                </>
              )}
            </Button>
          </motion.div>
        </div>

        <CardContent className="p-6">
          <div className="mb-2">
            <span className="text-xs font-semibold text-primary uppercase tracking-wider">
              {product.category}
            </span>
          </div>
          <h3
            className="font-semibold text-xl mb-2 line-clamp-1"
            data-testid={`text-product-name-${product.id}`}
          >
            {product.name}
          </h3>
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
            {product.description}
          </p>
          <div className="flex items-center justify-between">
            <span
              className="font-accent text-2xl font-bold text-primary"
              data-testid={`text-product-price-${product.id}`}
            >
              ${product.price}
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
