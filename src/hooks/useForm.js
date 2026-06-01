import { useState, useCallback } from 'react';

/**
 * Custom hook for form management
 * Handles form state, validation, and submission
 */
export const useForm = (initialValues, validationRules = {}) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validate = useCallback((fieldValues) => {
    const newErrors = {};
    
    for (const [field, rule] of Object.entries(validationRules)) {
      const value = fieldValues[field];
      
      // Required check
      if (rule.required && (!value || value.trim() === '')) {
        newErrors[field] = rule.message || `${field} is required`;
        continue;
      }
      
      // Skip other validations if value is empty and not required
      if (!value || value.trim() === '') {
        continue;
      }
      
      // Pattern check
      if (rule.pattern && !rule.pattern.test(value)) {
        newErrors[field] = rule.message || `${field} is invalid`;
      }
      
      // Min length check
      if (rule.minLength && value.length < rule.minLength) {
        newErrors[field] = rule.message || `${field} must be at least ${rule.minLength} characters`;
      }
      
      // Max length check
      if (rule.maxLength && value.length > rule.maxLength) {
        newErrors[field] = rule.message || `${field} must be at most ${rule.maxLength} characters`;
      }
      
      // Custom validation
      if (rule.validate && !rule.validate(value, fieldValues)) {
        newErrors[field] = rule.message || `${field} is invalid`;
      }
    }
    
    return newErrors;
  }, [validationRules]);

  const handleChange = useCallback((field, value) => {
    setValues(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  }, [errors]);

  const handleBlur = useCallback((field) => {
    setTouched(prev => ({
      ...prev,
      [field]: true
    }));
    
    // Validate this field on blur
    const fieldErrors = validate({ ...values, [field]: values[field] });
    setErrors(prev => ({
      ...prev,
      [field]: fieldErrors[field] || null
    }));
  }, [values, validate]);

  const validateAll = useCallback(() => {
    const newErrors = validate(values);
    setErrors(newErrors);
    setTouched(
      Object.keys(validationRules).reduce((acc, field) => {
        acc[field] = true;
        return acc;
      }, {})
    );
    return Object.keys(newErrors).length === 0;
  }, [values, validate, validationRules]);

  const reset = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
  }, [initialValues]);

  const isValid = Object.keys(errors).length === 0;

  return {
    values,
    errors,
    touched,
    isValid,
    handleChange,
    handleBlur,
    validateAll,
    reset,
    setValues
  };
};
