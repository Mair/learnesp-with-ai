/**
 * AI agents (Setup, theory): what an agent is, the model behind it, Anthropic's line-up,
 * other options, which agent (the model companies' own vs Pi). Picture and soundtrack are both
 * driven by ./timeline.ts.
 */
import React from 'react';
import { AbsoluteFill, Audio, staticFile } from 'remotion';
import { AIAgentsScenes } from './Scenes';
import { AI_AGENTS_FRAMES } from './timeline';

export { AI_AGENTS_FRAMES };

export const AIAgents: React.FC = () => (
  <AbsoluteFill>
    <AIAgentsScenes />
    <Audio src={staticFile('ai-agents/mix.wav')} />
  </AbsoluteFill>
);
