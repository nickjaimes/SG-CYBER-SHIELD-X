import { Check, Shield, Building, Globe } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";

const Pricing = () => {
  const plans = [
    {
      name: "Personal Shield",
      icon: Shield,
      price: "Free",
      period: "forever",
      description: "Essential protection for individuals and families",
      badge: "Most Popular",
      color: "primary",
      features: [
        "Real-time threat monitoring",
        "Basic identity protection",
        "Email & social media scanning",
        "Mobile device security",
        "Community threat intelligence",
        "24/7 automated protection",
        "Basic support"
      ]
    },
    {
      name: "Business Defense",
      icon: Building,
      price: "$49",
      period: "per employee/month",
      description: "Comprehensive protection for businesses and organizations",
      badge: "Recommended",
      color: "accent",
      features: [
        "All Personal Shield features",
        "Advanced threat intelligence",
        "Supply chain monitoring",
        "Employee identity shielding",
        "Custom security policies",
        "Admin dashboard & analytics",
        "Priority support",
        "Incident response team",
        "Compliance reporting",
        "API access"
      ]
    },
    {
      name: "Nation Shield",
      icon: Globe,
      price: "Custom",
      period: "enterprise pricing",
      description: "Government-grade protection for critical infrastructure",
      badge: "Enterprise",
      color: "warning",
      features: [
        "All Business Defense features",
        "National threat intelligence",
        "Critical infrastructure protection",
        "Cross-border coordination",
        "Dedicated AI fusion center",
        "Custom defense modules",
        "24/7 security operations center",
        "Dedicated account manager",
        "Custom SLA agreements",
        "On-premise deployment options",
        "White-label solutions"
      ]
    }
  ];

  const addOns = [
    {
      name: "Advanced AI Training",
      price: "$99/month",
      description: "Custom AI model training on your specific threat landscape"
    },
    {
      name: "Penetration Testing",
      price: "$299/month",
      description: "Monthly AI-powered penetration testing and vulnerability assessment"
    },
    {
      name: "Incident Response",
      price: "$199/month",
      description: "Dedicated incident response team with 15-minute response time"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">
              <Shield className="w-4 h-4 mr-2" />
              Pricing Plans
            </Badge>
            <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Protection for Everyone
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              From individual protection to national defense - choose the shield that fits your needs. 
              All plans include our core AI-powered threat detection and global intelligence sharing.
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {plans.map((plan, index) => (
              <Card 
                key={index} 
                className={`relative bg-card/80 backdrop-blur-sm border-2 transition-all duration-300 hover:shadow-glow ${
                  plan.name === "Business Defense" 
                    ? "border-accent scale-105" 
                    : "border-primary/20 hover:border-primary/40"
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge variant="default" className="bg-accent text-accent-foreground">
                      {plan.badge}
                    </Badge>
                  </div>
                )}
                
                <CardHeader className="text-center pb-4">
                  <div className="p-3 bg-gradient-to-r from-primary/20 to-accent/20 rounded-lg border border-primary/30 w-fit mx-auto mb-4">
                    <plan.icon className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <CardDescription className="text-base">
                    {plan.description}
                  </CardDescription>
                  <div className="pt-4">
                    <div className="text-4xl font-bold text-primary">{plan.price}</div>
                    <div className="text-sm text-muted-foreground">{plan.period}</div>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button 
                    className="w-full" 
                    variant={plan.name === "Business Defense" ? "cyber" : "outline"}
                    size="lg"
                  >
                    {plan.price === "Custom" ? "Contact Sales" : "Get Protected"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Add-ons */}
          <div className="mb-16">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-4">Optional Add-ons</h2>
              <p className="text-muted-foreground">
                Enhance your protection with specialized security services
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {addOns.map((addon, index) => (
                <Card key={index} className="bg-card/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-lg">{addon.name}</CardTitle>
                    <div className="text-2xl font-bold text-primary">{addon.price}</div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      {addon.description}
                    </p>
                    <Button variant="outline" className="w-full">
                      Add to Plan
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* FAQ */}
          <div className="bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/20 rounded-2xl p-8">
            <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  q: "Is the Personal Shield really free forever?",
                  a: "Yes, we believe cybersecurity is a human right. Basic protection will always be free for individuals."
                },
                {
                  q: "How does the global intelligence sharing work?",
                  a: "All threat data is anonymized and shared across our network to protect everyone while maintaining privacy."
                },
                {
                  q: "Can I upgrade or downgrade my plan anytime?",
                  a: "Absolutely. Changes take effect immediately and we'll prorate any billing adjustments."
                },
                {
                  q: "What happens if a threat gets through?",
                  a: "Our incident response team immediately contains the threat and strengthens defenses to prevent recurrence."
                }
              ].map((faq, index) => (
                <div key={index} className="space-y-2">
                  <h4 className="font-semibold">{faq.q}</h4>
                  <p className="text-sm text-muted-foreground">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Pricing;