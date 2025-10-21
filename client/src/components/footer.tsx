import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Heart, Instagram, Twitter, Facebook } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export function Footer() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const newsletterMutation = useMutation({
    mutationFn: async (email: string) => {
      return apiRequest("POST", "/api/newsletter", { email });
    },
    onSuccess: () => {
      toast({
        title: "Welcome to the Stitch Circle!",
        description: "You've successfully subscribed to our newsletter.",
      });
      setEmail("");
    },
    onError: () => {
      toast({
        title: "Subscription failed",
        description: "This email may already be subscribed.",
        variant: "destructive",
      });
    },
  });

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      newsletterMutation.mutate(email);
    }
  };

  return (
    <footer className="bg-accent/10 border-t mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-12 sm:py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-accent text-2xl font-bold text-primary mb-4">
              StitchCircle
            </h3>
            <p className="text-muted-foreground mb-4">
              Handcrafted with heart, stitched with love. Every loop tells a story.
            </p>
            <div className="flex gap-3">
              <Button
                variant="outline"
                size="icon"
                className="rounded-full"
                data-testid="link-instagram"
              >
                <Instagram className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="rounded-full"
                data-testid="link-twitter"
              >
                <Twitter className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="rounded-full"
                data-testid="link-facebook"
              >
                <Facebook className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Shop</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/shop?category=Toys">
                  <Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-foreground">
                    Toys
                  </Button>
                </Link>
              </li>
              <li>
                <Link href="/shop?category=Home Decor">
                  <Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-foreground">
                    Home Decor
                  </Button>
                </Link>
              </li>
              <li>
                <Link href="/shop?category=Wearables">
                  <Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-foreground">
                    Wearables
                  </Button>
                </Link>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="font-semibold text-lg mb-4">About</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about">
                  <Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-foreground">
                    Our Story
                  </Button>
                </Link>
              </li>
              <li>
                <Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-foreground">
                  Crafting Process
                </Button>
              </li>
              <li>
                <Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-foreground">
                  Contact Us
                </Button>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Join the Stitch Circle</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Get updates on new collections and special offers
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <Input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                data-testid="input-newsletter-email"
              />
              <Button
                type="submit"
                className="w-full"
                disabled={newsletterMutation.isPending}
                data-testid="button-newsletter-subscribe"
              >
                {newsletterMutation.isPending ? "Subscribing..." : "Subscribe"}
              </Button>
            </form>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t text-center">
          <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
            Made with <Heart className="h-4 w-4 text-primary fill-primary" /> by
            artisans who care
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            © 2024 StitchCircle. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
