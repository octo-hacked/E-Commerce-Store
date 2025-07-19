import { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useSpring,
  useMotionValue,
} from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  X,
  Plus,
  Minus,
  ShoppingCart,
  CreditCard,
  Truck,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Shield,
  Lock,
  Star,
  Trash2,
} from "lucide-react";

interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
  color?: string;
  size?: string;
}

interface CheckoutStep {
  id: number;
  title: string;
  description: string;
  completed: boolean;
}

const mockCartItems: CartItem[] = [
  {
    id: 1,
    name: "Premium Oxford Shoes",
    price: 299.99,
    image:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=200&h=200&fit=crop&auto=format",
    quantity: 1,
    color: "Black",
    size: "42",
  },
  {
    id: 2,
    name: "Luxury Leather Wallet",
    price: 149.99,
    image:
      "https://images.unsplash.com/photo-1627123424574-724758594e93?w=200&h=200&fit=crop&auto=format",
    quantity: 2,
    color: "Brown",
  },
  {
    id: 3,
    name: "Designer Watch",
    price: 2499.99,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&h=200&fit=crop&auto=format",
    quantity: 1,
    color: "Silver",
    size: "42mm",
  },
];

const checkoutSteps: CheckoutStep[] = [
  {
    id: 1,
    title: "Cart Review",
    description: "Review your items",
    completed: false,
  },
  {
    id: 2,
    title: "Shipping",
    description: "Delivery information",
    completed: false,
  },
  { id: 3, title: "Payment", description: "Payment details", completed: false },
  {
    id: 4,
    title: "Confirmation",
    description: "Order complete",
    completed: false,
  },
];

const AnimatedNumber = ({ value }: { value: number }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { damping: 60, stiffness: 100 });

  useEffect(() => {
    motionValue.set(value);
  }, [value, motionValue]);

  useEffect(() => {
    springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = latest.toFixed(2);
      }
    });
  }, [springValue]);

  return <span ref={ref}>${value.toFixed(2)}</span>;
};

const FloatingLabelInput = ({
  label,
  type = "text",
  value,
  onChange,
  required = false,
  icon,
}: {
  label: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  icon?: React.ReactNode;
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [isValid, setIsValid] = useState(false);

  useEffect(() => {
    setIsValid(value.length > 0 && (!required || value.trim() !== ""));
  }, [value, required]);

  return (
    <div className="relative">
      <motion.div
        className="relative"
        animate={isValid ? { scale: [1, 1.02, 1] } : {}}
        transition={{ duration: 0.3 }}
      >
        <Input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={`peer h-14 pt-6 ${icon ? "pl-12" : ""} transition-all duration-300 ${
            isValid ? "border-green-500 focus:border-green-500" : ""
          }`}
          placeholder=" "
        />

        {icon && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
            {icon}
          </div>
        )}

        <motion.label
          className={`absolute left-3 ${icon ? "left-12" : ""} text-muted-foreground transition-all duration-300 pointer-events-none
            peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-base peer-placeholder-shown:transform peer-placeholder-shown:-translate-y-1/2
            peer-focus:top-2 peer-focus:text-xs peer-focus:text-primary
            ${value ? "top-2 text-xs text-primary" : "top-1/2 text-base transform -translate-y-1/2"}`}
          animate={{
            y: isFocused || value ? -10 : 0,
            scale: isFocused || value ? 0.75 : 1,
            color: isFocused
              ? "hsl(var(--primary))"
              : isValid
                ? "hsl(var(--green-500))"
                : "hsl(var(--muted-foreground))",
          }}
          transition={{ duration: 0.2 }}
        >
          {label}
        </motion.label>

        {isValid && (
          <motion.div
            className="absolute right-3 top-1/2 transform -translate-y-1/2"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3, type: "spring" }}
          >
            <CheckCircle className="w-5 h-5 text-green-500" />
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

const CartItemCard = ({
  item,
  onUpdateQuantity,
  onRemove,
}: {
  item: CartItem;
  onUpdateQuantity: (id: number, quantity: number) => void;
  onRemove: (id: number) => void;
}) => {
  const [isRemoving, setIsRemoving] = useState(false);

  const handleRemove = () => {
    setIsRemoving(true);
    setTimeout(() => onRemove(item.id), 300);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 20 }}
      animate={{
        opacity: isRemoving ? 0 : 1,
        x: isRemoving ? 100 : 0,
        scale: isRemoving ? 0.8 : 1,
      }}
      exit={{ opacity: 0, x: 100, scale: 0.8 }}
      transition={{ duration: 0.3, type: "spring" }}
      className="flex items-center gap-4 p-4 bg-card border rounded-lg"
    >
      <motion.div
        className="relative"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.2 }}
      >
        <img
          src={item.image}
          alt={item.name}
          className="w-20 h-20 object-cover rounded-md"
        />
        <motion.div
          className="absolute inset-0 bg-primary/20 rounded-md opacity-0"
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
        />
      </motion.div>

      <div className="flex-1">
        <h4 className="font-semibold text-lg">{item.name}</h4>
        <div className="flex gap-2 text-sm text-muted-foreground">
          {item.color && <span>Color: {item.color}</span>}
          {item.size && <span>Size: {item.size}</span>}
        </div>
        <div className="flex items-center justify-between mt-2">
          <AnimatedNumber value={item.price * item.quantity} />

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))
              }
              disabled={item.quantity <= 1}
            >
              <Minus className="w-4 h-4" />
            </Button>

            <motion.span
              key={item.quantity}
              className="w-8 text-center font-semibold"
              animate={{ scale: [1.2, 1] }}
              transition={{ duration: 0.2 }}
            >
              {item.quantity}
            </motion.span>

            <Button
              variant="outline"
              size="sm"
              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      <Button
        variant="ghost"
        size="sm"
        onClick={handleRemove}
        className="text-destructive hover:text-destructive"
      >
        <Trash2 className="w-4 h-4" />
      </Button>
    </motion.div>
  );
};

