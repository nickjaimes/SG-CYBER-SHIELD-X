import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Rocket, 
  Users, 
  Building2, 
  Globe, 
  Shield,
  CheckCircle,
  Clock,
  TrendingUp,
  Zap
} from "lucide-react";

const DeploymentPlan = () => {
  const phases = [
    {
      phase: "Phase 1",
      title: "Prototype & Pilot",
      duration: "6-12 months",
      icon: Users,
      status: "Planning",
      description: "Develop core platform and deploy with select communities and early adopters",
      objectives: [
        "Build MVP with core ATI and AAD modules",
        "Deploy with 5-10 pilot communities",
        "Establish initial threat intelligence feeds",
        "Validate core defense mechanisms",
        "Gather user feedback and iterate"
      ],
      deliverables: [
        "Functional SG CYBER SHIELD X prototype",
        "Pilot deployment infrastructure",
        "Initial threat detection algorithms",
        "User interface for basic protection"
      ],
      metrics: [
        "100% uptime for pilot deployments",
        "Sub-second threat detection response",
        "95%+ user satisfaction rating",
        "Zero false positive rate below 1%"
      ]
    },
    {
      phase: "Phase 2",
      title: "Critical Infrastructure",
      duration: "12-18 months",
      icon: Building2,
      status: "Ready",
      description: "Expand to protect hospitals, utilities, and essential services",
      objectives: [
        "Deploy DCA and Resilience modules",
        "Integrate with critical infrastructure",
        "Establish government partnerships",
        "Scale to protect 100+ organizations",
        "Implement compliance frameworks"
      ],
      deliverables: [
        "Enterprise-grade security platform",
        "Critical infrastructure integrations",
        "Government compliance certifications",
        "24/7 security operations center"
      ],
      metrics: [
        "99.9% infrastructure protection uptime",
        "Zero successful attacks on protected systems",
        "10+ government partnerships established",
        "1M+ individuals protected indirectly"
      ]
    },
    {
      phase: "Phase 3",
      title: "Global AI Fusion Center",
      duration: "18-24 months",
      icon: Globe,
      status: "Future",
      description: "Launch worldwide threat intelligence sharing network",
      objectives: [
        "Deploy GAIFC across 50+ countries",
        "Establish international partnerships",
        "Launch real-time global threat sharing",
        "Implement cross-border protocols",
        "Scale to millions of users"
      ],
      deliverables: [
        "Global threat intelligence network",
        "International cooperation framework",
        "Multi-language platform support",
        "Regional data compliance systems"
      ],
      metrics: [
        "50+ countries actively sharing intelligence",
        "Sub-100ms global threat propagation",
        "10M+ users under protection",
        "99.99% global network availability"
      ]
    },
    {
      phase: "Phase 4",
      title: "Universal Shield Service",
      duration: "24+ months",
      icon: Shield,
      status: "Vision",
      description: "Become the global standard for AI-powered cybersecurity",
      objectives: [
        "Deploy all seven defense modules globally",
        "Achieve universal accessibility",
        "Establish as humanitarian service",
        "Protect 1B+ global users",
        "Maintain ethical leadership"
      ],
      deliverables: [
        "Complete SG CYBER SHIELD X ecosystem",
        "Universal access infrastructure",
        "Global humanitarian cybersecurity framework",
        "Next-generation AI defense capabilities"
      ],
      metrics: [
        "1B+ individuals protected globally",
        "99.999% attack prevention rate",
        "Zero AI-powered attack successes",
        "Universal accessibility achieved"
      ]
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Planning": return "warning";
      case "Ready": return "primary";
      case "Future": return "accent";
      case "Vision": return "success";
      default: return "default";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Planning": return Clock;
      case "Ready": return CheckCircle;
      case "Future": return TrendingUp;
      case "Vision": return Zap;
      default: return Clock;
    }
  };

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Badge variant="default" className="mb-4">
            <Rocket className="w-4 h-4 mr-2" />
            Global Deployment Strategy
          </Badge>
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Four-Phase World Protection Plan
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A carefully orchestrated global deployment strategy designed to scale from 
            local communities to worldwide protection, ensuring no one is left vulnerable 
            to AI-powered cyber threats.
          </p>
        </div>

        <div className="space-y-8">
          {phases.map((phase, index) => {
            const StatusIcon = getStatusIcon(phase.status);
            
            return (
              <Card 
                key={index} 
                className="bg-card/80 border-primary/20 backdrop-blur-sm hover:shadow-glow transition-all duration-500"
              >
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-gradient-to-r from-primary/20 to-accent/20 rounded-lg border border-primary/30">
                        <phase.icon className="w-8 h-8 text-primary" />
                      </div>
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <Badge variant="outline" className="border-primary/30 text-primary font-mono">
                            {phase.phase}
                          </Badge>
                          <Badge variant={getStatusColor(phase.status) as any} className="text-xs">
                            <StatusIcon className="w-3 h-3 mr-1" />
                            {phase.status}
                          </Badge>
                        </div>
                        <CardTitle className="text-2xl">{phase.title}</CardTitle>
                        <CardDescription className="text-base">
                          {phase.description}
                        </CardDescription>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">{phase.duration}</div>
                      <div className="text-sm text-muted-foreground">Timeline</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* Objectives */}
                    <div>
                      <h4 className="font-semibold text-primary mb-3">Key Objectives</h4>
                      <div className="space-y-2">
                        {phase.objectives.map((objective, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <CheckCircle className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-muted-foreground">{objective}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Deliverables */}
                    <div>
                      <h4 className="font-semibold text-accent mb-3">Core Deliverables</h4>
                      <div className="space-y-2">
                        {phase.deliverables.map((deliverable, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-sm text-muted-foreground">{deliverable}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Success Metrics */}
                    <div>
                      <h4 className="font-semibold text-warning mb-3">Success Metrics</h4>
                      <div className="space-y-2">
                        {phase.metrics.map((metric, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <TrendingUp className="w-4 h-4 text-warning mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-muted-foreground">{metric}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Action Button */}
                    <div className="flex flex-col justify-center">
                      <Button 
                        variant={phase.status === "Planning" ? "cyber" : "shield"} 
                        className="w-full mb-3"
                        disabled={phase.status === "Future" || phase.status === "Vision"}
                      >
                        {phase.status === "Planning" ? "Begin Phase" : 
                         phase.status === "Ready" ? "Deploy Now" : 
                         "Coming Soon"}
                      </Button>
                      <div className="text-center">
                        <div className="text-xs text-muted-foreground">Phase Status</div>
                        <div className={`text-sm font-medium ${
                          phase.status === "Planning" ? "text-warning" :
                          phase.status === "Ready" ? "text-primary" :
                          phase.status === "Future" ? "text-accent" :
                          "text-success"
                        }`}>
                          {phase.status === "Planning" ? "In Development" :
                           phase.status === "Ready" ? "Ready to Deploy" :
                           phase.status === "Future" ? "Planning Stage" :
                           "Long-term Vision"}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border border-primary/30 rounded-2xl p-8">
            <Shield className="w-16 h-16 text-primary mx-auto mb-6 animate-glow-pulse" />
            <h3 className="text-3xl font-bold mb-4">Ready to Begin Global Protection</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
              The threat is real, the technology is ready, and the world needs protection now. 
              Join us in building the first truly global AI defense system.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="cyber" size="lg">
                <Rocket className="w-5 h-5 mr-2" />
                Launch Pilot Program
              </Button>
              <Button variant="shield" size="lg">
                <Globe className="w-5 h-5 mr-2" />
                Join Global Partnership
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DeploymentPlan;