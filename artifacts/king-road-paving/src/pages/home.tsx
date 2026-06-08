import { motion } from "framer-motion";
import { Link } from "wouter";
import { 
  Phone, 
  MapPin, 
  ShieldCheck, 
  Clock, 
  Award, 
  ChevronRight,
  HardHat,
  Truck,
  Menu,
  X,
  CheckCircle2,
  Hammer,
  Ruler
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect } from "react";

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-background/95 backdrop-blur-md shadow-sm border-b" : "bg-transparent"}`}>
      <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="bg-primary text-primary-foreground p-2 rounded-sm">
            <HardHat size={28} />
          </div>
          <div className="flex flex-col">
            <span className={`font-black text-xl leading-none tracking-tight ${isScrolled ? "text-foreground" : "text-white drop-shadow-md"}`}>KING ROAD</span>
            <span className={`font-semibold text-xs leading-none tracking-widest text-primary ${isScrolled ? "" : "drop-shadow-md"}`}>PAVING LTD.</span>
          </div>
        </Link>
        
        <nav className="hidden md:flex items-center gap-8">
          <a href="#services" className={`text-sm font-semibold hover:text-primary transition-colors ${isScrolled ? "text-foreground" : "text-white drop-shadow-md"}`}>Services</a>
          <a href="#about" className={`text-sm font-semibold hover:text-primary transition-colors ${isScrolled ? "text-foreground" : "text-white drop-shadow-md"}`}>About Us</a>
          <a href="#projects" className={`text-sm font-semibold hover:text-primary transition-colors ${isScrolled ? "text-foreground" : "text-white drop-shadow-md"}`}>Projects</a>
          <a href="#reviews" className={`text-sm font-semibold hover:text-primary transition-colors ${isScrolled ? "text-foreground" : "text-white drop-shadow-md"}`}>Reviews</a>
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <a href="tel:7054455464" className={`flex items-center gap-2 font-bold text-lg hover:text-primary transition-colors ${isScrolled ? "text-foreground" : "text-white drop-shadow-md"}`}>
            <Phone size={20} className="text-primary" />
            (705) 445-5464
          </a>
          <Button asChild size="lg" className="font-bold tracking-wide shadow-lg hover:shadow-xl transition-all">
            <a href="#quote">Get Free Quote</a>
          </Button>
        </div>

        <button 
          className={`md:hidden p-2 ${isScrolled ? "text-foreground" : "text-white"}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-background border-b shadow-lg absolute top-20 left-0 w-full p-4 flex flex-col gap-4">
          <a href="#services" onClick={() => setMobileMenuOpen(false)} className="font-semibold p-2 border-b">Services</a>
          <a href="#about" onClick={() => setMobileMenuOpen(false)} className="font-semibold p-2 border-b">About Us</a>
          <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="font-semibold p-2 border-b">Projects</a>
          <a href="#reviews" onClick={() => setMobileMenuOpen(false)} className="font-semibold p-2 border-b">Reviews</a>
          <a href="tel:7054455464" className="flex items-center justify-center gap-2 font-bold text-xl p-4 bg-secondary text-secondary-foreground rounded-md mt-2">
            <Phone size={24} className="text-primary" />
            (705) 445-5464
          </a>
          <Button asChild size="lg" className="w-full font-bold">
            <a href="#quote" onClick={() => setMobileMenuOpen(false)}>Get Free Quote</a>
          </Button>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-secondary/90 via-secondary/80 to-transparent z-10" />
        <img 
          src="/hero-driveway.jpg" 
          alt="Freshly paved driveway by King Road Paving" 
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm border border-primary/30 text-primary-foreground px-4 py-2 rounded-full mb-6">
              <Award size={18} className="text-primary" />
              <span className="font-semibold tracking-wide text-sm">50+ YEARS EXPERIENCE IN CENTRAL ONTARIO</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg">
              WE BUILD IT RIGHT <br />
              <span className="text-primary">THE FIRST TIME.</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl font-medium drop-shadow-md">
              Central Ontario's most trusted paving contractor. Honest craftsmanship, reliable crews, and surfaces built to last decades.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="h-16 px-8 text-lg font-black tracking-wide shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all">
                <a href="tel:7054455464" className="flex items-center gap-2">
                  <Phone size={24} />
                  CALL (705) 445-5464
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-16 px-8 text-lg font-bold bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur-sm transition-all">
                <a href="#quote">Get a Free Quote</a>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function TrustBar() {
  const items = [
    { icon: <Award size={32} />, title: "50+ Years", subtitle: "Family Owned & Operated" },
    { icon: <ShieldCheck size={32} />, title: "Fully Insured", subtitle: "Licensed & WSIB Certified" },
    { icon: <MapPin size={32} />, title: "Central Ontario", subtitle: "Toronto to Collingwood" },
    { icon: <Clock size={32} />, title: "On Time", subtitle: "Reliable Scheduling" },
  ];

  return (
    <section className="bg-secondary text-secondary-foreground py-12 border-b-4 border-primary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x-0 md:divide-x divide-secondary-foreground/10">
          {items.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col items-center text-center px-4"
            >
              <div className="text-primary mb-4 bg-primary/10 p-4 rounded-full">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-1">{item.title}</h3>
              <p className="text-secondary-foreground/70 font-medium text-sm">{item.subtitle}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  const services = [
    { title: "Asphalt Paving", desc: "Durable, smooth, and long-lasting asphalt surfaces for driveways and roads.", icon: <Truck size={24} /> },
    { title: "Concrete Repair", desc: "Expert crack filling, leveling, and structural repairs for damaged concrete.", icon: <Hammer size={24} /> },
    { title: "Driveway Replacement", desc: "Complete rip-out and replacement of old, crumbling driveways.", icon: <HardHat size={24} /> },
    { title: "Interlock Installation", desc: "Beautiful custom stonework for patios, walkways, and retaining walls.", icon: <Ruler size={24} /> },
    { title: "Excavation & Grading", desc: "Precision grading to ensure proper foundation and drainage.", icon: <Truck size={24} /> },
    { title: "Drainage Solutions", desc: "French drains, catch basins, and smart sloping to keep water away.", icon: <ShieldCheck size={24} /> },
    { title: "Landscaping", desc: "Complementary softscaping and hardscaping to finish the project right.", icon: <Award size={24} /> },
  ];

  return (
    <section id="services" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-bold tracking-widest uppercase mb-2">Our Services</h2>
          <h3 className="text-4xl md:text-5xl font-black text-foreground">WHAT WE DO BEST.</h3>
          <div className="w-24 h-1.5 bg-primary mx-auto mt-6 rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="bg-card p-8 rounded-xl border shadow-sm hover:shadow-md hover:border-primary/50 transition-all group"
            >
              <div className="bg-muted w-14 h-14 rounded-lg flex items-center justify-center text-secondary mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                {service.icon}
              </div>
              <h4 className="text-2xl font-bold mb-3">{service.title}</h4>
              <p className="text-muted-foreground font-medium leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -inset-4 bg-primary/10 rounded-2xl -z-10" />
            <img 
              src="/project-4.jpg" 
              alt="King Road Paving Crew at work" 
              className="rounded-xl shadow-2xl w-full h-[500px] object-cover"
              onError={(e) => {
                // Fallback if image fails to load
                e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='500' viewBox='0 0 800 500'%3E%3Crect width='800' height='500' fill='%23e2e8f0'/%3E%3Ctext x='400' y='250' font-family='sans-serif' font-size='24' fill='%2364748b' text-anchor='middle' alignment-baseline='middle'%3EPaving Crew%3C/text%3E%3C/svg%3E";
              }}
            />
            <div className="absolute -bottom-8 -right-8 bg-secondary text-white p-8 rounded-xl shadow-xl max-w-xs hidden md:block">
              <p className="text-5xl font-black text-primary mb-2">50+</p>
              <p className="font-bold text-lg leading-tight">Years of uncompromised quality in Central Ontario.</p>
            </div>
          </div>
          
          <div>
            <h2 className="text-primary font-bold tracking-widest uppercase mb-2">About Us</h2>
            <h3 className="text-4xl md:text-5xl font-black text-foreground mb-6 leading-tight">NO NONSENSE.<br />JUST SOLID WORK.</h3>
            <p className="text-lg text-muted-foreground mb-6 font-medium leading-relaxed">
              Since our founding, King Road Paving Ltd has been built on a simple promise: do the job right the first time. We are a family-owned business that treats every driveway and parking lot like it's our own.
            </p>
            <p className="text-lg text-muted-foreground mb-8 font-medium leading-relaxed">
              We don't cut corners on base preparation. We don't skimp on materials. When you hire our crew, you're getting decades of hard-earned experience and a pavement surface that will stand up to harsh Canadian winters.
            </p>
            
            <ul className="space-y-4 mb-10">
              {["Professional, respectful crews", "State-of-the-art equipment", "Clear communication & pricing", "Fully insured & licensed"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 font-semibold text-lg">
                  <CheckCircle2 className="text-primary" />
                  {item}
                </li>
              ))}
            </ul>
            
            <Button asChild size="lg" className="h-14 px-8 text-lg font-bold shadow-md hover:shadow-lg">
              <a href="#quote">Get Started Today</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const images = [
    "/hero-driveway.jpg",
    "/project-2.jpg",
    "/project-3.jpg",
    "/project-4.jpg",
    "/project-5.jpg"
  ];

  return (
    <section id="projects" className="py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-primary font-bold tracking-widest uppercase mb-2">Our Work</h2>
            <h3 className="text-4xl md:text-5xl font-black text-white">RECENT PROJECTS</h3>
          </div>
          <Button asChild variant="outline" className="text-white border-white/20 hover:bg-white/10 hover:text-white">
            <a href="#quote">Start Your Project</a>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((src, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className={`rounded-xl overflow-hidden shadow-lg group relative ${idx === 0 || idx === 3 ? "md:col-span-2 lg:col-span-2 aspect-video" : "aspect-square"}`}
            >
              <img 
                src={src} 
                alt={`Project ${idx + 1}`} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  e.currentTarget.src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600' viewBox='0 0 800 600'%3E%3Crect width='800' height='600' fill='%23334155'/%3E%3Ctext x='400' y='300' font-family='sans-serif' font-size='24' fill='%2394a3b8' text-anchor='middle' alignment-baseline='middle'%3EProject Image ${idx + 1}%3C/text%3E%3C/svg%3E`;
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <p className="text-white font-bold text-lg">Quality Paving Work</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  const reviews = [
    { name: "Mike T.", location: "Barrie, ON", text: "King Road Paving completely transformed our massive driveway. The crew showed up exactly when they said they would, worked incredibly hard, and cleaned up everything before leaving. Outstanding.", stars: 5 },
    { name: "Sarah L.", location: "Orangeville, ON", text: "We had a badly cracked asphalt driveway that needed full replacement. They dug it out, fixed the base, and laid perfectly smooth pavement. Best contractor we've hired.", stars: 5 },
    { name: "David K.", location: "Markham, ON", text: "They repaved our commercial plaza parking lot over the weekend to minimize disruption. Lines are sharp, water drains perfectly now. True professionals.", stars: 5 },
    { name: "Jennifer H.", location: "Collingwood, ON", text: "The interlock walkway they built to match our new driveway is stunning. They have an eye for detail and the structural work is solid.", stars: 5 },
    { name: "Robert B.", location: "Alliston, ON", text: "Honest quote, no hidden fees, and the quality of the asphalt is top-notch. It's been two winters and no cracks whatsoever.", stars: 5 },
    { name: "Amanda W.", location: "Toronto, ON", text: "Very impressed with their grading and excavation work before the pour. They fixed a major drainage issue we had towards our foundation.", stars: 5 },
    { name: "Thomas C.", location: "Newmarket, ON", text: "Called three companies. King Road was the only one that explained exactly what they were going to do for the base layer. Very transparent.", stars: 5 },
    { name: "Emily R.", location: "Bradford, ON", text: "Fast, efficient, and polite crew. The driveway looks like a runway it's so smooth. Highly recommend.", stars: 5 },
  ];

  return (
    <section id="reviews" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-bold tracking-widest uppercase mb-2">Customer Feedback</h2>
          <h3 className="text-4xl md:text-5xl font-black text-foreground">TRUSTED BY LOCALS.</h3>
          <div className="w-24 h-1.5 bg-primary mx-auto mt-6 rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review, idx) => (
            <div key={idx} className="bg-card border shadow-sm p-6 rounded-xl hover:shadow-md transition-shadow flex flex-col justify-between">
              <div>
                <div className="flex text-primary mb-4">
                  {[...Array(review.stars)].map((_, i) => (
                    <Award key={i} size={20} className="fill-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground italic mb-6 leading-relaxed">"{review.text}"</p>
              </div>
              <div className="border-t pt-4 mt-auto">
                <p className="font-bold text-foreground">{review.name}</p>
                <p className="text-sm text-muted-foreground">{review.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceArea() {
  return (
    <section className="py-24 bg-muted/50 border-y">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <MapPin size={48} className="text-primary mx-auto mb-6" />
        <h2 className="text-3xl md:text-4xl font-black mb-6">PROUDLY SERVING CENTRAL ONTARIO</h2>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-10 font-medium">
          Based in Alliston, we deploy our crews across the region to bring top-tier paving services to residential and commercial properties.
        </p>
        <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
          {["Alliston", "Toronto", "Markham", "Orangeville", "Collingwood", "Barrie", "Newmarket", "Bradford", "Vaughan"].map((city) => (
            <span key={city} className="bg-background border shadow-sm px-6 py-3 rounded-full font-bold text-foreground">
              {city}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate network request
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Quote Request Sent!",
        description: "We'll be in touch within 24 hours.",
        variant: "default",
      });
      (e.target as HTMLFormElement).reset();
    }, 1000);
  };

  return (
    <section id="quote" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="bg-secondary text-white rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          <div className="lg:w-1/2 p-10 md:p-16 flex flex-col justify-center relative">
            <div className="absolute inset-0 bg-primary/5 pattern-dots" />
            <div className="relative z-10">
              <h2 className="text-primary font-bold tracking-widest uppercase mb-2">Free Estimate</h2>
              <h3 className="text-4xl md:text-5xl font-black mb-6 leading-tight">LET'S BUILD <br />SOMETHING SOLID.</h3>
              <p className="text-lg text-gray-300 mb-10 font-medium max-w-md">
                Fill out the form with your project details, or just give us a call. We provide straightforward, honest pricing.
              </p>
              
              <div className="space-y-6">
                <a href="tel:7054455464" className="flex items-center gap-4 group">
                  <div className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-primary transition-colors">
                    <Phone size={24} className="text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 font-semibold">Call Us Now</p>
                    <p className="text-2xl font-bold group-hover:text-primary transition-colors">(705) 445-5464</p>
                  </div>
                </a>
                <div className="flex items-center gap-4 group">
                  <div className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center">
                    <MapPin size={24} className="text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 font-semibold">Location</p>
                    <p className="text-xl font-bold">Alliston, Ontario</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2 p-10 md:p-16 bg-white text-foreground">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-bold">Full Name *</label>
                  <Input id="name" required placeholder="John Doe" className="h-12 bg-muted/50" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-bold">Phone Number *</label>
                  <Input id="phone" type="tel" required placeholder="(555) 123-4567" className="h-12 bg-muted/50" />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-bold">Email Address</label>
                <Input id="email" type="email" placeholder="john@example.com" className="h-12 bg-muted/50" />
              </div>
              <div className="space-y-2">
                <label htmlFor="service" className="text-sm font-bold">Service Required *</label>
                <select id="service" required className="flex h-12 w-full items-center justify-between rounded-md border border-input bg-muted/50 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                  <option value="" disabled selected>Select a service...</option>
                  <option value="asphalt">Asphalt Paving</option>
                  <option value="driveway">Driveway Replacement</option>
                  <option value="interlock">Interlock & Masonry</option>
                  <option value="concrete">Concrete Repair</option>
                  <option value="commercial">Commercial Parking Lot</option>
                  <option value="other">Other / Not Sure</option>
                </select>
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-bold">Project Details</label>
                <Textarea id="message" placeholder="Tell us about your project..." className="min-h-[120px] bg-muted/50 resize-none" />
              </div>
              <Button type="submit" size="lg" className="w-full h-14 text-lg font-bold" disabled={isSubmitting}>
                {isSubmitting ? "Sending Request..." : "Request Free Quote"}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0f172a] text-gray-400 py-16 border-t border-white/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-primary text-white p-2 rounded-sm">
                <HardHat size={24} />
              </div>
              <div className="flex flex-col">
                <span className="font-black text-lg text-white leading-none tracking-tight">KING ROAD</span>
                <span className="font-semibold text-[10px] text-primary leading-none tracking-widest">PAVING LTD.</span>
              </div>
            </div>
            <p className="font-medium leading-relaxed mb-6">
              Central Ontario's trusted paving contractors. Family owned and operated, delivering quality surfaces that stand the test of time.
            </p>
            <div className="flex items-center gap-2 font-bold text-white">
              <Award size={20} className="text-primary" />
              <span>50+ Years Experience</span>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold text-lg mb-6 uppercase tracking-wider">Services</h4>
            <ul className="space-y-3 font-medium">
              <li><a href="#" className="hover:text-primary transition-colors">Asphalt Paving</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Driveway Replacement</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Commercial Parking Lots</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Interlock & Stonework</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Concrete Repair</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Excavation & Grading</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold text-lg mb-6 uppercase tracking-wider">Service Areas</h4>
            <ul className="space-y-3 font-medium">
              <li>Alliston, ON</li>
              <li>Barrie, ON</li>
              <li>Orangeville, ON</li>
              <li>Toronto, ON</li>
              <li>Markham, ON</li>
              <li>Collingwood, ON</li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold text-lg mb-6 uppercase tracking-wider">Contact</h4>
            <ul className="space-y-4 font-medium">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-primary shrink-0 mt-1" />
                <span>Alliston, Ontario<br />Serving Central ON</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-primary shrink-0" />
                <a href="tel:7054455464" className="text-white hover:text-primary transition-colors font-bold">(705) 445-5464</a>
              </li>
            </ul>
            <Button asChild className="mt-8 w-full font-bold">
              <a href="#quote">Get Free Estimate</a>
            </Button>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm font-medium">
          <p>&copy; {new Date().getFullYear()} King Road Paving Ltd. All rights reserved.</p>
          <p>Fully Licensed & Insured</p>
        </div>
      </div>
    </footer>
  );
}

function MobileCallButton() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 p-4 bg-background/95 backdrop-blur-md border-t shadow-[0_-10px_40px_rgba(0,0,0,0.1)] z-50 animate-in slide-in-from-bottom-full duration-500">
      <Button asChild size="lg" className="w-full h-14 text-lg font-black shadow-xl">
        <a href="tel:7054455464" className="flex items-center justify-center gap-2">
          <Phone size={24} />
          CALL NOW — (705) 445-5464
        </a>
      </Button>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-white pb-20 md:pb-0 overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <About />
        <Gallery />
        <Reviews />
        <ServiceArea />
        <Contact />
      </main>
      <Footer />
      <MobileCallButton />
    </div>
  );
}
