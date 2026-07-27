import { useState } from 'react';

export type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

export type UseSubmitResult<T> = {
  state: SubmitState;
  result: T | null;
  error: string | null;
  submit: (fn: () => Promise<{ data: T | null; error: string | null }>) => Promise<void>;
  reset: () => void;
};

export function useSubmit<T>(): UseSubmitResult<T> {
  const [state, setState] = useState<SubmitState>('idle');
  const [result, setResult] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);

  const submit = async (fn: () => Promise<{ data: T | null; error: string | null }>) => {
    setState('submitting');
    setError(null);
    try {
      const { data, error } = await fn();
      if (error) {
        setError(error);
        setState('error');
      } else {
        setResult(data);
        setState('success');
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong. Please try again.');
      setState('error');
    }
  };

  const reset = () => {
    setState('idle');
    setResult(null);
    setError(null);
  };

  return { state, result, error, submit, reset };
}
