import { motion } from "framer-motion";
import { Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-accent/5 flex items-center justify-center py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <motion.div
            initial={{ scale: 0.8, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="mb-8"
          >
            <h1 className="font-accent text-8xl sm:text-9xl font-bold text-primary mb-4">
              404
            </h1>
          </motion.div>

          <h2 className="font-accent text-4xl sm:text-5xl font-bold mb-4">
            Oops, that thread unraveled!
          </h2>

          <p className="text-xl text-muted-foreground mb-8">
            Looks like this page got tangled up. Let's get you back on track.
          </p>

          <div className="relative mb-12">
            <svg
              className="w-full h-32 opacity-20"
              viewBox="0 0 400 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0 50 Q100 10, 200 50 T400 50"
                stroke="currentColor"
                strokeWidth="4"
                strokeDasharray="10,5"
                className="text-primary"
              />
            </svg>
          </div>

          <Link href="/">
            <Button size="lg" data-testid="button-back-home-404">
              <Home className="mr-2 h-5 w-5" />
              Back to Home
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