const ProgressBar = ({
  currentStep,
  steps,
}: {
  currentStep: number;
  steps: CheckoutStep[];
}) => {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center">
            <motion.div
              className={`relative w-10 h-10 rounded-full border-2 flex items-center justify-center font-semibold transition-all duration-300 ${
                index < currentStep
                  ? "bg-primary border-primary text-primary-foreground"
                  : index === currentStep
                    ? "border-primary text-primary bg-primary/10"
                    : "border-muted text-muted-foreground"
              }`}
              animate={
                index === currentStep ? { scale: [1, 1.1, 1] } : { scale: 1 }
              }
              transition={{
                duration: 0.5,
                repeat: index === currentStep ? Infinity : 0,
                repeatDelay: 2,
              }}
            >
              {index < currentStep ? (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <CheckCircle className="w-5 h-5" />
                </motion.div>
              ) : (
                <span>{index + 1}</span>
              )}
            </motion.div>

            {index < steps.length - 1 && (
              <motion.div
                className="w-16 h-0.5 bg-muted mx-2"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: index < currentStep ? 1 : 0 }}
                transition={{ duration: 0.5 }}
                style={{ transformOrigin: "left" }}
              >
                <div className="w-full h-full bg-primary" />
              </motion.div>
            )}
          </div>
        ))}
      </div>

      <div className="text-center">
        <h3 className="text-xl font-semibold">{steps[currentStep]?.title}</h3>
        <p className="text-muted-foreground">
          {steps[currentStep]?.description}
        </p>
      </div>
    </div>
  );
};

