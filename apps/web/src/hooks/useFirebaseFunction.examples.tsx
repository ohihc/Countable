import { useEffect, useState } from "react";
import { useFirebaseFunction } from "./useFirebaseFunction";

/**
 * Example component demonstrating useFirebaseFunction hook usage with Firebase SDK
 */
export const FirebaseFunctionExamples = () => {
  const { callFunction, callFunctionStream, isLoading, error, resetError } = useFirebaseFunction();
  const [healthStatus, setHealthStatus] = useState<Record<string, unknown> | null>(null);
  const [streamChunks, setStreamChunks] = useState<unknown[]>([]);

  // Example 1: Simple callable function (no parameters needed)
  const testHealthCheck = async () => {
    resetError();
    const result = await callFunction<Record<string, unknown>>('healthCheck');
    
    if (result) {
      setHealthStatus(result);
      console.log('Health check result:', result);
    }
  };

  // Example 2: Callable function with typed request/response
  type CreateAuditRequest = {
    files: string[];
    sessionId: string;
  };

  type CreateAuditResponse = {
    success: boolean;
    sessionId: string;
    message: string;
  };

  const createAuditSession = async () => {
    resetError();
    const result = await callFunction<CreateAuditResponse, CreateAuditRequest>('createAudit', {
      files: ['doc1.pdf', 'doc2.pdf'],
      sessionId: '123e4567-e89b-12d3-a456-426614174000',
    });
    
    if (result) {
      console.log('Audit session created:', result.success, result.message);
    }
  };

  // Example 3: Streaming callable function with real-time updates
  const startAuditStream = async () => {
    resetError();
    setStreamChunks([]);
    
    // Using generic type for type-safe chunk handling
    type StreamChunk = {
      type: 'progress' | 'result' | 'error';
      message: string;
      progress?: number;
    };
    
    await callFunctionStream<StreamChunk>('auditStream', {
      data: {
        sessionId: '123e4567-e89b-12d3-a456-426614174000',
      },
      onChunk: (data) => {
        // `data` is now typed as StreamChunk, no need to cast!
        console.log('Stream chunk received:', data.type, data.message);
        setStreamChunks((prev) => [...prev, data]);
      },
      onComplete: () => {
        console.log('Stream completed');
      },
      onError: (err: Error) => {
        console.error('Stream error:', err);
      },
    });
  };

  // Auto-test health check on mount
  useEffect(() => {
    testHealthCheck();
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Firebase Function Examples</h2>
      
      {/* Loading State */}
      {isLoading && <p>Loading...</p>}
      
      {/* Error State */}
      {error && (
        <div style={{ color: 'red', marginBottom: '10px' }}>
          <strong>Error:</strong> {error}
        </div>
      )}

      {/* Example 1: Health Check */}
      <section>
        <h3>1. Health Check (GET)</h3>
        <button onClick={testHealthCheck} disabled={isLoading}>
          Test Health Check
        </button>
        {healthStatus && (
          <pre style={{ background: '#f5f5f5', padding: '10px' }}>
            {JSON.stringify(healthStatus, null, 2)}
          </pre>
        )}
      </section>

      {/* Example 2: Create Audit Session */}
      <section>
        <h3>2. Create Audit Session (POST)</h3>
        <button onClick={createAuditSession} disabled={isLoading}>
          Create Audit Session
        </button>
      </section>

      {/* Example 3: Streaming */}
      <section>
        <h3>3. Audit Stream (Streaming)</h3>
        <button onClick={startAuditStream} disabled={isLoading}>
          Start Audit Stream
        </button>
        {streamChunks.length > 0 && (
          <div>
            <p>Received {streamChunks.length} chunks:</p>
            <pre style={{ background: '#f5f5f5', padding: '10px', maxHeight: '300px', overflow: 'auto' }}>
              {streamChunks.map((chunk, i) => (
                <div key={i}>{JSON.stringify(chunk)}</div>
              ))}
            </pre>
          </div>
        )}
      </section>
    </div>
  );
};
