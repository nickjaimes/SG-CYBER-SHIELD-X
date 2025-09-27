import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Brain, Eye, Users, Link, TrendingUp } from "lucide-react";

const ThreatLandscape = () => {
  const threats = [
    {
      icon: Brain,
      title: "AI-Powered Phishing",
      severity: "Critical",
      description: "Advanced language models create hyper-personalized phishing attacks that bypass traditional detection.",
      impact: "95% success rate in targeted campaigns",
      color: "destructive"
    },
    {
      icon: Eye,
      title: "Deepfake Identity Theft",
      severity: "High",
      description: "AI-generated audio and video for sophisticated impersonation attacks on executives and families.",
      impact: "400% increase in deepfake crimes",
      color: "warning"
    },
    {
      icon: Users,
      title: "Social Engineering at Scale",
      severity: "Critical",
      description: "Automated AI systems conducting thousands of simultaneous social engineering attacks.",
      impact: "Targeting millions of victims daily",
      color: "destructive"
    },
    {
      icon: Link,
      title: "Supply-Chain Infiltration",
      severity: "Critical",
      description: "AI-assisted backdoors inserted into software updates and third-party dependencies.",
      impact: "Compromising entire ecosystems",
      color: "destructive"
    }
  ];

  const predictions = [
    "AI-generated malware that adapts faster than human response",
    "Quantum-AI hybrid attacks targeting encrypted communications",
    "Autonomous botnets with self-improving capabilities",
    "AI-powered zero-day exploit discovery and deployment",
    "Coordinated AI swarms targeting critical infrastructure"
  ];

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Badge variant="destructive" className="mb-4">
            <AlertTriangle className="w-4 h-4 mr-2" />
            Threat Analysis
          </Badge>
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-destructive to-warning bg-clip-text text-transparent">
            The AI Threat Landscape
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Understanding how cybercriminals weaponize artificial intelligence to threaten 
            innocent people, businesses, and nations worldwide.
          </p>
        </div>

        {/* Current Threats */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold mb-8 text-center">Current AI-Powered Threats</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {threats.map((threat, index) => (
              <Card key={index} className="bg-card/50 border-destructive/20 backdrop-blur-sm hover:shadow-glow transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <threat.icon className="w-8 h-8 text-destructive" />
                    <Badge variant="destructive" className="text-xs">
                      {threat.severity}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl">{threat.title}</CardTitle>
                  <CardDescription className="text-base">
                    {threat.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-4">
                    <div className="text-sm font-medium text-destructive mb-1">Current Impact</div>
                    <div className="text-sm text-muted-foreground">{threat.impact}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Future Predictions */}
        <div className="bg-gradient-to-r from-destructive/5 to-warning/5 border border-destructive/20 rounded-2xl p-8">
          <div className="text-center mb-8">
            <TrendingUp className="w-12 h-12 text-warning mx-auto mb-4" />
            <h3 className="text-3xl font-bold mb-4">3-5 Year Threat Evolution</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Predicted evolution of AI-powered cyber threats if left unchecked by defensive systems.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {predictions.map((prediction, index) => (
              <div 
                key={index} 
                className="bg-background/80 border border-warning/30 rounded-lg p-4 backdrop-blur-sm"
              >
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-warning rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm font-medium">{prediction}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ThreatLandscape;