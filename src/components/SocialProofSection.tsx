import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Star,
  Heart,
  MessageCircle,
  Share2,
  Instagram,
  Quote,
  ArrowLeft,
  ArrowRight,
  Camera,
  MapPin,
  Verified,
} from "lucide-react";

// User-generated content data
const userPhotos = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=400&fit=crop&auto=format",
    user: "@fashionista_emma",
    product: "Premium Oxford Shoes",
    location: "Paris, France",
    likes: 234,
    review:
      "Absolutely in love with these shoes! The quality is incredible and they're so comfortable.",
    tags: ["#luxury", "#comfort", "#style"],
    verified: true,
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&h=400&fit=crop&auto=format",
    user: "@watch_collector",
    product: "Designer Watch",
    location: "New York, USA",
    likes: 567,
    review:
      "This watch is a masterpiece. The craftsmanship is evident in every detail.",
    tags: ["#timepiece", "#luxury", "#classic"],
    verified: true,
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=400&fit=crop&auto=format",
    user: "@style_maven",
    product: "Leather Wallet",
    location: "Milan, Italy",
    likes: 189,
    review:
      "Perfect wallet with amazing attention to detail. Worth every penny!",
    tags: ["#leather", "#craftsmanship", "#minimal"],
    verified: false,
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=400&h=400&fit=crop&auto=format",
    user: "@jewelry_lover",
    product: "Gold Bracelet",
    location: "London, UK",
    likes: 423,
    review:
      "This bracelet is stunning! It's become my favorite piece of jewelry.",
    tags: ["#gold", "#elegant", "#jewelry"],
    verified: true,
  },
  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&h=400&fit=crop&auto=format",
    user: "@fashion_forward",
    product: "Evening Dress",
    location: "Tokyo, Japan",
    likes: 298,
    review:
      "Wore this to a gala and received so many compliments. The fit is perfect!",
    tags: ["#evening", "#elegant", "#designer"],
    verified: true,
  },
  {
    id: 6,
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&auto=format",
    user: "@luxury_lifestyle",
    product: "Silk Tie",
    location: "Dubai, UAE",
    likes: 156,
    review:
      "The silk quality is exceptional. Adds a touch of class to any outfit.",
    tags: ["#silk", "#formal", "#business"],
    verified: false,
  },
  {
    id: 7,
    image:
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=400&h=400&fit=crop&auto=format",
    user: "@eco_fashion",
    product: "Sustainable Collection",
    location: "Amsterdam, Netherlands",
    likes: 512,
    review:
      "Love supporting brands that care about sustainability. Quality is top-notch!",
    tags: ["#sustainable", "#eco", "#conscious"],
    verified: true,
  },
  {
    id: 8,
    image:
      "https://images.unsplash.com/photo-1495856458515-0637185db551?w=400&h=400&fit=crop&auto=format",
    user: "@accessory_addict",
    product: "Designer Bag",
    location: "Sydney, Australia",
    likes: 334,
    review:
      "This bag is everything I hoped for and more. The design is timeless.",
    tags: ["#handbag", "#designer", "#timeless"],
    verified: true,
  },
  {
    id: 9,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop&auto=format",
    user: "@minimalist_style",
    product: "Classic Watch",
    location: "Copenhagen, Denmark",
    likes: 278,
    review:
      "Simple, elegant, and functional. This watch perfectly matches my aesthetic.",
    tags: ["#minimal", "#clean", "#functional"],
    verified: false,
  },
];

// Testimonials data
const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Fashion Blogger",
    avatar:
      "https://images.unsplash.com/photo-1494790108755-2616c-image?w=100&h=100&fit=crop&auto=format",
    rating: 5,
    content:
      "This brand has completely transformed my wardrobe. The quality and attention to detail in every piece is extraordinary. I've recommended them to all my followers.",
    product: "Complete Collection",
    date: "2 weeks ago",
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Business Executive",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&auto=format",
    rating: 5,
    content:
      "Professional, elegant, and built to last. These pieces have become staples in my professional wardrobe. The customer service is also exceptional.",
    product: "Business Collection",
    date: "3 weeks ago",
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    role: "Interior Designer",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&auto=format",
    rating: 5,
    content:
      "I appreciate brands that value craftsmanship and sustainability. Every purchase feels like an investment in quality and ethics.",
    product: "Sustainable Line",
    date: "1 month ago",
  },
  {
    id: 4,
    name: "David Park",
    role: "Creative Director",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&auto=format",
    rating: 5,
    content:
      "The design aesthetic is perfect - modern yet timeless. These pieces work seamlessly with my lifestyle and personal brand.",
    product: "Designer Collection",
    date: "1 month ago",
  },
  {
    id: 5,
    name: "Lisa Thompson",
    role: "Entrepreneur",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&auto=format",
    rating: 5,
    content:
      "Outstanding quality and customer experience. From browsing to delivery, everything exceeded my expectations. Will definitely be a returning customer.",
    product: "Luxury Collection",
    date: "2 months ago",
  },
];

const InstagramPhoto = ({ photo, index }: { photo: any; index: number }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [showHeart, setShowHeart] = useState(false);

  const handleDoubleClick = () => {
    setShowHeart(true);
    setTimeout(() => setShowHeart(false), 1000);
  };

  return (
    <motion.div
      className="relative aspect-square bg-muted rounded-lg overflow-hidden cursor-pointer group"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onDoubleClick={handleDoubleClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
    >
      <img
        src={photo.image}
        alt={photo.product}
        className="w-full h-full object-cover"
      />

      {/* Hover Overlay */}
      <motion.div
        className="absolute inset-0 bg-black/60 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="text-white text-center p-4">
          <div className="flex items-center justify-center gap-6 mb-4">
            <div className="flex items-center gap-1">
              <Heart className="w-5 h-5" />
              <span className="text-sm font-semibold">{photo.likes}</span>
            </div>
            <div className="flex items-center gap-1">
              <MessageCircle className="w-5 h-5" />
              <span className="text-sm font-semibold">24</span>
            </div>
            <div className="flex items-center gap-1">
              <Share2 className="w-5 h-5" />
              <span className="text-sm font-semibold">12</span>
            </div>
          </div>

          <div className="mb-3">
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="font-semibold text-sm">{photo.user}</span>
              {photo.verified && <Verified className="w-4 h-4 text-blue-500" />}
            </div>
            <div className="flex items-center justify-center gap-1 text-xs text-white/80 mb-2">
              <MapPin className="w-3 h-3" />
              <span>{photo.location}</span>
            </div>
          </div>

          <p className="text-xs mb-3 line-clamp-2">{photo.review}</p>

          <div className="flex flex-wrap justify-center gap-1">
            {photo.tags.map((tag: string, tagIndex: number) => (
              <Badge
                key={tagIndex}
                variant="secondary"
                className="text-xs px-2 py-1"
              >
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Photo Tags */}
      <motion.div
        className="absolute top-3 left-3"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: isHovered ? 1 : 0, scale: isHovered ? 1 : 0.8 }}
        transition={{ duration: 0.2 }}
      >
        <Badge variant="default" className="bg-black/70 text-white text-xs">
          <Camera className="w-3 h-3 mr-1" />
          {photo.product}
        </Badge>
      </motion.div>

      {/* Heart Animation */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        initial={{ opacity: 0, scale: 0 }}
        animate={{
          opacity: showHeart ? [0, 1, 0] : 0,
          scale: showHeart ? [0, 1.2, 0] : 0,
        }}
        transition={{ duration: 1 }}
      >
        <Heart className="w-16 h-16 text-red-500 fill-current" />
      </motion.div>
    </motion.div>
  );
};

const TestimonialCard = ({
  testimonial,
  index,
}: {
  testimonial: any;
  index: number;
}) => {
  const [rating, setRating] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => {
        const interval = setInterval(() => {
          setRating((prev) => {
            if (prev >= testimonial.rating) {
              clearInterval(interval);
              return testimonial.rating;
            }
            return prev + 1;
          });
        }, 200);
      }, index * 300);

      return () => clearTimeout(timer);
    }
  }, [isInView, testimonial.rating, index]);

  return (
    <motion.div
      ref={ref}
      className="flex-shrink-0 w-80 bg-card border rounded-xl p-6 shadow-lg"
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5, boxShadow: "0 20px 50px rgba(0,0,0,0.15)" }}
    >
      <div className="flex items-center gap-3 mb-4">
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <h4 className="font-semibold">{testimonial.name}</h4>
          <p className="text-sm text-muted-foreground">{testimonial.role}</p>
        </div>
      </div>

      {/* Animated Star Rating */}
      <div className="flex items-center gap-1 mb-4">
        {[1, 2, 3, 4, 5].map((star) => (
          <motion.div
            key={star}
            initial={{ scale: 0, rotate: 180 }}
            animate={{
              scale: rating >= star ? 1 : 0,
              rotate: rating >= star ? 0 : 180,
            }}
            transition={{
              duration: 0.4,
              type: "spring",
              stiffness: 200,
            }}
          >
            <Star className="w-5 h-5 text-yellow-400 fill-current" />
          </motion.div>
        ))}
      </div>

      <div className="relative mb-4">
        <Quote className="absolute -top-2 -left-2 w-6 h-6 text-primary/20" />
        <p className="text-muted-foreground italic pl-4">
          "{testimonial.content}"
        </p>
      </div>

      <div className="flex items-center justify-between text-sm">
        <Badge variant="outline">{testimonial.product}</Badge>
        <span className="text-muted-foreground">{testimonial.date}</span>
      </div>
    </motion.div>
  );
};

