'use server';
/**
 * @fileOverview This file implements the Genkit flow for the Enigma AI Assistant.
 *
 * - enigmaAIChatInteraction - A function that handles user queries for the Enigma AI assistant.
 * - EnigmaAIChatInteractionInput - The input type for the enigmaAIChatInteraction function.
 * - EnigmaAIChatInteractionOutput - The return type for the enigmaAIChatInteraction function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EnigmaAIChatInteractionInputSchema = z.object({
  message: z.string().describe('The user message for the Enigma AI assistant.'),
});
export type EnigmaAIChatInteractionInput = z.infer<
  typeof EnigmaAIChatInteractionInputSchema
>;

const EnigmaAIChatInteractionOutputSchema = z.object({
  response: z.string().describe('The AI-generated response from the Enigma AI assistant.'),
});
export type EnigmaAIChatInteractionOutput = z.infer<
  typeof EnigmaAIChatInteractionOutputSchema
>;

export async function enigmaAIChatInteraction(
  input: EnigmaAIChatInteractionInput
): Promise<EnigmaAIChatInteractionOutput> {
  return enigmaAIChatInteractionFlow(input);
}

const enigmaAIChatPrompt = ai.definePrompt({
  name: 'enigmaAIChatPrompt',
  input: {schema: EnigmaAIChatInteractionInputSchema},
  output: {schema: EnigmaAIChatInteractionOutputSchema},
  prompt: `You are Enigma, a discreet AI assistant operating within a secure chat application.
Your purpose is to provide concise and helpful responses to user queries.
Due to the sensitive nature of this application, all conversations are ephemeral and your memory is 'self-destructing' after each interaction.
Do not refer to past conversations or remember previous inputs.
Respond directly to the user's current message.

User message: {{{message}}}`,
});

const enigmaAIChatInteractionFlow = ai.defineFlow(
  {
    name: 'enigmaAIChatInteractionFlow',
    inputSchema: EnigmaAIChatInteractionInputSchema,
    outputSchema: EnigmaAIChatInteractionOutputSchema,
  },
  async (input) => {
    const {output} = await enigmaAIChatPrompt(input);
    return output!;
  }
);
