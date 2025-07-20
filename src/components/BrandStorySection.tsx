import { useRef, useEffect, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useInView,
} from "framer-motion";
import { Badge } from "@/components/ui/badge";
import {
  Leaf,
  Heart,
  Award,
  Users,
  Globe,
  Sparkles,
  ArrowRight,
  Play,
  Calendar,
  MapPin,
} from "lucide-react";

// Brand story data
const brandValues = [
  {
    icon: <Heart className="w-8 h-8" />,
    title: "Passion",
    description:
      "Every piece is crafted with love and dedication to perfection",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&h=600&fit=crop&auto=format",
  },
  {
    icon: <Leaf className="w-8 h-8" />,
    title: "Sustainability",
    description:
      "Committed to ethical sourcing and environmental responsibility",
    image:
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&h=600&fit=crop&auto=format",
  },
  {
    icon: <Award className="w-8 h-8" />,
    title: "Excellence",
    description: "Uncompromising quality in every detail and finish",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop&auto=format",
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "Community",
    description:
      "Building lasting relationships with our customers and artisans",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&h=600&fit=crop&auto=format",
  },
];

const timeline = [
  {
    year: "2010",
    title: "Foundation",
    description:
      "Started as a small workshop with a vision for authentic luxury",
    location: "Milan, Italy",
    milestone: "First Collection",
  },
  {
    year: "2015",
    title: "Global Expansion",
    description: "Opened our first international boutiques and flagship stores",
    location: "New York, Tokyo",
    milestone: "50+ Stores",
  },
  {
    year: "2018",
    title: "Sustainability Initiative",
    description:
      "Launched our eco-friendly production and carbon-neutral operations",
    location: "Worldwide",
    milestone: "100% Sustainable",
  },
  {
    year: "2024",
    title: "Digital Innovation",
    description:
      "Pioneering the future of luxury retail with immersive experiences",
    location: "Digital World",
    milestone: "Tech Forward",
  },
];

const craftingProcess = [
  {
    step: 1,
    title: "Design",
    description:
      "Conceptualizing each piece with meticulous attention to detail",
    duration: "2-3 weeks",
  },
  {
    step: 2,
    title: "Material Selection",
    description: "Sourcing the finest materials from trusted global suppliers",
    duration: "1 week",
  },
  {
    step: 3,
    title: "Handcrafting",
    description:
      "Master artisans bring each design to life with traditional techniques",
    duration: "4-6 weeks",
  },
  {
    step: 4,
    title: "Quality Control",
    description: "Rigorous testing and inspection to ensure perfection",
    duration: "1 week",
  },
  {
    step: 5,
    title: "Delivery",
    description: "Carefully packaged and delivered to your doorstep",
    duration: "2-5 days",
  },
];

