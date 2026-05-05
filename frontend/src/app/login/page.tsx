'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { FormEvent, Suspense, useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiEye, FiEyeOff, FiLock, FiMail, FiShield, FiSmartphone } from 'react-icons/fi';
import { authService, AuthUser } from '@/services/auth-service';
import { useAuth } from '@/store/auth';
import { showErrorToast, showSuccessToast } from '@/utils/toast';
import { validateEmail } from '@/utils/helpers';
import LogoMark from '@/components/brand/LogoMark';

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get('redirect') || '/account';
  const { login } = useAuth();
  const [mode, setMode] = useState<'password' | 'otp'>('otp');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [devOtp, setDevOtp] = useState('123456');
  const [formData, setFormData] = useState({
    identifier: '',
    password: '',
    otp: '',
  });

  const completeLogin = (token: string, user: AuthUser) => {
    login(authService.normalizeUser({ ...user, isVerified: true }), token);
    showSuccessToast('You are signed in');
    router.push(redirectTo);
  };

  const handlePasswordLogin = async () => {
    if (!validateEmail(formData.identifier) || !formData.password) {
      showErrorToast('Enter a valid email and password');
      return;
    }

    const result = await authService.loginWithPassword(formData.identifier, formData.password);
    if (!result?.token || !result.user) {
      showErrorToast('Login failed');
      return;
    }
    completeLogin(result.token, result.user);
  };

  const handleOtpStep = async () => {
    if (!formData.identifier) {
      showErrorToast('Enter your email or mobile number');
      return;
    }

    if (!otpSent) {
      const result = await authService.requestOtp(formData.identifier);
      setOtpSent(true);
      setDevOtp(result?.devOtp || '123456');
      showSuccessToast('OTP sent. Use 123456 in local development.');
      return;
    }

    if (formData.otp.length !== 6) {
      showErrorToast('Enter the 6 digit OTP');
      return;
    }

    const result = await authService.verifyOtp(formData.identifier, formData.otp);
    if (!result?.token || !result.user) {
      showErrorToast('OTP verification failed');
      return;
    }
    completeLogin(result.token, result.user);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    try {
      if (mode === 'password') {
        await handlePasswordLogin();
      } else {
        await handleOtpStep();
      }
    } catch (error) {
      showErrorToast('Authentication failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f7f4]">
      <div className="container grid min-h-screen grid-cols-1 items-center gap-10 py-12 lg:grid-cols-2">
        <motion.section
          className="hidden lg:block"
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-primary shadow-sm">
            <FiShield />
            Secure checkout gateway
          </p>
          <h1 className="mb-5 max-w-xl text-5xl font-black leading-tight text-black">
            Sign in before checkout, then place orders safely.
          </h1>
          <p className="mb-8 max-w-lg text-lg text-text-secondary">
            New customers can verify with OTP, save addresses, track orders, and return to their routine from any device.
          </p>
          <div className="grid max-w-xl grid-cols-3 gap-4">
            {['OTP verified', 'Order tracking', 'Saved cart'].map((item) => (
              <div key={item} className="rounded-lg bg-white p-5 shadow-sm">
                <p className="text-sm font-bold text-text-primary">{item}</p>
              </div>
            ))}
          </div>
        </motion.section>

        <motion.section
          className="mx-auto w-full max-w-md rounded-lg bg-white p-6 shadow-xl sm:p-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-8">
            <LogoMark size="lg" className="mb-4 border border-gray-neutral shadow-premium" />
            <h2 className="text-3xl font-black text-black">Login</h2>
            <p className="text-text-secondary">Continue to HelioLabs</p>
          </div>

          <div className="mb-6 grid grid-cols-2 rounded-lg bg-light-gray p-1">
            <button
              type="button"
              onClick={() => {
                setMode('otp');
                setOtpSent(false);
              }}
              className={`rounded-md py-2 text-sm font-bold ${mode === 'otp' ? 'bg-white text-primary shadow-sm' : 'text-text-secondary'}`}
            >
              OTP Login
            </button>
            <button
              type="button"
              onClick={() => setMode('password')}
              className={`rounded-md py-2 text-sm font-bold ${mode === 'password' ? 'bg-white text-primary shadow-sm' : 'text-text-secondary'}`}
            >
              Password
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              {mode === 'otp' ? <FiSmartphone className="absolute left-3 top-3.5 text-text-light" /> : <FiMail className="absolute left-3 top-3.5 text-text-light" />}
              <input
                value={formData.identifier}
                onChange={(event) => setFormData({ ...formData, identifier: event.target.value })}
                placeholder={mode === 'otp' ? 'Email or mobile number' : 'Email address'}
                className="w-full rounded-lg border border-gray-neutral px-4 py-3 pl-10 text-text-primary focus:border-primary focus:outline-none"
              />
            </div>

            {mode === 'password' ? (
              <div className="relative">
                <FiLock className="absolute left-3 top-3.5 text-text-light" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(event) => setFormData({ ...formData, password: event.target.value })}
                  placeholder="Password"
                  className="w-full rounded-lg border border-gray-neutral px-4 py-3 pl-10 pr-10 text-text-primary focus:border-primary focus:outline-none"
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-3.5 text-text-light">
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            ) : otpSent ? (
              <div>
                <input
                  inputMode="numeric"
                  maxLength={6}
                  value={formData.otp}
                  onChange={(event) => setFormData({ ...formData, otp: event.target.value.replace(/\D/g, '') })}
                  placeholder="Enter 6 digit OTP"
                  className="w-full rounded-lg border border-gray-neutral px-4 py-3 text-center text-2xl font-black tracking-[0.4em] text-text-primary focus:border-primary focus:outline-none"
                />
                <p className="mt-2 text-sm text-text-secondary">Local test OTP: {devOtp}</p>
              </div>
            ) : null}

            <button disabled={isLoading} className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 font-bold text-white hover:bg-orange-600 disabled:opacity-60">
              {isLoading ? 'Please wait...' : mode === 'otp' && !otpSent ? 'Send OTP' : 'Continue'}
              <FiArrowRight />
            </button>
          </form>

          <p className="mt-6 text-center text-text-secondary">
            New to HelioLabs?{' '}
            <Link href={`/signup?redirect=${encodeURIComponent(redirectTo)}`} className="font-bold text-primary hover:underline">
              Create account
            </Link>
          </p>
        </motion.section>
      </div>
    </div>
  );
}

export default function Login() {
  return (
    <Suspense fallback={<div className="container py-20">Loading login...</div>}>
      <LoginContent />
    </Suspense>
  );
}
