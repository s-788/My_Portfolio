import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarDays, MapPin, Building } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      company: "MASTEK PVT LTD",
      position: "AI Chatbot Developer",
      duration: "Dec 2024 – Apr 2025",
      location: "Remote",
      type: "Internship",
      status: "current",
      description: "Developing AI chatbots and working on real-time projects including Genflow and SDD Creation Bot.",
      achievements: [
        "Implemented conversational AI solutions",
        "Worked on real-time chatbot deployment",
        "Enhanced user interaction experiences"
      ],
      technologies: ["AI", "Chatbot Development", "Python", "NLP"]
    },
    {
      company: "HEXAIND",
      position: "Data Science Intern",
      duration: "June – July 2024",
      location: "Remote",
      type: "Internship",
      status: "completed",
      description: "Worked on customer analytics projects using Apache Spark for large-scale data processing.",
      achievements: [
        "Developed customer segmentation models",
        "Implemented data pipelines using Spark",
        "Created comprehensive analytics dashboards"
      ],
      technologies: ["Apache Spark", "Data Analytics", "Python", "Machine Learning"]
    },
    {
      company: "MotionCut (AICTE)",
      position: "Python Developer Intern",
      duration: "Dec 2023 – Jan 2024",
      location: "Remote",
      type: "Internship",
      status: "completed",
      description: "Focused on Python development and automation projects under AICTE internship program.",
      achievements: [
        "Built automation scripts",
        "Developed web scraping solutions",
        "Created data processing applications"
      ],
      technologies: ["Python", "Automation", "Web Scraping", "Data Processing"]
    },
    {
      company: "Personifwy/1Stop",
      position: "Data Science Intern",
      duration: "May – June 2023",
      location: "Remote",
      type: "Internship",
      status: "completed",
      description: "Developed Credit EDA (Exploratory Data Analysis) System for financial risk assessment.",
      achievements: [
        "Built credit risk assessment models",
        "Performed comprehensive EDA on financial data",
        "Created interactive visualization dashboards"
      ],
      technologies: ["Python", "Pandas", "Matplotlib", "Statistical Analysis", "EDA"]
    },
    {
      company: "RaiseDigital/1Stop",
      position: "Web Development Intern",
      duration: "Mar – Apr 2023",
      location: "Remote",
      type: "Internship",
      status: "completed",
      description: "Developed E-commerce website with custom features and modern user interface.",
      achievements: [
        "Built responsive e-commerce platform",
        "Implemented custom shopping cart features",
        "Integrated payment gateways"
      ],
      technologies: ["React", "Node.js", "MongoDB", "Express", "E-commerce"]
    }
  ];

  return (
    <section id="experience" className="py-24  pb-0 bg-[#0f0f0f] text-white">
  <div className="text-center mb-16">
  <Badge variant="outline" className="mb-4">Experience</Badge>
  <h2 className=" pb-2 text-4xl lg:text-5xl font-bold leading-relaxed bg-gradient-to-r from-pink-500 to-blue-400 bg-clip-text text-transparent mb-6">
      Experience
    </h2>

    <div className="relative border-l-[3px] border-primary pl-6 space-y-12">
      {experiences.map((exp, index) => (
        <div key={index} className="group relative">
          {/* Timeline Dot */}
          <div className="absolute -left-[14px] top-2 w-6 h-6 rounded-full bg-primary group-hover:scale-110 transition duration-300 shadow-lg" />

          {/* Experience Card */}
          <div className="bg-[#1a1a1a]/70 border border-[#2a2a2a] p-6 rounded-xl shadow-md hover:shadow-xl transition-transform duration-300 hover:-translate-y-1 hover:scale-[1.02] backdrop-blur-md">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-2xl font-semibold text-white">{exp.position}</h3>
              <span className="text-sm text-gray-400">{exp.duration}</span>
            </div>

            <p className="text-base text-gray-300 font-medium mb-1 text-left">
              {exp.company} <span className="text-gray-500 text-sm">– {exp.location}</span>
            </p>

            {/* Technology Tags */}
            <div className="flex flex-wrap gap-2 mt-3 mb-3">
              {exp.technologies.map((tech, i) => (
                <span
                  key={i}
                  className="text-xs font-medium bg-gradient-to-r from-primary to-secondary text-white px-3 py-1 rounded-full"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Show More */}
            <details className="text-sm mt-3 cursor-pointer text-left">
              <summary className="text-gray-400 hover:text-primary underline underline-offset-4 transition duration-200">
                View Responsibilities
              </summary>
              <ul className="mt-2 list-disc list-inside space-y-1 text-gray-300">
                {exp.achievements.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </details>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>


  );
};

export default Experience;