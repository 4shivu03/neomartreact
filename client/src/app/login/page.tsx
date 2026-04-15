'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { setCredentials } from '@/store/authSlice';
import { Eye, EyeOff } from 'lucide-react';
import axios from 'axios';
// Helper function to hash password using SHA-256
async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

export default function AuthPage() {
  const dispatch = useDispatch();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // States for toggling password visibility
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showSignupPassword, setShowSignupPassword] = useState(false);

  const router = useRouter();

const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  setIsSubmitting(true);

  const form = e.currentTarget;
  const formData = new FormData(form);
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  if (!email || !password) {
    toast.error('Please enter email and password');
    setIsSubmitting(false);
    return;
  }

  try {
    const hashedPassword = await hashPassword(password);  // If you're hashing the password client-side

    // Use Axios for the login request
    const res = await axios.post(
      'http://localhost:5000/api/auth/login',
      { email, password: hashedPassword },
      {
        headers: { 'Content-Type': 'application/json' },
        withCredentials: true,  // if you're using cookies for authentication
      }
    );
if (res.status === 200) {
    // Axios response data
    const data = res.data;

    // If login is successful
    toast.success('Logged in successfully!');
    localStorage.setItem('token', data.token);
    form.reset();
    router.push('/profile');
    dispatch(setCredentials({ token: data.token, user: data.user }));
}
  } catch (error: any) {
    toast.error(error.response?.data?.message || error.message || 'Login error');
  } finally {
    setIsSubmitting(false);
  }
};

const handleSignup = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  setIsSubmitting(true);

  const form = e.currentTarget;
  const formData = new FormData(form);
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const phone = formData.get('phone') as string;
  const address = formData.get('address') as string;
  const city = formData.get('city') as string;
  const state = formData.get('state') as string;
  const zip = formData.get('zip') as string;
  const country = formData.get('country') as string;

  // Validation
  if (!name || !email || !password || !phone || !address || !city || !state || !zip || !country) {
    toast.error('Please fill in all fields');
    setIsSubmitting(false);
    return;
  }

  try {
    // Hash password if needed (assuming you're doing it client-side)
    const hashedPassword = await hashPassword(password);

    // Use Axios to send the signup request
    const res = await axios.post(
      'http://localhost:5000/api/auth/signup',
      {
        name,
        email,
        password: hashedPassword,
        phone,
        address,
        city,
        state,
        zip,
        country,
      },
      {
        headers: { 'Content-Type': 'application/json' },
        withCredentials: true,  // If you're using cookies for authentication
      }
    );
    if (res.status === 200) {
    toast.success('Account created successfully!');
    form.reset();
    }
  } catch (error: any) {
    toast.error(error.response?.data?.message || error.message || 'Signup error');
  } finally {
    setIsSubmitting(false);
  }
};

  return (
    <div className="max-w-md mx-auto py-16 px-4">
      <h1 className="text-3xl font-bold mb-8 text-center">Welcome</h1>

      <Tabs defaultValue="login" className="w-full">
        <TabsList className="grid grid-cols-2 mb-6">
          <TabsTrigger value="login">Login</TabsTrigger>
          <TabsTrigger value="signup">Sign Up</TabsTrigger>
        </TabsList>

        {/* Login Tab */}
        <TabsContent value="login">
          <form onSubmit={handleLogin} className="space-y-4">
            <Input name="email" type="email" placeholder="Email" disabled={isSubmitting} required />

            <div className="relative">
              <Input
                name="password"
                type={showLoginPassword ? 'text' : 'password'}
                placeholder="Password"
                disabled={isSubmitting}
                required
                className="pr-10"
              />
              <button
                type="button"
                onClick={() => setShowLoginPassword(!showLoginPassword)}
                className="absolute inset-y-0 right-2 flex items-center text-gray-500 hover:text-gray-700"
                tabIndex={-1}
                aria-label={showLoginPassword ? 'Hide password' : 'Show password'}
              >
                {showLoginPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? 'Logging in...' : 'Login'}
            </Button>
          </form>
        </TabsContent>

        {/* Signup Tab */}
        <TabsContent value="signup">
          <form onSubmit={handleSignup} className="space-y-4">
            <Input name="name" placeholder="Full Name" disabled={isSubmitting} required />
            <Input name="email" type="email" placeholder="Email" disabled={isSubmitting} required />

            <div className="relative">
              <Input
                name="password"
                type={showSignupPassword ? 'text' : 'password'}
                placeholder="Password"
                disabled={isSubmitting}
                required
                className="pr-10"
              />
              <button
                type="button"
                onClick={() => setShowSignupPassword(!showSignupPassword)}
                className="absolute inset-y-0 right-2 flex items-center text-gray-500 hover:text-gray-700"
                tabIndex={-1}
                aria-label={showSignupPassword ? 'Hide password' : 'Show password'}
              >
                {showSignupPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            <Input name="phone" type="tel" placeholder="Phone Number" disabled={isSubmitting} required />
            <Input name="address" placeholder="Address" disabled={isSubmitting} required />
            <Input name="city" placeholder="City" disabled={isSubmitting} required />
            <Input name="state" placeholder="State / Province" disabled={isSubmitting} required />
            <Input name="zip" placeholder="Zip / Postal Code" disabled={isSubmitting} required />
            <Input name="country" placeholder="Country" disabled={isSubmitting} required />

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? 'Creating account...' : 'Sign Up'}
            </Button>
          </form>
        </TabsContent>
      </Tabs>
    </div>
  );
}