export const SocialProofSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const testimonialsRef = useRef<HTMLDivElement>(null);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Parallax effect for background elements
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  const scrollTestimonials = (direction: "left" | "right") => {
    if (testimonialsRef.current) {
      const cardWidth = 320; // 300px width + 20px gap
      const scrollAmount = direction === "left" ? -cardWidth : cardWidth;
      testimonialsRef.current.scrollBy({
        left: scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      ref={containerRef}
      className="py-20 bg-gradient-to-br from-background via-muted/20 to-background relative overflow-hidden"
    >
      {/* Background Pattern */}
      <motion.div
        className="absolute inset-0 opacity-5"
        style={{ y: backgroundY }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(255,193,5,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_75%,rgba(204,102,255,0.1),transparent_50%)]" />
      </motion.div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Badge variant="secondary" className="mb-4 text-lg px-6 py-2">
            Social Proof
          </Badge>

          <h2 className="text-5xl md:text-6xl font-display font-bold mb-6 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            Loved by Customers
          </h2>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust our quality and
            craftsmanship
          </p>
        </motion.div>

        {/* Instagram-like Feed Grid */}
        <div className="mb-20">
          <motion.div
            className="flex items-center justify-between mb-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-3xl font-bold flex items-center gap-3">
              <Instagram className="w-8 h-8 text-primary" />
              Customer Gallery
            </h3>
            <Button variant="outline" className="flex items-center gap-2">
              <Instagram className="w-4 h-4" />
              Follow Us
            </Button>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {userPhotos.map((photo, index) => (
              <InstagramPhoto key={photo.id} photo={photo} index={index} />
            ))}
          </div>

          <motion.div
            className="text-center mt-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <Button className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700">
              <Instagram className="w-4 h-4 mr-2" />
              Tag us #YourBrandName
            </Button>
          </motion.div>
        </div>

        {/* Testimonials Section */}
        <div>
          <motion.div
            className="flex items-center justify-between mb-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-3xl font-bold">What Our Customers Say</h3>

            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => scrollTestimonials("left")}
              >
                <ArrowLeft className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => scrollTestimonials("right")}
              >
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>

          <div
            ref={testimonialsRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide pb-4"
            style={{ scrollSnapType: "x mandatory" }}
          >
            {testimonials.map((testimonial, index) => (
              <div key={testimonial.id} style={{ scrollSnapAlign: "start" }}>
                <TestimonialCard testimonial={testimonial} index={index} />
              </div>
            ))}
          </div>
        </div>

        {/* Trust Metrics */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {[
            {
              number: "50K+",
              label: "Happy Customers",
              icon: <Heart className="w-6 h-6" />,
            },
            {
              number: "4.9/5",
              label: "Average Rating",
              icon: <Star className="w-6 h-6" />,
            },
            {
              number: "100K+",
              label: "Products Sold",
              icon: <Camera className="w-6 h-6" />,
            },
            {
              number: "40+",
              label: "Countries",
              icon: <MapPin className="w-6 h-6" />,
            },
          ].map((metric, index) => (
            <motion.div
              key={index}
              className="p-6 bg-card border rounded-lg"
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ duration: 0.2 }}
            >
              <div className="text-primary mb-2 flex justify-center">
                {metric.icon}
              </div>
              <div className="text-3xl font-bold mb-2 text-primary">
                {metric.number}
              </div>
              <div className="text-sm text-muted-foreground">
                {metric.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
