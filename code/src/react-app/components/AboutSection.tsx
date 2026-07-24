import { CheckCircle2, Users, Award, Clock } from "lucide-react";

const highlights = [
  { icon: Users, label: "Expert Team", value: "15+" },
  { icon: Award, label: "Projects Done", value: "500+" },
  { icon: Clock, label: "Years Experience", value: "8+" },
];

const features = [
  "Surveillance & Security Systems",
  "Network Infrastructure Setup",
  "Custom Software Development",
  "Website Design & Development",
  "Biometric Access Control",
  "IT Support & Maintenance",
];

export default function AboutSection() {
  return (
    <section className="py-20 lg:py-28 bg-grey-light" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Image/Visual */}
          <div className="relative">
            {/* Main image container */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&auto=format&fit=crop&q=80"
                alt="IT professionals working"
                className="w-full h-[400px] lg:h-[500px] object-cover"
                loading="lazy"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
            </div>

            {/* Floating stats card */}
            <div className="absolute -bottom-8 -right-4 lg:-right-8 bg-white rounded-2xl shadow-xl p-6 border border-grey">
              <div className="flex gap-6">
                {highlights.map((item, index) => (
                  <div key={index} className="text-center">
                    <div className="w-12 h-12 mx-auto bg-orange/10 rounded-xl flex items-center justify-center mb-2">
                      <item.icon className="w-6 h-6 text-orange" />
                    </div>
                    <p className="text-2xl font-bold text-navy font-['Poppins']">{item.value}</p>
                    <p className="text-xs text-grey-dark">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-orange/20 rounded-2xl -z-10" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 border-2 border-navy/20 rounded-2xl -z-10" />
          </div>

          {/* Right - Content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-orange/10 rounded-full px-4 py-2 mb-4">
              <span className="w-2 h-2 bg-orange rounded-full" />
              <span className="text-orange text-sm font-semibold uppercase tracking-wider">About Us</span>
            </div>

            <h2 className="text-3xl lg:text-4xl font-bold text-navy font-['Poppins'] mb-6 leading-tight">
              About Jay Ambe IT Solution
            </h2>

            <p className="text-grey-dark text-lg leading-relaxed mb-6">
              Jay Ambe IT Solution provides reliable and affordable IT solutions for homes, offices and businesses. 
              Our mission is to deliver quality services with customer satisfaction.
            </p>

            <p className="text-grey-dark leading-relaxed mb-8">
              We specialize in surveillance systems, networking, software solutions, websites and IT infrastructure. 
              With years of experience and a dedicated team, we ensure that every project is completed with precision 
              and excellence.
            </p>

            {/* Features list */}
            <div className="grid sm:grid-cols-2 gap-3 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-orange flex-shrink-0" />
                  <span className="text-navy font-medium">{feature}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <a
              href="/about"
              className="inline-flex items-center gap-2 bg-navy text-white px-8 py-4 rounded-full font-semibold shadow-lg shadow-navy/30 hover:bg-navy-light hover:shadow-navy/50 transition-all"
            >
              Learn More About Us
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
