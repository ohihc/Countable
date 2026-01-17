import { logger } from 'firebase-functions';
import { AgentContext, AgentConfig, AgentExecResult } from '../types/internal.types';

/**
 * Base class for all agents in the system
 * 
 * Provides:
 * - Retry logic with exponential backoff
 * - Timeout handling
 * - Telemetry hooks
 * - Error handling
 */
export abstract class BaseAgent<TInput, TOutput> {
  abstract readonly name: string;
  protected readonly config: AgentConfig;

  constructor(config: Partial<AgentConfig> = {}) {
    this.config = {
      timeout: 30000,      // 30 seconds default
      maxRetries: 3,
      priority: 'medium',
      ...config,
    };
  }

  /**
   * Main execution method with retry and timeout logic
   */
  async execute(
    input: TInput,
    context: AgentContext
  ): Promise<AgentExecResult<TOutput>> {
    const startTime = Date.now();
    
    try {
      // Pre-execution hook
      await this.beforeExecute(context);
      
      // Execute with retry logic
      const result = await this.executeWithRetry(input, context);
      
      // Post-execution hook
      await this.afterExecute(context, result);
      
      return {
        success: true,
        data: result,
        metadata: {
          agent: this.name,
          duration: Date.now() - startTime,
        },
      };
    } catch (error) {
      return this.handleError(error, context, Date.now() - startTime);
    }
  }

  /**
   * Core execution logic - to be implemented by subclasses
   */
  protected abstract executeCore(
    input: TInput,
    context: AgentContext
  ): Promise<TOutput>;

  /**
   * Hook called before execution
   */
  protected async beforeExecute(context: AgentContext): Promise<void> {
    logger.info(`[${this.name}] Starting execution`, {
      sessionId: context.sessionId,
      traceId: context.traceId,
    });
  }

  /**
   * Hook called after successful execution
   */
  protected async afterExecute(
    context: AgentContext,
    result: TOutput
  ): Promise<void> {
    logger.info(`[${this.name}] Execution completed`, {
      sessionId: context.sessionId,
    });
  }

  /**
   * Execute with retry logic and exponential backoff
   */
  private async executeWithRetry(
    input: TInput,
    context: AgentContext
  ): Promise<TOutput> {
    let lastError: Error;
    
    for (let attempt = 1; attempt <= this.config.maxRetries; attempt++) {
      try {
        // Race between execution and timeout
        return await Promise.race([
          this.executeCore(input, context),
          this.createTimeout(),
        ]);
      } catch (error) {
        lastError = error as Error;
        
        logger.warn(`[${this.name}] Attempt ${attempt} failed`, {
          error: lastError.message,
          sessionId: context.sessionId,
        });
        
        // Don't retry on last attempt
        if (attempt < this.config.maxRetries) {
          const delayMs = Math.pow(2, attempt) * 1000; // Exponential backoff
          await this.delay(delayMs);
        }
      }
    }
    
    throw lastError!;
  }

  /**
   * Create timeout promise
   */
  private createTimeout(): Promise<never> {
    return new Promise((_, reject) =>
      setTimeout(
        () => reject(new Error(`${this.name} execution timeout`)),
        this.config.timeout
      )
    );
  }

  /**
   * Delay utility for retry backoff
   */
  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  /**
   * Error handling
   */
  protected handleError(
    error: unknown,
    context: AgentContext,
    duration: number
  ): AgentExecResult<TOutput> {
    const message = error instanceof Error ? error.message : 'Unknown error';
    
    logger.error(`[${this.name}] Error:`, {
      error: message,
      sessionId: context.sessionId,
      duration,
    });
    
    return {
      success: false,
      error: message,
      metadata: {
        agent: this.name,
        duration,
      },
    };
  }
}
