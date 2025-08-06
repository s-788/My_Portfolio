import { Button } from "@/components/ui/button";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center bg-gradient-hero relative overflow-hidden scroll-smooth">
      
      {/* Floating Decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary/20 rounded-full blur-xl floating-animation"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-accent/30 rounded-full blur-lg floating-animation" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-primary-glow/20 rounded-full blur-2xl floating-animation" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between">

          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left mb-12 lg:mb-0">
            <div className="fade-in-up">
              <p className="text-primary-foreground/80 text-lg mb-4">Hello, I'm</p>
              <h1 className=" text-5xl lg:text-7xl font-bold bg-gradient-to-r from-pink-500 to-blue-400 bg-clip-text text-transparent mb-6 text-5xl lg:text-7xl text-primary-foreground mb-6">
                Shrinidhi <span className="gradient-text">Maheshwaran</span>
              </h1>
              <h2 className=" text-2xl font-semibold text-white lg:text-3xl text-primary-foreground/90 mb-6">
                An AI & Data Science Enthusiast
              </h2>
              <p className="text-lg text-primary-foreground/70 mb-8 max-w-2xl">
                Building smart, real-world solutions through Machine Learning, Deep Learning, and NLP.
                Currently pursuing M.Tech in Computer Science with hands-on experience across multiple domains.
              </p>

              <a href="#about">
  <Button variant="hero" size="lg" className="group">
    Get Started
    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
  </Button>
</a>


              {/* Social Links */}
              <div className="flex gap-6 justify-center lg:justify-start mt-8">
                <a href="https://github.com/s-788" target="_blank" rel="noopener noreferrer">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-primary-foreground/70 hover:text-primary-foreground hover:bg-primary-foreground/10"
                  >
                    <Github className="w-5 h-5" />
                  </Button>
                </a>
                <a href="https://linkedin.com/in/shrinidhi-maheshwaran" target="_blank" rel="noopener noreferrer">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-primary-foreground/70 hover:text-primary-foreground hover:bg-primary-foreground/10"
                  >
                    <Linkedin className="w-5 h-5" />
                  </Button>
                </a>
                <a href="shrinidhimaheshwaran@gmail.com">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-primary-foreground/70 hover:text-primary-foreground hover:bg-primary-foreground/10"
                  >
                    <Mail className="w-5 h-5" />
                  </Button>
                </a>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="flex-1 flex justify-center lg:justify-end">
            <div className="relative">
              {/* Profile Container */}
              <div className="relative w-80 h-80 lg:w-96 lg:h-96">

                {/* Background Circle */}
                <div className="absolute inset-0 bg-gradient-accent rounded-full"></div>

                {/* Profile Image */}
                <div className="absolute inset-4 bg-primary-foreground rounded-full flex items-center justify-center overflow-hidden">
                  <img
                    src="/profile.jpg"
                    alt="Shrinidhi Maheshwaran"
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>

                {/* Floating Tags */}
                <div className="absolute -top-4 right-8 bg-card rounded-xl p-3 shadow-float floating-animation">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-accent rounded-full"></div>
                    <span className="text-sm font-medium">AI/ML Engineer</span>
                  </div>
                </div>

                <div className="absolute bottom-8 -left-8 bg-card rounded-xl p-3 shadow-float floating-animation" style={{ animationDelay: '3s' }}>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-primary rounded-full"></div>
                    <span className="text-sm font-medium">Data Science</span>
                  </div>
                </div>

                <div className="absolute top-1/2 -right-12 bg-card rounded-xl p-3 shadow-float floating-animation" style={{ animationDelay: '1.5s' }}>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-primary rounded-full"></div>
                    <span className="text-sm">Software Developer</span>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
