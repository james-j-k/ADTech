import { useState } from 'react';
import { inputCls, inputInvalidCls } from '../utils/ui';

/**
 * useValidatedForm(initialForm, validate) → shared controlled-form scaffold.
 *
 * Errors show per field once it has been touched, or everywhere after a
 * submit attempt. `submit()` marks the form submitted and returns whether
 * it is valid.
 */
export function useValidatedForm(initialForm, validate) {
  const [form, setForm] = useState(initialForm);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const errors = validate(form);
  const isValid = Object.keys(errors).length === 0;

  const showError = (field) => (touched[field] || submitted) && errors[field];

  const setField = (field, value) => {
    setForm((f) => ({ ...f, [field]: value }));
    setTouched((t) => ({ ...t, [field]: true }));
  };

  const fieldCls = (field) => `${inputCls} ${showError(field) ? inputInvalidCls : ''}`;

  const submit = () => {
    setSubmitted(true);
    return isValid;
  };

  return { form, errors, isValid, submitted, setField, showError, fieldCls, submit };
}
