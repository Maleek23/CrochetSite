import { motion } from "framer-motion";
import { Heart, Sparkles, Users } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-accent/5">
      {/* Hero Section */}
      <section className="py-12 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <motion.div
            className="text-center mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-accent text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
              Our Story
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
              Where craft meets care, and every loop tells a story
            </p>
          </motion.div>

          {/* Split Screen Design */}
          <div className="grid lg:grid-cols-2 gap-8 items-center mb-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Card className="overflow-hidden aspect-video">
                <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <div className="text-center p-8">
                    <Sparkles className="h-16 w-16 text-primary mx-auto mb-4" />
                    <p className="font-accent text-2xl text-muted-foreground">
                      Crafting with love since day one
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-4"
            >
              <h2 className="font-accent text-2xl sm:text-3xl font-bold">
                Every Loop Tells a Story
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed">
                Born from a passion for handmade artistry, our journey began with a
                simple hook and a ball of yarn. What started as a creative outlet
                has blossomed into a celebration of craft, care, and color.
              </p>
              <p className="text-base text-muted-foreground leading-relaxed">
                Each piece we create is more than just a product—it's a labor of
                love, woven with intention and attention to detail. We believe in
                the beauty of slow fashion, the warmth of handmade goods, and the
                joy of bringing cozy comfort into your world.
              </p>
            </motion.div>
          </div>

          {/* Values */}
          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {[
              {
                icon: Heart,
                title: "Craft",
                description: "Every stitch is made with care and precision",
              },
              {
                icon: Sparkles,
                title: "Care",
                description: "We pour our hearts into each creation",
              },
              {
                icon: Users,
                title: "Color",
                description: "Vibrant hues that bring joy to life",
              },
              {
                icon: Sparkles,
                title: "Joy",
                description: "Creating pieces that spark happiness",
              },
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-6 text-center h-full hover-elevate transition-all duration-300">
                  <value.icon className="h-10 w-10 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold text-xl mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {value.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-12 bg-accent/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-accent text-3xl sm:text-4xl font-bold mb-3">
              The Making Process
            </h2>
            <p className="text-base text-muted-foreground">
              From our hooks to your home
            </p>
          </motion.div>

          <div className="space-y-6">
            {[
              {
                step: "01",
                title: "Design",
                description:
                  "We sketch and plan each piece with care, considering texture, color, and form",
              },
              {
                step: "02",
                title: "Craft",
                description:
                  "Using premium yarns, we hand-crochet every loop with attention to detail",
              },
              {
                step: "03",
                title: "Finish",
                description:
                  "Each piece is carefully inspected and finished to perfection",
              },
              {
                step: "04",
                title: "Share",
                description:
                  "Thoughtfully packaged and sent with love to bring joy to your space",
              },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                className="flex gap-6"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <span className="font-accent text-4xl font-bold text-primary">
                  {item.step}
                </span>
                <div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
