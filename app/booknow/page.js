"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { CheckCircle2 } from "lucide-react";

export default function BookNow() {
  const formRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      formRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.2 }
    );
  }, []);

  return (
    <div className="section-padding bg-background min-h-screen flex items-center justify-center">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto bg-foreground/5 rounded-3xl overflow-hidden shadow-2xl border border-foreground/10 flex flex-col md:flex-row">
          
          <div className="w-full md:w-2/5 bg-accent text-black p-10 flex flex-col justify-between">
            <div>
              <h2 className="font-playfair text-3xl font-bold mb-4">Book Your Spot</h2>
              <p className="opacity-90 mb-8">
                Ready to step into professional tattooing? Fill out the form and our team will get back to you shortly.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <CheckCircle2 size={20} /> Professional Coaching
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 size={20} /> Guaranteed Studio Roles
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 size={20} /> Expert Guidance
                </li>
              </ul>
            </div>
            <div className="mt-12">
              <p className="font-bold">Manchester Tattoo Academy</p>
              <p className="opacity-80 text-sm mt-2">Open 7 days a week</p>
            </div>
          </div>

          <div ref={formRef} className="w-full md:w-3/5 p-10 bg-background">
            <h3 className="font-playfair text-2xl font-bold mb-6 text-foreground">Contact Us</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium mb-2 opacity-80">First Name</label>
                  <input type="text" id="firstName" required className="w-full bg-foreground/5 border border-foreground/10 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent transition-all" placeholder="John" />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium mb-2 opacity-80">Last Name</label>
                  <input type="text" id="lastName" required className="w-full bg-foreground/5 border border-foreground/10 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent transition-all" placeholder="Doe" />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2 opacity-80">Email</label>
                  <input type="email" id="email" required className="w-full bg-foreground/5 border border-foreground/10 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent transition-all" placeholder="john@example.com" />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium mb-2 opacity-80">Phone</label>
                  <input type="tel" id="phone" required className="w-full bg-foreground/5 border border-foreground/10 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent transition-all" placeholder="07123 456 789" />
                </div>
              </div>

              <div>
                <label htmlFor="location" className="block text-sm font-medium mb-2 opacity-80">Location</label>
                <input type="text" id="location" required className="w-full bg-foreground/5 border border-foreground/10 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent transition-all" placeholder="Your City" />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium mb-2 opacity-80">Subject</label>
                <select id="subject" required className="w-full bg-foreground/5 border border-foreground/10 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent transition-all appearance-none">
                  <option value="">Select a subject...</option>
                  <option value="Foundation Course">Foundation Course</option>
                  <option value="Intermediate Course">Intermediate Course</option>
                  <option value="PMU Crossover">PMU Fine Line Crossover Course</option>
                  <option value="Graduate Course">Graduate Tattoo Course</option>
                  <option value="Taster Day">Free Taster Day</option>
                  <option value="General Inquiry">General Inquiry</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2 opacity-80">Message</label>
                <textarea id="message" rows={4} required className="w-full bg-foreground/5 border border-foreground/10 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent transition-all resize-none" placeholder="How can we help you?"></textarea>
              </div>

              <button type="submit" className="w-full bg-accent text-black font-bold py-4 rounded-lg hover:bg-accentHover transition-colors shadow-lg">
                Send Message
              </button>
            </form>
          </div>
          
        </div>
      </div>
    </div>
  );
}
