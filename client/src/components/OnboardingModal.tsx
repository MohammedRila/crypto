import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

interface OnboardingModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

type BusinessType = "ecommerce" | "crypto-project" | "nft" | "defi";

export default function OnboardingModal({ open, onOpenChange }: OnboardingModalProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    businessType: "" as BusinessType,
    campaignName: "",
    budget: "",
    industry: "",
    targetMarket: "",
    goals: [] as string[],
    challenges: [] as string[],
  });

  const { toast } = useToast();
  const queryClient = useQueryClient();

  const createCampaignMutation = useMutation({
    mutationFn: (data: any) => api.campaigns.create(data),
    onSuccess: () => {
      toast({
        title: "Campaign Created",
        description: "Your new campaign has been successfully created!",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/campaigns"] });
      onOpenChange(false);
      resetForm();
    },
  });

  const createProfileMutation = useMutation({
    mutationFn: (data: any) => api.profile.create(data),
  });

  const resetForm = () => {
    setCurrentStep(1);
    setFormData({
      businessType: "" as BusinessType,
      campaignName: "",
      budget: "",
      industry: "",
      targetMarket: "",
      goals: [],
      challenges: [],
    });
  };

  const businessTypes = [
    {
      value: "ecommerce" as BusinessType,
      label: "E-commerce Store",
      description: "Selling physical/digital products",
      icon: "fas fa-shopping-cart",
      color: "crypto-blue",
    },
    {
      value: "crypto-project" as BusinessType,
      label: "Crypto Project",
      description: "Token launch, DeFi protocol",
      icon: "fab fa-bitcoin",
      color: "crypto-purple",
    },
    {
      value: "nft" as BusinessType,
      label: "NFT Collection",
      description: "Digital art, gaming NFTs",
      icon: "fas fa-image",
      color: "crypto-green",
    },
    {
      value: "defi" as BusinessType,
      label: "DeFi Platform",
      description: "Lending, DEX, yield farming",
      icon: "fas fa-coins",
      color: "crypto-amber",
    },
  ];

  const handleSubmit = async () => {
    try {
      // Create business profile first
      await createProfileMutation.mutateAsync({
        userId: "user-1", // In a real app, this would come from auth
        businessType: formData.businessType,
        industry: formData.industry,
        targetMarket: formData.targetMarket,
        monthlyRevenue: parseFloat(formData.budget) * 12,
        goals: formData.goals,
        currentChallenges: formData.challenges,
      });

      // Then create campaign
      await createCampaignMutation.mutateAsync({
        userId: "user-1",
        name: formData.campaignName,
        businessType: formData.businessType,
        status: "draft",
        spend: "0",
        revenue: "0",
        roas: "0",
        ctr: "0",
        cvr: "0",
        cpa: "0",
        platform: "facebook",
        targetAudience: [formData.targetMarket],
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create campaign. Please try again.",
        variant: "destructive",
      });
    }
  };

  const nextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    } else {
      handleSubmit();
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-dark-secondary border-gray-700">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">Create New Campaign</DialogTitle>
        </DialogHeader>

        {/* Progress Steps */}
        <div className="mb-6">
          <div className="flex items-center space-x-2">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center">
                <div
                  className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-semibold ${
                    step <= currentStep ? "bg-crypto-blue text-white" : "bg-gray-600 text-gray-400"
                  }`}
                >
                  {step}
                </div>
                {step < 3 && (
                  <div className={`flex-1 h-1 mx-2 ${step < currentStep ? "bg-crypto-blue" : "bg-gray-600"}`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step 1: Business Type */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-4">Select Your Business Type</h3>
              <RadioGroup
                value={formData.businessType}
                onValueChange={(value) => setFormData({ ...formData, businessType: value as BusinessType })}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {businessTypes.map((type) => (
                    <div key={type.value}>
                      <RadioGroupItem value={type.value} id={type.value} className="sr-only" />
                      <Label
                        htmlFor={type.value}
                        className={`cursor-pointer block p-4 border rounded-lg transition-colors ${
                          formData.businessType === type.value
                            ? `border-${type.color}`
                            : "border-gray-600 hover:border-gray-500"
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <i className={`${type.icon} text-${type.color} text-xl`}></i>
                          <div>
                            <h4 className="font-medium">{type.label}</h4>
                            <p className="text-sm text-gray-400">{type.description}</p>
                          </div>
                        </div>
                      </Label>
                    </div>
                  ))}
                </div>
              </RadioGroup>
            </div>
          </div>
        )}

        {/* Step 2: Campaign Details */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-4">Campaign Details</h3>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="campaignName">Campaign Name</Label>
                  <Input
                    id="campaignName"
                    value={formData.campaignName}
                    onChange={(e) => setFormData({ ...formData, campaignName: e.target.value })}
                    placeholder="e.g., Summer Product Launch"
                    className="bg-dark border-gray-600"
                  />
                </div>
                <div>
                  <Label htmlFor="budget">Monthly Budget</Label>
                  <Input
                    id="budget"
                    type="number"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    placeholder="e.g., 5000"
                    className="bg-dark border-gray-600"
                  />
                </div>
                <div>
                  <Label htmlFor="industry">Industry</Label>
                  <Select onValueChange={(value) => setFormData({ ...formData, industry: value })}>
                    <SelectTrigger className="bg-dark border-gray-600">
                      <SelectValue placeholder="Select your industry" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="outdoor-gear">Outdoor Gear</SelectItem>
                      <SelectItem value="fashion">Fashion</SelectItem>
                      <SelectItem value="tech">Technology</SelectItem>
                      <SelectItem value="health">Health & Wellness</SelectItem>
                      <SelectItem value="crypto">Cryptocurrency</SelectItem>
                      <SelectItem value="gaming">Gaming</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Target & Goals */}
        {currentStep === 3 && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-4">Target Market & Goals</h3>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="targetMarket">Target Market</Label>
                  <Input
                    id="targetMarket"
                    value={formData.targetMarket}
                    onChange={(e) => setFormData({ ...formData, targetMarket: e.target.value })}
                    placeholder="e.g., outdoor enthusiasts, ages 25-45"
                    className="bg-dark border-gray-600"
                  />
                </div>
                <div>
                  <Label htmlFor="goals">Primary Goals (select up to 3)</Label>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    {["Increase sales", "Brand awareness", "Lead generation", "Customer retention", "Market expansion", "Cost reduction"].map((goal) => (
                      <Label key={goal} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.goals.includes(goal)}
                          onChange={(e) => {
                            if (e.target.checked && formData.goals.length < 3) {
                              setFormData({ ...formData, goals: [...formData.goals, goal] });
                            } else if (!e.target.checked) {
                              setFormData({ ...formData, goals: formData.goals.filter(g => g !== goal) });
                            }
                          }}
                          className="rounded border-gray-600"
                        />
                        <span className="text-sm">{goal}</span>
                      </Label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between pt-6">
          <Button
            variant="outline"
            onClick={currentStep === 1 ? () => onOpenChange(false) : prevStep}
            className="border-gray-600 text-gray-300 hover:border-gray-500"
          >
            {currentStep === 1 ? "Cancel" : "Previous"}
          </Button>
          <Button
            onClick={nextStep}
            disabled={
              (currentStep === 1 && !formData.businessType) ||
              (currentStep === 2 && (!formData.campaignName || !formData.budget)) ||
              createCampaignMutation.isPending
            }
            className="bg-crypto-blue hover:bg-blue-600"
          >
            {createCampaignMutation.isPending ? "Creating..." : currentStep === 3 ? "Create Campaign" : "Next Step"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
