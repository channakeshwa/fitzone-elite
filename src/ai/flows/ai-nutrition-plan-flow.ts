'use server';
/**
 * @fileOverview Generates a personalized nutrition and meal plan based on user goals and dietary preferences.
 *
 * - aiNutritionPlan - A function that handles the nutrition planning process.
 * - AINutritionPlanInput - The input type for the aiNutritionPlan function.
 * - AINutritionPlanOutput - The return type for the aiNutritionPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AINutritionPlanInputSchema = z.object({
  goal: z.string().describe('The user\'s fitness goal (e.g., muscle gain, weight loss).'),
  dietaryPreference: z.enum(['Veg', 'Non-Veg', 'Vegan', 'Keto']).describe('The user\'s dietary preference.'),
  dailyActivity: z.string().describe('Brief description of daily physical activity level.'),
});
export type AINutritionPlanInput = z.infer<typeof AINutritionPlanInputSchema>;

const AINutritionPlanOutputSchema = z.object({
  macros: z.object({
    protein: z.string().describe('Recommended daily protein intake.'),
    carbs: z.string().describe('Recommended daily carbohydrate intake.'),
    fats: z.string().describe('Recommended daily fat intake.'),
  }),
  mealPlan: z.object({
    breakfast: z.string(),
    lunch: z.string(),
    snack: z.string(),
    dinner: z.string(),
  }),
  proTip: z.string().describe('A professional nutritional secret for faster results.'),
});
export type AINutritionPlanOutput = z.infer<typeof AINutritionPlanOutputSchema>;

export async function aiNutritionPlan(input: AINutritionPlanInput): Promise<AINutritionPlanOutput> {
  return aiNutritionPlanFlow(input);
}

const aiNutritionPlanPrompt = ai.definePrompt({
  name: 'aiNutritionPlanPrompt',
  input: {schema: AINutritionPlanInputSchema},
  output: {schema: AINutritionPlanOutputSchema},
  prompt: `You are a world-class sports nutritionist for elite athletes. Create a precision meal plan for a 4-star gym member.

Goal: {{{goal}}}
Dietary Preference: {{{dietaryPreference}}}
Activity Level: {{{dailyActivity}}}

Provide a detailed macro-nutrient breakdown and a sample daily meal plan. Ensure the meals are realistic and align with the dietary preference.

Return the result in valid JSON format matching the schema.`,
});

const aiNutritionPlanFlow = ai.defineFlow(
  {
    name: 'aiNutritionPlanFlow',
    inputSchema: AINutritionPlanInputSchema,
    outputSchema: AINutritionPlanOutputSchema,
  },
  async input => {
    const {output} = await aiNutritionPlanPrompt(input);
    return output!;
  }
);
