import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import OnboardingModal from "@/components/OnboardingModal";

export default function Onboarding() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="min-h-screen bg-dark flex items-center justify-center p-4">
      <Card className="max-w-md w-full bg-dark-secondary border-gray-700 p-8 text-center">
        <div className="mb-6">
          <i className="fas fa-chart-line text-4xl text-crypto-blue mb-4"></i>
          <h1 className="text-2xl font-bold mb-2">Welcome to MarketIQ Pro</h1>
          <p className="text-gray-400">
            Advanced marketing analytics for traditional and crypto businesses
          </p>
        </div>

        <div className="space-y-4 mb-6">
          <div className="flex items-center text-left space-x-3">
            <i className="fas fa-check-circle text-crypto-green"></i>
            <span className="text-sm">Rule-based AI analysis using free APIs</span>
          </div>
          <div className="flex items-center text-left space-x-3">
            <i className="fas fa-check-circle text-crypto-green"></i>
            <span className="text-sm">Crypto & traditional marketing insights</span>
          </div>
          <div className="flex items-center text-left space-x-3">
            <i className="fas fa-check-circle text-crypto-green"></i>
            <span className="text-sm">Data-driven campaign optimization</span>
          </div>
        </div>

        <div className="space-y-3">
          <Button 
            onClick={() => setShowModal(true)}
            className="w-full bg-crypto-blue hover:bg-blue-600 text-white"
          >
            Create Your First Campaign
          </Button>
          <Link href="/">
            <Button variant="outline" className="w-full border-gray-600 text-gray-300 hover:border-gray-500">
              View Demo Dashboard
            </Button>
          </Link>
        </div>
      </Card>

      <OnboardingModal 
        open={showModal} 
        onOpenChange={setShowModal} 
      />
    </div>
  );
}
