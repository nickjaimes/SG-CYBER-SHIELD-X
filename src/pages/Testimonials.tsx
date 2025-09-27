import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, Quote, Shield, Building, Globe, Users } from "lucide-react";
import Navigation from "@/components/Navigation";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Dr. Sarah Chen",
      role: "Chief Security Officer",
      company: "TechCorp International",
      avatar: "/placeholder.svg",
      rating: 5,
      quote: "SG CYBER SHIELD X detected and stopped a sophisticated AI-powered supply chain attack that our previous security stack completely missed. The real-time global intelligence sharing is revolutionary.",
      category: "Business",
      impact: "Prevented $2.3M potential breach"
    },
    {
      name: "Marcus Johnson",
      role: "Director of Cybersecurity",
      company: "Regional Health Network",
      avatar: "/placeholder.svg",
      rating: 5,
      quote: "The identity shielding module saved our hospital from a deepfake CEO fraud attempt. The AI recognized subtle voice patterns that would have fooled any human. This technology is years ahead of anything else.",
      category: "Healthcare",
      impact: "Blocked $850K fraud attempt"
    },
    {
      name: "Elena Rodriguez",
      role: "Single Mother & Teacher",
      company: "Personal User",
      avatar: "/placeholder.svg",
      rating: 5,
      quote: "As a single parent, I was terrified of online threats targeting my kids. The Personal Shield gives me peace of mind knowing my family is protected from AI scams and deepfake predators - and it's completely free!",
      category: "Personal",
      impact: "Protected family identity"
    },
    {
      name: "General Robert Hayes",
      role: "Chief Information Officer",
      company: "Defense Department",
      avatar: "/placeholder.svg",
      rating: 5,
      quote: "The Nation Shield deployment protected our critical infrastructure during a coordinated AI botnet attack. The cross-border intelligence coordination was flawless. This is the future of national cybersecurity.",
      category: "Government",
      impact: "Secured critical infrastructure"
    },
    {
      name: "Dr. Amara Okafor",
      role: "Lead DevSecOps Engineer",
      company: "FinTech Innovations",
      avatar: "/placeholder.svg",
      rating: 5,
      quote: "The supply chain guard integration caught malicious AI-generated code in our CI/CD pipeline that was designed to activate months later. The adaptive learning capabilities are mind-blowing.",
      category: "FinTech",
      impact: "Prevented backdoor deployment"
    },
    {
      name: "James Wright",
      role: "Cybersecurity Consultant",
      company: "Independent Expert",
      avatar: "/placeholder.svg",
      rating: 5,
      quote: "I've audited hundreds of security platforms. SG CYBER SHIELD X is the first solution I've seen that's truly built for the AI threat landscape. The deception networks alone are worth the investment.",
      category: "Consulting",
      impact: "Enhanced client protection"
    }
  ];

  const stats = [
    { label: "Organizations Protected", value: "15,000+", icon: Building },
    { label: "Individuals Secured", value: "2.8M+", icon: Users },
    { label: "Threats Neutralized", value: "847K+", icon: Shield },
    { label: "Countries Served", value: "89", icon: Globe }
  ];

  const categoryColors = {
    Business: "primary",
    Healthcare: "accent",
    Personal: "success",
    Government: "warning",
    FinTech: "primary",
    Consulting: "accent"
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">
              <Star className="w-4 h-4 mr-2" />
              Customer Stories
            </Badge>
            <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Protecting Lives & Livelihoods
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Real stories from individuals, businesses, and governments who trust 
              SG CYBER SHIELD X to protect them from AI-powered cyber threats.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
            {stats.map((stat, index) => (
              <Card key={index} className="bg-card/50 backdrop-blur-sm text-center">
                <CardContent className="p-6">
                  <stat.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                  <div className="text-3xl font-bold text-primary mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-card/80 backdrop-blur-sm hover:shadow-glow transition-all duration-300">
                <CardHeader>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                        <AvatarFallback>
                          {testimonial.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-semibold">{testimonial.name}</h4>
                        <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                        <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                      </div>
                    </div>
                    <Badge 
                      variant="outline" 
                      className={`border-${categoryColors[testimonial.category as keyof typeof categoryColors]} text-${categoryColors[testimonial.category as keyof typeof categoryColors]}`}
                    >
                      {testimonial.category}
                    </Badge>
                  </div>
                  
                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </CardHeader>
                
                <CardContent>
                  <div className="relative">
                    <Quote className="w-6 h-6 text-primary/30 absolute -top-2 -left-1" />
                    <blockquote className="text-sm leading-relaxed pl-4 mb-4">
                      {testimonial.quote}
                    </blockquote>
                  </div>
                  
                  <div className="bg-primary/10 border border-primary/30 rounded-lg p-3">
                    <div className="text-xs font-medium text-primary mb-1">Impact:</div>
                    <div className="text-sm text-muted-foreground">{testimonial.impact}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Success Stories by Category */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/30">
              <CardHeader>
                <Building className="w-8 h-8 text-primary mb-3" />
                <CardTitle>Enterprise Success</CardTitle>
                <CardDescription>
                  Fortune 500 companies trust us to protect their digital assets
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div>• 99.8% threat detection accuracy</div>
                  <div>• $50M+ in prevented damages</div>
                  <div>• 40% reduction in security incidents</div>
                  <div>• 24/7 SOC integration</div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-accent/10 to-accent/5 border border-accent/30">
              <CardHeader>
                <Users className="w-8 h-8 text-accent mb-3" />
                <CardTitle>Personal Protection</CardTitle>
                <CardDescription>
                  Millions of families protected from AI-powered scams
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div>• 2.8M+ individuals protected</div>
                  <div>• 156K+ deepfake attempts blocked</div>
                  <div>• 89% user satisfaction rate</div>
                  <div>• Free for all families</div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-warning/10 to-warning/5 border border-warning/30">
              <CardHeader>
                <Globe className="w-8 h-8 text-warning mb-3" />
                <CardTitle>National Security</CardTitle>
                <CardDescription>
                  Governments worldwide deploy our defense systems
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div>• 23 nations protected</div>
                  <div>• Critical infrastructure secured</div>
                  <div>• Cross-border threat coordination</div>
                  <div>• Quantum-safe encryption</div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Call to Action */}
          <div className="bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/20 rounded-2xl p-8 text-center">
            <h2 className="text-3xl font-bold mb-4">Join the Protected Community</h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Don't wait for cybercriminals to target you with AI-powered attacks. 
              Join millions who are already protected by SG CYBER SHIELD X.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
                Start Free Protection
              </button>
              <button className="px-6 py-3 border border-primary/30 text-primary rounded-lg font-medium hover:bg-primary/10 transition-colors">
                Schedule Enterprise Demo
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Testimonials;