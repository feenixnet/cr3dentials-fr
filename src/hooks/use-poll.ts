import { useCallback, useEffect, useRef, useState } from "react";

/**
 * A hook that polls a function at a specified interval
 * @param fn The function to poll
 * @param interval The interval in milliseconds
 * @param immediate Whether to run the function immediately on mount
 * @returns An object with isPolling state and control functions
 */
export function usePoll(fn, interval = 5000, immediate = true) {
  const [isPolling, setIsPolling] = useState(immediate);
  const timeoutRef = useRef(null);
  const mountedRef = useRef(true);
  const fnRef = useRef(fn);
  const isRunningRef = useRef(false);

  // Update the function ref when fn changes
  useEffect(() => {
    fnRef.current = fn;
  }, [fn]);

  const stopPolling = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setIsPolling(false);
  }, []);

  const startPolling = useCallback(() => {
    setIsPolling(true);
  }, []);

  useEffect(() => {
    // Set mounted ref to true
    mountedRef.current = true;

    // Clean up on unmount
    return () => {
      mountedRef.current = false;
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    const executePoll = async () => {
      // Prevent concurrent executions
      if (isRunningRef.current) return;

      if (!isPolling) return;

      try {
        isRunningRef.current = true;
        await fnRef.current();
      } catch (error) {
        console.error("Error in poll function:", error);
      } finally {
        isRunningRef.current = false;
      }

      // Only set a new timeout if we're still mounted and polling
      if (mountedRef.current && isPolling) {
        // Clear any existing timeout to prevent duplicates
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
        }
        timeoutRef.current = setTimeout(executePoll, interval);
      }
    };

    // Start polling
    if (isPolling && !isRunningRef.current) {
      // Clear any existing timeout first
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      // Execute immediately if this is the first run and immediate is true
      if (immediate && !timeoutRef.current) {
        executePoll();
      } else {
        timeoutRef.current = setTimeout(executePoll, interval);
      }
    } else if (!isPolling && timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    // Clean up on effect change
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };
  }, [isPolling, interval, immediate]);

  return { isPolling, startPolling, stopPolling };
}
