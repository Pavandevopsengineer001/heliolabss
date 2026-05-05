'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { FormEvent, Suspense, useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiCheckCircle, FiEye, FiEyeOff, FiLock, FiMail, FiPhone, FiShield, FiUser } from 'react-icons/fi';
import { authService, AuthUser } from '@/services/auth-service';
import { useAuth } from '@/store/auth';
import { showErrorToast, showSuccessToast } from '@/utils/toast';
import { validateEmail, validatePassword } from '@/utils/helpers';
import LogoMark from '@/components/brand/LogoMark';

function SignupContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get('redirect') || '/account';
  const { login } = useAuth();
  const [step, setStep] = useState<'details' | 'otp'>('details');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [devOtp, setDevOtp] = useState('123456');
  const [pendingUser, setPendingUser] = useState<AuthUser | null>(null);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    otp: '',
    agreeTerms: false,
  });

  const validateDetails = () => {
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone || !formData.password) {
      showErrorToast('Fill all required fields');
      return false;
    }
    if (!validateEmail(formData.email)) {
      showErrorToast('Enter a valid email');
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      showErrorToast('Passwords do not match');
      return false;
    }
    if (!validatePassword(formData.password)) {
      showErrorToast('Password needs uppercase, lowercase, number, special character, and 8+ characters');
      return false;
    }
    if (!formData.agreeTerms) {
      showErrorToast('Agree to terms before creating account');
      return false;
    }
    return true;
  };

  const submitDetails = async () => {
    if (!validateDetails()) return;
    const result = await authService.signup({
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      phone: formData.phone,
      password: formData.password,
    });
    setPendingUser(result?.user || null);
    setDevOtp(result?.devOtp || '123456');
    setStep('otp');
    showSuccessToast('Account created. Verify OTP to continue.');
  };

  const verifyOtp = async () => {
    if (formData.otp.length !== 6) {
      showErrorToast('Enter the 6 digit OTP');
      return;
    }
    const result = await authService.verifyOtp(formData.email, formData.otp, pendingUser || undefined);
    if (!result?.token || !result.user) {
      showErrorToast('OTP verification failed');
      return;
    }
    login(authService.normalizeUser({ ...result.user, isVerified: true }), result.token);
    showSuccessToast('Account verified');
    router.push(redirectTo);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    try {
      if (step === 'details') {
        await submitDetails();
      } else {
        await verifyOtp();
      }
    } catch (error) {
      showErrorToast('Signup failed. Please try again.');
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
            Verified customer account
          </p>
          <h1 className="mb-5 max-w-xl text-5xl font-black leading-tight text-black">
            Create your account before placing the first order.
          </h1>
          <p className="mb-8 max-w-lg text-lg text-text-secondary">
            Signup, verify OTP, save your delivery profile, and checkout with the same flow customers expect from major ecommerce apps.
          </p>
          <div className="space-y-3">
            {['OTP verification before checkout', 'Saved account for order tracking', 'Secure token based session'].map((item) => (
              <div key={item} className="flex max-w-md items-center gap-3 rounded-lg bg-white p-4 shadow-sm">
                <FiCheckCircle className="text-primary" />
                <span className="font-bold">{item}</span>
              </div>
            ))}
          </div>
        </motion.section>

        <motion.section
          className="mx-auto w-full max-w-lg rounded-lg bg-white p-6 shadow-xl sm:p-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-7">
            <LogoMark size="lg" className="mb-4 border border-gray-neutral shadow-premium" />
            <h2 className="text-3xl font-black text-black">{step === 'details' ? 'Create Account' : 'Verify OTP'}</h2>
            <p className="text-text-secondary">{step === 'details' ? 'Join HelioLabs and checkout faster' : `OTP sent to ${formData.email}`}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {step === 'details' ? (
              <>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="relative">
                    <FiUser className="absolute left-3 top-3.5 text-text-light" />
                    <input value={formData.firstName} onChange={(event) => setFormData({ ...formData, firstName: event.target.value })} placeholder="First name" className="w-full rounded-lg border border-gray-neutral px-4 py-3 pl-10 focus:border-primary focus:outline-none" />
                  </div>
                  <div className="relative">
                    <FiUser className="absolute left-3 top-3.5 text-text-light" />
                    <input value={formData.lastName} onChange={(event) => setFormData({ ...formData, lastName: event.target.value })} placeholder="Last name" className="w-full rounded-lg border border-gray-neutral px-4 py-3 pl-10 focus:border-primary focus:outline-none" />
                  </div>
                </div>
                <div className="relative">
                  <FiMail className="absolute left-3 top-3.5 text-text-light" />
                  <input type="email" value={formData.email} onChange={(event) => setFormData({ ...formData, email: event.target.value })} placeholder="Email address" className="w-full rounded-lg border border-gray-neutral px-4 py-3 pl-10 focus:border-primary focus:outline-none" />
                </div>
                <div className="relative">
                  <FiPhone className="absolute left-3 top-3.5 text-text-light" />
                  <input type="tel" value={formData.phone} onChange={(event) => setFormData({ ...formData, phone: event.target.value })} placeholder="Mobile number" className="w-full rounded-lg border border-gray-neutral px-4 py-3 pl-10 focus:border-primary focus:outline-none" />
                </div>
                <div className="relative">
                  <FiLock className="absolute left-3 top-3.5 text-text-light" />
                  <input type={showPassword ? 'text' : 'password'} value={formData.password} onChange={(event) => setFormData({ ...formData, password: event.target.value })} placeholder="Password" className="w-full rounded-lg border border-gray-neutral px-4 py-3 pl-10 pr-10 focus:border-primary focus:outline-none" />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-3.5 text-text-light">
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
                <div className="relative">
                  <FiLock className="absolute left-3 top-3.5 text-text-light" />
                  <input type={showPassword ? 'text' : 'password'} value={formData.confirmPassword} onChange={(event) => setFormData({ ...formData, confirmPassword: event.target.value })} placeholder="Confirm password" className="w-full rounded-lg border border-gray-neutral px-4 py-3 pl-10 focus:border-primary focus:outline-none" />
                </div>
                <label className="flex cursor-pointer items-start gap-2 text-sm text-text-secondary">
                  <input type="checkbox" checked={formData.agreeTerms} onChange={(event) => setFormData({ ...formData, agreeTerms: event.target.checked })} className="mt-1" />
                  <span>I agree to the <Link href="/terms" className="font-bold text-primary hover:underline">Terms & Conditions</Link> and Privacy Policy.</span>
                </label>
              </>
            ) : (
              <div>
                <input
                  inputMode="numeric"
                  maxLength={6}
                  value={formData.otp}
                  onChange={(event) => setFormData({ ...formData, otp: event.target.value.replace(/\D/g, '') })}
                  placeholder="123456"
                  className="w-full rounded-lg border border-gray-neutral px-4 py-4 text-center text-3xl font-black tracking-[0.45em] focus:border-primary focus:outline-none"
                />
                <p className="mt-2 text-sm text-text-secondary">Local test OTP: {devOtp}</p>
              </div>
            )}

            <button disabled={isLoading} className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 font-bold text-white hover:bg-orange-600 disabled:opacity-60">
              {isLoading ? 'Please wait...' : step === 'details' ? 'Create & Send OTP' : 'Verify & Continue'}
              <FiArrowRight />
            </button>
          </form>

          <p className="mt-6 text-center text-text-secondary">
            Already have an account?{' '}
            <Link href={`/login?redirect=${encodeURIComponent(redirectTo)}`} className="font-bold text-primary hover:underline">
              Login
            </Link>
          </p>
        </motion.section>
      </div>
    </div>
  );
}

export default function Signup() {
  return (
    <Suspense fallback={<div className="container py-20">Loading signup...</div>}>
      <SignupContent />
    </Suspense>
  );
}
