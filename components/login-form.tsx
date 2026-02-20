"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const validEmail = 'admin@epitage.com';
    const validPassword = 'password123';
    if (email === validEmail && password === validPassword) {
      console.log('Login successful');
      localStorage.setItem('isLoggedIn', 'true');
      window.location.href = '/';
    } else {
      alert('Invalid credentials');
    }
  };
  return (
    <form className={cn("flex flex-col gap-6", className)} {...props} onSubmit={handleSubmit}>
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Login to your account</h1>
          <p className="text-muted-foreground text-sm text-balance">
            Enter your email below to login to your account
          </p>
        </div>
        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            type="email"
            placeholder="m@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </Field>
        <Field>
          <div className="flex items-center">
            <FieldLabel htmlFor="password">Password</FieldLabel>
            <a
              href="#"
              className="ml-auto text-sm underline-offset-4 hover:underline"
            >
              Forgot your password?
            </a>
          </div>
          <Input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </Field>
        <Field>
          <Button type="submit">Login</Button>
        </Field>
        <FieldSeparator>Or continue with</FieldSeparator>
        <Field>
          <Button variant="outline" type="button">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <path
                d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105.949-.199 2.403-.076 3.439.027.363.726.195.726-.49 0-1.176.025-2.981.025-4.125 0-.564-.201-.928-.201-.928C5.226 20.437 4.38 19.94 4.38 19.94c-.967-.658.072-.643.072-.643.992.089 1.52.95 1.52.95 1.002 1.71 2.632 1.216 3.29.925.1-.72.364-1.22.694-1.498-2.423-.273-4.95-1.196-4.95-5.325 0-1.18.418-2.144 1.106-2.902-.11-.27-.478-1.356.104-2.829 0 0 .896-.288 2.94 1.103a10.14 10.14 0 012.56-.345c.87.004 1.74.118 2.56.345 2.04-1.391 2.93-1.103 2.93-1.103.587 1.473.217 2.559.11 2.829.688.758 1.102 1.722 1.102 2.902 0 4.136-2.532 5.055-4.95 5.325.34.28.707.778.707 1.498 0 1.146.023 2.952.023 4.125 0 .685.7.854.726.49.124-1.036.03-2.49-.076-3.439C20.565 21.404 24 17.065 24 11.987 24 5.367 18.633 0 12.017 0z"
                fill="currentColor"
              />
            </svg>
            Login with GitHub
          </Button>
          <FieldDescription className="text-center">
            Don&apos;t have an account?{" "}
            <a href="#" className="underline underline-offset-4">
              Sign up
            </a>
          </FieldDescription>
        </Field>
      </FieldGroup>
    </form>
  )
}