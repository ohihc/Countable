/**
 * Environment Configuration and Validation
 * 
 * Validates required environment variables and provides type-safe access.
 * Works with both local .env files and Firebase Secret Manager.
 */

import { logger } from 'firebase-functions';

export interface EnvironmentConfig {
  geminiApiKey: string;
  geminiRouterModel: string;
  geminiParserModel: string;
  environment: 'development' | 'staging' | 'production';
  projectId: string;
}

/**
 * Validates and returns environment configuration
 * 
 * @throws Error if required environment variables are missing
 */
export function getEnvironmentConfig(): EnvironmentConfig {
  const required = ['GEMINI_API_KEY'];
  const missing = required.filter(key => !process.env[key]);

  if (missing.length > 0) {
    const errorMsg = `Missing required environment variables: ${missing.join(', ')}`;
    logger.error(errorMsg, {
      missing,
      available: Object.keys(process.env).filter(k => k.startsWith('GEMINI_')),
    });
    throw new Error(errorMsg);
  }

  const config: EnvironmentConfig = {
    geminiApiKey: process.env.GEMINI_API_KEY!,
    geminiRouterModel: process.env.GEMINI_ROUTER_MODEL || 'gemini-3.0-pro',
    geminiParserModel: process.env.GEMINI_PARSER_MODEL || 'gemini-3.0-flash',
    environment: (process.env.NODE_ENV as any) || 'development',
    projectId: process.env.GCLOUD_PROJECT || 'unknown',
  };

  logger.info('Environment configuration loaded', {
    environment: config.environment,
    projectId: config.projectId,
    routerModel: config.geminiRouterModel,
    parserModel: config.geminiParserModel,
    hasApiKey: !!config.geminiApiKey,
  });

  return config;
}

/**
 * Lazy-loaded singleton config instance
 */
let cachedConfig: EnvironmentConfig | null = null;

export function getConfig(): EnvironmentConfig {
  if (!cachedConfig) {
    cachedConfig = getEnvironmentConfig();
  }
  return cachedConfig;
}
