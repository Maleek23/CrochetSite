import { motion } from "framer-motion";
import { CheckCircle, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useEffect } from "react";
import { apiRequest, queryClient } from "@/lib/queryClient";

export default function OrderSuccess() {
  useEffect(() => {
    const clearCartAndSession = async () => {
      const sessionId = localStorage.getItem("sessionId");
      if (!sessionId) return;
      
      try {
        // Clear backend cart first
        await apiRequest("DELETE", `/api/cart?sessionId=${sessionId}`, {});
        
        // Then invalidate frontend cache
        await queryClient.invalidateQueries({ queryKey: ["/api/cart", sessionId] });
        
        // Only after everything is cleared, remove the session ID
        localStorage.removeItem("sessionId");
      } catch (error) {
        console.error("Failed to clear cart:", error);
        // Even if clearing fails, remove session to prevent retry loops
        localStorage.removeItem("sessionId");
      }
    };
    
    clearCartAndSession();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-accent/5 flex items-center justify-center py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="mb-8"
          >
            <CheckCircle className="h-24 w-24 text-primary mx-auto" />
          </motion.div>

          <h1 className="font-accent text-5xl sm:text-6xl font-bold mb-4">
            Thank You!
          </h1>

          <p className="text-xl text-muted-foreground mb-8">
            Your order has been placed successfully. We're excited to craft your
            handmade treasures with love!
          </p>

          <div className="bg-card border border-card-border rounded-lg p-6 mb-8">
            <p className="text-muted-foreground mb-2">
              You'll receive a confirmation email shortly with your order details.
            </p>
            <p className="text-sm text-muted-foreground">
              Each piece is made to order with care - typically ships within 3-5
              business days.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/shop">
              <Button size="lg" data-testid="button-continue-shopping-success">
                <ShoppingBag className="mr-2 h-5 w-5" />
                Continue Shopping
              </Button>
            </Link>
            <Link href="/">
              <Button variant="outline" size="lg" data-testid="button-back-home">
                Back to Home
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
