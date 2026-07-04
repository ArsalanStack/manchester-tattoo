import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-16 border-t-4 border-accent">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 relative overflow-hidden rounded-full border border-accent bg-black flex-shrink-0">
              <Image src="/logo.webp" alt="Manchester Tattoo Academy Logo" fill className="object-cover p-1" />
            </div>
            <h3 className="font-playfair text-2xl font-bold">Manchester Tattoo Academy</h3>
          </div>
          <p className="opacity-80 mb-6">
            In partnership with The Liverpool Tattoo Academy.
          </p>
          <p className="opacity-80 max-w-sm mb-6">
            Step Into Professional Tattooing with Guaranteed Studio Opportunities. Your Path Into the Tattoo Industry Starts Here.
          </p>
          <div className="flex items-center gap-4">
            <a href="https://www.facebook.com/profile.php?id=61559192262719" target="_blank" rel="noopener noreferrer" className="p-2 bg-background/10 rounded-full hover:bg-accent hover:text-white transition-colors" aria-label="Facebook">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
              </svg>
            </a>
            <a href="https://www.instagram.com/manchestertattooacademyltd?utm_source=qr&igsh=aDY0a2FhOTl1am14" target="_blank" rel="noopener noreferrer" className="p-2 bg-background/10 rounded-full hover:bg-accent hover:text-white transition-colors" aria-label="Instagram">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
              </svg>
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-playfair text-xl font-bold mb-6 text-accent">Contact Details</h4>
          <ul className="space-y-4 opacity-80">
            <li>
              <strong>Location:</strong><br />
              3rd Floor, Cheetwood House, Newton Street, Northern Quarter, Manchester M1 1FZ
            </li>
            <li>
              <strong>Email:</strong><br />
              <a href="mailto:manchestertattooacademy@gmail.com" className="hover:text-accent transition-colors">
                manchestertattooacademy@gmail.com
              </a>
            </li>
            <li>
              <strong>Phone:</strong><br />
              <a href="tel:07503007009" className="hover:text-accent transition-colors">
                07503 007 009
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-playfair text-xl font-bold mb-6 text-accent">Academy Hours</h4>
          <ul className="space-y-4 opacity-80 mb-8">
            <li>
              <strong>Monday to Friday:</strong><br />
              10am to 6pm (Times Vary)
            </li>
            <li>
              <strong>Academy Studio:</strong><br />
              Open 7 days (Times Vary)
            </li>
          </ul>
          
          <Link href="/booknow" className="inline-block bg-accent text-black px-8 py-3 rounded font-bold hover:bg-accentHover transition-colors shadow-md">
            Book Now
          </Link>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-12 pt-8 border-t border-background/20 text-center opacity-60">
        <p>&copy; {new Date().getFullYear()} Manchester Tattoo Academy. All rights reserved.</p>
      </div>
    </footer>
  );
}
