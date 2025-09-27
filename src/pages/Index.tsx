import Hero from "@/components/Hero";
import ThreatLandscape from "@/components/ThreatLandscape";
import CoreFunctionalities from "@/components/CoreFunctionalities";
import DesignStrategy from "@/components/DesignStrategy";
import DeploymentPlan from "@/components/DeploymentPlan";
import ImpactJustification from "@/components/ImpactJustification";

const Index = () => {
  return (
    <main className="bg-background text-foreground">
      <Hero />
      <ThreatLandscape />
      <CoreFunctionalities />
      <DesignStrategy />
      <DeploymentPlan />
      <ImpactJustification />
    </main>
  );
};

export default Index;
