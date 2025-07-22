import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CustomCursor } from "@/components/CustomCursor";
import { UltraNavbar } from "@/components/UltraNavbar";
import { 
  Award, 
  Users, 
  Globe, 
  Heart, 
  Crown, 
  Star, 
  Sparkles,
  Clock,
  Shield,
  Gem
} from "lucide-react";

const About = () => {
  const stats = [
    { label: "Years of Excellence", value: "15+", icon: Clock },
    { label: "Happy Customers", value: "50K+", icon: Users },
    { label: "Luxury Items", value: "500+", icon: Gem },
    { label: "Global Reach", value: "25+", icon: Globe },
  ];

  const values = [
    {
      icon: Crown,
      title: "Luxury",
      description: "We curate only the finest pieces that represent the pinnacle of craftsmanship and design."
    },
    {
      icon: Heart,
      title: "Passion",
      description: "Our love for exceptional beauty drives us to discover and share the world's most exquisite items."
    },
    {
      icon: Shield,
      title: "Quality",
      description: "Every piece undergoes rigorous quality checks to ensure it meets our uncompromising standards."
    },
    {
      icon: Star,
      title: "Excellence",
      description: "We strive for perfection in every aspect of our service, from curation to customer experience."
    },
  ];

  const team = [
    {
      name: "Isabella Montgomery",
      role: "Founder & Creative Director",
      description: "With over 20 years in luxury fashion, Isabella brings unparalleled expertise in curating exceptional pieces.",
      image: "/api/placeholder/400/500"
    },
    {
      name: "Alexander Chen",
      role: "Head of Curation",
      description: "Alexander's keen eye for timeless design ensures every item in our collection meets the highest standards.",
      image: "/api/placeholder/400/500"
    },
    {
      name: "Victoria Laurent",
      role: "Customer Experience Director",
      description: "Victoria ensures that every customer interaction reflects our commitment to luxury service excellence.",
      image: "/api/placeholder/400/500"
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <CustomCursor />
      <UltraNavbar cartItemCount={3} />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-primary/5 via-background to-accent/5 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge variant="outline" className="mb-6 bg-primary/10 border-primary/30 text-primary">
              <Crown className="w-3 h-3 mr-1" />
              Our Story
            </Badge>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-gradient-primary mb-6">
              Crafting Luxury
              <br />
              Since 2009
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
              LUXE was born from a passion for exceptional beauty and timeless elegance. 
              We believe that true luxury lies not just in the finest materials, but in the 
              stories they tell and the emotions they evoke.
            </p>
            <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-primary" />
                <span>Award-Winning Curation</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-primary" />
                <span>Exceptional Quality</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-primary" />
                <span>Passionate Service</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-1/4 left-10 w-20 h-20 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/3 right-10 w-32 h-32 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="bg-card border border-border rounded-xl p-6 shadow-lg hover:shadow-luxury transition-all duration-300">
                  <stat.icon className="w-8 h-8 text-primary mx-auto mb-4" />
                  <div className="text-2xl md:text-3xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold text-gradient-primary mb-6">
                The LUXE Journey
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Founded in 2009 by Isabella Montgomery, LUXE began as a small boutique 
                  with a simple mission: to make exceptional luxury accessible to those 
                  who appreciate true craftsmanship and timeless design.
                </p>
                <p>
                  What started as a curated selection of handpicked jewelry has evolved 
                  into a comprehensive luxury destination, featuring everything from 
                  haute couture fashion to rare timepieces and bespoke accessories.
                </p>
                <p>
                  Today, LUXE serves discerning customers across 25 countries, maintaining 
                  the same commitment to quality and personal service that defined our 
                  humble beginnings.
                </p>
              </div>
              <Button className="mt-6 bg-primary hover:bg-primary/90 text-primary-foreground">
                Discover Our Heritage
              </Button>
            </motion.div>
            
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 overflow-hidden">
                <div className="w-full h-full flex items-center justify-center">
                  <Crown className="w-24 h-24 text-primary/50" />
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/10 rounded-full blur-2xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gradient-primary mb-4">
              Our Values
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do and shape every decision we make.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6 text-center hover:shadow-luxury transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <value.icon className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-display font-bold text-foreground mb-3">
                  {value.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gradient-primary mb-4">
              Meet Our Team
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The passionate individuals behind LUXE's commitment to excellence.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="bg-card border border-border rounded-xl overflow-hidden shadow-lg hover:shadow-luxury transition-all duration-300">
                  <div className="aspect-[3/4] bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                    <Users className="w-24 h-24 text-primary/50" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-display font-bold text-foreground mb-1">
                      {member.name}
                    </h3>
                    <p className="text-primary text-sm font-medium mb-3">
                      {member.role}
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {member.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-primary/10 via-accent/5 to-primary/10">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl md:text-4xl font-display font-bold text-gradient-primary mb-4">
              Join the LUXE Experience
            </h3>
            <p className="text-lg text-muted-foreground mb-8">
              Discover what makes LUXE special. Explore our collections and experience 
              luxury redefined.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Explore Collections
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-primary text-primary hover:bg-primary/10 px-8"
              >
                Contact Our Team
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
