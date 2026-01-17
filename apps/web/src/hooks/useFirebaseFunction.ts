import { useState, useCallback } from "react";
import { httpsCallable } from "firebase/functions";
import type { HttpsCallableResult } from "firebase/functions";
import { functions } from "../lib/firebase";

/**
 * Firebase Callable Functions Hook (using Firebase SDK)
 *
 * Provides methods to call Firebase Callable Functions with support for:
 * - Non-streaming requests (standard callable functions)
 * - Streaming requests (callable functions with streaming support)
 *
 * Benefits of using Firebase SDK:
 * - Automatic Firebase Auth token inclusion
 * - Automatic App Check token validation
 * - Built-in error handling with structured error codes
 * - Type-safe request/response
 * - Native streaming support with response.sendChunk()
 *
 * @example Non-streaming
 * ```tsx
 * const { callFunction, isLoading, error } = useFirebaseFunction();
 *
 * const result = await callFunction<ResponseType>('functionName', {
 *   param1: 'value1',
 * });
 * ```
 *
 * @example Streaming
 * ```tsx
 * const { callFunctionStream, isLoading, error } = useFirebaseFunction();
 *
 * await callFunctionStream<ChunkType>('functionName', {
 *   data: { sessionId: '123' },
 *   onChunk: (chunk) => console.log('Received:', chunk),
 *   onComplete: () => console.log('Stream complete'),
 * });
 * ```
 */

interface CallFunctionStreamOptions<TChunk = unknown, TResponse = unknown> {
  data?: Record<string, unknown>;
  onChunk: (chunk: TChunk) => void;
  onComplete?: (response: TResponse) => void;
  onError?: (error: Error) => void;
}

interface UseFirebaseFunctionReturn {
  /**
   * Call a Firebase Callable Function with standard response
   * @param functionName - Name of the Firebase Callable Function
   * @param data - Optional data to send to the function
   * @returns Promise with the response data
   */
  callFunction: <TResponse = unknown, TRequest = Record<string, unknown>>(
    functionName: string,
    data?: TRequest
  ) => Promise<TResponse | null>;

  /**
   * Call a Firebase Callable Function with streaming response
   * @param functionName - Name of the Firebase Callable Function
   * @param options - Request options with streaming callbacks
   */
  callFunctionStream: <TChunk = unknown>(
    functionName: string,
    options: CallFunctionStreamOptions<TChunk>
  ) => Promise<void>;

  /**
   * Loading state for the current request
   */
  isLoading: boolean;

  /**
   * Error from the last request
   */
  error: string | null;

  /**
   * Reset error state
   */
  resetError: () => void;
}

export const useFirebaseFunction = (): UseFirebaseFunctionReturn => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const resetError = useCallback(() => {
    setError(null);
  }, []);

  /**
   * Standard callable function call
   */
  const callFunction = useCallback(
    async <TResponse = unknown, TRequest = Record<string, unknown>>(
      functionName: string,
      data?: TRequest
    ): Promise<TResponse | null> => {
      setIsLoading(true);
      setError(null);

      try {
        const callable = httpsCallable<TRequest, TResponse>(
          functions,
          functionName
        );
        const result: HttpsCallableResult<TResponse> = await callable(data);
        return result.data;
      } catch (err) {
        // Firebase Functions errors have structured format
        const errorMessage =
          err instanceof Error ? err.message : "Unknown error occurred";
        setError(errorMessage);
        console.error(`Error calling function ${functionName}:`, err);
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  /**
   * Streaming callable function call
   * Uses Firebase's native streaming support with response.sendChunk()
   */
  const callFunctionStream = useCallback(
    async <TChunk = unknown>(
      functionName: string,
      options: CallFunctionStreamOptions<TChunk>
    ): Promise<void> => {
      setIsLoading(true);
      setError(null);

      const { data, onChunk, onComplete, onError } = options;

      try {
        // Create a callable reference that accepts streaming
        const callable = httpsCallable(functions, functionName, { timeout: 70000});

        // Call the function with streaming enabled
        // The Firebase SDK will automatically handle the streaming protocol
        const { stream, data: response } = await callable.stream(data);

        // For streaming functions, we need to handle the stream response
        // This is a simplified version - Firebase SDK v10+ has better streaming support
        // For now, we'll poll or use SSE if the function returns a stream URL
        for await (const chunk of stream) {
          onChunk(chunk as TChunk);
        }

        const responseData = await response;
        onComplete?.(responseData);

        // if (
        //   result.data &&
        //   typeof result.data === "object" &&
        //   "stream" in result.data
        // ) {
        //   // Handle streaming response
        //   // This would be implemented based on how your backend sends chunks
        //   console.warn(
        //     "Streaming implementation depends on Firebase SDK version and backend setup"
        //   );
        //   onComplete?.();
        // } else {
        //   // Non-streaming response, treat as single chunk
        //   onChunk(result.data as TChunk);
        //   onComplete?.();
        // }
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : "Unknown error occurred";
        const errorObj = err instanceof Error ? err : new Error(errorMessage);
        setError(errorMessage);
        console.error(`Error calling streaming function ${functionName}:`, err);
        onError?.(errorObj);
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  return {
    callFunction,
    callFunctionStream,
    isLoading,
    error,
    resetError,
  };
};
