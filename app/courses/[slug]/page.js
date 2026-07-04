import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";

// Define the static courses data
const coursesData = {
  "foundation": {
    title: "Foundation Course",
    price: "£1,499.00",
    originalPrice: "£1,699.00",
    discount: "Save £200",
    img: "/gen_foundation.png",
    description: "Start your journey in the tattoo industry with our comprehensive Foundation Course. Designed for beginners, this course covers all the essential techniques, hygiene standards, and machine mechanics you need to confidently begin tattooing.",
    modules: ["Hygiene & Health Standards", "Machine Setup & Mechanics", "Line Work Fundamentals", "Basic Shading Techniques"]
  },
  "intermediate": {
    title: "Intermediate Course",
    price: "£1,499.00",
    originalPrice: "£1,699.00",
    discount: "Save £200",
    img: "/gen_intermediate.png",
    description: "Take your skills to the next level. Our Intermediate Course focuses on advanced shading, color packing, and complex design execution. Perfect for artists looking to refine their style and increase their speed and accuracy.",
    modules: ["Advanced Shading & Whip Shading", "Color Packing & Theory", "Stencil Placement for Complex Geometry", "Client Consultation & Custom Designs"]
  },
  "pmu": {
    title: "PMU/Fine Line Crossover Course",
    price: "£999.00",
    originalPrice: "£1,199.00",
    discount: "Save £200",
    img: "/gen_pmu.png",
    description: "Transition smoothly between Permanent Makeup (PMU) and fine line tattooing. This specialized course teaches the delicate techniques required for ultra-fine line work, utilizing PMU principles for stunning, delicate tattoos.",
    modules: ["Fine Line Needle Configurations", "Skin Depth & Pressure Control", "Delicate Script & Micro Realism", "Crossover Tools & Inks"]
  },
  "graduate": {
    title: "Graduate Tattoo Course",
    price: "£3,499.00",
    originalPrice: "£3,999.00",
    discount: "Save £500",
    img: "/gen_graduate.png",
    description: "Our ultimate masterclass. The Graduate Course is an intensive, all-encompassing program designed to take you from a capable artist to an industry professional ready to take on a guaranteed studio role.",
    modules: ["Mastering Large Scale Pieces (Sleeves/Backs)", "Portfolio Building & Studio Etiquette", "Advanced Realism & Portraiture", "Business Management for Tattoo Artists"]
  }
};

export default async function CourseProductPage({ params }) {
  const { slug } = await params;
  const course = coursesData[slug];

  if (!course) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background pt-20">
      {/* Hero Section */}
      <div className="relative h-[40vh] md:h-[60vh] w-full">
        <Image src={course.img} alt={course.title} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-4">
            <div className="inline-block bg-accent text-black px-4 py-1 rounded-full font-bold text-sm mb-6 shadow-lg border border-black/10">
              {course.discount}
            </div>
            <h1 className="font-playfair text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
              {course.title}
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-2xl">
              Professional training with guaranteed studio opportunities upon completion.
            </p>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="flex flex-col lg:flex-row gap-16">
          
          <div className="w-full lg:w-2/3">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-6">Course Overview</h2>
            <div className="w-20 h-1 bg-accent mb-8"></div>
            <p className="text-lg opacity-80 leading-relaxed mb-12">
              {course.description}
            </p>

            <h3 className="font-playfair text-2xl font-bold mb-6">What You Will Learn</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {course.modules.map((module, i) => (
                <div key={i} className="flex items-start gap-4 p-6 bg-foreground/5 rounded-2xl border border-foreground/10">
                  <CheckCircle2 className="text-accent flex-shrink-0 mt-1" />
                  <span className="font-medium opacity-90">{module}</span>
                </div>
              ))}
            </div>

            <div className="bg-foreground/5 p-8 rounded-3xl border border-foreground/10">
              <h3 className="font-playfair text-2xl font-bold mb-4">Why Choose Manchester Tattoo Academy?</h3>
              <ul className="space-y-4 opacity-80">
                <li className="flex items-center gap-3">
                  <CheckCircle2 size={20} className="text-accent" /> Professional Equipment Provided for All Students
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 size={20} className="text-accent" /> Guaranteed Studio Spot Upon Successful Completion
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 size={20} className="text-accent" /> Taught by Industry Leading Master Tattoo Artists
                </li>
              </ul>
            </div>
          </div>

          <div className="w-full lg:w-1/3">
            <div className="sticky top-32 bg-background border border-foreground/10 shadow-2xl rounded-3xl p-8 overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-accent"></div>
              
              <div className="text-center mb-8 pt-4">
                <p className="text-lg line-through opacity-70 mb-2 font-mono">{course.originalPrice}</p>
                <p className="font-bold text-5xl text-accent mb-2">{course.price}</p>
                <p className="text-sm font-bold text-accent">Limited Time Offer - {course.discount}</p>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center py-3 border-b border-foreground/10">
                  <span className="opacity-80">Duration</span>
                  <span className="font-bold">Self-Paced</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-foreground/10">
                  <span className="opacity-80">Level</span>
                  <span className="font-bold">All Levels</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-foreground/10">
                  <span className="opacity-80">Certificate</span>
                  <span className="font-bold">Included</span>
                </div>
              </div>

              <Link href="/booknow" className="w-full flex items-center justify-center gap-3 bg-accent text-black py-5 rounded-xl font-bold text-lg hover:bg-accentHover transition-colors shadow-lg">
                Enroll Now <ArrowRight size={20} />
              </Link>
              
              <p className="text-center text-sm opacity-70 mt-6">
                Pay only £100 deposit today to secure your spot.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
