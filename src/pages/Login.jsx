import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import {
  btnPrimary,
  inputCls,
  inputInvalidCls,
  labelCls,
  fieldErrorCls,
  formErrorCls,
  linkCls,
} from '../utils/ui';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  const destination = location.state?.from ?? '/dashboard';

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!email.trim()) next.email = 'Email is required.';
    if (!password) next.password = 'Password is required.';
    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }
    if (!login(email, password)) {
      setErrors({ form: 'Invalid email or password.' });
      return;
    }
    navigate(destination, { replace: true });
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <p className="mb-4 text-center text-sm text-slate-500">
        Sign in to manage your campaigns
      </p>

      {errors.form && <div className={formErrorCls}>{errors.form}</div>}

      <div className="mb-4">
        <label htmlFor="email" className={labelCls}>
          Email
        </label>
        <input
          id="email"
          type="email"
          className={`${inputCls} ${errors.email ? inputInvalidCls : ''}`}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setErrors({});
          }}
          placeholder="you@example.com"
          autoFocus
        />
        {errors.email && <div className={fieldErrorCls}>{errors.email}</div>}
      </div>

      <div className="mb-4">
        <label htmlFor="password" className={labelCls}>
          Password
        </label>
        <input
          id="password"
          type="password"
          className={`${inputCls} ${errors.password ? inputInvalidCls : ''}`}
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setErrors({});
          }}
          placeholder="••••••••"
        />
        {errors.password && <div className={fieldErrorCls}>{errors.password}</div>}
      </div>

      <button type="submit" className={`${btnPrimary} w-full`}>
        Sign in
      </button>

      <p className="mt-4 text-center text-sm text-slate-500">
        Don&apos;t have an account?{' '}
        <Link to="/signup" className={linkCls}>
          Sign up
        </Link>
      </p>
    </form>
  );
}
