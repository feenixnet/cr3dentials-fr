import { usePrivy } from '@privy-io/react-auth';

export function useAuth() {
  const { ready, authenticated, user, login } = usePrivy();
  
  // Simple admin check - you can modify this logic
  const isAdmin = user?.email?.toString().endsWith('@admin.com');
  
  return {
    ready,
    isAuthenticated: authenticated,
    isAdmin,
    user,
    login
  };
}