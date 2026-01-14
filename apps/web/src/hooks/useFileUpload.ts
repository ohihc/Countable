import { useState } from 'react';
import type { LocalFileReference } from '@repo/shared-types';

interface UseFileUploadReturn {
  processFiles: (files: File[]) => Promise<LocalFileReference[] | null>;
  isProcessing: boolean;
  error: string | null;
  reset: () => void;
}

// Supported file types
const SUPPORTED_TYPES = {
  'application/pdf': ['.pdf'],
  'image/jpeg': ['.jpg', '.jpeg'],
  'image/png': ['.png'],
  'image/heic': ['.heic'],
};

const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB

/**
 * Hook for handling file processing and validation
 * Domain-agnostic - can be used for any file upload scenario
 * 
 * @example
 * const { processFiles, isProcessing, error } = useFileUpload();
 * 
 * const handleUpload = async (files: File[]) => {
 *   const processed = await processFiles(files);
 *   if (processed) {
 *     // Use processed files
 *   }
 * };
 */
export function useFileUpload(): UseFileUploadReturn {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validateFile = (file: File): string | null => {
    // Check file size
    if (file.size > MAX_FILE_SIZE) {
      return `File "${file.name}" exceeds 50MB limit`;
    }

    // Check file type
    const isSupported = Object.keys(SUPPORTED_TYPES).some((type) => 
      file.type === type || file.type.startsWith('image/')
    );
    
    if (!isSupported) {
      return `File "${file.name}" has unsupported format. Please upload PDF or images.`;
    }

    return null;
  };

  const processFiles = async (files: File[]): Promise<LocalFileReference[] | null> => {
    if (!files.length) {
      setError('No files provided');
      return null;
    }

    setIsProcessing(true);
    setError(null);

    try {
      // Validate all files first
      for (const file of files) {
        const validationError = validateFile(file);
        if (validationError) {
          setError(validationError);
          return null;
        }
      }

      const now = new Date();

      // Convert files to metadata (not storing blobs for hackathon)
      const fileReferences: LocalFileReference[] = files.map((file) => ({
        id: crypto.randomUUID(),
        name: file.name,
        type: file.type,
        size: file.size,
        uploadedAt: now,
      }));

      return fileReferences;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to process files';
      setError(errorMessage);
      console.error('Error processing files:', err);
      return null;
    } finally {
      setIsProcessing(false);
    }
  };

  const reset = () => {
    setError(null);
  };

  return {
    processFiles,
    isProcessing,
    error,
    reset,
  };
}
