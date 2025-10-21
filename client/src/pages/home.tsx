import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ShoppingBag, Heart, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import bunnyImage from "@assets/generated_images/Pink_crochet_bunny_toy_e5be86a0.png";
import blanketImage from "@assets/generated_images/Rose_pink_crochet_blanket_d556b779.png";
import topImage from "@assets/generated_images/Blush_pink_crochet_top_632bc561.png";
import bearImage from "@assets/generated_images/Cream_crochet_teddy_bear_5028a24a.png";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const [isVisible, setIsVisible] = useState(false);

  const heroGradient = useTransform(
    scrollYProgress,
    [0, 0.3],
    ["340deg", "330deg"]
  );

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <motion.section
        className="relative min-h-[500px] sm:min-h-[600px] lg:min-h-[650px] flex items-center justify-center overflow-hidden py-16 sm:py-20"
        style={{
          background: `linear-gradient(${heroGradient}, hsl(340 70% 95%) 0%, hsl(345 60% 88%) 50%, hsl(330 75% 92%) 100%)`,
        }}
      >
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern
                id="crochet-pattern"
                x="0"
                y="0"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="20" cy="20" r="2" fill="currentColor" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#crochet-pattern)" />
          </svg>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 30 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-center lg:text-left"
            >
              <motion.h1
                className="font-accent text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-4"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: isVisible ? 1 : 0, scale: isVisible ? 1 : 0.9 }}
                transition={{ duration: 1, delay: 0.4 }}
              >
                Handcrafted with Heart
              </motion.h1>
              <motion.p
                className="text-base sm:text-lg lg:text-xl text-muted-foreground mb-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: isVisible ? 1 : 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                Every loop tells a story. Discover cozy, artisan-made crochet
                pieces that bring warmth to your world.
              </motion.p>
              <motion.div
                className="flex flex-wrap gap-4 justify-center lg:justify-start"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                <Link href="/shop">
                  <Button
                    size="lg"
                    className="text-base sm:text-lg px-8 py-6"
                    data-testid="button-explore-collection"
                  >
                    <ShoppingBag className="mr-2 h-5 w-5" />
                    Explore Collection
                  </Button>
                </Link>
                <Link href="/about">
                  <Button
                    variant="outline"
                    size="lg"
                    className="text-base sm:text-lg px-8 py-6 bg-background/50 backdrop-blur-sm"
                    data-testid="button-our-story"
                  >
                    <Heart className="mr-2 h-5 w-5" />
                    Our Story
                  </Button>
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: isVisible ? 1 : 0, scale: isVisible ? 1 : 0.8 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl max-w-md mx-auto lg:max-w-full">
                <img
                  src={bunnyImage}
                  alt="Featured crochet bunny"
                  className="w-full h-auto object-cover max-h-[350px] sm:max-h-[400px]"
                  data-testid="img-hero-product"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
              </div>
              <motion.div
                className="absolute -bottom-4 -right-4 bg-card border border-card-border rounded-2xl p-6 shadow-lg"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: isVisible ? 1 : 0, x: isVisible ? 0 : 20 }}
                transition={{ duration: 0.8, delay: 1.2 }}
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="h-6 w-6 text-primary" />
                  <span className="font-accent text-2xl font-semibold">
                    Handmade with Love
                  </span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-primary rounded-full flex items-start justify-center p-2">
            <motion.div
              className="w-1.5 h-1.5 bg-primary rounded-full"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </motion.section>

      {/* Scroll Story Sections */}
      <ScrollStorySection
        title="Playful Companions"
        subtitle="Toys"
        description="Handcrafted plush friends that bring joy to every cuddle"
        image={bearImage}
        link="/shop?category=Toys"
      />

      <ScrollStorySection
        title="Cozy Comfort"
        subtitle="Home Decor"
        description="Transform your space with artisan-made textures and warmth"
        image={blanketImage}
        link="/shop?category=Home Decor"
        reverse
      />

      <ScrollStorySection
        title="Wearable Art"
        subtitle="Wearables"
        description="Express yourself with unique, handmade fashion pieces"
        image={topImage}
        link="/shop?category=Wearables"
      />

      {/* Portfolio Gallery Section - Horizontal Scroll */}
      <section className="py-12 sm:py-16 bg-accent/5 overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <motion.div
            className="text-center mb-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-accent text-3xl sm:text-4xl lg:text-5xl font-bold mb-3">
              Featured Works
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              Every creation is a labor of love. Scroll to explore our favorite handmade pieces.
            </p>
          </motion.div>

          {/* Horizontal Scrolling Container */}
          <div className="relative -mx-4 sm:-mx-6 lg:-mx-8">
            <div className="overflow-x-auto scrollbar-hide px-4 sm:px-6 lg:px-8">
              <motion.div
                className="flex gap-4 sm:gap-6 pb-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                {[
                  { img: bunnyImage, title: "Pink Bunny Plush", category: "Toys" },
                  { img: bearImage, title: "Cream Teddy Bear", category: "Toys" },
                  { img: blanketImage, title: "Rose Blanket", category: "Home" },
                  { img: topImage, title: "Blush Crochet Top", category: "Fashion" },
                  { img: bunnyImage, title: "Spring Collection", category: "Toys" },
                  { img: bearImage, title: "Cozy Bears", category: "Toys" },
                  { img: blanketImage, title: "Warm Throws", category: "Home" },
                  { img: topImage, title: "Summer Tops", category: "Fashion" },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    className="group relative flex-shrink-0 w-[280px] sm:w-[320px] lg:w-[360px]"
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    data-testid={`gallery-item-${index}`}
                  >
                    <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-xl hover-elevate transition-all duration-500">
                      <motion.img
                        src={item.img}
                        alt={item.title}
                        className="w-full h-full object-cover"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.4 }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        <span className="inline-block text-xs font-semibold text-white/80 uppercase tracking-wider mb-2">
                          {item.category}
                        </span>
                        <h3 className="font-accent text-xl sm:text-2xl font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          {item.title}
                        </h3>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
            
            {/* Gradient Fade Edges */}
            <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-accent/5 to-transparent pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-accent/5 to-transparent pointer-events-none" />
          </div>

          <motion.div
            className="mt-10 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link href="/shop">
              <Button variant="outline" size="lg" data-testid="button-view-all-works">
                View All Products
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 bg-gradient-to-b from-background to-accent/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
          <motion.h2
            className="font-accent text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Start Your Collection
          </motion.h2>
          <motion.p
            className="text-base sm:text-lg text-muted-foreground mb-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Discover handcrafted pieces that tell your story
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link href="/shop">
              <Button size="lg" className="text-lg px-10 py-6" data-testid="button-shop-now">
                <ShoppingBag className="mr-2 h-5 w-5" />
                Shop Now
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

