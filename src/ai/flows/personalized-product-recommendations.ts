'use server';

/**
 * @fileOverview AI-powered product recommendations based on user browsing history and purchase behavior.
 *
 * - getPersonalizedRecommendations - A function that retrieves personalized product recommendations.
 * - PersonalizedRecommendationsInput - The input type for the getPersonalizedRecommendations function.
 * - PersonalizedRecommendationsOutput - The return type for the getPersonalizedRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedRecommendationsInputSchema = z.object({
  browsingHistory: z.array(z.string()).describe('List of product IDs the user has viewed.'),
  purchaseHistory: z.array(z.string()).describe('List of product IDs the user has purchased.'),
  maxRecommendations: z.number().default(5).describe('Maximum number of product recommendations to return.'),
});
export type PersonalizedRecommendationsInput = z.infer<typeof PersonalizedRecommendationsInputSchema>;

const PersonalizedRecommendationsOutputSchema = z.object({
  recommendedProducts: z.array(z.string()).describe('List of recommended product IDs.'),
});
export type PersonalizedRecommendationsOutput = z.infer<typeof PersonalizedRecommendationsOutputSchema>;

export async function getPersonalizedRecommendations(input: PersonalizedRecommendationsInput): Promise<PersonalizedRecommendationsOutput> {
  return personalizedRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedRecommendationsPrompt',
  input: {schema: PersonalizedRecommendationsInputSchema},
  output: {schema: PersonalizedRecommendationsOutputSchema},
  prompt: `You are an expert ecommerce product recommendation engine.

  Based on a user's browsing history and purchase history, recommend products they might be interested in.
  Only return product IDs.

  Browsing History: {{browsingHistory}}
  Purchase History: {{purchaseHistory}}

  Return a maximum of {{maxRecommendations}} product recommendations.
  Do not recommend products that are already in the purchase history.
  Do not include any explanation, only product IDs.
  `,
});

const personalizedRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedRecommendationsFlow',
    inputSchema: PersonalizedRecommendationsInputSchema,
    outputSchema: PersonalizedRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
