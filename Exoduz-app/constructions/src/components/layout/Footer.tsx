import Link from "next/link";
import { Instagram, Linkedin, Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import Logo from "@/components/ui/Logo";

export default function Footer() {
  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <Link href="/" className="inline-block mb-6">
              <Logo className="h-12 w-auto" />
            </Link>
            <p className="text-text-light/80 mb-6 leading-relaxed">
              EXODUZ CIVIL CONSTRUCTION NG.LTD. is a premier luxury residential and commercial construction company based in Lagos, Nigeria.
            </p>
            <div className="flex space-x-4">
              <a href="https://wa.link/zsheho" target="_blank" rel="noopener noreferrer" className="bg-white/10 p-2 rounded-full hover:bg-accent-hover transition-colors">
                <MessageCircle size={20} />
              </a>
              <a href="https://instagram.com/exoduz_civil_construction" target="_blank" rel="noopener noreferrer" className="bg-white/10 p-2 rounded-full hover:bg-accent-hover transition-colors">
                <Instagram size={20} />
              </a>
              <a href="mailto:exoduzcivilconstruction@gmail.com" className="bg-white/10 p-2 rounded-full hover:bg-accent-hover transition-colors">
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 border-b border-accent/30 pb-2 inline-block">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link href="/" className="text-text-light/80 hover:text-accent-hover transition-colors">Home</Link></li>
              <li><Link href="/about" className="text-text-light/80 hover:text-accent-hover transition-colors">About Us</Link></li>
              <li><Link href="/services" className="text-text-light/80 hover:text-accent-hover transition-colors">Our Services</Link></li>
              <li><Link href="/projects" className="text-text-light/80 hover:text-accent-hover transition-colors">Projects Portfolio</Link></li>
              <li><Link href="/contact" className="text-text-light/80 hover:text-accent-hover transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-6 border-b border-accent/30 pb-2 inline-block">Services</h4>
            <ul className="space-y-3">
              <li className="text-text-light/80">Luxury Residential</li>
              <li className="text-text-light/80">Commercial Construction</li>
              <li className="text-text-light/80">Project Management</li>
              <li className="text-text-light/80">Estate Development</li>
              <li className="text-text-light/80">Interior Finishing</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6 border-b border-accent/30 pb-2 inline-block">Get In Touch</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="text-accent shrink-0 mt-1" size={18} />
                <span className="text-text-light/80">Wonder Court, Lagos, Nigeria</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="text-accent shrink-0" size={18} />
                <span className="text-text-light/80">+234 803 897 4583</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="text-accent shrink-0" size={18} />
                <span className="text-text-light/80">exoduzcivilconstruction@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-text-light/60 text-sm">
          <p>© {new Date().getFullYear()} EXODUZ CIVIL CONSTRUCTION NG.LTD. (RC: 1785538). All rights reserved.</p>
          <p className="mt-2">Building Luxury Homes Across Lagos.</p>
        </div>
      </div>
    </footer>
  );
}
