import { useState, useCallback } from 'react';
import { toast } from 'react-toastify';

/**
 * Custom hook for calculator logic
 * Handles common calculator patterns: input validation, calculation, and error handling
 */
export const useCalculator = (calculateFn, options = {}) => {
  const [inputs, setInputs] = useState(options.initialInputs || {});
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const validateInputs = useCallback((values, validationRules) => {
    const errors = {};
    
    for (const [field, rule] of Object.entries(validationRules)) {
      const value = values[field];
      
      // Required check
      if (rule.required && (value === '' || value === null || value === undefined)) {
        errors[field] = `${rule.label || field} is required`;
        continue;
      }
      
      // Skip other validations if value is empty and not required
      if (value === '' || value === null || value === undefined) {
        continue;
      }
      
      // Type check
      const numValue = parseFloat(value);
      if (rule.type === 'number' && isNaN(numValue)) {
        errors[field] = `${rule.label || field} must be a valid number`;
        continue;
      }
      
      // Min check
      if (rule.min !== undefined && numValue < rule.min) {
        errors[field] = `${rule.label || field} must be at least ${rule.min}`;
      }
      
      // Max check
      if (rule.max !== undefined && numValue > rule.max) {
        errors[field] = `${rule.label || field} must be at most ${rule.max}`;
      }
      
      // Positive check
      if (rule.positive && numValue <= 0) {
        errors[field] = `${rule.label || field} must be greater than 0`;
      }
      
      // Non-negative check
      if (rule.nonNegative && numValue < 0) {
        errors[field] = `${rule.label || field} cannot be negative`;
      }
    }
    
    return errors;
  }, []);

  const calculate = useCallback(() => {
    setError(null);
    
    // Validate inputs if rules provided
    if (options.validationRules) {
      const validationErrors = validateInputs(inputs, options.validationRules);
      if (Object.keys(validationErrors).length > 0) {
        setError(validationErrors);
        if (options.showErrors !== false) {
          const firstError = Object.values(validationErrors)[0];
          toast.error(firstError);
        }
        return;
      }
    }
    
    setIsCalculating(true);
    
    try {
      const calcResult = calculateFn(inputs);
      
      // Check for invalid results
      if (calcResult === null || calcResult === undefined) {
        throw new Error('Calculation returned no result');
      }
      
      if (typeof calcResult === 'number' && (isNaN(calcResult) || !isFinite(calcResult))) {
        throw new Error('Calculation resulted in an invalid number');
      }
      
      setResult(calcResult);
      setError(null);
      
      if (options.onSuccess) {
        options.onSuccess(calcResult);
      }
    } catch (err) {
      setError({ general: err.message });
      if (options.showErrors !== false) {
        toast.error(err.message || 'Calculation failed');
      }
      if (options.onError) {
        options.onError(err);
      }
    } finally {
      setIsCalculating(false);
    }
  }, [inputs, calculateFn, options, validateInputs]);

  const clear = useCallback(() => {
    setInputs(options.initialInputs || {});
    setResult(null);
    setError(null);
  }, [options.initialInputs]);

  const updateInput = useCallback((field, value) => {
    setInputs(prev => ({
      ...prev,
      [field]: value
    }));
    // Clear error for this field when user updates it
    if (error && error[field]) {
      setError(prev => {
        const newError = { ...prev };
        delete newError[field];
        return Object.keys(newError).length > 0 ? newError : null;
      });
    }
  }, [error]);

  return {
    inputs,
    result,
    error,
    isCalculating,
    calculate,
    clear,
    updateInput,
    setInputs
  };
};
