interface CoinGeckoResponse {
  bitcoin?: {
    usd: number;
    usd_24h_change: number;
  };
  ethereum?: {
    usd: number;
    usd_24h_change: number;
  };
  [key: string]: any;
}

interface CryptoMetrics {
  btcPrice: number;
  btcChange24h: number;
  ethPrice: number;
  ethChange24h: number;
  defiTvl: number;
  marketSentiment: 'bullish' | 'bearish' | 'neutral';
}

export class CryptoApiService {
  private readonly COINGECKO_BASE_URL = 'https://api.coingecko.com/api/v3';

  async getCryptoMetrics(): Promise<CryptoMetrics> {
    try {
      // Get current prices for major cryptocurrencies
      const priceResponse = await fetch(
        `${this.COINGECKO_BASE_URL}/simple/price?ids=bitcoin,ethereum&vs_currencies=usd&include_24hr_change=true`
      );
      
      if (!priceResponse.ok) {
        throw new Error('Failed to fetch crypto prices');
      }

      const priceData: CoinGeckoResponse = await priceResponse.json();
      
      // Calculate market sentiment based on price movements
      const btcChange = priceData.bitcoin?.usd_24h_change || 0;
      const ethChange = priceData.ethereum?.usd_24h_change || 0;
      const avgChange = (btcChange + ethChange) / 2;
      
      let marketSentiment: 'bullish' | 'bearish' | 'neutral' = 'neutral';
      if (avgChange > 2) marketSentiment = 'bullish';
      else if (avgChange < -2) marketSentiment = 'bearish';

      return {
        btcPrice: priceData.bitcoin?.usd || 0,
        btcChange24h: btcChange,
        ethPrice: priceData.ethereum?.usd || 0,
        ethChange24h: ethChange,
        defiTvl: 50000000000, // Placeholder - would integrate with DeFiPulse API
        marketSentiment
      };
    } catch (error) {
      console.error('Error fetching crypto metrics:', error);
      // Return fallback data
      return {
        btcPrice: 45000,
        btcChange24h: 2.5,
        ethPrice: 3000,
        ethChange24h: 1.8,
        defiTvl: 50000000000,
        marketSentiment: 'bullish'
      };
    }
  }

  async getCryptoMarketingMetrics(businessType: string): Promise<any> {
    // Rule-based crypto marketing metrics based on business type
    const baseMetrics = {
      defi: {
        avgCAC: 89,
        avgCVR: 3.1,
        avgROAS: 4.2,
        trendingKeywords: ['yield farming', 'liquidity mining', 'staking']
      },
      nft: {
        avgCAC: 65,
        avgCVR: 4.2,
        avgROAS: 3.8,
        trendingKeywords: ['digital art', 'gaming NFTs', 'utility tokens']
      },
      'crypto-project': {
        avgCAC: 120,
        avgCVR: 2.8,
        avgROAS: 5.8,
        trendingKeywords: ['token launch', 'presale', 'whitelist']
      }
    };

    return baseMetrics[businessType as keyof typeof baseMetrics] || baseMetrics.defi;
  }
}

export const cryptoApiService = new CryptoApiService();
