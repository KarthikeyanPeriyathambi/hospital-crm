import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../../components/ui/card';
import { ArrowLeft, Mail, KeyRound, CheckCircle2 } from 'lucide-react';

type Step = 'EMAIL' | 'OTP' | 'NEW_PASSWORD' | 'SUCCESS';

export const ForgotPasswordPage = () => {
  const [step, setStep] = useState<Step>('EMAIL');
  const [isLoading, setIsLoading] = useState(false);

  const handleSendOTP = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep('OTP');
    }, 1000);
  };

  const handleVerifyOTP = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep('NEW_PASSWORD');
    }, 1000);
  };

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep('SUCCESS');
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="space-y-1">
          <div className="flex items-center gap-2 mb-2">
            <Link to="/login" className="text-slate-500 hover:text-slate-900 transition-colors">
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <CardTitle className="text-xl font-bold">
              {step === 'EMAIL' && 'Reset Password'}
              {step === 'OTP' && 'Verify OTP'}
              {step === 'NEW_PASSWORD' && 'New Password'}
              {step === 'SUCCESS' && 'Success'}
            </CardTitle>
          </div>
          <CardDescription>
            {step === 'EMAIL' && "Enter your email address and we'll send you a code to reset your password."}
            {step === 'OTP' && "Enter the 6-digit code sent to your email address."}
            {step === 'NEW_PASSWORD' && "Create a strong password for your account."}
            {step === 'SUCCESS' && "Your password has been successfully reset."}
          </CardDescription>
        </CardHeader>

        {step === 'EMAIL' && (
          <form onSubmit={handleSendOTP}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <Input id="email" type="email" placeholder="name@example.com" className="pl-9" required />
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full bg-blue-600 hover:bg-blue-700" disabled={isLoading}>
                {isLoading ? "Sending Code..." : "Send Reset Code"}
              </Button>
            </CardFooter>
          </form>
        )}

        {step === 'OTP' && (
          <form onSubmit={handleVerifyOTP}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="otp">One-Time Password</Label>
                <div className="flex gap-2 justify-center">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <Input key={i} className="w-10 h-12 text-center text-lg" maxLength={1} />
                  ))}
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-4">
              <Button className="w-full bg-blue-600 hover:bg-blue-700" disabled={isLoading}>
                {isLoading ? "Verifying..." : "Verify Code"}
              </Button>
              <button type="button" className="text-sm text-slate-500 hover:text-slate-900" onClick={() => setStep('EMAIL')}>
                Didn't receive code? Resend
              </button>
            </CardFooter>
          </form>
        )}

        {step === 'NEW_PASSWORD' && (
          <form onSubmit={handleResetPassword}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="new-pass">New Password</Label>
                <div className="relative">
                  <KeyRound className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <Input id="new-pass" type="password" className="pl-9" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirm-pass">Confirm Password</Label>
                <div className="relative">
                  <KeyRound className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <Input id="confirm-pass" type="password" className="pl-9" required />
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full bg-blue-600 hover:bg-blue-700" disabled={isLoading}>
                {isLoading ? "Resetting..." : "Reset Password"}
              </Button>
            </CardFooter>
          </form>
        )}

        {step === 'SUCCESS' && (
          <div className="text-center pb-6">
            <CardContent>
              <div className="flex justify-center mb-4">
                <CheckCircle2 className="h-16 w-16 text-green-500" />
              </div>
              <p className="text-slate-600">You can now log in with your new password.</p>
            </CardContent>
            <CardFooter>
              <Button asChild className="w-full bg-blue-600 hover:bg-blue-700">
                <Link to="/login">Back to Login</Link>
              </Button>
            </CardFooter>
          </div>
        )}
      </Card>
    </div>
  );
};
