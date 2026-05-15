export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validateSignup(data: {
  name?: string;
  email?: string;
  password?: string;
}): string | null {
  if (!data.name?.trim()) return "Name is required";
  if (!data.email?.trim() || !isValidEmail(data.email))
    return "Valid email is required";
  if (!data.password || data.password.length < 6)
    return "Password must be at least 6 characters";
  return null;
}

export function validateLogin(data: {
  email?: string;
  password?: string;
}): string | null {
  if (!data.email?.trim() || !isValidEmail(data.email))
    return "Valid email is required";
  if (!data.password) return "Password is required";
  return null;
}
