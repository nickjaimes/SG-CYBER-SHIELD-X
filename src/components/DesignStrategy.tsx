import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Layers, 
  Users, 
  Smartphone, 
  Plug, 
  DollarSign, 
  TrendingUp, 
  Shield,
  Globe,
  Building,
  User,
  Monitor,
  Cloud
} from "lucide-react";

const DesignStrategy = () => {
  const architectureComponents = [
    {
      icon: Layers,
      title: "Hybrid Architecture",
      description: "Local edge AI for instant response + Global federated AI hub for collective intelligence",
      details: [
        "Edge AI: Sub-millisecond local threat detection",
        "Global Hub: Worldwide threat intelligence sharing",
        "Federated Learning: Privacy-preserving collective defense",
        "Distributed Processing: No single point of failure"
      ]
    },
    {
      icon: Users,
      title: "Multi-Layer User Access",
      description: "Tailored defense experiences for individuals, businesses, and governments",
      details: [
        "Individual: Simple on/off protection with smart alerts",
        "Business: Advanced dashboards and threat analytics",
        "Government: National security integration and policy tools",
        "Developer: API access and custom integration options"
      ]
    }
  ];

  const userLayers = [
    {
      icon: User,
      title: "Individual Protection",
      badge: "Personal Shield",
      features: ["One-click protection", "Smart threat alerts", "Family safety monitoring", "Identity protection"],
      color: "success"
    },
    {
      icon: Building,
      title: "Business Defense",
      badge: "Enterprise Guard",
      features: ["Advanced analytics", "Team collaboration", "Compliance reporting", "Custom policies"],
      color: "primary"
    },
    {
      icon: Globe,
      title: "Government Security",
      badge: "National Defense",
      features: ["National threat oversight", "Critical infrastructure protection", "Inter-agency coordination", "Policy frameworks"],
      color: "warning"
    }
  ];

  const integrations = [
    { name: "EDR Solutions", icon: Monitor, status: "Native Integration" },
    { name: "SIEM Platforms", icon: Layers, status: "API Ready" },
    { name: "Cloud Providers", icon: Cloud, status: "Multi-Cloud" },
    { name: "Mobile Devices", icon: Smartphone, status: "Cross-Platform" }
  ];

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-background to-secondary/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Badge variant="default" className="mb-4">
            <Layers className="w-4 h-4 mr-2" />
            Architecture & Strategy
          </Badge>
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Design for Global Scale
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A hybrid architecture designed to protect everyone from individuals to nations, 
            while maintaining privacy, accessibility, and ethical standards.
          </p>
        </div>

        {/* Architecture Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
          {architectureComponents.map((component, index) => (
            <Card key={index} className="bg-card/80 border-primary/20 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-gradient-to-r from-primary/20 to-accent/20 rounded-lg border border-primary/30">
                    <component.icon className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">{component.title}</CardTitle>
                    <CardDescription>{component.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {component.details.map((detail, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-sm text-muted-foreground">{detail}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* User Layers */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-center mb-8">Tailored Protection Layers</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {userLayers.map((layer, index) => (
              <Card key={index} className="bg-card/80 border-primary/20 backdrop-blur-sm hover:shadow-glow transition-all duration-300">
                <CardHeader>
                  <div className="text-center">
                    <div className="p-4 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full w-fit mx-auto mb-4 border border-primary/30">
                      <layer.icon className="w-8 h-8 text-primary" />
                    </div>
                    <Badge variant="outline" className="mb-3 border-primary/30">
                      {layer.badge}
                    </Badge>
                    <CardTitle className="text-xl">{layer.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {layer.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <Shield className="w-4 h-4 text-success flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Integration & Accessibility */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Integrations */}
          <Card className="bg-card/80 border-primary/20 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Plug className="w-6 h-6 text-primary" />
                <CardTitle className="text-2xl">Platform Integration</CardTitle>
              </div>
              <CardDescription>
                Seamless integration with existing security infrastructure
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {integrations.map((integration, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg border border-primary/10">
                    <div className="flex items-center gap-3">
                      <integration.icon className="w-5 h-5 text-primary" />
                      <span className="font-medium">{integration.name}</span>
                    </div>
                    <Badge variant="outline" className="text-xs border-success/30 text-success">
                      {integration.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Accessibility & Scaling */}
          <Card className="bg-card/80 border-primary/20 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-center gap-3">
                <TrendingUp className="w-6 h-6 text-primary" />
                <CardTitle className="text-2xl">Global Accessibility</CardTitle>
              </div>
              <CardDescription>
                Designed for universal access and ethical deployment
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-success/10 border border-success/30 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <DollarSign className="w-5 h-5 text-success" />
                    <span className="font-semibold text-success">Free Tier</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Essential protection for individuals and developing nations at no cost
                  </p>
                </div>
                
                <div className="p-4 bg-primary/10 border border-primary/30 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Building className="w-5 h-5 text-primary" />
                    <span className="font-semibold text-primary">Enterprise Modules</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Advanced features and custom integrations for organizations
                  </p>
                </div>
                
                <div className="p-4 bg-accent/10 border border-accent/30 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Globe className="w-5 h-5 text-accent" />
                    <span className="font-semibold text-accent">Ethical Framework</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Privacy-first, defensive-only, transparent and compliant
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default DesignStrategy;