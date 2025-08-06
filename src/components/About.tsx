import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Target, Heart } from "lucide-react";

const About = () => {
  const education = [
    {
      degree: "M.Tech in Computer Science",
      institution: "Amrita Vishwa Vidyapeetham",
      year: "Present",
      status: "current"
    },
    {
      degree: "B.Tech in Computer Engineering",
      institution: "K. J. Somaiya Institute of Technology",
      year: "2021–2025",
      cgpa: "9.35",
      status: "completed"
    },
    {
      degree: "HSC & SSC",
      institution: "The South Indian Association Higher Secondary & Junior College",
      year: "Completed",
      status: "completed"
    }
  ];

  return (
    <section
      id="about"
      className="py-24 relative overflow-hidden bg-black text-white"
    >
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-primary to-purple-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-blue-500 to-primary rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-r from-accent to-primary rounded-full blur-3xl"></div>
      </div>
      



      {/* Floating Shapes */}
      <div className="absolute w-full h-full overflow-hidden z-0">
        <div className="absolute w-10 h-10 bg-blue-400 opacity-20 rounded-full top-1/4 left-1/4 animate-float"></div>
        <div className="absolute w-16 h-16 bg-purple-500 opacity-20 rounded-full top-1/2 right-1/3 animate-float delay-500"></div>
        <div className="absolute w-6 h-6 bg-pink-500 opacity-20 rounded-full bottom-1/4 left-1/3 animate-float delay-1000"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-20 container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 text-white border-white">
            About Me
          </Badge>
          <h2 className=" pb-2 text-4xl lg:text-5xl font-bold bg-gradient-to-r from-pink-500 to-blue-400 bg-clip-text text-transparent mb-6">
            Designing Solutions, Not Just Visuals
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            A passionate AI & Data Science enthusiast dedicated to building intelligent,
            real-world solutions that make a difference.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Mission */}
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/10 rounded-lg">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-white">Mission & Vision</h3>
                  <p className="text-white/70">
                    To leverage cutting-edge AI and machine learning technologies to solve complex real-world problems,
                    particularly in healthcare and data analytics, while continuously learning and innovating in the field.
                  </p>
                </div>
              </div>

              {/* Passion */}
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/10 rounded-lg">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-white">Passion & Values</h3>
                  <p className="text-white/70">
                    Driven by curiosity and a commitment to excellence, I believe in the power of data-driven
                    insights and intelligent automation to create meaningful impact across industries.
                  </p>
                </div>
              </div>
            </div>

            {/* Academic Excellence */}
            <div className="p-6 bg-gradient-to-br from-purple-800 to-indigo-600 rounded-xl text-white">
              <h3 className="text-xl font-semibold mb-3">Academic Excellence</h3>
              <p className="mb-4">
                Maintaining a strong academic record with a CGPA of 9.35 while actively engaging
                in practical projects and industry internships.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="bg-white/10 text-white">Machine Learning</Badge>
                <Badge variant="secondary" className="bg-white/10 text-white">Deep Learning</Badge>
                <Badge variant="secondary" className="bg-white/10 text-white">NLP</Badge>
                <Badge variant="secondary" className="bg-white/10 text-white">Data Analytics</Badge>
              </div>
            </div>
          </div>

          {/* Right Content - Education Timeline */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-white/10 rounded-lg">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-semibold text-white">Educational Journey</h3>
            </div>

            <div className="space-y-6">
              {education.map((edu, index) => (
                <Card key={index} className="bg-white/5 backdrop-blur-sm border border-white/10 shadow-md">
                  <CardContent className="p-6 text-white">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h4 className="font-semibold text-lg mb-1">{edu.degree}</h4>
                        <p className="text-white/70">{edu.institution}</p>
                      </div>
                      <Badge
                        variant={edu.status === "current" ? "default" : "secondary"}
                        className={edu.status === "current" ? "bg-pink-600 text-white" : "bg-white/10 text-white"}
                      >
                        {edu.year}
                      </Badge>
                    </div>
                    {edu.cgpa && (
                      <div className="flex items-center gap-2 mt-3">
                        <span className="text-sm text-white/70">CGPA:</span>
                        <Badge variant="outline" className="font-semibold border-white text-white">
                          {edu.cgpa}
                        </Badge>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
     
    </section>
  );
};

export default About;
