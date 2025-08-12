import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

interface Template {
  id: string;
  name: string;
  category: string;
  businessType: string;
  description: string;
  adCopy: string;
  targeting: string[];
  platforms: string[];
  estimatedCTR: string;
  estimatedCVR: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  tags: string[];
  imageUrl?: string;
}

const templates: Template[] = [
  {
    id: "1",
    name: "High-Converting E-commerce Product Launch",
    category: "Product Launch",
    businessType: "ecommerce",
    description: "Proven template for launching physical products with strong conversion rates",
    adCopy: "🔥 NEW ARRIVAL: Get 25% OFF your first order + FREE shipping! Limited time offer - don't miss out on this game-changing product that's already selling out fast!",
    targeting: ["Interest-based", "Lookalike audiences", "Retargeting"],
    platforms: ["Facebook", "Instagram", "Google"],
    estimatedCTR: "2.8%",
    estimatedCVR: "4.2%",
    difficulty: "Beginner",
    tags: ["high-converting", "product-launch", "discount-focused"],
    imageUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200"
  },
  {
    id: "2",
    name: "DeFi Protocol Launch Campaign",
    category: "Token Launch",
    businessType: "defi",
    description: "Comprehensive campaign template for DeFi protocol launches with yield focus",
    adCopy: "🚀 Introducing the next generation of DeFi! Earn up to 15% APY with our innovative liquidity mining protocol. Join early adopters and maximize your yield potential. Audited by top security firms. #DeFi #YieldFarming",
    targeting: ["Crypto enthusiasts", "DeFi users", "Yield farmers"],
    platforms: ["Twitter", "Telegram", "Discord"],
    estimatedCTR: "1.2%",
    estimatedCVR: "2.8%",
    difficulty: "Advanced",
    tags: ["defi", "yield-farming", "crypto-native"],
    imageUrl: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200"
  },
  {
    id: "3",
    name: "NFT Collection Pre-Launch Hype",
    category: "NFT Marketing",
    businessType: "nft",
    description: "Build community and create FOMO before your NFT collection drops",
    adCopy: "🎨 EXCLUSIVE NFT DROP: Only 3,333 unique pieces crafted by renowned digital artists. Whitelist spots filling up fast! Join our Discord for early access and exclusive perks. Community-driven roadmap with real utility. #NFT #DigitalArt",
    targeting: ["NFT collectors", "Art enthusiasts", "Gaming communities"],
    platforms: ["Discord", "Twitter", "OpenSea"],
    estimatedCTR: "1.8%",
    estimatedCVR: "3.5%",
    difficulty: "Intermediate",
    tags: ["nft", "community-building", "whitelist"],
    imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200"
  },
  {
    id: "4",
    name: "SaaS Free Trial Conversion",
    category: "Lead Generation",
    businessType: "ecommerce",
    description: "Convert visitors into trial users with compelling value proposition",
    adCopy: "Transform your workflow in 14 days - FREE! Join 10,000+ teams already using our platform to increase productivity by 40%. No credit card required. Start your free trial now and see the difference!",
    targeting: ["Business professionals", "Startups", "Remote teams"],
    platforms: ["LinkedIn", "Google", "Facebook"],
    estimatedCTR: "3.2%",
    estimatedCVR: "5.1%",
    difficulty: "Intermediate",
    tags: ["saas", "free-trial", "b2b"]
  },
  {
    id: "5",
    name: "Crypto Exchange User Acquisition",
    category: "User Acquisition",
    businessType: "crypto-project",
    description: "Attract new users to cryptocurrency trading platforms",
    adCopy: "Start trading crypto with ZERO fees for your first month! 🪙 Join 1M+ users trading on the most secure platform. Get $25 bonus when you verify your account. Advanced trading tools + 24/7 support. Trade Bitcoin, Ethereum & 200+ coins!",
    targeting: ["Crypto traders", "Investment enthusiasts", "Financial services users"],
    platforms: ["Google", "Twitter", "YouTube"],
    estimatedCTR: "2.1%",
    estimatedCVR: "3.8%",
    difficulty: "Advanced",
    tags: ["crypto-exchange", "zero-fees", "bonus-offer"],
    imageUrl: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200"
  },
  {
    id: "6",
    name: "Gaming NFT Marketplace Launch",
    category: "Gaming",
    businessType: "nft",
    description: "Launch gaming NFT marketplace with focus on utility and gameplay",
    adCopy: "⚔️ Battle, Trade, Earn! The ultimate gaming NFT marketplace is here. Own legendary weapons, rare characters & exclusive items that boost your gameplay. Play-to-earn mechanics with real rewards. Beta launching soon!",
    targeting: ["Gamers", "NFT collectors", "Play-to-earn enthusiasts"],
    platforms: ["Discord", "Twitch", "YouTube"],
    estimatedCTR: "2.5%",
    estimatedCVR: "4.1%",
    difficulty: "Advanced",
    tags: ["gaming", "play-to-earn", "utility-nft"]
  }
];

