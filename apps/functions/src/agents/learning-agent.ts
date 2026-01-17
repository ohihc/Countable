import { BaseAgent } from './base-agent';
import { AgentContext } from '../types/internal.types';

export class LearningAgent extends BaseAgent<any, any> {
  readonly name = 'LearningAgent';

  protected async executeCore(input: any, context: AgentContext): Promise<any> {
    throw new Error('Method not implemented.');
  }
}
