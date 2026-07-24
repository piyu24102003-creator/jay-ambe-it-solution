import { Link } from "react-router";
import { ArrowRight, Shield, Wifi, Monitor, Phone } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy-dark via-navy to-navy-light">
        {/* Animated grid pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
          }}
        />
        
        {/* Floating tech elements */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-orange/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        
        {/* Circuit lines decoration */}
        <svg className="absolute inset-0 w-full h-full opacity-5" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0,50 Q25,30 50,50 T100,50" stroke="white" strokeWidth="0.2" fill="none" />
          <path d="M0,70 Q35,50 70,70 T100,70" stroke="white" strokeWidth="0.2" fill="none" />
          <circle cx="50" cy="50" r="20" stroke="white" strokeWidth="0.1" fill="none" />
          <circle cx="50" cy="50" r="35" stroke="white" strokeWidth="0.1" fill="none" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-white/80 text-sm font-medium">Trusted IT Partner in Vadodara</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white font-['Poppins'] leading-tight mb-6">
              Complete{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange to-orange-light">
                IT Solutions
              </span>{" "}
              For Your Business
            </h1>
            
            <p className="text-lg text-white/70 max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
              We provide CCTV Installation, Networking, Website Development, Software Development, 
              Biometric Systems and Complete IT Support.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                to="/contact"
                className="group inline-flex items-center justify-center gap-2 bg-gradient-to-r from-orange to-orange-dark text-white px-8 py-4 rounded-full font-semibold shadow-xl shadow-orange/30 hover:shadow-orange/50 hover:scale-105 transition-all"
              >
                Contact Us
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm border border-white/30 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/20 transition-all"
              >
                Get Free Consultation
              </Link>
            </div>

            {/* Trust badges */}
            <div className="mt-12 flex flex-wrap gap-6 justify-center lg:justify-start">
              <div className="flex items-center gap-2 text-white/60">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-orange" />
                </div>
                <span className="text-sm">Trusted Service</span>
              </div>
              <div className="flex items-center gap-2 text-white/60">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                  <Phone className="w-5 h-5 text-orange" />
                </div>
                <span className="text-sm">24/7 Support</span>
              </div>
            </div>
          </div>

          {/* Right Content - Service Icons */}
          <div className="hidden lg:block relative">
            <div className="relative w-full aspect-square">
              {/* Central glow */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-40 h-40 bg-orange/30 rounded-full blur-3xl" />
              </div>
              
              {/* Floating service cards */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 glass-card animate-float-slow">
                <ServiceCard icon={<Monitor className="w-6 h-6" />} label="Website Dev" />
              </div>
              <div className="absolute top-1/4 right-0 glass-card animate-float-medium">
                <ServiceCard icon={<Wifi className="w-6 h-6" />} label="Networking" />
              </div>
              <div className="absolute bottom-1/4 right-10 glass-card animate-float-slow">
                <ServiceCard icon={<Shield className="w-6 h-6" />} label="Security" />
              </div>
              <div className="absolute bottom-0 left-1/3 glass-card animate-float-medium">
                <ServiceCard
                  icon={
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="3" />
                      <path d="M12 1v4M12 19v4M1 12h4M19 12h4" />
                    </svg>
                  }
                  label="CCTV"
                />
              </div>
              <div className="absolute top-1/3 left-0 glass-card animate-float-slow">
                <ServiceCard
                  icon={
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="4" y="2" width="16" height="20" rx="2" />
                      <path d="M12 18h.01" />
                    </svg>
                  }
                  label="Software"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" className="w-full">
          <path
            d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,120L0,120Z"
            fill="hsl(210, 20%, 98%)"
          />
        </svg>
      </div>

      <style>{`
        .glass-card {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 1rem;
          padding: 1rem;
        }
        
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        
        @keyframes float-medium {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        .animate-float-slow {
          animation: float-slow 6s ease-in-out infinite;
        }
        
        .animate-float-medium {
          animation: float-medium 4s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}

function ServiceCard({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-3 text-white">
      <div className="w-12 h-12 bg-gradient-to-br from-orange to-orange-dark rounded-xl flex items-center justify-center shadow-lg">
        {icon}
      </div>
      <span className="font-medium text-sm whitespace-nowrap">{label}</span>
    </div>
  );
}
