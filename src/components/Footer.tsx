import Link from "next/link";
import { Mail, Phone, MapPin, Globe, Leaf } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground pt-16 pb-8">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand & About */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/20">
                <Leaf className="w-7 h-7" />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-xl text-secondary-foreground leading-tight">
                  Gandhi Peace Foundation
                </span>
                <span className="text-xs text-secondary-foreground/70 uppercase tracking-wider font-semibold">
                  Since 1963
                </span>
              </div>
            </Link>
            <p className="text-secondary-foreground/80 leading-relaxed text-sm">
              Promoting peace, human rights, environmental sustainability, youth empowerment, and Gandhian values for social development.
            </p>
            <div className="flex items-center gap-4">
              <Link href="#" className="w-10 h-10 rounded-full bg-secondary-foreground/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Globe className="w-5 h-5" />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-secondary-foreground/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Globe className="w-5 h-5" />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-secondary-foreground/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Globe className="w-5 h-5" />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-secondary-foreground/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Globe className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-6">
            <h3 className="font-heading font-bold text-xl border-b-2 border-primary pb-2 inline-block w-fit">Quick Links</h3>
            <ul className="flex flex-col gap-3">
              <li><Link href="/about" className="text-secondary-foreground/80 hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/focus-areas" className="text-secondary-foreground/80 hover:text-primary transition-colors">Focus Areas</Link></li>
              <li><Link href="/programs" className="text-secondary-foreground/80 hover:text-primary transition-colors">Programs & Initiatives</Link></li>
              <li><Link href="/events" className="text-secondary-foreground/80 hover:text-primary transition-colors">Events & Conferences</Link></li>
              <li><Link href="/research" className="text-secondary-foreground/80 hover:text-primary transition-colors">Research & Publications</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-6">
            <h3 className="font-heading font-bold text-xl border-b-2 border-primary pb-2 inline-block w-fit">Contact Us</h3>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-1" />
                <span className="text-secondary-foreground/80 text-sm leading-relaxed">
                  221/223, Deen Dayal Upadhyay Marg, <br /> New Delhi – 110002
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span className="text-secondary-foreground/80 text-sm">
                  011-23237491, 9999486745
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <a href="mailto:gpf18@rediffmail.com" className="text-secondary-foreground/80 text-sm hover:text-primary transition-colors">
                  gpf18@rediffmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col gap-6">
            <h3 className="font-heading font-bold text-xl border-b-2 border-primary pb-2 inline-block w-fit">Newsletter</h3>
            <p className="text-secondary-foreground/80 text-sm">
              Subscribe to our newsletter to receive updates on our programs and initiatives.
            </p>
            <form className="flex flex-col gap-3">
              <Input 
                type="email" 
                placeholder="Your email address" 
                className="bg-secondary-foreground/5 border-secondary-foreground/20 text-secondary-foreground placeholder:text-secondary-foreground/50 focus-visible:ring-primary"
              />
              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                Subscribe Now
              </Button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 pb-24 lg:pb-8 border-t border-secondary-foreground/20 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-secondary-foreground/60">
          <p className="text-center md:text-left">© {new Date().getFullYear()} Gandhi Peace Foundation. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
            <Link href="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="/terms-of-service" className="hover:text-primary transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
