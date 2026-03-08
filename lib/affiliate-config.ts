/**
 * AFFILIATE LINK CONFIGURATION
 * 
 * Brandon: Replace every PLACEHOLDER_LINK with your actual affiliate URL.
 * You get these links when you're approved for each program.
 * Apply here (5 min each):
 *  - HubSpot:    https://www.hubspot.com/partners/affiliates
 *  - Shopify:    https://www.shopify.com/affiliates
 *  - Monday.com: https://monday.com/affiliate
 *  - ConvertKit: https://convertkit.com/affiliates
 *  - Notion:     Search "Notion PartnerStack" → apply on PartnerStack
 *  - Grammarly:  https://www.grammarly.com/affiliates
 *  - Surfer:     https://surferseo.com/affiliate-program/
 *  - ActiveCampaign: https://www.activecampaign.com/partners/affiliates
 */

export type AffiliateProgram = {
  name: string;
  url: string;
  commission: string;
  description: string;
};

export const affiliates: Record<string, AffiliateProgram> = {
  hubspot: {
    name: "HubSpot",
    url: "PLACEHOLDER_HUBSPOT_AFFILIATE_LINK",
    commission: "up to $1,000 per signup",
    description: "CRM, marketing, and sales platform",
  },
  shopify: {
    name: "Shopify",
    url: "PLACEHOLDER_SHOPIFY_AFFILIATE_LINK",
    commission: "$150 per merchant",
    description: "Ecommerce platform for online stores",
  },
  monday: {
    name: "Monday.com",
    url: "PLACEHOLDER_MONDAY_AFFILIATE_LINK",
    commission: "$100 per qualified lead",
    description: "Work OS for project management",
  },
  convertkit: {
    name: "ConvertKit",
    url: "PLACEHOLDER_CONVERTKIT_AFFILIATE_LINK",
    commission: "30% recurring for life",
    description: "Email marketing for creators",
  },
  notion: {
    name: "Notion",
    url: "PLACEHOLDER_NOTION_AFFILIATE_LINK",
    commission: "50% for the first year",
    description: "All-in-one workspace and second brain",
  },
  grammarly: {
    name: "Grammarly",
    url: "PLACEHOLDER_GRAMMARLY_AFFILIATE_LINK",
    commission: "$20 per premium signup",
    description: "AI writing assistant",
  },
  surfer: {
    name: "Surfer SEO",
    url: "PLACEHOLDER_SURFER_AFFILIATE_LINK",
    commission: "25% recurring",
    description: "SEO content optimization tool",
  },
  activecampaign: {
    name: "ActiveCampaign",
    url: "PLACEHOLDER_ACTIVECAMPAIGN_AFFILIATE_LINK",
    commission: "20-30% recurring",
    description: "Marketing automation and CRM",
  },
};

export function getAffiliateLink(program: keyof typeof affiliates): string {
  return affiliates[program]?.url ?? "#";
}
