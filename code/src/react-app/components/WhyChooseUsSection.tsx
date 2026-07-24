import { 
  Users, 
  IndianRupee, 
  Award, 
  Zap, 
  Clock, 
  Heart 
} from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Experienced Professionals",
    description: "Our team consists of skilled technicians with years of industry experience."
  },
  {
    icon: IndianRupee,
    title: "Affordable Pricing",
    description: "Quality services at competitive prices that fit your budget."
  },
  {
    icon: Award,
    title: "Quality Products",
    description: "We use only top-quality branded products for all installations."
  },
  {
    icon: Zap,
    title: "Fast Installation",
    description: "Quick and efficient installation with minimal disruption to your work."
  },
  {
    icon: Clock,
    title: "24×7 Technical Support",
    description: "Round-the-clock support to address any issues promptly."
  },
  {
    icon: Heart,
    title: "Customer Satisfaction",
    description: "Your satisfaction is our priority - we go the extra mile to deliver excellence."
  },
];

export default function WhyChooseUsSection() {
  return (
    <section className="py-20 lg:py-28 bg-grey-light" id="why-choose-us">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-orange/10 rounded-full px-4 py-2 mb-4">
            <span className="w-2 h-2 bg-orange rounded-full" />
            <span className="text-orange text-sm font-semibold uppercase tracking-wider">Why Choose Us</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-navy font-['Poppins'] mb-4">
            Why Jay Ambe IT Solution?
          </h2>
          <p className="text-grey-dark max-w-2xl mx-auto text-lg">
            We are committed to delivering exceptional IT services that exceed your expectations.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-6 lg:p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-transparent hover:border-orange/20"
            >
              {/* Icon with animated background */}
              <div className="relative mb-5">
                <div className="w-16 h-16 bg-gradient-to-br from-orange/10 to-orange/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <feature.icon className="w-8 h-8 text-orange" />
                </div>
                {/* Decorative ring */}
                <div className="absolute -inset-1 bg-orange/10 rounded-2xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity" />
              </div>
              
              {/* Content */}
              <h3 className="text-xl font-bold text-navy font-['Poppins'] mb-3">
                {feature.title}
              </h3>
              <p className="text-grey-dark leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
