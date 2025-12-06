import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Loader2, Check, X } from "lucide-react";
import { auth, googleProvider } from "@/integrations/firebase/client";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  updateProfile,
} from "firebase/auth";

interface PasswordStrength {
  score: number;
  feedback: string[];
  isValid: boolean;
}

const checkPasswordStrength = (password: string): PasswordStrength => {
  const feedback: string[] = [];
  let score = 0;

  if (password.length >= 8) score += 20;
  else feedback.push("At least 8 characters");

  if (password.length >= 12) score += 10;

  if (/[a-z]/.test(password)) score += 15;
  else feedback.push("Lowercase letter");

  if (/[A-Z]/.test(password)) score += 15;
  else feedback.push("Uppercase letter");

  if (/[0-9]/.test(password)) score += 15;
  else feedback.push("Number");

  if (/[^A-Za-z0-9]/.test(password)) score += 15;
  else feedback.push("Special character");

  if (!/(.)\1{2,}/.test(password)) score += 10;
  else feedback.push("No repeated characters");

  const isValid = score >= 60 && password.length >= 8;

  return { score, feedback, isValid };
};

export const AuthForm = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [passwordStrength, setPasswordStrength] = useState<PasswordStrength>({
    score: 0,
    feedback: [],
    isValid: false,
  });
  const [showPasswordRequirements, setShowPasswordRequirements] = useState(false);
  const navigate = useNavigate();

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!passwordStrength.isValid) {
      toast.error("Please strengthen your password to meet security requirements");
      return;
    }

    setIsLoading(true);

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);

      if (name) {
        await updateProfile(userCredential.user, { displayName: name });
      }

      toast.success("Account created successfully!");
      navigate("/");
    } catch (error: any) {
      toast.error(error.message || "Failed to sign up");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast.success("Signed in successfully!");
      navigate("/");
    } catch (error: any) {
      toast.error(error.message || "Failed to sign in");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (password) {
      setPasswordStrength(checkPasswordStrength(password));
    } else {
      setPasswordStrength({ score: 0, feedback: [], isValid: false });
    }
  }, [password]);

  const getPasswordStrengthColor = () => {
    if (passwordStrength.score < 30) return "bg-red-500";
    if (passwordStrength.score < 60) return "bg-orange-500";
    if (passwordStrength.score < 80) return "bg-yellow-500";
    return "bg-green-500";
  };

  const getPasswordStrengthText = () => {
    if (passwordStrength.score < 30) return "Weak";
    if (passwordStrength.score < 60) return "Fair";
    if (passwordStrength.score < 80) return "Good";
    return "Strong";
  };

  const handleGoogleSignIn = async () => {
    setIsLoading(true);

    try {
      await signInWithPopup(auth, googleProvider);
      toast.success("Signed in with Google!");
      navigate("/");
    } catch (error: any) {
      toast.error(error.message || "Failed to sign in with Google");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="backdrop-blur-sm bg-white/5 border border-white/10 rounded-2xl shadow-2xl overflow-hidden">
      <div className="p-1 bg-gradient-to-r from-primary to-secondary">
        <div className="bg-gradient-to-br from-primary to-secondary p-8 rounded-xl">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <img src="/logo.webp?v=2" alt="GreyStone Analytics" className="h-16 w-auto" />
            </div>
            <p className="text-slate-400 text-sm">
              AI-Powered Business Intelligence Platform
            </p>
          </div>

          <Tabs defaultValue="signin" className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-primary/20 p-1 rounded-lg mb-6">
              <TabsTrigger
                value="signin"
                className="data-[state=active]:bg-primary/40 data-[state=active]:text-success rounded-md transition-all"
              >
                Sign In
              </TabsTrigger>
              <TabsTrigger
                value="signup"
                className="data-[state=active]:bg-primary/40 data-[state=active]:text-success rounded-md transition-all"
              >
                Create Account
              </TabsTrigger>
            </TabsList>

            <TabsContent value="signin" className="mt-0">
              <form onSubmit={handleSignIn} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-slate-300">Email</Label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg className="h-5 w-5 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                      </svg>
                    </div>
                    <Input
                      id="email"
                      type="email"
                      placeholder="m@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="pl-10 bg-primary/10 border-primary/30 text-white placeholder-slate-500 focus:ring-2 focus:ring-secondary focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password" className="text-slate-300">Password</Label>
                    <button
                      type="button"
                      className="text-sm text-secondary hover:text-accent transition-colors"
                      onClick={() => toast.info("Contact support to reset your password")}
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg className="h-5 w-5 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                    <Input
                      id="password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="pl-10 bg-primary/10 border-primary/30 text-white placeholder-slate-500 focus:ring-2 focus:ring-secondary focus:border-transparent"
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-medium py-2 px-4 rounded-lg transition-all duration-200 transform hover:scale-[1.02] shadow-lg"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Signing in...
                    </>
                  ) : (
                    <span className="flex items-center">
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                      </svg>
                      Sign In
                    </span>
                  )}
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="signup" className="mt-0">
              <form onSubmit={handleSignUp} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-slate-300">Full Name</Label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg className="h-5 w-5 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <Input
                      id="name"
                      placeholder="John Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="pl-10 bg-primary/10 border-primary/30 text-white placeholder-slate-500 focus:ring-2 focus:ring-secondary focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="signup-email" className="text-slate-300">Email</Label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg className="h-5 w-5 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <Input
                      id="signup-email"
                      type="email"
                      placeholder="m@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="pl-10 bg-primary/10 border-primary/30 text-white placeholder-slate-500 focus:ring-2 focus:ring-secondary focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="signup-password" className="text-slate-300">Password</Label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg className="h-5 w-5 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                    <Input
                      id="signup-password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      onFocus={() => setShowPasswordRequirements(true)}
                      onBlur={() => setShowPasswordRequirements(false)}
                      required
                      className={`pl-10 bg-primary/10 border-primary/30 text-white placeholder-slate-500 focus:ring-2 focus:ring-secondary focus:border-transparent ${
                        password && !passwordStrength.isValid ? "border-red-500" : ""
                      }`}
                    />
                  </div>
                  
                  {password && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-slate-400">Password Strength</span>
                        <span className={`text-xs font-medium ${
                          passwordStrength.score < 30 ? "text-red-400" :
                          passwordStrength.score < 60 ? "text-orange-400" :
                          passwordStrength.score < 80 ? "text-yellow-400" :
                          "text-green-400"
                        }`}>
                          {getPasswordStrengthText()}
                        </span>
                      </div>
                      <Progress value={passwordStrength.score} className="h-2" />
                    </div>
                  )}

                  {(showPasswordRequirements || (password && !passwordStrength.isValid)) && (
                    <div className="bg-primary/10 border border-primary/20 rounded-lg p-3 space-y-1">
                      <p className="text-xs text-slate-300 mb-2">Password must include:</p>
                      {[
                        { text: "At least 8 characters", met: password.length >= 8 },
                        { text: "Uppercase letter (A-Z)", met: /[A-Z]/.test(password) },
                        { text: "Lowercase letter (a-z)", met: /[a-z]/.test(password) },
                        { text: "Number (0-9)", met: /[0-9]/.test(password) },
                        { text: "Special character (!@#$%^&*)", met: /[^A-Za-z0-9]/.test(password) },
                      ].map((req, index) => (
                        <div key={index} className="flex items-center text-xs">
                          {req.met ? (
                            <Check className="w-3 h-3 text-green-400 mr-2" />
                          ) : (
                            <X className="w-3 h-3 text-red-400 mr-2" />
                          )}
                          <span className={req.met ? "text-green-400" : "text-slate-500"}>
                            {req.text}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-medium py-2 px-4 rounded-lg transition-all duration-200 transform hover:scale-[1.02] shadow-lg"
                  disabled={isLoading || !passwordStrength.isValid}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Creating Account...
                    </>
                  ) : (
                    <span className="flex items-center">
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                      </svg>
                      Create Account
                    </span>
                  )}
                </Button>
              </form>
            </TabsContent>
          </Tabs>

          <div className="mt-4">
            <Button
              type="button"
              variant="outline"
              className="w-full border-primary/30 text-slate-200 hover:bg-primary/20"
              onClick={handleGoogleSignIn}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Connecting...
                </>
              ) : (
                <span className="flex items-center justify-center">
                  <svg
                    className="w-4 h-4 mr-2"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 48 48"
                  >
                    <path
                      fill="#EA4335"
                      d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.2C12.43 13.02 17.74 9.5 24 9.5z"
                    />
                    <path
                      fill="#34A853"
                      d="M46.98 24.55c0-1.57-.14-3.08-.39-4.55H24v9.02h13.02c-.56 2.9-2.25 5.36-4.78 7.01l7.73 6c4.52-4.18 7.01-10.36 7.01-17.48z"
                    />
                    <path
                      fill="#4A90E2"
                      d="M10.54 28.98A14.48 14.48 0 019.5 24c0-1.72.3-3.38.84-4.98l-7.98-6.2A23.89 23.89 0 000 24c0 3.86.92 7.5 2.56 10.72l7.98-6.2z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M24 48c6.48 0 11.93-2.13 15.9-5.79l-7.73-6c-2.15 1.45-4.92 2.3-8.17 2.3-6.26 0-11.57-3.52-13.86-8.52l-7.98 6.2C6.51 42.62 14.62 48 24 48z"
                    />
                    <path fill="none" d="M0 0h48v48H0z" />
                  </svg>
                  Continue with Google
                </span>
              )}
            </Button>
          </div>

          <div className="mt-6 text-center">
            <p className="text-sm text-slate-400">
              Welcome to the future of analytics.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
