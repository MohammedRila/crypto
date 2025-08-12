import { useState } from "react";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { insertCampaignSchema } from "@shared/schema";
import { z } from "zod";

interface OnboardingModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface CampaignForm {
  name: string;
  businessType: string;
  spend: string;
  revenue: string;
  platform: string;
  adCopy: string;
  targetAudience: string[];
  industry: string;
  challenges: string[];
}

export default function OnboardingModal({ open, onOpenChange }: OnboardingModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<CampaignForm>({
    name: "",
    businessType: "",
    spend: "",
    revenue: "",
    platform: "",
    adCopy: "",
    targetAudience: [],
    industry: "",
    challenges: []
  });

  const { toast } = useToast();
  const queryClient = useQueryClient();

  const businessTypes = [
    { value: "ecommerce", label: "E-commerce Store", icon: "fas fa-shopping-cart" },
    { value: "crypto-project", label: "Crypto Project", icon: "fab fa-bitcoin" },
    { value: "nft", label: "NFT Collection", icon: "fas fa-image" },
    { value: "defi", label: "DeFi Platform", icon: "fas fa-coins" },
  ];

  const platforms = ["facebook", "instagram", "google", "twitter", "tiktok", "linkedin"];
  
  const industries = [
    "outdoor-gear", "fashion", "tech", "health", "crypto", "gaming",
    "food", "beauty", "automotive", "finance", "education", "real-estate"
  ];

  const challenges = [
    "High customer acquisition cost",
    "Low conversion rates", 
    "Poor ROAS performance",
    "Seasonal demand fluctuations",
    "Limited marketing budget",
    "Competition saturation",
    "Brand awareness issues",
    "Customer retention problems"
  ];

  const createCampaignMutation = useMutation({
    mutationFn: async (campaignData: any) => {
      const response = await fetch('/api/campaigns', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(campaignData),
      });
      
      if (!response.ok) {
        throw new Error('Failed to create campaign');
      }
      
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/campaigns"] });
      toast({
        title: "Campaign Created",
        description: "Your new campaign has been successfully created!"
      });
      onOpenChange(false);
      resetForm();
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create campaign. Please try again.",
        variant: "destructive"
      });
    }
  });

  const resetForm = () => {
    setStep(1);
    setFormData({
      name: "",
      businessType: "",
      spend: "",
      revenue: "",
      platform: "",
      adCopy: "",
      targetAudience: [],
      industry: "",
      challenges: []
    });
  };

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    }
  };

  const handlePrevious = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.businessType || !formData.spend || !formData.revenue) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    // Calculate initial metrics
    const spend = parseFloat(formData.spend);
    const revenue = parseFloat(formData.revenue);
    const roas = (revenue / spend).toFixed(2);
    const estimatedCTR = Math.random() * 2 + 0.5; // Random CTR between 0.5-2.5%
    const estimatedCVR = Math.random() * 3 + 1; // Random CVR between 1-4%
    const cpa = (spend / (revenue / 65)).toFixed(2); // Assuming $65 AOV

    const campaignData = {
      userId: "user-1", // In real app, get from auth
      name: formData.name,
      businessType: formData.businessType,
      status: "draft",
      spend: formData.spend,
      revenue: formData.revenue,
      roas,
      ctr: estimatedCTR.toFixed(1),
      cvr: estimatedCVR.toFixed(1),
      cpa,
      adCopy: formData.adCopy,
      platform: formData.platform,
      targetAudience: formData.targetAudience,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    createCampaignMutation.mutate(campaignData);
  };

  const handleAudienceChange = (audience: string, checked: boolean) => {
    if (checked) {
      setFormData({
        ...formData,
        targetAudience: [...formData.targetAudience, audience]
      });
    } else {
      setFormData({
        ...formData,
        targetAudience: formData.targetAudience.filter(a => a !== audience)
      });
    }
  };

  const handleChallengeChange = (challenge: string, checked: boolean) => {
    if (checked) {
      setFormData({
        ...formData,
        challenges: [...formData.challenges, challenge]
      });
    } else {
      setFormData({
        ...formData,
        challenges: formData.challenges.filter(c => c !== challenge)
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-dark-secondary border-gray-700">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-3">
            <i className="fas fa-rocket text-crypto-blue"></i>
            <span>Create New Campaign</span>
            <span className="text-sm text-gray-400">Step {step} of 3</span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Progress Bar */}
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div 
              className="bg-crypto-blue h-2 rounded-full transition-all duration-300"
              style={{ width: `${(step / 3) * 100}%` }}
            ></div>
          </div>

          {/* Step 1: Basic Information */}
          {step === 1 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Campaign Basics</h3>
              
              <div>
                <Label htmlFor="name">Campaign Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., Summer Product Launch"
                  className="bg-dark border-gray-600"
                />
              </div>

              <div>
                <Label>Business Type</Label>
                <Select value={formData.businessType} onValueChange={(value) => setFormData({ ...formData, businessType: value })}>
                  <SelectTrigger className="bg-dark border-gray-600">
                    <SelectValue placeholder="Select business type" />
                  </SelectTrigger>
                  <SelectContent>
                    {businessTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        <div className="flex items-center space-x-2">
                          <i className={type.icon}></i>
                          <span>{type.label}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="spend">Monthly Ad Spend ($)</Label>
                  <Input
                    id="spend"
                    type="number"
                    value={formData.spend}
                    onChange={(e) => setFormData({ ...formData, spend: e.target.value })}
                    placeholder="5000"
                    className="bg-dark border-gray-600"
                  />
                </div>
                <div>
                  <Label htmlFor="revenue">Monthly Revenue ($)</Label>
                  <Input
                    id="revenue"
                    type="number"
                    value={formData.revenue}
                    onChange={(e) => setFormData({ ...formData, revenue: e.target.value })}
                    placeholder="12000"
                    className="bg-dark border-gray-600"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Campaign Details */}
          {step === 2 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Campaign Details</h3>
              
              <div>
                <Label>Platform</Label>
                <Select value={formData.platform} onValueChange={(value) => setFormData({ ...formData, platform: value })}>
                  <SelectTrigger className="bg-dark border-gray-600">
                    <SelectValue placeholder="Select platform" />
                  </SelectTrigger>
                  <SelectContent>
                    {platforms.map((platform) => (
                      <SelectItem key={platform} value={platform}>
                        <span className="capitalize">{platform}</span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="adCopy">Ad Copy</Label>
                <Textarea
                  id="adCopy"
                  value={formData.adCopy}
                  onChange={(e) => setFormData({ ...formData, adCopy: e.target.value })}
                  placeholder="Write your compelling ad copy here..."
                  className="bg-dark border-gray-600"
                  rows={3}
                />
              </div>

              <div>
                <Label>Target Audience (select multiple)</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {["outdoor enthusiasts", "tech early adopters", "crypto investors", "fashionistas", "fitness enthusiasts", "business professionals"].map((audience) => (
                    <div key={audience} className="flex items-center space-x-2">
                      <Checkbox
                        id={audience}
                        checked={formData.targetAudience.includes(audience)}
                        onCheckedChange={(checked) => handleAudienceChange(audience, checked as boolean)}
                      />
                      <Label htmlFor={audience} className="text-sm capitalize">{audience}</Label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Challenges & Industry */}
          {step === 3 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Additional Information</h3>
              
              <div>
                <Label>Industry</Label>
                <Select value={formData.industry} onValueChange={(value) => setFormData({ ...formData, industry: value })}>
                  <SelectTrigger className="bg-dark border-gray-600">
                    <SelectValue placeholder="Select industry" />
                  </SelectTrigger>
                  <SelectContent>
                    {industries.map((industry) => (
                      <SelectItem key={industry} value={industry}>
                        <span className="capitalize">{industry.replace('-', ' ')}</span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Current Challenges (select all that apply)</Label>
                <div className="grid grid-cols-1 gap-2 mt-2 max-h-48 overflow-y-auto">
                  {challenges.map((challenge) => (
                    <div key={challenge} className="flex items-center space-x-2">
                      <Checkbox
                        id={challenge}
                        checked={formData.challenges.includes(challenge)}
                        onCheckedChange={(checked) => handleChallengeChange(challenge, checked as boolean)}
                      />
                      <Label htmlFor={challenge} className="text-sm">{challenge}</Label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between pt-4 border-t border-gray-700">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={step === 1}
              className="border-gray-600 text-gray-300"
            >
              <i className="fas fa-arrow-left mr-2"></i>
              Previous
            </Button>

            {step < 3 ? (
              <Button
                onClick={handleNext}
                className="bg-crypto-blue hover:bg-blue-600 text-white"
              >
                Next
                <i className="fas fa-arrow-right ml-2"></i>
              </Button>
            ) : (
              <Button
                onClick={handleSubmit}
                disabled={createCampaignMutation.isPending}
                className="bg-crypto-green hover:bg-green-600 text-white"
              >
                {createCampaignMutation.isPending ? (
                  <>
                    <i className="fas fa-spinner fa-spin mr-2"></i>
                    Creating...
                  </>
                ) : (
                  <>
                    <i className="fas fa-rocket mr-2"></i>
                    Create Campaign
                  </>
                )}
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}