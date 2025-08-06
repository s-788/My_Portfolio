"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Mail, Github, Linkedin, MapPin, Phone, Send } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
  const fd = new FormData();
  fd.append("name", formData.name);
  fd.append("email", formData.email);
  fd.append("subject", formData.subject);
  fd.append("message", formData.message);

  const response = await fetch("https://script.google.com/macros/s/AKfycbwvNyEsw0owFcqGJrp3lkgpZeqHrSZEo_RY08LD66sgMfk0n6uv-idQl6EZjKr9QDG8IA/exec", {
    method: "POST",
    body: fd,
  });

  if (response.ok) {
    alert("Message sent successfully!");
  } else {
    alert("Failed to send message.");
  }
} catch (error) {
  console.error("Error submitting form:", error);
  alert("Something went wrong.");
}

  };

  return (
    <section id="contact" className=" relative py-24 bg-background overflow-hidden">
      <div
    className="absolute inset-0 bg-[radial-gradient(#dbeafe_1px,transparent_1px)] [background-size:16px_16px] opacity-20 pointer-events-none"
    aria-hidden="true"
  ></div>
  {/* Optional: Gradient Overlay */}
  <div
    className="absolute inset-0 bg-gradient-to-br from-blue-100 via-transparent to-pink-100 opacity-10 pointer-events-none"
    aria-hidden="true"
  ></div>
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">Get In Touch</Badge>
          <h2 className="pb-2 text-4xl lg:text-5xl font-bold leading-relaxed bg-gradient-to-r from-pink-500 to-blue-400 bg-clip-text text-transparent mb-6">
            Let's Build Something Amazing Together
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to collaborate on innovative AI and data science projects? 
            I'm always excited to discuss new opportunities and challenges.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-6">Let's Connect</h3>
              <p className="text-muted-foreground mb-8">
                Whether you're looking for collaboration on AI projects, need consultation 
                on data science solutions, or want to discuss opportunities in machine learning, 
                I'd love to hear from you.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="font-medium">Mumbai, India</p>
                </div>
              </div>
            </div>

            <Card className="bg-gradient-primary text-primary-foreground">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-3 h-3 bg-accent rounded-full animate-pulse"></div>
                  <span className="font-semibold">Available for Opportunities</span>
                </div>
                <p className="text-primary-foreground/90 text-sm">
                  Currently seeking full-time opportunities in AI/ML engineering, 
                  data science, and related roles. Open to remote and hybrid positions.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="text-xl">Send a Message</CardTitle>
            </CardHeader>
            <CardContent>
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Name</label>
                      <Input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Email</label>
                      <Input
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your.email@example.com"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Subject</label>
                    <Input
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="What's this about?"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Message</label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project or opportunity..."
                      className="min-h-32"
                      required
                    />
                  </div>
                  <Button type="submit" variant="hero" size="lg" className="w-full" disabled={loading}>
                    <Send className="w-5 h-5 mr-2" />
                    {loading ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              ) : (
                <div className="text-center py-6 text-green-600 font-medium">
                  ✅ Message sent successfully. I'll get back to you soon!
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
