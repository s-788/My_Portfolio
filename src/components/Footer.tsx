import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Github, Linkedin, Mail, Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: "About", href: "#about" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" }
  ];

  const socialLinks = [
    { icon: Github, href: "https://github.com/shrinidhi-maheshwaran", label: "GitHub" },
    { icon: Linkedin, href: "https://linkedin.com/in/shrinidhi-maheshwaran", label: "LinkedIn" },
    { icon: Mail, href: "mailto:shrinidhimaheshwaran@gmail.com", label: "Email" }
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-blue-400 bg-clip-text text-transparent  mb-4">
              Shrinidhi Maheshwaran
            </h3>
            <p className="text-muted-foreground mb-6 max-w-md">
              AI & Data Science enthusiast passionate about building intelligent solutions 
              that make a real-world impact. Always ready for new challenges and collaborations.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <Button
                    key={index}
                    variant="outline"
                    size="icon"
                    asChild
                    className="hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Get In Touch</h4>
            <div className="space-y-3 text-sm">
              <p className="text-muted-foreground">
                Ready to collaborate on innovative AI projects?
              </p>
              <div className="space-y-2">
                <p className="text-muted-foreground">
                  📧 shrinidhimaheshwaran@gmail.com
                </p>
                <p className="text-muted-foreground">
                  📍 Mumbai, India
                </p>
              </div>
              <Button variant="hero" size="sm" className="mt-4">
                Let's Connect
              </Button>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} Shrinidhi Maheshwaran. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;