export default function Templates() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterBusinessType, setFilterBusinessType] = useState("all");
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [customAdCopy, setCustomAdCopy] = useState("");

  const categories = [...new Set(templates.map(t => t.category))];
  const businessTypes = [...new Set(templates.map(t => t.businessType))];

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = filterCategory === "all" || template.category === filterCategory;
    const matchesBusinessType = filterBusinessType === "all" || template.businessType === filterBusinessType;
    
    return matchesSearch && matchesCategory && matchesBusinessType;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner": return "bg-crypto-green/20 text-crypto-green";
      case "Intermediate": return "bg-crypto-amber/20 text-crypto-amber";
      case "Advanced": return "bg-crypto-purple/20 text-crypto-purple";
      default: return "bg-gray-600/20 text-gray-400";
    }
  };

  const getBusinessTypeIcon = (type: string) => {
    switch (type) {
      case "crypto-project": return "fab fa-bitcoin";
      case "nft": return "fas fa-image";
      case "defi": return "fas fa-coins";
      default: return "fas fa-shopping-cart";
    }
  };

  const getBusinessTypeColor = (type: string) => {
    switch (type) {
      case "crypto-project": return "crypto-amber";
      case "nft": return "crypto-green";
      case "defi": return "crypto-purple";
      default: return "crypto-blue";
    }
  };

  const generateCustomAdCopy = (template: Template) => {
    // Simple rule-based ad copy generation
    const variations = [
      template.adCopy.replace(/🔥|🚀|🎨|⚔️/g, "✨"),
      template.adCopy.replace(/25%/g, "30%").replace(/15%/g, "18%"),
      template.adCopy.replace(/don't miss out/g, "act fast").replace(/Limited time/g, "Exclusive")
    ];
    
    return variations[Math.floor(Math.random() * variations.length)];
  };

  return (
    <div className="min-h-screen bg-dark">
      {/* Navigation */}
      <nav className="bg-dark-secondary border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href="/" className="flex items-center space-x-2">
                <i className="fas fa-chart-line text-2xl text-crypto-blue"></i>
                <span className="text-xl font-bold">MarketIQ Pro</span>
              </Link>
              <div className="hidden md:flex space-x-6 ml-8">
                <Link href="/"><a className="text-gray-300 hover:text-crypto-blue transition-colors">Dashboard</a></Link>
                <Link href="/analyzer"><a className="text-gray-300 hover:text-crypto-blue transition-colors">Analyzer</a></Link>
                <Link href="/campaigns"><a className="text-gray-300 hover:text-crypto-blue transition-colors">Campaigns</a></Link>
                <Link href="/crypto-insights"><a className="text-gray-300 hover:text-crypto-purple transition-colors">Crypto Insights</a></Link>
                <a href="#templates" className="text-crypto-green font-medium">Templates</a>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" className="border-crypto-green text-crypto-green hover:bg-crypto-green hover:text-white">
                <i className="fas fa-plus mr-2"></i>Create Template
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <i className="fas fa-layer-group text-3xl text-crypto-green"></i>
              <h1 className="text-3xl font-bold">Campaign Templates</h1>
              <Badge className="bg-crypto-green/20 text-crypto-green">FREE</Badge>
            </div>
            <p className="text-gray-400">Pre-built campaign templates for faster launches and better results</p>
          </div>
        </div>

        {/* Filters */}
        <Card className="bg-dark-secondary border-gray-700 p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Input
                placeholder="Search templates..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-dark border-gray-600"
              />
            </div>
            
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="bg-dark border-gray-600">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={filterBusinessType} onValueChange={setFilterBusinessType}>
              <SelectTrigger className="bg-dark border-gray-600">
                <SelectValue placeholder="All Business Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Business Types</SelectItem>
                {businessTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    <div className="flex items-center space-x-2">
                      <i className={`${getBusinessTypeIcon(type)} text-${getBusinessTypeColor(type)}`}></i>
                      <span className="capitalize">{type.replace('-', ' ')}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </Card>

        {/* Templates Grid */}
        {filteredTemplates.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTemplates.map((template) => (
              <Card key={template.id} className="bg-dark-secondary border-gray-700 p-6 hover:border-crypto-green/50 transition-colors cursor-pointer">
                {template.imageUrl && (
                  <div className="mb-4">
                    <img 
                      src={template.imageUrl} 
                      alt={template.name}
                      className="w-full h-32 object-cover rounded-lg"
                    />
                  </div>
                )}

                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <i className={`${getBusinessTypeIcon(template.businessType)} text-${getBusinessTypeColor(template.businessType)}`}></i>
                    <Badge className={getDifficultyColor(template.difficulty)}>
                      {template.difficulty}
                    </Badge>
                  </div>
                  <Badge variant="outline" className="text-xs border-gray-600 text-gray-400">
                    {template.category}
                  </Badge>
                </div>

                <h3 className="font-semibold text-white mb-2 line-clamp-2">{template.name}</h3>
                <p className="text-sm text-gray-400 mb-4 line-clamp-3">{template.description}</p>

                <div className="space-y-3 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Est. CTR:</span>
                    <span className="text-crypto-green font-medium">{template.estimatedCTR}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Est. CVR:</span>
                    <span className="text-crypto-purple font-medium">{template.estimatedCVR}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1 mb-4">
                  {template.tags.slice(0, 3).map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs border-gray-600 text-gray-400">
                      {tag}
                    </Badge>
                  ))}
                  {template.tags.length > 3 && (
                    <Badge variant="outline" className="text-xs border-gray-600 text-gray-400">
                      +{template.tags.length - 3}
                    </Badge>
                  )}
                </div>

                <div className="flex space-x-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="flex-1 border-gray-600 text-gray-300 hover:border-crypto-green hover:text-crypto-green"
                        onClick={() => setSelectedTemplate(template)}
                      >
                        <i className="fas fa-eye mr-2"></i>
                        Preview
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-dark-secondary border-gray-700">
                      {selectedTemplate && (
                        <>
                          <DialogHeader>
                            <DialogTitle className="flex items-center space-x-3">
                              <i className={`${getBusinessTypeIcon(selectedTemplate.businessType)} text-${getBusinessTypeColor(selectedTemplate.businessType)}`}></i>
                              <span>{selectedTemplate.name}</span>
                              <Badge className={getDifficultyColor(selectedTemplate.difficulty)}>
                                {selectedTemplate.difficulty}
                              </Badge>
                            </DialogTitle>
                          </DialogHeader>

                          <div className="space-y-6">
                            {selectedTemplate.imageUrl && (
                              <img 
                                src={selectedTemplate.imageUrl} 
                                alt={selectedTemplate.name}
                                className="w-full h-48 object-cover rounded-lg"
                              />
                            )}

                            <div>
                              <h4 className="font-medium mb-2">Description</h4>
                              <p className="text-gray-300">{selectedTemplate.description}</p>
                            </div>

                            <div>
                              <h4 className="font-medium mb-2">Ad Copy</h4>
                              <div className="bg-dark/50 p-4 rounded-lg border border-gray-700">
                                <p className="text-gray-300">{selectedTemplate.adCopy}</p>
                              </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <h4 className="font-medium mb-2">Targeting Options</h4>
                                <div className="space-y-1">
                                  {selectedTemplate.targeting.map((target) => (
                                    <div key={target} className="flex items-center space-x-2">
                                      <i className="fas fa-check text-crypto-green text-sm"></i>
                                      <span className="text-sm text-gray-300">{target}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                              <div>
                                <h4 className="font-medium mb-2">Recommended Platforms</h4>
                                <div className="space-y-1">
                                  {selectedTemplate.platforms.map((platform) => (
                                    <div key={platform} className="flex items-center space-x-2">
                                      <i className="fab fa-facebook text-crypto-blue text-sm"></i>
                                      <span className="text-sm text-gray-300">{platform}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>

                            <div>
                              <div className="flex items-center justify-between mb-2">
                                <h4 className="font-medium">AI-Generated Variation</h4>
                                <Button 
                                  size="sm" 
                                  variant="outline" 
                                  className="border-crypto-amber text-crypto-amber hover:bg-crypto-amber hover:text-white"
                                  onClick={() => setCustomAdCopy(generateCustomAdCopy(selectedTemplate))}
                                >
                                  <i className="fas fa-magic mr-1"></i>
                                  Generate
                                </Button>
                              </div>
                              <Textarea
                                value={customAdCopy || selectedTemplate.adCopy}
                                onChange={(e) => setCustomAdCopy(e.target.value)}
                                className="bg-dark border-gray-600"
                                rows={4}
                              />
                            </div>

                            <div className="flex space-x-2">
                              <Button className="flex-1 bg-crypto-green hover:bg-green-600 text-white">
                                <i className="fas fa-rocket mr-2"></i>
                                Use This Template
                              </Button>
                              <Button variant="outline" className="border-crypto-blue text-crypto-blue hover:bg-crypto-blue hover:text-white">
                                <i className="fas fa-copy mr-2"></i>
                                Copy Ad Text
                              </Button>
                            </div>
                          </div>
                        </>
                      )}
                    </DialogContent>
                  </Dialog>

                  <Button 
                    size="sm" 
                    className="flex-1 bg-crypto-green hover:bg-green-600 text-white"
                  >
                    <i className="fas fa-rocket mr-2"></i>
                    Use Template
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="bg-dark-secondary border-gray-700 p-12 text-center">
            <i className="fas fa-layer-group text-6xl text-gray-600 mb-6"></i>
            <h3 className="text-xl font-semibold mb-4">No templates found</h3>
            <p className="text-gray-400 mb-6">
              Try adjusting your search terms or filters to find relevant templates
            </p>
            <Button 
              onClick={() => {
                setSearchTerm("");
                setFilterCategory("all");
                setFilterBusinessType("all");
              }}
              variant="outline"
              className="border-gray-600 text-gray-300 hover:border-gray-500"
            >
              Clear Filters
            </Button>
          </Card>
        )}

        {/* Template Categories Overview */}
        <Card className="bg-dark-secondary border-gray-700 p-6 mt-8">
          <h2 className="text-xl font-semibold mb-6">Template Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-crypto-blue/10 rounded-lg border border-crypto-blue/30">
              <i className="fas fa-shopping-cart text-crypto-blue text-2xl mb-2"></i>
              <h3 className="font-medium mb-1">E-commerce</h3>
              <p className="text-sm text-gray-400">Product launches, sales funnels</p>
            </div>
            <div className="text-center p-4 bg-crypto-purple/10 rounded-lg border border-crypto-purple/30">
              <i className="fab fa-bitcoin text-crypto-purple text-2xl mb-2"></i>
              <h3 className="font-medium mb-1">Crypto & DeFi</h3>
              <p className="text-sm text-gray-400">Token launches, protocol marketing</p>
            </div>
            <div className="text-center p-4 bg-crypto-green/10 rounded-lg border border-crypto-green/30">
              <i className="fas fa-image text-crypto-green text-2xl mb-2"></i>
              <h3 className="font-medium mb-1">NFT & Gaming</h3>
              <p className="text-sm text-gray-400">Collection drops, gaming assets</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}