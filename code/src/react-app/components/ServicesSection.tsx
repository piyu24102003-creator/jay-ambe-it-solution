import { Link } from "react-router";
import { 
  Camera, 
  Wifi, 
  Globe, 
  Code, 
  Fingerprint, 
  Headphones,
  Video,
  ArrowRight
} from "lucide-react";

const services = [
  {
    icon: Camera,
    title: "CCTV Installation",
    description: "Professional CCTV camera installation for homes, offices, and commercial spaces with HD quality recording and remote monitoring.",
    link: "/services#cctv"
  },
  {
    icon: Video,
    title: "IP Camera Solutions",
    description: "Advanced IP camera systems with cloud storage, mobile viewing, and intelligent motion detection for enhanced security.",
    link: "/services#ip-camera"
  },
  {
    icon: Wifi,
    title: "Networking Solutions",
    description: "Complete networking infrastructure including LAN setup, WiFi installation, server configuration, and network security.",
    link: "/services#networking"
  },
  {
    icon: Globe,
    title: "Website Development",
    description: "Custom, responsive websites designed to showcase your business and drive growth with modern technologies.",
    link: "/services#website"
  },
  {
    icon: Code,
    title: "Software Development",
    description: "Tailored software solutions to automate your business processes, increase efficiency, and reduce operational costs.",
    link: "/services#software"
  },
  {
    icon: Fingerprint,
    title: "Biometric Systems",
    description: "Biometric attendance and access control systems for accurate tracking and enhanced workplace security.",
    link: "/services#biometric"
  },
  {
    icon: Headphones,
    title: "IT Support & Maintenance",
    description: "Reliable 24/7 IT support, system maintenance, troubleshooting, and technical assistance for your business.",
    link: "/services#support"
  },
];

export default function ServicesSection() {
  return (
    <section className="py-20 lg:py-28 bg-white" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-orange/10 rounded-full px-4 py-2 mb-4">
            <span className="w-2 h-2 bg-orange rounded-full" />
            <span className="text-orange text-sm font-semibold uppercase tracking-wider">Our Services</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-navy font-['Poppins'] mb-4">
            What We Offer
          </h2>
          <p className="text-grey-dark max-w-2xl mx-auto text-lg">
            Comprehensive IT solutions tailored to meet your business needs with quality products and expert installation.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative bg-white border border-grey/50 rounded-2xl p-6 lg:p-8 shadow-sm hover:shadow-xl hover:border-orange/30 transition-all duration-300"
            >
              {/* Glassmorphism hover effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-orange/5 to-navy/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="relative">
                {/* Icon */}
                <div className="w-14 h-14 bg-gradient-to-br from-navy to-navy-light rounded-xl flex items-center justify-center mb-5 group-hover:from-orange group-hover:to-orange-dark transition-all duration-300 shadow-lg">
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                
                {/* Content */}
                <h3 className="text-xl font-bold text-navy font-['Poppins'] mb-3 group-hover:text-orange transition-colors">
                  {service.title}
                </h3>
                <p className="text-grey-dark leading-relaxed mb-5">
                  {service.description}
                </p>
                
                {/* Read More Link */}
                <Link
                  to={service.link}
                  className="inline-flex items-center gap-2 text-orange font-semibold text-sm hover:gap-3 transition-all"
                >
                  Read More
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 bg-navy text-white px-8 py-4 rounded-full font-semibold shadow-lg shadow-navy/30 hover:bg-navy-light transition-all"
          >
            View All Services
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
