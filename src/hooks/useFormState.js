/**
 * useFormState.js
 * Custom hook for managing form data state.
 * Provides stable handlers to prevent unnecessary re-renders.
 */

import { useState, useCallback } from 'react';

/**
 * Initial empty form state
 */
const INITIAL_FORM_DATA = {
  projectName: '',
  description: '',
  techStack: '',
  features: '',
  installCommand: '',
  usageInstructions: '',
  authorName: '',
  githubUrl: '',
  license: 'MIT',
};

const INITIAL_PROJECT_TYPE = 'React';

/**
 * useFormState hook
 * @returns {{ formData, projectType, updateField, updateProjectType, clearForm }}
 */
export function useFormState() {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [projectType, setProjectType] = useState(INITIAL_PROJECT_TYPE);

  /**
   * Updates a single field in formData
   * @param {string} field
   * @param {string} value
   */
  const updateField = useCallback((field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  }, []);

  /**
   * Updates the project type dropdown
   * @param {string} type
   */
  const updateProjectType = useCallback((type) => {
    setProjectType(type);
  }, []);

  /**
   * Resets all form fields to their initial state
   */
  const clearForm = useCallback(() => {
    setFormData(INITIAL_FORM_DATA);
    setProjectType(INITIAL_PROJECT_TYPE);
  }, []);

  /**
   * Merges partial data into formData (used by package.json auto-fill)
   * @param {Partial<typeof INITIAL_FORM_DATA>} partialData
   */
  const mergeFormData = useCallback((partialData) => {
    if (!partialData || typeof partialData !== 'object') return;
    setFormData((prev) => ({
      ...prev,
      ...partialData,
    }));
  }, []);

  return {
    formData,
    projectType,
    updateField,
    updateProjectType,
    clearForm,
    mergeFormData,
  };
}