function ScrollStorySection({
  title,
  subtitle,
  description,
  image,
  link,
  reverse = false,
}: {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  link: string;
  reverse?: boolean;
}) {
  return (
    <section className="py-10 sm:py-16 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div
          className={`grid lg:grid-cols-2 gap-12 items-center ${
            reverse ? "lg:grid-flow-dense" : ""
          }`}
        >
          <motion.div
            className={reverse ? "lg:col-start-2" : ""}
            initial={{ opacity: 0, x: reverse ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-4">
              {subtitle}
            </span>
            <h2 className="font-accent text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              {title}
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground mb-6">
              {description}
            </p>
            <Link href={link}>
              <Button
                variant="outline"
                size="lg"
                className="text-base"
                data-testid={`button-view-${subtitle.toLowerCase()}`}
              >
                View Collection
              </Button>
            </Link>
          </motion.div>

          <motion.div
            className={reverse ? "lg:col-start-1 lg:row-start-1" : ""}
            initial={{ opacity: 0, x: reverse ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-xl hover-elevate transition-all duration-300 max-w-md mx-auto lg:max-w-full">
              <img
                src={image}
                alt={title}
                className="w-full h-auto object-cover max-h-[300px] sm:max-h-[350px]"
                data-testid={`img-${subtitle.toLowerCase()}`}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
