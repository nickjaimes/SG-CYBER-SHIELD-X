import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ThreatLandscape from "@/components/ThreatLandscape";
import CoreFunctionalities from "@/components/CoreFunctionalities";
import DesignStrategy from "@/components/DesignStrategy";
import DeploymentPlan from "@/components/DeploymentPlan";
import ImpactJustification from "@/components/ImpactJustification";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <Hero />
      <ThreatLandscape />
      <CoreFunctionalities />
      <DesignStrategy />
      <DeploymentPlan />
      <ImpactJustification />
    </div>
  );
};

export default Index;
