'use server';
/**
 * @fileOverview Generates a personalized 3-day split workout routine based on BMI and fitness goals.
 *
 * - aiWorkoutBlueprintTool - A function that handles the generation of the workout routine.
 * - AIWorkoutBlueprintToolInput - The input type for the aiWorkoutBlueprintTool function.
 * - AIWorkoutBlueprintToolOutput - The return type for the aiWorkoutBlueprintTool function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIWorkoutBlueprintToolInputSchema = z.object({
  bmi: z.number().describe('The user\u0027s Body Mass Index (BMI) as a numerical value.'),
  fitnessGoals: z
    .string()
    .describe(
      'A description of the user\u0027s fitness goals (e.g., build muscle, lose weight, improve endurance).'
    ),
});
export type AIWorkoutBlueprintToolInput = z.infer<
  typeof AIWorkoutBlueprintToolInputSchema
>;

const AIWorkoutBlueprintToolOutputSchema = z.object({
  day1: z.object({
    focus: z.string().describe('The primary muscle groups or type of workout for Day 1.'),
    exercises: z.array(z.string()).describe('A list of exercises for Day 1.'),
  }),
  day2: z.object({
    focus: z.string().describe('The primary muscle groups or type of workout for Day 2.'),
    exercises: z.array(z.string()).describe('A list of exercises for Day 2.'),
  }),
  day3: z.object({
    focus: z.string().describe('The primary muscle groups or type of workout for Day 3.'),
    exercises: z.array(z.string()).describe('A list of exercises for Day 3.'),
  }),
  disclaimer: z.string().describe('A general disclaimer regarding the workout plan.'),
});
export type AIWorkoutBlueprintToolOutput = z.infer<
  typeof AIWorkoutBlueprintToolOutputSchema
>;

export async function aiWorkoutBlueprintTool(
  input: AIWorkoutBlueprintToolInput
): Promise<AIWorkoutBlueprintToolOutput> {
  return aiWorkoutBlueprintToolFlow(input);
}

const aiWorkoutBlueprintToolPrompt = ai.definePrompt({
  name: 'aiWorkoutBlueprintToolPrompt',
  input: {schema: AIWorkoutBlueprintToolInputSchema},
  output: {schema: AIWorkoutBlueprintToolOutputSchema},
  prompt: `You are an expert fitness coach specializing in creating personalized 3-day split workout routines.

Generate a detailed 3-day split workout routine for a user based on their Body Mass Index (BMI) and fitness goals.
Ensure the routine is appropriate for their BMI and helps them achieve their stated fitness goals.

Structure the routine with different muscle groups or workout types for each of the three days.
Include a list of specific exercises for each day. Also, add a general disclaimer at the end of the routine.

User's BMI: {{{bmi}}}
User's Fitness Goals: {{{fitnessGoals}}}

Provide the output in JSON format matching the output schema described. The focus for each day should clearly state the muscle groups or workout type.`,
});

const aiWorkoutBlueprintToolFlow = ai.defineFlow(
  {
    name: 'aiWorkoutBlueprintToolFlow',
    inputSchema: AIWorkoutBlueprintToolInputSchema,
    outputSchema: AIWorkoutBlueprintToolOutputSchema,
  },
  async input => {
    const {output} = await aiWorkoutBlueprintToolPrompt(input);
    return output!;
  }
);
