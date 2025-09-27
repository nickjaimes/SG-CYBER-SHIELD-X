import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Brain, 
  Shield, 
  Target, 
  RefreshCw, 
  Globe, 
  UserCheck, 
  Code,
  Zap,
  Network,
  Lock
} from "lucide-react";

const CoreFunctionalities = () => {
  const modules = [
    {
      icon: Brain,
      title: "AI Threat Intelligence (ATI)",
      badge: "Intelligence Core",
      description: "Advanced AI systems that continuously scan global networks, predict attack patterns, and share real-time threat intelligence across all connected nodes.",
      features: [
        "Real-time global threat scanning",
        "Predictive attack modeling",
        "Instant threat intelligence sharing",
        "Pattern recognition across attack vectors"
      ],
      color: "primary"
    },
    {
      icon: Shield,
      title: "Adaptive AI Defense (AAD)",
      badge: "Defense Engine",
      description: "Self-learning immune system that adapts to new threats in real-time, evolving defenses faster than attackers can develop new methods.",
      features: [
        "Real-time learning from attacks",
        "Automatic defense evolution",
        "Behavioral analysis and adaptation",
        "Zero-day threat immunity"
      ],
      color: "accent"
    },
    {
      icon: Target,
      title: "Deception & Counter-AI (DCA)",
      badge: "Counter-Intelligence",
      description: "Sophisticated honeypots and decoys that lure malicious AI systems, study their behavior, and feed defensive models with attack intelligence.",
      features: [
        "AI-powered honeypot networks",
        "Malicious AI behavioral analysis",
        "Counter-attack intelligence gathering",
        "Attacker AI manipulation"
      ],
      color: "warning"
    },
    {
      icon: RefreshCw,
      title: "Resilience & Immunity Layer",
      badge: "Recovery System",
      description: "Ensures system continuity during attacks with instant rollback capabilities, distributed backup systems, and self-healing infrastructure.",
      features: [
        "Instant system rollback",
        "Distributed backup networks",
        "Self-healing infrastructure",
        "Attack-resistant continuity"
      ],
      color: "success"
    },
    {
      icon: Globe,
      title: "Global AI Fusion Center (GAIFC)",
      badge: "Global Network",
      description: "Worldwide network of interconnected AI defense nodes that share intelligence instantly, creating a collective defense greater than the sum of its parts.",
      features: [
        "Global threat intelligence fusion",
        "Instant worldwide alert system",
        "Collective defense learning",
        "Cross-border threat coordination"
      ],
      color: "primary"
    },
    {
      icon: UserCheck,
      title: "Identity Shielding",
      badge: "Identity Protection",
      description: "Comprehensive protection of personal and organizational digital identities against deepfakes, impersonation, and AI-powered identity theft.",
      features: [
        "Deepfake detection and prevention",
        "Identity verification systems",
        "Biometric security layers",
        "Anti-impersonation protocols"
      ],
      color: "accent"
    },
    {
      icon: Code,
      title: "Developer & Supply-Chain Guard",
      badge: "Code Security",
      description: "Protects software development pipelines from AI-injected backdoors, malicious dependencies, and compromised updates.",
      features: [
        "AI-powered code analysis",
        "Supply-chain integrity verification",
        "Backdoor detection systems",
        "Secure development workflows"
      ],
      color: "warning"
    }
  ];

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Badge variant="default" className="mb-4">
            <Zap className="w-4 h-4 mr-2" />
            Core Platform
          </Badge>
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Seven-Layer Defense System
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Each module works in harmony to create an impenetrable shield against 
            AI-powered cyber threats, protecting individuals, businesses, and nations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {modules.map((module, index) => (
            <Card 
              key={index} 
              className="bg-card/80 border-primary/20 backdrop-blur-sm hover:shadow-glow transition-all duration-500 group"
            >
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-gradient-to-r from-primary/20 to-accent/20 rounded-lg border border-primary/30">
                    <module.icon className="w-8 h-8 text-primary group-hover:text-accent transition-colors duration-300" />
                  </div>
                  <Badge variant="outline" className="border-primary/30 text-primary">
                    {module.badge}
                  </Badge>
                </div>
                <CardTitle className="text-2xl group-hover:text-primary transition-colors duration-300">
                  {module.title}
                </CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  {module.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <h4 className="font-semibold text-sm text-primary">Key Capabilities:</h4>
                  <div className="grid grid-cols-1 gap-2">
                    {module.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0"></div>
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Integration Visualization */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border border-primary/30 rounded-2xl p-8">
            <Network className="w-16 h-16 text-primary mx-auto mb-6 animate-cyber-pulse" />
            <h3 className="text-3xl font-bold mb-4">Unified Defense Architecture</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
              All seven modules operate as a single, cohesive defense ecosystem. 
              When one layer detects a threat, all others adapt instantly, creating 
              an unbreakable shield against even the most sophisticated AI attacks.
            </p>
            <div className="flex items-center justify-center gap-2">
              <Lock className="w-5 h-5 text-success" />
              <span className="text-sm font-medium text-success">Real-time Synchronization Active</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoreFunctionalities;