import { BaseAgent } from './base-agent';
import { AgentContext } from '../types/internal.types';

export class StandardsAgent extends BaseAgent<any, any> {
  readonly name = 'StandardsAgent';

  protected async executeCore(input: any, context: AgentContext): Promise<any> {
    throw new Error('Method not implemented.');
  }
}