const BrandValueCard = ({
  value,
  index,
  isMobile = false,
}: {
  value: any;
  index: number;
  isMobile?: boolean;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  if (isMobile) {
    return (
      <motion.div
        ref={ref}
        className="relative h-64 flex items-center justify-center overflow-hidden rounded-xl"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.8, delay: index * 0.1 }}
      >
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={value.image}
            alt={value.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/70" />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center text-white px-4">
          <div className="mb-3 flex justify-center text-primary">
            <div className="w-6 h-6">{value.icon}</div>
          </div>

          <h3 className="text-xl font-display font-bold mb-2">{value.title}</h3>

          <p className="text-sm leading-relaxed">{value.description}</p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className="relative h-screen flex items-center justify-center overflow-hidden"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 1, delay: index * 0.2 }}
    >
      {/* Background Image with Parallax */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.2 }}
        animate={isInView ? { scale: 1 } : { scale: 1.2 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <img
          src={value.image}
          alt={value.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-2xl px-8">
        <motion.div
          className="mb-6 flex justify-center text-primary"
          initial={{ y: 50, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {value.icon}
        </motion.div>

        <motion.h2
          className="text-5xl md:text-6xl font-display font-bold mb-6"
          initial={{ y: 50, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {value.title}
        </motion.h2>

        <motion.p
          className="text-xl md:text-2xl leading-relaxed"
          initial={{ y: 50, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          {value.description}
        </motion.p>
      </div>
    </motion.div>
  );
};

const TimelineItem = ({
  item,
  index,
  isActive,
}: {
  item: any;
  index: number;
  isActive: boolean;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      className={`relative transition-all duration-1000 ${
        isActive ? "scale-105" : "scale-100"
      }`}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
    >
      {/* Mobile Layout */}
      <div className="md:hidden flex gap-4 py-6">
        {/* Timeline connector */}
        <div className="flex flex-col items-center">
          <motion.div
            className="w-4 h-4 bg-primary rounded-full flex-shrink-0"
            animate={isActive ? { scale: [1, 1.5, 1] } : { scale: 1 }}
            transition={{ duration: 2, repeat: isActive ? Infinity : 0 }}
          />
          {index < timeline.length - 1 && (
            <div className="w-px h-full bg-primary/30 mt-2" />
          )}
        </div>

        {/* Content */}
        <div className="flex-1">
          <motion.div
            className="bg-card border rounded-lg p-4 shadow-lg"
            whileHover={{ y: -2 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <Badge variant="secondary" className="text-sm px-2 py-1">
                {item.year}
              </Badge>
              <Badge variant="outline" className="text-xs">
                {item.milestone}
              </Badge>
            </div>

            <h3 className="text-lg font-bold mb-2">{item.title}</h3>
            <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
              {item.description}
            </p>

            <div className="flex items-center gap-2 text-xs text-primary">
              <MapPin className="w-3 h-3" />
              <span>{item.location}</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Desktop Layout - Left/Right Alternating */}
      <div className="hidden md:flex items-center gap-8 py-12">
        {/* Timeline connector */}
        <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-primary/30">
          <motion.div
            className="w-4 h-4 bg-primary rounded-full absolute top-8 left-1/2 transform -translate-x-1/2"
            animate={isActive ? { scale: [1, 1.5, 1] } : { scale: 1 }}
            transition={{ duration: 2, repeat: isActive ? Infinity : 0 }}
          />
        </div>

        {/* Content - Alternating Left/Right */}
        <div
          className={`w-1/2 ${index % 2 === 0 ? "pr-12 text-right" : "pl-12 ml-auto"}`}
        >
          <motion.div
            className="bg-card border rounded-lg p-6 shadow-lg"
            whileHover={{ y: -5, boxShadow: "0 20px 50px rgba(0,0,0,0.2)" }}
            transition={{ duration: 0.3 }}
            initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
            animate={
              isInView
                ? { opacity: 1, x: 0 }
                : { opacity: 0, x: index % 2 === 0 ? -100 : 100 }
            }
            transition={{ duration: 0.8, delay: index * 0.2 }}
          >
            <div
              className={`flex items-center gap-3 mb-3 ${index % 2 === 0 ? "justify-end" : "justify-start"}`}
            >
              <Badge variant="secondary" className="text-lg px-3 py-1">
                {item.year}
              </Badge>
              <Badge variant="outline">{item.milestone}</Badge>
            </div>

            <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
            <p className="text-muted-foreground mb-3">{item.description}</p>

            <div
              className={`flex items-center gap-2 text-sm text-primary ${index % 2 === 0 ? "justify-end" : "justify-start"}`}
            >
              <MapPin className="w-4 h-4" />
              <span>{item.location}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

const ProcessStep = ({
  step,
  index,
  progress,
}: {
  step: any;
  index: number;
  progress: number;
}) => {
  const isActive = progress > index;
  const isCompleted = progress > index + 1;

  return (
    <motion.div
      className="relative flex flex-col items-center text-center group"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      {/* Step circle */}
      <motion.div
        className={`relative w-12 h-12 md:w-16 md:h-16 rounded-full border-2 flex items-center justify-center mb-3 md:mb-4 transition-all duration-500 ${
          isCompleted
            ? "bg-primary border-primary text-primary-foreground"
            : isActive
              ? "border-primary text-primary bg-primary/10"
              : "border-muted text-muted-foreground"
        }`}
        animate={isActive ? { scale: [1, 1.1, 1] } : { scale: 1 }}
        transition={{
          duration: 1,
          repeat: isActive && !isCompleted ? Infinity : 0,
        }}
      >
        <span className="font-bold text-sm md:text-lg">{step.step}</span>

        {/* Animated border */}
        {isActive && !isCompleted && (
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-primary"
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          />
        )}
      </motion.div>

      {/* Content */}
      <div className="max-w-xs px-2">
        <h4 className="font-semibold text-base md:text-lg mb-2">
          {step.title}
        </h4>
        <p className="text-xs md:text-sm text-muted-foreground mb-2 md:mb-3 leading-relaxed">
          {step.description}
        </p>
        <Badge variant="outline" className="text-xs">
          {step.duration}
        </Badge>
      </div>

      {/* Connector line - only show on desktop */}
      {index < craftingProcess.length - 1 && (
        <div className="absolute top-6 md:top-8 left-full w-full h-px bg-gradient-to-r from-primary/50 to-transparent transform translate-x-4 md:translate-x-8 hidden lg:block" />
      )}
    </motion.div>
  );
};

export const BrandStorySection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const [activeTimelineItem, setActiveTimelineItem] = useState(0);
  const [processProgress, setProcessProgress] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // 3D rotation effect for logo/product
  const rotateY = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.2, 0.8]);

  // Timeline scroll progress
  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ["start center", "end center"],
  });

  useEffect(() => {
    const unsubscribe = timelineProgress.onChange((latest) => {
      const newActiveItem = Math.floor(latest * timeline.length);
      setActiveTimelineItem(Math.min(newActiveItem, timeline.length - 1));
    });

    return () => unsubscribe();
  }, [timelineProgress]);

  // Process animation progress
  useEffect(() => {
    const unsubscribe = scrollYProgress.onChange((latest) => {
      if (latest > 0.8) {
        const progress = ((latest - 0.8) / 0.2) * craftingProcess.length;
        setProcessProgress(progress);
      }
    });

    return () => unsubscribe();
  }, [scrollYProgress]);

  return (
    <section ref={containerRef} className="relative">
      {/* Hero Introduction */}
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-muted/20 to-background relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.1),transparent_50%)]" />

        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <Badge variant="secondary" className="mb-4 text-lg px-6 py-2">
              Our Story
            </Badge>

            <h1 className="text-6xl md:text-8xl font-display font-bold mb-6 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Crafting Dreams
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              For over a decade, we've been dedicated to creating extraordinary
              pieces that tell stories, connect hearts, and inspire dreams. This
              is our journey.
            </p>
          </motion.div>

          {/* Animated 3D Logo/Product */}
          <motion.div
            className="relative w-32 h-32 mx-auto mb-12"
            style={{ rotateY, scale }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-full opacity-20 blur-xl" />
            <div className="relative w-full h-full bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
              <Sparkles className="w-16 h-16 text-white" />
            </div>
          </motion.div>

          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <motion.button
              className="flex items-center gap-3 bg-primary text-primary-foreground px-8 py-4 rounded-full font-semibold hover:bg-primary/90 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Play className="w-5 h-5" />
              Watch Our Story
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Brand Values - Mobile: Compact Grid, Desktop: Full Screen Panels */}
      <div className="relative">
        {/* Mobile Layout - Compact Cards */}
        <div className="md:hidden bg-muted/30 py-12">
          <div className="container mx-auto px-4">
            <motion.div
              className="text-center mb-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-display font-bold mb-4">
                Our Values
              </h2>
              <p className="text-muted-foreground">What drives us every day</p>
            </motion.div>

            <div className="grid grid-cols-1 gap-6">
              {brandValues.map((value, index) => (
                <BrandValueCard
                  key={`mobile-${index}`}
                  value={value}
                  index={index}
                  isMobile={true}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Desktop Layout - Full Screen Panels */}
        <div className="hidden md:block">
          {brandValues.map((value, index) => (
            <BrandValueCard
              key={`desktop-${index}`}
              value={value}
              index={index}
              isMobile={false}
            />
          ))}
        </div>
      </div>

      {/* Our Journey Timeline */}
      <div ref={timelineRef} className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12 md:mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4 md:mb-6">
              Our Journey
            </h2>
            <p className="text-base md:text-xl text-muted-foreground max-w-2xl mx-auto px-4">
              From humble beginnings to global recognition, every milestone has
              shaped who we are today.
            </p>
          </motion.div>

          <div className="relative max-w-6xl mx-auto px-4 md:px-0">
            {timeline.map((item, index) => (
              <TimelineItem
                key={index}
                item={item}
                index={index}
                isActive={activeTimelineItem === index}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Crafting Process */}
      <div className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-display font-bold mb-6">
              The Art of Creation
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Each piece undergoes a meticulous journey from concept to
              completion, ensuring every detail meets our exacting standards.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-4 max-w-6xl mx-auto px-4 md:px-0">
            {craftingProcess.map((step, index) => (
              <ProcessStep
                key={index}
                step={step}
                index={index}
                progress={processProgress}
              />
            ))}
          </div>

          {/* Process Flow Animation */}
          <motion.div
            className="mt-16 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <div className="inline-flex items-center gap-4 bg-card border rounded-full px-8 py-4">
              <Globe className="w-6 h-6 text-primary" />
              <span className="text-lg font-semibold">
                Delivered to 50+ Countries Worldwide
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Commitment Statement */}
      <div className="py-20 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">
              Our Promise to You
            </h2>

            <p className="text-xl text-muted-foreground leading-relaxed mb-12">
              "We believe that luxury isn't just about material possessions—it's
              about the emotions they evoke, the memories they create, and the
              stories they tell. Every piece we craft carries with it our
              passion for excellence and our commitment to your satisfaction."
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <motion.button
                className="bg-primary text-primary-foreground px-8 py-4 rounded-full font-semibold flex items-center gap-2 hover:bg-primary/90 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>Explore Our Collection</span>
                <ArrowRight className="w-5 h-5" />
              </motion.button>

              <motion.button
                className="border border-primary text-primary px-8 py-4 rounded-full font-semibold hover:bg-primary hover:text-primary-foreground transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Visit Our Atelier
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