export const CartCheckoutSection = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>(mockCartItems);
  const [currentStep, setCurrentStep] = useState(0);
  const [showSecurityBadge, setShowSecurityBadge] = useState(false);

  // Form states
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [zipCode, setZipCode] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvv, setCvv] = useState("");

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const shipping = 15.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const updateQuantity = (id: number, quantity: number) => {
    setCartItems((items) =>
      items.map((item) => (item.id === id ? { ...item, quantity } : item)),
    );
  };

  const removeItem = (id: number) => {
    setCartItems((items) => items.filter((item) => item.id !== id));
  };

  const nextStep = () => {
    if (currentStep < checkoutSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  // Show security badge when payment details are entered
  useEffect(() => {
    if (cardNumber.length > 0 || expiryDate.length > 0 || cvv.length > 0) {
      setShowSecurityBadge(true);
    }
  }, [cardNumber, expiryDate, cvv]);

  return (
    <>
      {/* Cart Trigger Button */}
      <motion.button
        className="fixed top-6 right-6 z-50 bg-primary text-primary-foreground p-3 rounded-full shadow-lg"
        onClick={() => setIsCartOpen(true)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        animate={
          cartItems.length > 0
            ? {
                boxShadow: [
                  "0 4px 20px rgba(0,0,0,0.3)",
                  "0 4px 40px rgba(255,193,5,0.4)",
                  "0 4px 20px rgba(0,0,0,0.3)",
                ],
              }
            : {}
        }
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ShoppingCart className="w-6 h-6" />
        {cartItems.length > 0 && (
          <motion.span
            className="absolute -top-2 -right-2 bg-destructive text-white text-xs rounded-full w-6 h-6 flex items-center justify-center"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 500 }}
          >
            {cartItems.reduce((sum, item) => sum + item.quantity, 0)}
          </motion.span>
        )}
      </motion.button>

      {/* Cart Sidebar */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            {/* Blur Background */}
            <motion.div
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
            />

            {/* Cart Panel */}
            <motion.div
              className="fixed right-0 top-0 h-full w-full max-w-2xl bg-background border-l shadow-2xl z-50 overflow-hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
            >
              <div className="flex flex-col h-full">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b">
                  <div className="flex items-center gap-3">
                    <ShoppingCart className="w-6 h-6" />
                    <h2 className="text-2xl font-bold">
                      {currentStep === 0 ? "Shopping Cart" : "Checkout"}
                    </h2>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsCartOpen(false)}
                  >
                    <X className="w-6 h-6" />
                  </Button>
                </div>

                {/* Progress Bar for Checkout */}
                {currentStep > 0 && (
                  <div className="p-6 border-b">
                    <ProgressBar
                      currentStep={currentStep}
                      steps={checkoutSteps}
                    />
                  </div>
                )}

                {/* Content */}
                <div className="flex-1 overflow-y-auto">
                  <AnimatePresence mode="wait">
                    {currentStep === 0 && (
                      <motion.div
                        key="cart"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                        className="p-6"
                      >
                        <div className="space-y-4">
                          <AnimatePresence>
                            {cartItems.map((item) => (
                              <CartItemCard
                                key={item.id}
                                item={item}
                                onUpdateQuantity={updateQuantity}
                                onRemove={removeItem}
                              />
                            ))}
                          </AnimatePresence>
                        </div>

                        {cartItems.length === 0 && (
                          <motion.div
                            className="text-center py-12"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                          >
                            <ShoppingCart className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                            <h3 className="text-xl font-semibold mb-2">
                              Your cart is empty
                            </h3>
                            <p className="text-muted-foreground">
                              Add some products to get started
                            </p>
                          </motion.div>
                        )}
                      </motion.div>
                    )}

                    {currentStep === 1 && (
                      <motion.div
                        key="shipping"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                        className="p-6 space-y-6"
                      >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <FloatingLabelInput
                            label="First Name"
                            value={firstName}
                            onChange={setFirstName}
                            required
                          />
                          <FloatingLabelInput
                            label="Last Name"
                            value={lastName}
                            onChange={setLastName}
                            required
                          />
                        </div>

                        <FloatingLabelInput
                          label="Email Address"
                          type="email"
                          value={email}
                          onChange={setEmail}
                          required
                        />

                        <FloatingLabelInput
                          label="Address"
                          value={address}
                          onChange={setAddress}
                          required
                        />

                        <div className="grid grid-cols-2 gap-4">
                          <FloatingLabelInput
                            label="City"
                            value={city}
                            onChange={setCity}
                            required
                          />
                          <FloatingLabelInput
                            label="ZIP Code"
                            value={zipCode}
                            onChange={setZipCode}
                            required
                          />
                        </div>

                        <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
                          <Truck className="w-6 h-6 text-primary" />
                          <div>
                            <p className="font-semibold">
                              Free Standard Shipping
                            </p>
                            <p className="text-sm text-muted-foreground">
                              Delivered in 3-5 business days
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {currentStep === 2 && (
                      <motion.div
                        key="payment"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                        className="p-6 space-y-6"
                      >
                        <FloatingLabelInput
                          label="Card Number"
                          value={cardNumber}
                          onChange={setCardNumber}
                          icon={<CreditCard className="w-5 h-5" />}
                          required
                        />

                        <div className="grid grid-cols-2 gap-4">
                          <FloatingLabelInput
                            label="MM/YY"
                            value={expiryDate}
                            onChange={setExpiryDate}
                            required
                          />
                          <FloatingLabelInput
                            label="CVV"
                            value={cvv}
                            onChange={setCvv}
                            icon={<Lock className="w-5 h-5" />}
                            required
                          />
                        </div>

                        {/* Security Badge */}
                        <AnimatePresence>
                          {showSecurityBadge && (
                            <motion.div
                              className="flex items-center gap-3 p-4 bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-lg"
                              initial={{ opacity: 0, y: 20, scale: 0.9 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              transition={{ duration: 0.5, type: "spring" }}
                            >
                              <Shield className="w-6 h-6 text-green-600" />
                              <div>
                                <p className="font-semibold text-green-800 dark:text-green-200">
                                  Your payment is secure
                                </p>
                                <p className="text-sm text-green-600 dark:text-green-400">
                                  256-bit SSL encryption protects your data
                                </p>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        <div className="space-y-3">
                          <div className="flex items-center gap-2">
                            <Star className="w-4 h-4 text-yellow-500 fill-current" />
                            <span className="text-sm">
                              Trusted by over 100,000 customers
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Lock className="w-4 h-4 text-green-500" />
                            <span className="text-sm">
                              PCI DSS compliant payment processing
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {currentStep === 3 && (
                      <motion.div
                        key="confirmation"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.5 }}
                        className="p-6 text-center"
                      >
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{
                            delay: 0.2,
                            type: "spring",
                            stiffness: 200,
                          }}
                        >
                          <CheckCircle className="w-20 h-20 mx-auto mb-6 text-green-500" />
                        </motion.div>

                        <h3 className="text-2xl font-bold mb-4">
                          Order Confirmed!
                        </h3>
                        <p className="text-muted-foreground mb-6">
                          Thank you for your purchase. You'll receive a
                          confirmation email shortly.
                        </p>

                        <div className="bg-muted/50 rounded-lg p-4 mb-6">
                          <p className="font-semibold">Order #12345</p>
                          <p className="text-sm text-muted-foreground">
                            Estimated delivery: 3-5 business days
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Footer with Total and Actions */}
                {cartItems.length > 0 && currentStep < 3 && (
                  <div className="border-t bg-card">
                    <div className="p-6 space-y-4">
                      {/* Order Summary */}
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Subtotal</span>
                          <AnimatedNumber value={subtotal} />
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Shipping</span>
                          <span>${shipping.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Tax</span>
                          <AnimatedNumber value={tax} />
                        </div>
                        <Separator />
                        <div className="flex justify-between text-lg font-bold">
                          <span>Total</span>
                          <AnimatedNumber value={total} />
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-3">
                        {currentStep > 0 && (
                          <Button
                            variant="outline"
                            onClick={prevStep}
                            className="flex-1"
                          >
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back
                          </Button>
                        )}

                        <Button
                          onClick={nextStep}
                          className="flex-1"
                          disabled={currentStep === 0 && cartItems.length === 0}
                        >
                          {currentStep === 0
                            ? "Checkout"
                            : currentStep === 2
                              ? "Place Order"
                              : "Continue"}
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
