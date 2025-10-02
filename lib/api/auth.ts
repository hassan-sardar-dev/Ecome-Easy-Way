// Mock API functions for authentication
// Replace with actual API calls to your backend

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterData {
  name: string
  email: string
  password: string
}

export interface ResetPasswordData {
  email: string
}

export interface VerifyOTPData {
  email: string
  otp: string
}

export interface NewPasswordData {
  token: string
  password: string
}

// Simulate API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export async function loginUser(credentials: LoginCredentials) {
  await delay(1000)

  // Mock validation
  if (credentials.email === "demo@example.com" && credentials.password === "password") {
    return {
      success: true,
      user: {
        id: "1",
        email: credentials.email,
        name: "Demo User",
        role: "user" as const,
        createdAt: new Date(),
      },
    }
  }

  if (credentials.email === "admin@example.com" && credentials.password === "admin") {
    return {
      success: true,
      user: {
        id: "2",
        email: credentials.email,
        name: "Admin User",
        role: "admin" as const,
        createdAt: new Date(),
      },
    }
  }

  throw new Error("Invalid email or password")
}

export async function registerUser(data: RegisterData) {
  await delay(1000)

  // Mock validation
  if (data.email === "existing@example.com") {
    throw new Error("Email already exists")
  }

  return {
    success: true,
    user: {
      id: Math.random().toString(36).substr(2, 9),
      email: data.email,
      name: data.name,
      role: "user" as const,
      createdAt: new Date(),
    },
  }
}

export async function requestPasswordReset(data: ResetPasswordData) {
  await delay(1000)

  // Mock - always succeeds
  return {
    success: true,
    message: "Password reset email sent",
  }
}

export async function verifyOTP(data: VerifyOTPData) {
  await delay(1000)

  // Mock validation - accept "123456" as valid OTP
  if (data.otp === "123456") {
    return {
      success: true,
      token: "mock-reset-token",
    }
  }

  throw new Error("Invalid OTP")
}

export async function resetPassword(data: NewPasswordData) {
  await delay(1000)

  return {
    success: true,
    message: "Password reset successful",
  }
}
