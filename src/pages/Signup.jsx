import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useValidatedForm } from '../hooks/useValidatedForm';
import { ROLES } from '../utils/roles';
import {
  btnPrimary,
  labelCls,
  fieldErrorCls,
  formErrorCls,
  inputCls,
  linkCls,
} from '../utils/ui';

const INITIAL_FORM = {
  username: '',
  email: '',
  password: '',
  confirm: '',
  role: 'user',
};

function validate(form) {
  const errors = {};
  if (!form.username.trim()) errors.username = 'Username is required.';
  if (!form.email.trim()) {
    errors.email = 'Email is required.';
  } else if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }
  if (!form.password) {
    errors.password = 'Password is required.';
  } else if (form.password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }
  if (form.confirm !== form.password) errors.confirm = 'Passwords do not match.';
  return errors;
}

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();

  const { form, errors, setField, showError, fieldCls, submit } = useValidatedForm(
    INITIAL_FORM,
    validate
  );
  const [formError, setFormError] = useState('');

  const onField = (field, value) => {
    setField(field, value);
    setFormError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!submit()) return;

    const error = signup({
      username: form.username,
      email: form.email,
      password: form.password,
      role: form.role,
    });
    if (error) {
      setFormError(error);
      return;
    }
    navigate('/dashboard', { replace: true });
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <p className="mb-4 text-center text-sm text-slate-500">Create your account</p>

      {formError && <div className={formErrorCls}>{formError}</div>}

      <div className="mb-4">
        <label htmlFor="username" className={labelCls}>
          Username
        </label>
        <input
          id="username"
          className={fieldCls('username')}
          value={form.username}
          onChange={(e) => onField('username', e.target.value)}
          placeholder="e.g. James"
          autoFocus
        />
        {showError('username') && <div className={fieldErrorCls}>{errors.username}</div>}
      </div>

      <div className="mb-4">
        <label htmlFor="email" className={labelCls}>
          Email
        </label>
        <input
          id="email"
          type="email"
          className={fieldCls('email')}
          value={form.email}
          onChange={(e) => onField('email', e.target.value)}
          placeholder="you@example.com"
        />
        {showError('email') && <div className={fieldErrorCls}>{errors.email}</div>}
      </div>

      <div className="mb-4">
        <label htmlFor="password" className={labelCls}>
          Password
        </label>
        <input
          id="password"
          type="password"
          className={fieldCls('password')}
          value={form.password}
          onChange={(e) => onField('password', e.target.value)}
          placeholder="At least 6 characters"
        />
        {showError('password') && <div className={fieldErrorCls}>{errors.password}</div>}
      </div>

      <div className="mb-4">
        <label htmlFor="confirm" className={labelCls}>
          Confirm password
        </label>
        <input
          id="confirm"
          type="password"
          className={fieldCls('confirm')}
          value={form.confirm}
          onChange={(e) => onField('confirm', e.target.value)}
          placeholder="Repeat the password"
        />
        {showError('confirm') && <div className={fieldErrorCls}>{errors.confirm}</div>}
      </div>

      <div className="mb-5">
        <label htmlFor="role" className={labelCls}>
          Role (for the RBAC demo)
        </label>
        <select
          id="role"
          className={inputCls}
          value={form.role}
          onChange={(e) => onField('role', e.target.value)}
        >
          {ROLES.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </div>

      <button type="submit" className={`${btnPrimary} w-full`}>
        Create account
      </button>

      <p className="mt-4 text-center text-sm text-slate-500">
        Already have an account?{' '}
        <Link to="/login" className={linkCls}>
          Sign in
        </Link>
      </p>
    </form>
  );
}
