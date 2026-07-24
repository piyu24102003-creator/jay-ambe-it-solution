import { 
  MessageSquare, 
  Search, 
  FileText, 
  Wrench, 
  CheckCircle2, 
  Headphones 
} from "lucide-react";

const steps = [
  {
    icon: MessageSquare,
    title: "Requirement Discussion",
    description: "We listen to understand your needs and objectives."
  },
  {
    icon: Search,
    title: "Site Inspection",
    description: "Our team visits your location to assess the requirements."
  },
  {
    icon: FileText,
    title: "Quotation",
    description: "We provide a detailed and transparent quote for approval."
  },
  {
    icon: Wrench,
    title: "Installation",
    description: "Professional installation by our expert technicians."
  },
  {
    icon: CheckCircle2,
    title: "Testing",
    description: "Thorough testing to ensure everything works perfectly."
  },
  {
    icon: Headphones,
    title: "Support",
    description: "Ongoing support and maintenance for peace of mind."
  },
];

export default function ProcessSection() {
  return (
    <section className="py-20 lg:py-28 bg-white" id="process">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-orange/10 rounded-full px-4 py-2 mb-4">
            <span className="w-2 h-2 bg-orange rounded-full" />
            <span className="text-orange text-sm font-semibold uppercase tracking-wider">Our Process</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-navy font-['Poppins'] mb-4">
            How We Work
          </h2>
          <p className="text-grey-dark max-w-2xl mx-auto text-lg">
            A streamlined process designed to deliver quality results efficiently.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line for desktop */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-orange via-navy to-orange transform -translate-x-1/2" />
          
          {/* Steps */}
          <div className="space-y-8 lg:space-y-0">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`relative lg:flex items-center ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                }`}
              >
                {/* Content */}
                <div className={`lg:w-1/2 ${index % 2 === 0 ? "lg:pr-16 lg:text-right" : "lg:pl-16"}`}>
                  <div className="bg-white border border-grey/50 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow">
                    <div className={`flex items-center gap-4 mb-3 ${index % 2 === 0 ? "lg:flex-row-reverse" : ""}`}>
                      <div className="w-12 h-12 bg-gradient-to-br from-orange to-orange-dark rounded-xl flex items-center justify-center shadow-lg lg:hidden">
                        <step.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <span className="text-orange font-bold text-sm">Step {index + 1}</span>
                        <h3 className="text-xl font-bold text-navy font-['Poppins']">{step.title}</h3>
                      </div>
                    </div>
                    <p className="text-grey-dark">{step.description}</p>
                  </div>
                </div>

                {/* Center Icon (desktop only) */}
                <div className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2 w-16 h-16 bg-gradient-to-br from-orange to-orange-dark rounded-2xl items-center justify-center shadow-xl z-10">
                  <step.icon className="w-7 h-7 text-white" />
                </div>

                {/* Empty space for alternating layout */}
                <div className="hidden lg:block lg:w-1/2" />
              </div>
            ))}
          </div>
        </div>

        {/* Arrow indicators for mobile */}
        <div className="lg:hidden flex flex-col items-center mt-8">
          <div className="flex items-center gap-2 text-navy font-medium">
            <span className="text-orange">●</span>
            <span>From Consultation to Completion</span>
            <span className="text-orange">●</span>
          </div>
        </div>
      </div>
    </section>
  );
}
