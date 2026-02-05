// app/index.tsx
import { Redirect } from "expo-router";

export default function Index() {
  const isAuth = true; // Change to true to test
  const userRole = 'agent'; // Options: 'agent', 'supervisor', 'imprimerie'

  if (!isAuth) {
    return <Redirect href="/(auth)/sign-in" />; 
  }

  // Redirect based on role
  if (userRole === 'agent') return <Redirect href="/(agent)/dashboard" />;
  if (userRole === 'supervisor') return <Redirect href="/(supervisor)/dashboard" />;
  if (userRole === 'imprimerie') return <Redirect href="/(imprimerie)/dashboard" />;

  // Fallback
  return <Redirect href="/(auth)/sign-in" />;
}