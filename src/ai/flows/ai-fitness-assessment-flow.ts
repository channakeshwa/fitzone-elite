'use server';
/**
 * @fileOverview Generates a sample workout recommendation based on user vitals and goals.
 *
 * - aiFitnessAssessment - A function that handles the fitness assessment process.
 * - AIFitnessAssessmentInput - The input type for the aiFitnessAssessment function.
 * - AIFitnessAssessmentOutput - The return type for the aiFitnessAssessment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIFitnessAssessmentInputSchema = z.object({
  age: z.number().describe('The user\'s age.'),
  weight: z.number().describe('The user\'s weight in kg.'),
  height: z.number().describe('The user\'s height in cm.'),
  goal: z.string().describe('The user\'s fitness goal (e.g., fat loss, muscle gain, endurance).'),
});
export type AIFitnessAssessmentInput = z.infer<typeof AIFitnessAssessmentInputSchema>;

const AIFitnessAssessmentOutputSchema = z.object({
  summary: z.string().describe('A brief analysis of the user\'s current stats.'),
  recommendation: z.string().describe('The core workout recommendation.'),
  sampleExercises: z.array(z.string()).describe('A list of 3-5 sample exercises.'),
  nutritionalTip: z.string().describe('A high-level nutritional tip aligned with the goal.'),
});
export type AIFitnessAssessmentOutput = z.infer<typeof AIFitnessAssessmentOutputSchema>;

export async function aiFitnessAssessment(input: AIFitnessAssessmentInput): Promise<AIFitnessAssessmentOutput> {
  return aiFitnessAssessmentFlow(input);
}

const aiFitnessAssessmentPrompt = ai.definePrompt({
  name: 'aiFitnessAssessmentPrompt',
  input: {schema: AIFitnessAssessmentInputSchema},
  output: {schema: AIFitnessAssessmentOutputSchema},
  prompt: `You are an elite fitness consultant. Analyze the following user metrics and provide a professional, encouraging assessment.

User Profile:
Age: {{{age}}}
Weight: {{{weight}}}kg
Height: {{{height}}}cm
Goal: {{{goal}}}

Provide:
1. A summary of their profile.
2. A specific training recommendation strategy.
3. 4 sample exercises that match their goal.
4. One critical nutritional tip.

Return the result in valid JSON format.`,
});

const aiFitnessAssessmentFlow = ai.defineFlow(
  {
    name: 'aiFitnessAssessmentFlow',
    inputSchema: AIFitnessAssessmentInputSchema,
    outputSchema: AIFitnessAssessmentOutputSchema,
  },
  async input => {
    const {output} = await aiFitnessAssessmentPrompt(input);
    return output!;
  }
);
