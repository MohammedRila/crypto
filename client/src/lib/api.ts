import { apiRequest } from "./queryClient";

export const api = {
  analytics: {
    get: (userId: string) => 
      fetch(`/api/analytics/${userId}`).then(res => res.json()),
  },
  
  campaigns: {
    getByUser: (userId: string) => 
      fetch(`/api/campaigns/${userId}`).then(res => res.json()),
    create: (data: any) => 
      apiRequest("POST", "/api/campaigns", data).then(res => res.json()),
  },
  
  profile: {
    get: (userId: string) => 
      fetch(`/api/profile/${userId}`).then(res => res.json()),
    create: (data: any) => 
      apiRequest("POST", "/api/profile", data).then(res => res.json()),
  },
  
  crypto: {
    getMetrics: () => 
      fetch("/api/crypto/metrics").then(res => res.json()),
    getMarketingMetrics: (businessType: string) => 
      fetch(`/api/crypto/marketing/${businessType}`).then(res => res.json()),
  },
  
  analysis: {
    getCampaign: (campaignId: string) => 
      fetch(`/api/analysis/campaign/${campaignId}`).then(res => res.json()),
  },
  
  insights: {
    getMarket: (businessType: string) => 
      fetch(`/api/insights/${businessType}`).then(res => res.json()),
  },
  
  recommendations: {
    get: (userId: string) => 
      fetch(`/api/recommendations/${userId}`).then(res => res.json()),
  },
};
