"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function Home() {
  const heroRef = useRef(null);
  const aboutRef = useRef(null);
  const coursesRef = useRef(null);
  const tasterRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const tl = gsap.timeline();
    tl.fromTo(
      ".hero-text",
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: "power3.out", delay: 0.2 }
    );

    gsap.fromTo(
      aboutRef.current,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        scrollTrigger: { trigger: aboutRef.current, start: "top 80%" }
      }
    );

    gsap.fromTo(
      ".course-card",
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        scrollTrigger: { trigger: coursesRef.current, start: "top 75%" }
      }
    );

    gsap.fromTo(
      tasterRef.current,
      { scale: 0.95, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.8,
        scrollTrigger: { trigger: tasterRef.current, start: "top 80%" }
      }
    );
  }, []);

  const courses = [
    { title: "Foundation Course", price: "£1,499.00", originalPrice: "£1,699.00", discount: "Save £200", img: "/gen_foundation.png", slug: "foundation" },
    { title: "Intermediate Course", price: "£1,499.00", originalPrice: "£1,699.00", discount: "Save £200", img: "/gen_intermediate.png", slug: "intermediate" },
    { title: "PMU/Fine Line Crossover Course", price: "£999.00", originalPrice: "£1,199.00", discount: "Save £200", img: "/gen_pmu.png", slug: "pmu" },
    { title: "Graduate Tattoo Course", price: "£3,499.00", originalPrice: "£3,999.00", discount: "Save £500", img: "/gen_graduate.png", slug: "graduate" },
  ];

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0"
        >
          <source src="/5016932_Tattooer_Draw_3840x2160.mov" />
        </video>
        <div className="absolute inset-0 bg-black/60 z-10"></div>
        <div className="container relative z-20 mx-auto px-4 text-center text-white">
          <h1 className="hero-text font-playfair text-5xl md:text-7xl font-bold mb-6">
            Step Into Professional Tattooing
          </h1>
          <p className="hero-text text-xl md:text-2xl mb-10 max-w-2xl mx-auto opacity-90">
            Guaranteed Studio Opportunities. Your Path Into the Tattoo Industry Starts Here.
          </p>
          <div className="hero-text flex flex-wrap gap-4 justify-center">
            <Link href="/booknow" className="bg-accent text-black px-8 py-4 rounded font-bold text-lg hover:bg-accentHover transition-colors flex items-center gap-2 shadow-lg">
              Book Now <ArrowRight size={20} />
            </Link>
            <Link href="#courses" className="bg-white/10 backdrop-blur text-white px-8 py-4 rounded font-bold text-lg hover:bg-white/20 transition-colors border border-white/30">
              View Courses
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" ref={aboutRef} className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/2 relative h-[500px] rounded-2xl overflow-hidden shadow-2xl border-2 border-accent/20">
              <Image src="/about.webp" alt="About Manchester Tattoo Academy" fill className="object-cover" />
            </div>
            <div className="w-full md:w-1/2">
              <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-6 text-foreground">
                About Us
              </h2>
              <div className="w-20 h-1 bg-accent mb-8"></div>
              <p className="text-lg opacity-80 mb-6 leading-relaxed">
                At our purpose built Manchester Tattoo Academy, we provide a professional and supportive environment for individuals who are serious about developing their skills within the tattoo industry.
              </p>
              <p className="text-lg opacity-80 mb-6 leading-relaxed">
                Whether you are starting from the beginning or building on existing experience, our training is designed to develop strong technical ability, confidence, and a clear understanding of professional tattooing standards.
              </p>
              <p className="text-lg opacity-80 mb-8 leading-relaxed">
                We take a structured and transparent approach, ensuring every student receives focused guidance and a clear progression route throughout their training. Our support continues beyond course completion, helping students transition into professional, self employed practice within the industry.
              </p>
              <ul className="space-y-4 font-bold text-accent">
                <li className="flex items-center gap-3"><CheckCircle2 /> Guaranteed Professional Opportunities</li>
                <li className="flex items-center gap-3"><CheckCircle2 /> Structured and Transparent Approach</li>
                <li className="flex items-center gap-3"><CheckCircle2 /> Expert Coaching and Training</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" ref={coursesRef} className="section-padding bg-foreground/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-4">Our Available Courses</h2>
            <div className="w-20 h-1 bg-accent mx-auto mb-6"></div>
            <p className="text-lg opacity-80 max-w-2xl mx-auto">
              Our tattoo courses are designed to give students an insight into the world of tattooing and to develop the confidence, competence and practical skills in order to pursue a successful career within the tattoo industry.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {courses.map((course, index) => (
              <div key={index} className="course-card bg-background rounded-2xl overflow-hidden shadow-2xl hover:shadow-[0_20px_50px_rgba(255,215,0,0.15)] transition-all duration-500 hover:-translate-y-3 border border-foreground/10 group flex flex-col">
                <div className="relative h-72 w-full overflow-hidden">
                  <Image src={course.img} alt={course.title} fill className="object-cover transform group-hover:scale-125 transition-transform duration-700 ease-out" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none"></div>
                  <div className="absolute top-4 right-4 bg-accent text-black font-bold px-4 py-1 rounded-full text-sm shadow-lg border border-white/20">
                    {course.discount}
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 text-white z-10 pointer-events-none">
                     <p className="text-sm line-through opacity-80 mb-1 font-mono">{course.originalPrice}</p>
                     <p className="font-bold text-3xl text-accent drop-shadow-md">{course.price}</p>
                  </div>
                </div>
                <div className="p-8 flex flex-col flex-grow justify-between bg-foreground/5 relative z-20">
                  <div>
                    <h3 className="font-playfair text-2xl font-bold mb-4 line-clamp-2 text-foreground">{course.title}</h3>
                    <ul className="space-y-3 mb-6 text-sm opacity-90 text-foreground font-medium">
                      <li className="flex items-center gap-3"><CheckCircle2 size={18} className="text-accent flex-shrink-0" /> Equipment Provided</li>
                      <li className="flex items-center gap-3"><CheckCircle2 size={18} className="text-accent flex-shrink-0" /> Studio Spot Guaranteed</li>
                    </ul>
                  </div>
                  <Link href={`/courses/${course.slug}`} className="inline-block w-full text-center bg-accent text-black py-4 rounded-xl font-bold hover:bg-accentHover transition-colors shadow-md">
                    View Course Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
             <Link href="/booknow" className="inline-block bg-background border-2 border-accent text-accent px-8 py-3 rounded font-bold hover:bg-accent hover:text-white transition-colors shadow-lg">
                Pay £100 Deposit
             </Link>
          </div>
        </div>
      </section>

      {/* Free Taster Day Section */}
      <section id="tasterday" className="section-padding bg-foreground text-background overflow-hidden">
        <div className="container mx-auto px-4">
          <div ref={tasterRef} className="flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-1/2 relative group">
               <div className="absolute -inset-6 bg-accent/20 blur-3xl rounded-full opacity-50 group-hover:opacity-100 transition-opacity duration-700"></div>
               <div className="relative h-[600px] w-full rounded-[2.5rem] overflow-hidden border-4 border-accent shadow-[0_0_50px_rgba(255,215,0,0.2)]">
                 <Image src="/main.webp" alt="Taster Day" fill className="object-cover transform group-hover:scale-110 transition-transform duration-1000 ease-out" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none"></div>
               </div>
            </div>
            <div className="w-full lg:w-1/2 relative z-10">
              <div className="inline-block bg-accent/10 text-accent font-bold px-5 py-2 rounded-full mb-6 border border-accent/30 tracking-wide uppercase text-sm">
                100% Free Experience
              </div>
              <h2 className="font-playfair text-5xl md:text-7xl font-bold mb-6 leading-tight">
                Not Sure Yet? <br />
                <span className="text-accent drop-shadow-lg">Try Our Taster Day</span>
              </h2>
              <p className="text-xl opacity-90 mb-10 leading-relaxed max-w-xl">
                Experience the atmosphere of a professional tattoo studio firsthand. Our free taster days allow potential students to get a real feel for the industry before making any commitments.
              </p>
              
              <div className="bg-background/10 backdrop-blur-md rounded-3xl p-8 mb-10 border border-background/20 shadow-2xl">
                <div className="flex items-center gap-6">
                   <div className="w-20 h-20 rounded-2xl bg-accent flex items-center justify-center text-black font-playfair font-bold text-3xl shadow-inner border border-white/40">
                     Sun
                   </div>
                   <div>
                     <p className="text-3xl font-bold text-accent mb-1">Every Sunday</p>
                     <p className="text-lg opacity-80 flex items-center gap-2">
                       <CheckCircle2 size={18} className="text-accent" /> 10:30 AM to 1:30 PM
                     </p>
                   </div>
                </div>
              </div>
              
              <Link href="/booknow" className="inline-block bg-accent text-black px-12 py-5 rounded-full font-bold text-xl hover:bg-white hover:scale-105 transition-all shadow-lg">
                Reserve Your Free Spot
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
