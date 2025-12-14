import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ShoppingBag, Mail, Lock, User } from 'lucide-react';

import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';

// ------------------ VALIDATION ------------------
const signUpSchema = z.object({
  username: z.string().min(3).max(50),
  email: z.string().email().max(255),
  password: z.string().min(6).max(100),
});

const signInSchema = z.object({
  email: z.string().email().max(255),
  password: z.string().min(1),
});

// ------------------ COMPONENT ------------------
export default function Auth() {
  const { user, signUp, signIn } = useAuth();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const signUpForm = useForm<z.infer<typeof signUpSchema>>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { username: '', email: '', password: '' },
  });

  const signInForm = useForm<z.infer<typeof signInSchema>>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: '', password: '' },
  });

  useEffect(() => {
    if (user) navigate('/');
  }, [user, navigate]);

  const handleSignUp = async (values: z.infer<typeof signUpSchema>) => {
    setIsLoading(true);
    await signUp(values.email, values.password, values.username);
    setIsLoading(false);
  };

  const handleSignIn = async (values: z.infer<typeof signInSchema>) => {
    setIsLoading(true);
    await signIn(values.email, values.password);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-[#0A1A44] relative overflow-hidden">

      {/* Royal Blue Glow Effects */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute -top-1/3 -left-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-1/3 -right-1/4 w-96 h-96 bg-blue-700 rounded-full blur-3xl"></div>
      </div>

      {/* AUTH CARD */}
      <Card className="w-full max-w-md relative z-10 shadow-2xl rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 animate-scale-in">

        <CardHeader className="text-center space-y-4">
          {/* MAGIC WORLD ICON */}
          <div className="mx-auto w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-400 rounded-2xl flex items-center justify-center shadow-xl">
            <ShoppingBag className="w-8 h-8 text-white" />
          </div>

          <CardTitle className="text-4xl font-bold text-white drop-shadow-lg tracking-wide">
            Welcome to
          </CardTitle>
          <div className="text-5xl font-bold bg-gradient-hero bg-clip-text text-transparent animate-fade-in tracking-tight">
            Magic World
          <CardDescription className="text-blue-100 text-base">
            join our marketplace community today!
          </CardDescription>
        </CardHeader>

        <CardContent>
          <Tabs defaultValue="signin" className="w-full">
            <TabsList className="grid grid-cols-2 w-full mb-8 bg-white/10 backdrop-blur-md">
              <TabsTrigger value="signin" className="text-white data-[state=active]:bg-blue-600">
                Sign In
              </TabsTrigger>
              <TabsTrigger value="signup" className="text-white data-[state=active]:bg-blue-600">
                Sign Up
              </TabsTrigger>
            </TabsList>

            {/* -------- SIGN IN -------- */}
            <TabsContent value="signin" className="space-y-4 animate-fade-in">
              <Form {...signInForm}>
                <form onSubmit={signInForm.handleSubmit(handleSignIn)} className="space-y-4">

                  {/* EMAIL */}
                  <FormField
                    control={signInForm.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-blue-100">Email</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Mail className="absolute left-3 top-3 h-4 w-4 text-blue-300" />
                            <Input
                              type="email"
                              placeholder="your@email.com"
                              className="pl-10 bg-white/20 border-white/30 text-white placeholder-blue-200"
                              {...field}
                            />
                          </div>
                        </FormControl>
                        <FormMessage className="text-red-300" />
                      </FormItem>
                    )}
                  />

                  {/* PASSWORD */}
                  <FormField
                    control={signInForm.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-blue-100">Password</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Lock className="absolute left-3 top-3 h-4 w-4 text-blue-300" />
                            <Input
                              type="password"
                              placeholder="••••••••"
                              className="pl-10 bg-white/20 border-white/30 text-white placeholder-blue-200"
                              {...field}
                            />
                          </div>
                        </FormControl>
                        <FormMessage className="text-red-300" />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" variant="default" className="w-full bg-blue-600 hover:bg-blue-700 text-white shadow-lg">
                    {isLoading ? 'Signing in…' : 'Sign In'}
                  </Button>
                </form>
              </Form>
            </TabsContent>

            {/* -------- SIGN UP -------- */}
            <TabsContent value="signup" className="space-y-4 animate-fade-in">
              <Form {...signUpForm}>
                <form onSubmit={signUpForm.handleSubmit(handleSignUp)} className="space-y-4">

                  {/* USERNAME */}
                  <FormField
                    control={signUpForm.control}
                    name="username"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-blue-100">Username</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <User className="absolute left-3 top-3 h-4 w-4 text-blue-300" />
                            <Input
                              placeholder="johndoe"
                              className="pl-10 bg-white/20 border-white/30 text-white placeholder-blue-200"
                              {...field}
                            />
                          </div>
                        </FormControl>
                        <FormMessage className="text-red-300" />
                      </FormItem>
                    )}
                  />

                  {/* EMAIL */}
                  <FormField
                    control={signUpForm.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-blue-100">Email</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Mail className="absolute left-3 top-3 h-4 w-4 text-blue-300" />
                            <Input
                              type="email"
                              placeholder="your@email.com"
                              className="pl-10 bg-white/20 border-white/30 text-white placeholder-blue-200"
                              {...field}
                            />
                          </div>
                        </FormControl>
                        <FormMessage className="text-red-300" />
                      </FormItem>
                    )}
                  />

                  {/* PASSWORD */}
                  <FormField
                    control={signUpForm.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-blue-100">Password</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Lock className="absolute left-3 top-3 h-4 w-4 text-blue-300" />
                            <Input
                              type="password"
                              placeholder="••••••••"
                              className="pl-10 bg-white/20 border-white/30 text-white placeholder-blue-200"
                              {...field}
                            />
                          </div>
                        </FormControl>
                        <FormMessage className="text-red-300" />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" variant="default" className="w-full bg-blue-600 hover:bg-blue-700 text-white shadow-lg">
                    {isLoading ? 'Creating account…' : 'Create Account'}
                  </Button>
                </form>
              </Form>
            </TabsContent>

          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}