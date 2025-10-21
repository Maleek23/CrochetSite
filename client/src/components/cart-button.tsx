import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { CartItem } from "@shared/schema";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";
import { useEffect, useState } from "react";

function getOrCreateSessionId(): string {
  let sessionId = localStorage.getItem("sessionId");
  if (!sessionId) {
    sessionId = crypto.randomUUID();
    localStorage.setItem("sessionId", sessionId);
  }
  return sessionId;
}

export function CartButton() {
  const [, setLocation] = useLocation();
  const [sessionId, setSessionId] = useState<string>("");

  useEffect(() => {
    setSessionId(getOrCreateSessionId());
  }, []);

  const { data: cartItems } = useQuery<CartItem[]>({
    queryKey: ["/api/cart", sessionId],
    enabled: !!sessionId,
  });

  const itemCount = cartItems?.reduce((sum, item) => sum + item.quantity, 0) || 0;

  return (
    <motion.div
      className="fixed bottom-6 right-6 z-50"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
    >
      <Button
        size="lg"
        className="relative h-14 w-14 rounded-full shadow-lg hover:shadow-xl transition-shadow"
        onClick={() => setLocation("/cart")}
        data-testid="button-cart"
      >
        <ShoppingBag className="h-6 w-6" />
        <AnimatePresence>
          {itemCount > 0 && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="absolute -top-1 -right-1 bg-destructive text-destructive-foreground rounded-full h-6 w-6 flex items-center justify-center text-xs font-bold"
              data-testid="text-cart-count"
            >
              {itemCount}
            </motion.div>
          )}
        </AnimatePresence>
      </Button>
    </motion.div>
  );
}
