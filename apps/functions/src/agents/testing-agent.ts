import { BaseAgent } from './base-agent';
import { AgentContext } from '../types/internal.types';

export class TestingAgent extends BaseAgent<any, any> {
  readonly name = 'TestingAgent';

  protected async executeCore(input: any, context: AgentContext): Promise<any> {
    throw new Error('Method not implemented.');
  }
}
