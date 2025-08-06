import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Brain, Database, Code, Zap, Globe, Palette } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      title: "Machine Learning & AI",
      icon: Brain,
      color: "text-primary",
      bgColor: "bg-primary/10",
      skills: [
        { name: "Machine Learning", level: 90 },
        { name: "Deep Learning", level: 85 },
        { name: "Natural Language Processing", level: 80 },
        { name: "Computer Vision", level: 75 },
        { name: "Neural Networks", level: 85 }
      ]
    },
    {
      title: "Data Science & Analytics",
      icon: Database,
      color: "text-secondary",
      bgColor: "bg-secondary/10",
      skills: [
        { name: "Data Visualization", level: 90 },
        { name: "Statistical Analysis", level: 85 },
        { name: "Apache Spark", level: 80 },
        { name: "Pandas & NumPy", level: 95 },
        { name: "Exploratory Data Analysis", level: 90 }
      ]
    },
    {
      title: "Programming Languages",
      icon: Code,
      color: "text-accent",
      bgColor: "bg-accent/10",
      skills: [
        { name: "Python", level: 95 },
        { name: "JavaScript", level: 80 },
        { name: "SQL", level: 85 },
        { name: "C++", level: 95 },
        { name: "Java", level: 60 }
      ]
    },
    {
      title: "Frameworks & Tools",
      icon: Zap,
      color: "text-primary",
      bgColor: "bg-primary/10",
      skills: [
        { name: "TensorFlow", level: 85 },
        { name: "PyTorch", level: 80 },
        { name: "Flask", level: 90 },
        { name: "React", level: 85 },
        { name: "Flutter", level: 80 }
      ]
    },
    {
      title: "Web Technologies",
      icon: Globe,
      color: "text-secondary",
      bgColor: "bg-secondary/10",
      skills: [
        { name: "HTML", level: 90 },
        { name: "Tailwind CSS", level: 90 },
        { name: "Node.js", level: 80 },
        { name: "MongoDB", level: 75 },
        { name: "Express.js", level: 80 },
        { name: "REST APIs", level: 85 },
        { name: "React.js", level: 90 },
      ]
    },
    {
      title: "Specialized Skills",
      icon: Palette,
      color: "text-accent",
      bgColor: "bg-accent/10",
      skills: [
        { name: "Chatbot Development", level: 85 },
        { name: "IoT Integration", level: 75 },
        { name: "Mobile App Development", level: 80 },
        { name: "Data Pipeline Design", level: 80 },
        { name: "Model Deployment", level: 75 }
      ]
    }
  ];

  const coreCompetencies = [
    "Machine Learning",
    "Deep Learning",
    "Natural Language Processing",
    "Data Visualization",
    "Artificial Intelligence",
    "Computer Vision",
    "Statistical Analysis",
    "Python Development",
    "Data Pipeline Design",
    "Model Deployment",
    "Web Development",
    "Mobile Development"
  ];

  return (
    <section id="skills" className="py-24 pb-0 bg-muted/30">
       {/* Background Graphics */}
<div className="absolute inset-0 -z-10 overflow-hidden">
  <div className="absolute w-96 h-96 bg-pink-400 opacity-20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-slow top-[-6rem] left-[-6rem]"></div>
  <div className="absolute w-96 h-96 bg-blue-400 opacity-20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-slow bottom-[-6rem] right-[-6rem]"></div>
  <div className="absolute w-[28rem] h-[28rem] bg-gradient-to-br from-accent to-purple-500 opacity-30 rounded-full blur-[120px] left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-spin-slow"></div>
  <div className="absolute inset-0 -z-10 overflow-hidden">
  {/* Glowing Circle 1 */}
  <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full blur-3xl opacity-40 animate-grow"></div>

  {/* Glowing Circle 2 */}
  <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-pink-500 to-yellow-500 rounded-full blur-3xl opacity-40 animate-grow animation-delay-2000"></div>

  {/* Glowing Circle 3 */}
  <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-gradient-to-r from-green-400 to-cyan-500 rounded-full blur-3xl opacity-40 animate-grow animation-delay-4000"></div>
</div>
<div className="absolute top-20 left-10 w-96 h-96 bg-purple-300 opacity-30 rounded-full mix-blend-multiply filter blur-2xl animate-grow"></div>
<div className="absolute top-40 right-0 w-80 h-80 bg-pink-300 opacity-30 rounded-full mix-blend-multiply filter blur-2xl animate-grow animation-delay-2000"></div>
<div className="absolute bottom-20 left-1/3 w-72 h-72 bg-blue-300 opacity-30 rounded-full mix-blend-multiply filter blur-2xl animate-grow animation-delay-4000"></div>

      </div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">Skills & Expertise</Badge>
          <h2 className=" pb-2 text-4xl lg:text-5xl font-bold bg-gradient-to-r from-pink-500 to-blue-400 bg-clip-text text-transparent mb-6">
            Technical Proficiency
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A comprehensive skill set spanning AI, data science, and full-stack development 
            with hands-on experience in cutting-edge technologies.
          </p>
        </div>

        {/* Core Competencies */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-center mb-8">Core Competencies</h3>
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {coreCompetencies.map((skill, index) => (
              <Badge 
                key={index} 
                variant="outline" 
                className="px-4 py-2 text-sm hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
              >
                {skill}
              </Badge>
            ))}
          </div>
        </div>

        {/* Detailed Skills */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Card key={index} className="card-hover shadow-card">
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`p-2 rounded-lg ${category.bgColor}`}>
                      <Icon className={`w-5 h-5 ${category.color}`} />
                    </div>
                    <CardTitle className="text-lg">{category.title}</CardTitle>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <div className="space-y-4">
                    {category.skills.map((skill, skillIndex) => (
                      <div key={skillIndex} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">{skill.name}</span>
                          <span className="text-xs text-muted-foreground">{skill.level}%</span>
                        </div>
                        <Progress value={skill.level} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
        </div>
    </section>
  );
};

export default Skills;