import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Cpu, 
  Database, 
  Network, 
  Shield, 
  Globe, 
  Zap,
  Code,
  Lock,
  Monitor,
  Server,
  CloudCog,
  HardDrive
} from "lucide-react";
import Navigation from "@/components/Navigation";

const TechnicalSpecs = () => {
  const architectureComponents = [
    {
      name: "Edge AI Processors",
      icon: Cpu,
      specs: [
        "Custom neural processing units (NPUs)",
        "Real-time inference < 1ms latency",
        "Distributed edge computing nodes",
        "Self-optimizing algorithms"
      ]
    },
    {
      name: "Global Database Mesh",
      icon: Database,
      specs: [
        "Distributed threat intelligence database",
        "Real-time synchronization across continents",
        "Quantum-resistant encryption",
        "Petabyte-scale threat signature storage"
      ]
    },
    {
      name: "Neural Defense Networks",
      icon: Network,
      specs: [
        "Multi-layer perceptron threat detection",
        "Federated learning across global nodes",
        "Adaptive behavioral analysis",
        "Zero-day threat prediction"
      ]
    },
    {
      name: "Quantum-Safe Security",
      icon: Lock,
      specs: [
        "Post-quantum cryptographic algorithms",
        "Multi-signature authentication",
        "Hardware security modules (HSMs)",
        "End-to-end encrypted communications"
      ]
    }
  ];

  const performanceMetrics = [
    { metric: "Threat Detection Speed", value: "< 50ms", description: "Average time to identify new threats" },
    { metric: "Global Sync Latency", value: "< 100ms", description: "Time to share intelligence worldwide" },
    { metric: "False Positive Rate", value: "< 0.01%", description: "Accuracy of threat identification" },
    { metric: "Scalability", value: "10M+ endpoints", description: "Concurrent protected devices" },
    { metric: "Uptime SLA", value: "99.99%", description: "Service availability guarantee" },
    { metric: "Recovery Time", value: "< 30 seconds", description: "System recovery from attacks" }
  ];

  const apiEndpoints = [
    {
      endpoint: "/api/v1/threats/analyze",
      method: "POST",
      description: "Submit data for real-time threat analysis",
      auth: "API Key + OAuth 2.0"
    },
    {
      endpoint: "/api/v1/intelligence/global",
      method: "GET",
      description: "Retrieve global threat intelligence feed",
      auth: "API Key"
    },
    {
      endpoint: "/api/v1/defense/status",
      method: "GET",
      description: "Check defense module status and health",
      auth: "API Key"
    },
    {
      endpoint: "/api/v1/incidents/report",
      method: "POST",
      description: "Report security incidents for analysis",
      auth: "API Key + Digital Signature"
    }
  ];

  const integrations = [
    { name: "SIEM Platforms", tech: "Splunk, QRadar, ArcSight", status: "Native" },
    { name: "EDR Solutions", tech: "CrowdStrike, SentinelOne, Carbon Black", status: "Certified" },
    { name: "Cloud Platforms", tech: "AWS, Azure, GCP, Oracle Cloud", status: "Native" },
    { name: "Network Security", tech: "Palo Alto, Cisco, Fortinet", status: "API" },
    { name: "Identity Management", tech: "Okta, Azure AD, Ping Identity", status: "SAML/OIDC" },
    { name: "DevSecOps", tech: "GitLab, Jenkins, GitHub Actions", status: "Plugin" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">
              <Code className="w-4 h-4 mr-2" />
              Technical Specifications
            </Badge>
            <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Advanced AI Architecture
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Deep technical overview of SG CYBER SHIELD X's distributed AI defense 
              architecture, performance specifications, and integration capabilities.
            </p>
          </div>

          <Tabs defaultValue="architecture" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-8">
              <TabsTrigger value="architecture">Architecture</TabsTrigger>
              <TabsTrigger value="performance">Performance</TabsTrigger>
              <TabsTrigger value="api">API & SDKs</TabsTrigger>
              <TabsTrigger value="integrations">Integrations</TabsTrigger>
            </TabsList>

            <TabsContent value="architecture" className="space-y-8">
              {/* Core Components */}
              <div>
                <h2 className="text-3xl font-bold mb-6">Core Architecture Components</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {architectureComponents.map((component, index) => (
                    <Card key={index} className="bg-card/80 backdrop-blur-sm">
                      <CardHeader>
                        <div className="flex items-center gap-3 mb-2">
                          <div className="p-2 bg-gradient-to-r from-primary/20 to-accent/20 rounded-lg">
                            <component.icon className="w-6 h-6 text-primary" />
                          </div>
                          <CardTitle className="text-xl">{component.name}</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {component.specs.map((spec, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                              <span className="text-sm text-muted-foreground">{spec}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* System Architecture Diagram */}
              <Card className="bg-card/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <Monitor className="w-6 h-6 text-primary" />
                    Global Defense Architecture
                  </CardTitle>
                  <CardDescription>
                    Multi-layered hybrid architecture combining edge computing with centralized intelligence
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-6 bg-primary/10 rounded-lg border border-primary/30">
                      <CloudCog className="w-12 h-12 text-primary mx-auto mb-4" />
                      <h4 className="font-semibold mb-2">Edge Layer</h4>
                      <p className="text-sm text-muted-foreground">
                        Local AI processing, real-time threat detection, minimal latency
                      </p>
                    </div>
                    <div className="text-center p-6 bg-accent/10 rounded-lg border border-accent/30">
                      <Server className="w-12 h-12 text-accent mx-auto mb-4" />
                      <h4 className="font-semibold mb-2">Fusion Layer</h4>
                      <p className="text-sm text-muted-foreground">
                        Regional intelligence hubs, cross-correlation, adaptive learning
                      </p>
                    </div>
                    <div className="text-center p-6 bg-warning/10 rounded-lg border border-warning/30">
                      <Globe className="w-12 h-12 text-warning mx-auto mb-4" />
                      <h4 className="font-semibold mb-2">Global Layer</h4>
                      <p className="text-sm text-muted-foreground">
                        Worldwide threat intelligence, strategic coordination, policy updates
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="performance" className="space-y-6">
              <h2 className="text-3xl font-bold mb-6">Performance Metrics & SLAs</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {performanceMetrics.map((metric, index) => (
                  <Card key={index} className="bg-card/80 backdrop-blur-sm">
                    <CardContent className="p-6 text-center">
                      <div className="text-3xl font-bold text-primary mb-2">{metric.value}</div>
                      <div className="font-medium mb-2">{metric.metric}</div>
                      <div className="text-sm text-muted-foreground">{metric.description}</div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Resource Requirements */}
              <Card className="bg-card/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <HardDrive className="w-6 h-6 text-primary" />
                    Minimum System Requirements
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h4 className="font-semibold mb-4">Edge Node Requirements</h4>
                      <ul className="space-y-2 text-sm">
                        <li>• CPU: 8+ cores, 3.0GHz+ (x86_64 or ARM64)</li>
                        <li>• RAM: 16GB+ (32GB recommended)</li>
                        <li>• Storage: 1TB+ NVMe SSD</li>
                        <li>• Network: 1Gbps+ internet connection</li>
                        <li>• GPU: Optional dedicated AI accelerator</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-4">Client Requirements</h4>
                      <ul className="space-y-2 text-sm">
                        <li>• CPU: Dual-core 2.0GHz+</li>
                        <li>• RAM: 4GB+ (8GB recommended)</li>
                        <li>• Storage: 500MB+ available space</li>
                        <li>• Network: Broadband internet connection</li>
                        <li>• OS: Windows 10+, macOS 10.15+, Linux</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="api" className="space-y-6">
              <h2 className="text-3xl font-bold mb-6">API Documentation & SDKs</h2>
              
              {/* API Endpoints */}
              <Card className="bg-card/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>REST API Endpoints</CardTitle>
                  <CardDescription>
                    RESTful API for integrating with SG CYBER SHIELD X platform
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {apiEndpoints.map((api, index) => (
                      <div key={index} className="p-4 bg-background/50 rounded-lg border border-primary/20">
                        <div className="flex items-center gap-3 mb-2">
                          <Badge variant="outline" className="text-xs">
                            {api.method}
                          </Badge>
                          <code className="text-sm font-mono bg-muted px-2 py-1 rounded">
                            {api.endpoint}
                          </code>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{api.description}</p>
                        <div className="text-xs text-muted-foreground">
                          Authentication: {api.auth}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* SDKs */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { lang: "Python", status: "Stable", version: "v2.1.0" },
                  { lang: "JavaScript", status: "Stable", version: "v2.0.3" },
                  { lang: "Go", status: "Beta", version: "v1.5.1" },
                  { lang: "Rust", status: "Alpha", version: "v0.8.2" }
                ].map((sdk, index) => (
                  <Card key={index} className="bg-card/50 backdrop-blur-sm">
                    <CardContent className="p-6 text-center">
                      <Code className="w-8 h-8 text-primary mx-auto mb-3" />
                      <div className="font-semibold mb-1">{sdk.lang} SDK</div>
                      <div className="text-sm text-muted-foreground mb-2">{sdk.version}</div>
                      <Badge variant="outline" className="text-xs">
                        {sdk.status}
                      </Badge>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="integrations" className="space-y-6">
              <h2 className="text-3xl font-bold mb-6">Platform Integrations</h2>
              
              <div className="space-y-4">
                {integrations.map((integration, index) => (
                  <Card key={index} className="bg-card/80 backdrop-blur-sm">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-semibold mb-1">{integration.name}</h4>
                          <p className="text-sm text-muted-foreground">{integration.tech}</p>
                        </div>
                        <Badge 
                          variant="outline" 
                          className={
                            integration.status === "Native" ? "border-success text-success" :
                            integration.status === "Certified" ? "border-primary text-primary" :
                            "border-accent text-accent"
                          }
                        >
                          {integration.status}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Deployment Options */}
              <Card className="bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/20">
                <CardHeader>
                  <CardTitle>Deployment Options</CardTitle>
                  <CardDescription>
                    Flexible deployment models to meet your organization's requirements
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-4">
                      <CloudCog className="w-10 h-10 text-primary mx-auto mb-3" />
                      <h4 className="font-semibold mb-2">Cloud Native</h4>
                      <p className="text-sm text-muted-foreground">
                        Fully managed SaaS deployment with global coverage
                      </p>
                    </div>
                    <div className="text-center p-4">
                      <Server className="w-10 h-10 text-accent mx-auto mb-3" />
                      <h4 className="font-semibold mb-2">Hybrid</h4>
                      <p className="text-sm text-muted-foreground">
                        Combine on-premise control with cloud intelligence
                      </p>
                    </div>
                    <div className="text-center p-4">
                      <Lock className="w-10 h-10 text-warning mx-auto mb-3" />
                      <h4 className="font-semibold mb-2">On-Premise</h4>
                      <p className="text-sm text-muted-foreground">
                        Complete air-gapped deployment for maximum security
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
};

export default TechnicalSpecs;