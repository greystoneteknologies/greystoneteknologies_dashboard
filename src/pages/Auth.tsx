import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AuthForm } from "@/components/auth/AuthForm";
import { auth } from "@/integrations/firebase/client";
import { onAuthStateChanged } from "firebase/auth";

const Auth = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is already logged in
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        navigate("/");
      }
    });

    return () => unsubscribe();
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary via-primary to-secondary p-4 relative overflow-hidden">
      
      {/* Animated nodes */}
      <div className="absolute inset-0 opacity-30">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-accent"
            style={{
              width: `${Math.random() * 8 + 2}px`,
              height: `${Math.random() * 8 + 2}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `pulse ${Math.random() * 4 + 2}s infinite alternate`,
              opacity: Math.random() * 0.5 + 0.1
            }}
          />
        ))}
      </div>

      {/* Glowing orb */}
      <div className="absolute -right-1/4 -top-1/4 w-2/3 h-2/3 rounded-full bg-primary/30 filter blur-3xl" />
      <div className="absolute -left-1/4 -bottom-1/4 w-1/2 h-1/2 rounded-full bg-secondary/20 filter blur-3xl" />

      {/* Data connection lines */}
      <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
        {Array.from({ length: 15 }).map((_, i) => {
          const x1 = Math.random() * 100;
          const y1 = Math.random() * 100;
          const x2 = x1 + (Math.random() * 60 - 30);
          const y2 = y1 + (Math.random() * 60 - 30);

          return (
            <line
              key={i}
              x1={`${x1}%`}
              y1={`${y1}%`}
              x2={`${x2}%`}
              y2={`${y2}%`}
              stroke="url(#gradient)"
              strokeWidth="0.5"
              strokeDasharray="5,5"
            />
          );
        })}
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#071952" />
            <stop offset="100%" stopColor="#35A29F" />
          </linearGradient>
        </defs>
      </svg>

      <style>{`
        @keyframes pulse {
          0% { transform: scale(1); opacity: 0.2; }
          100% { transform: scale(1.5); opacity: 0.8; }
        }
      `}</style>

      <div className="relative z-10 w-full max-w-md">
        <AuthForm />
      </div>
    </div>
  );
};

export default Auth;
