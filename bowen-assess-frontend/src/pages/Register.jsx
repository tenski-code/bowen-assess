import React, { useState } from 'react'
import { useAuth } from '@/components/AuthContext'
import { useNavigate } from 'react-router'
import { Link } from "react-router";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import viteLogo from "@/assets/vite.svg";


const Register = () => {
    const [currentUser,setCurrentUser] = useState({
        email:'testerteni2@123.com',
        password:'12345'
    })
		const { registerMutation, user} = useAuth()
		const [showPassword, setShowPassword] = useState(false);
		const {mutateAsync:register,isPending,data} = registerMutation

		const navigate = useNavigate()

		async function handleSubmit(e){
			e.preventDefault()
			const {email,password} = currentUser
	
			try {
				await register({
					email,
					password
				})

				navigate('/dashboard',{replace:'true'})
			}catch (error) {
				console.log('Could not Register User',error)
			}

			console.log(email,password)
			console.log(data)
		}

		
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-muted/30 px-4 py-12 sm:px-6 lg:px-8">
      {/* Brand Header */}
      <Link
        to="/"
        className="mb-8 flex items-center gap-2.5 transition-opacity hover:opacity-90"
      >
        <img src={viteLogo} alt="Bowen Assess Logo" className="h-8 w-8 object-contain" />
        <span className="text-xl font-bold tracking-tight text-foreground">
          Bowen Assess
        </span>
      </Link>

      {/* Register Card */}
      <Card className="w-full max-w-md border-border/60 shadow-sm">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-2xl font-bold tracking-tight">
            Create an account
          </CardTitle>
          <CardDescription>
            Enter your email and password below to get started
          </CardDescription>
        </CardHeader>

        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            {/* Email Field */}
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="name@example.com"
                value={currentUser.email}
                onChange={(e) =>
                  setCurrentUser((prev) => ({ ...prev, email: e.target.value }))
                }
                disabled={isPending}
                required
              />
            </div>

            {/* Password Field with Show/Hide Toggle */}
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={currentUser.password}
                  onChange={(e) =>
                    setCurrentUser((prev) => ({
                      ...prev,
                      password: e.target.value,
                    }))
                  }
                  disabled={isPending}
                  required
                  className="pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
          </CardContent>

          <CardFooter className="flex flex-col space-y-4 mt-4">
            <Button type="submit" className="cursor-pointer w-full" disabled={isPending}>
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating account...
                </>
              ) : (
                "Register"
              )}
            </Button>

            <p className="text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-medium text-foreground underline-offset-4 hover:underline"
              >
                Log in
              </Link>
            </p>
          </CardFooter>
        </form>
      </Card>
    </div>
  )
}

export default Register