import { useEffect, useRef, useState } from "react";

/**
 * A hook that polls a function at a specified interval
 * @param fn The function to poll
 * @param interval The interval in milliseconds
 * @param immediate Whether to run the function immediately on mount
 * @returns An object with isPolling and stopPolling function
 */
export function usePoll<T>(
  fn: () => Promise<T> | T,
  interval: number = 5000,
  immediate: boolean = true
) {
  const [isPolling, setIsPolling] = useState<boolean>(immediate);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const mountedRef = useRef<boolean>(true);

  const stopPolling = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setIsPolling(false);
  };

  const startPolling = () => {
    setIsPolling(true);
  };

  useEffect(() => {
    // Set mounted ref to true
    mountedRef.current = true;

    // Clean up on unmount
    return () => {
      mountedRef.current = false;
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const executePoll = async () => {
      if (!isPolling) return;

      try {
        await fn();
      } catch (error) {
        console.error("Error in poll function:", error);
      }

      // Only set a new timeout if we're still mounted and polling
      if (mountedRef.current && isPolling) {
        timeoutRef.current = setTimeout(executePoll, interval);
      }
    };

    // Start polling
    if (isPolling) {
      executePoll();
    } else if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // Clean up on effect change/unmount
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [fn, interval, isPolling]);

  return { isPolling, startPolling, stopPolling };
}
