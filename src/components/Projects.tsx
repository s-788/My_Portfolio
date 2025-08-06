import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useEffect } from "react";

const Portfolio = () => {
  const projects = [
    {
      title: "Early Detection of Neurological Disorders",
      description: "Image-based detection system using Convolutional Neural Networks for early diagnosis of neurological conditions.",
      technologies: ["Python", "CNN", "Flask", "Deep Learning", "Medical Imaging"],
      category: "AI/Healthcare",
      image: "/brain.png",
      featured: true
    },
    {
      title: "RFID and GPS Tag Identification",
      description: "IoT-based plant tracking system combining RFID technology with GPS for real-time monitoring and identification.",
      technologies: ["IoT", "RFID", "GPS", "Python", "Real-time Tracking"],
      category: "IoT/Agriculture",
      image: "/rfid.png",
      featured: false
    },
    {
      title: "LangZen - Idiom Learning App",
      description: "Interactive mobile application for language learning focused on idioms and expressions with gamified experience.",
      technologies: ["Flutter", "Dart", "Python", "Flask", "Mobile Development"],
      category: "Mobile/Education",
      image: "/mobile.png",
      featured: true
    },
    {
      title: "Customer Analytics Dashboard",
      description: "Comprehensive analytics platform using Apache Spark for processing large-scale customer data and generating insights.",
      technologies: ["Apache Spark", "Data Analytics", "Python", "Visualization"],
      category: "Data Science",
      image: "/customer.png",
      featured: true
    },
    {
      title: "Credit EDA System",
      description: "Exploratory Data Analysis system for credit risk assessment with advanced statistical modeling and visualization.",
      technologies: ["Python", "Pandas", "Matplotlib", "Statistical Analysis"],
      category: "FinTech",
      image: "/credit.png",
      featured: true
    },
    {
      title: "E-commerce Platform",
      description: "Full-stack e-commerce website with custom features including inventory management and user analytics.",
      technologies: ["React", "Node.js", "MongoDB", "Express", "Full Stack"],
      category: "Web Development",
      image: "/ecommerce.png",
      featured: false
    }
  ];

  return (
    <section id="projects" className="py-24 bg-gradient-to-br from-muted/30 via-background to-muted/50 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-primary to-purple-500 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-blue-500 to-primary rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-r from-accent to-primary rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">Projects</Badge>
          <h2 className="pb-2 text-4xl lg:text-5xl font-bold bg-gradient-to-r from-pink-500 to-blue-400 bg-clip-text text-transparent mb-6">
            Featured Projects & Innovations
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Showcasing real-world solutions across AI, IoT, mobile development, and data science domains.
          </p>
        </div>

        {/* Sliding Projects Container */}
        <div className="relative overflow-hidden">
          <div className="flex animate-slide gap-8 w-max">
            {[...projects, ...projects].map((project, index) => (
              <Card
                key={index}
                className="card-hover shadow-card w-80 flex-shrink-0 relative overflow-hidden border-0 bg-gradient-to-br from-card via-card to-muted/20"
              >
                {/* Background Glow */}
                <div className="absolute inset-0 opacity-5">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary to-transparent rounded-full" />
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-accent to-transparent rounded-full" />
                </div>

                <CardHeader className="pb-4 relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    {/* Image with Glow */}
                    <div className="relative w-20 h-20 shrink-0">
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full blur-xl z-0 pointer-events-none" />
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-contain z-10 relative"
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.src = "/fallback.png";
                        }}
                      />
                    </div>

                    <Badge variant="secondary" className="text-xs bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
                      {project.category}
                    </Badge>
                  </div>

                  <CardTitle className="text-xl mb-2">{project.title}</CardTitle>
                  <p className="text-muted-foreground text-sm">{project.description}</p>
                </CardHeader>

                <CardContent className="pt-0">
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
