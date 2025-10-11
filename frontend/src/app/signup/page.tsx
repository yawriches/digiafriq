"use client"
import React, { useState } from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Loader2, Eye, EyeOff, ArrowLeft, Check, X, Users, GraduationCap } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'

interface PasswordRequirement {
  text: string
  met: boolean
}

const SignupPage = () => {
  const [step, setStep] = useState<'details' | 'account-type'>('details')
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    accountType: '' as 'learner' | 'affiliate' | ''
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const router = useRouter()
  const searchParams = useSearchParams()
  const redirectParam = searchParams.get('redirect')

  // Password validation requirements
  const getPasswordRequirements = (password: string): PasswordRequirement[] => [
    { text: 'Must contain 8 characters', met: password.length >= 8 },
    { text: 'Must contain a letter', met: /[a-zA-Z]/.test(password) },
    { text: 'Must contain a number', met: /\d/.test(password) }
  ]

  const passwordRequirements = getPasswordRequirements(formData.password)
  const isPasswordValid = passwordRequirements.every(req => req.met)
  const passwordsMatch = formData.password === formData.confirmPassword && formData.confirmPassword !== ''

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    setError('')
  }

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.password || !formData.confirmPassword) {
      setError('Please fill in all fields')
      return
    }
    
    if (!isPasswordValid) {
      setError('Please ensure your password meets all requirements')
      return
    }
    
    if (!passwordsMatch) {
      setError('Passwords do not match')
      return
    }
    
    setError('')
    setStep('account-type')
  }

  const handleAccountTypeSelect = (type: 'learner' | 'affiliate') => {
    setFormData(prev => ({ ...prev, accountType: type }))
  }

  const handleFinalSubmit = async () => {
    if (!formData.accountType) {
      setError('Please select an account type')
      return
    }
    
    setLoading(true)
    setError('')
    
    // Simulate signup API call
    try {
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Simulate signup success
      const signupSuccess = Math.random() > 0.2 // 80% success rate for demo
      
      if (signupSuccess) {
        // Redirect based on account type and redirect param
        if (redirectParam) {
          router.push(redirectParam)
        } else if (formData.accountType === 'learner') {
          router.push('/dashboard/learner')
        } else {
          router.push('/dashboard/affiliate')
        }
      } else {
        setError('An error occurred during signup. Please try again.')
      }
    } catch (err) {
      setError('An error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleSignup = () => {
    // Placeholder for Google OAuth integration
    console.log('Google signup clicked')
  }

  const handleGoBack = () => {
    if (step === 'account-type') {
      setStep('details')
      setError('')
    }
  }

  const getStepProgress = () => {
    switch (step) {
      case 'details': return 50
      case 'account-type': return 100
      default: return 0
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#ed874a]/10 via-white to-[#d76f32]/10 px-4">
      <div className="flex flex-col items-center mb-6 mt-8">
        <div className="mb-4">
          <Image 
            src="/digiafriqlogo.png" 
            alt="DigiAfriq logo" 
            width={130} 
            height={30} 
            className="h-auto w-auto" 
          />
        </div>
        <h1 className="text-3xl font-bold text-[#ed874a] mb-2">
          {step === 'details' ? 'Create your DigiAfriq account' : 'Choose your path'}
        </h1>
        {step === 'details' && (
          <p className="text-gray-600 text-center">
            Already have an account?{' '}
            <Link 
              href={redirectParam ? `/login?redirect=${encodeURIComponent(redirectParam)}` : '/login'} 
              className="text-[#ed874a] hover:text-[#d76f32] font-semibold"
            >
              Log in
            </Link>
          </p>
        )}
      </div>

      {/* Progress Bar */}
      <div className="w-full max-w-md mb-6">
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-gradient-to-r from-[#ed874a] to-[#d76f32] h-2 rounded-full transition-all duration-300"
            style={{ width: `${getStepProgress()}%` }}
          ></div>
        </div>
      </div>

      <Card className={`w-full ${step === 'account-type' ? 'max-w-5xl' : 'max-w-md'} mx-auto rounded-2xl shadow-2xl border-0 bg-white`}>
        <CardHeader className="pb-2" />
        <CardContent className="flex flex-col gap-6 pt-2">
          {step === 'details' ? (
            <form className="flex flex-col gap-4" onSubmit={handleDetailsSubmit}>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-[#ed874a] mb-2">
                    First Name
                  </label>
                  <Input
                    id="firstName"
                    name="firstName"
                    type="text"
                    placeholder="John"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    required
                    className="bg-[#ed874a]/5 border-[#ed874a]/20 text-gray-900 focus:ring-[#ed874a] focus:border-[#ed874a]"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-[#ed874a] mb-2">
                    Last Name
                  </label>
                  <Input
                    id="lastName"
                    name="lastName"
                    type="text"
                    placeholder="Doe"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    required
                    className="bg-[#ed874a]/5 border-[#ed874a]/20 text-gray-900 focus:ring-[#ed874a] focus:border-[#ed874a]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-[#ed874a] mb-2">
                  Email Address
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="johndoe@email.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="bg-[#ed874a]/5 border-[#ed874a]/20 text-gray-900 focus:ring-[#ed874a] focus:border-[#ed874a]"
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-[#ed874a] mb-2">
                  Password
                </label>
                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Create a strong password"
                    value={formData.password}
                    onChange={handleInputChange}
                    required
                    className="bg-[#ed874a]/5 border-[#ed874a]/20 text-gray-900 focus:ring-[#ed874a] focus:border-[#ed874a] pr-12"
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#ed874a]/70 hover:text-[#ed874a]"
                    onClick={() => setShowPassword(!showPassword)}
                    tabIndex={-1}
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                
                {/* Password Requirements */}
                {formData.password && (
                  <div className="mt-2 space-y-1">
                    {passwordRequirements.map((req, index) => (
                      <div key={index} className="flex items-center space-x-2 text-sm">
                        {req.met ? (
                          <Check className="w-4 h-4 text-green-500" />
                        ) : (
                          <X className="w-4 h-4 text-red-500" />
                        )}
                        <span className={req.met ? 'text-green-600' : 'text-red-600'}>
                          {req.text}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-[#ed874a] mb-2">
                  Confirm Password
                </label>
                <div className="relative">
                  <Input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    required
                    className="bg-[#ed874a]/5 border-[#ed874a]/20 text-gray-900 focus:ring-[#ed874a] focus:border-[#ed874a] pr-12"
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#ed874a]/70 hover:text-[#ed874a]"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    tabIndex={-1}
                  >
                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                
                {formData.confirmPassword && (
                  <div className="mt-2 flex items-center space-x-2 text-sm">
                    {passwordsMatch ? (
                      <>
                        <Check className="w-4 h-4 text-green-500" />
                        <span className="text-green-600">Passwords match</span>
                      </>
                    ) : (
                      <>
                        <X className="w-4 h-4 text-red-500" />
                        <span className="text-red-600">Passwords do not match</span>
                      </>
                    )}
                  </div>
                )}
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-[#ed874a] to-[#d76f32] hover:from-[#d76f32] hover:to-[#ed874a] text-white text-lg py-3 mt-2 font-semibold rounded-xl"
                disabled={!isPasswordValid || !passwordsMatch}
              >
                Continue
              </Button>

              <div className="flex items-center gap-2 my-2">
                <div className="flex-1 h-px bg-[#ed874a]/20" />
                <span className="text-[#ed874a]/60 text-sm">OR</span>
                <div className="flex-1 h-px bg-[#ed874a]/20" />
              </div>

              <Button
                type="button"
                onClick={handleGoogleSignup}
                className="w-full flex items-center justify-center gap-2 bg-white border-[#ed874a]/20 text-[#ed874a] hover:bg-[#ed874a]/5 rounded-xl text-base font-semibold"
              >
                <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5" /> 
                Sign up with Google
              </Button>

              {error && <div className="text-red-600 text-sm text-center mt-2">{error}</div>}

              <div className="text-center text-xs text-gray-500 mt-4">
                By signing up, you agree to our{' '}
                <Link href="/legal-policies" className="text-[#ed874a] hover:underline">
                  privacy policy
                </Link>{' '}
                and{' '}
                <Link href="/legal-policies" className="text-[#ed874a] hover:underline">
                  terms & conditions
                </Link>
              </div>
            </form>
          ) : (
            <div className="flex flex-col gap-6">
              <div className="text-center mb-2">
                <h2 className="text-2xl font-semibold text-gray-900 mb-1">
                  How do you plan to use DigiAfriq today?
                </h2>
                <p className="text-gray-600 text-sm">
                  Don&apos;t worry, you can switch between profiles anytime.
                </p>
              </div>

              {/* Options grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-4 max-w-4xl mx-auto">
                {/* Learner Card */}
                <button
                  type="button"
                  onClick={() => handleAccountTypeSelect('learner')}
                  className={`relative group w-full text-left rounded-2xl border transition-all duration-200 p-8 bg-white shadow-sm ${
                    formData.accountType === 'learner'
                      ? 'border-[#ed874a] ring-2 ring-[#ed874a]/40'
                      : 'border-gray-200 hover:border-[#ed874a]/40 hover:shadow-md'
                  }`}
                >
                  {/* Radio indicator */}
                  <span className={`absolute top-6 right-6 h-6 w-6 rounded-full border-2 ${
                    formData.accountType === 'learner' ? 'border-[#ed874a] bg-[#ed874a]' : 'border-gray-300 bg-white'
                  }`} />

                  <div className="flex flex-col items-center text-center gap-4">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center bg-[#ed874a]/10 text-[#ed874a]`}>
                      <GraduationCap className="w-8 h-8" />
                    </div>
                    <div>
                      <p className="text-gray-700 text-lg leading-relaxed">
                        I&apos;m a <span className="font-semibold">learner</span>, I want access to digital skills courses.
                      </p>
                    </div>
                  </div>
                </button>

                {/* Affiliate Card */}
                <button
                  type="button"
                  onClick={() => handleAccountTypeSelect('affiliate')}
                  className={`relative group w-full text-left rounded-2xl border transition-all duration-200 p-8 bg-white shadow-sm ${
                    formData.accountType === 'affiliate'
                      ? 'border-[#ed874a] ring-2 ring-[#ed874a]/40'
                      : 'border-gray-200 hover:border-[#ed874a]/40 hover:shadow-md'
                  }`}
                >
                  {/* Radio indicator */}
                  <span className={`absolute top-6 right-6 h-6 w-6 rounded-full border-2 ${
                    formData.accountType === 'affiliate' ? 'border-[#ed874a] bg-[#ed874a]' : 'border-gray-300 bg-white'
                  }`} />

                  <div className="flex flex-col items-center text-center gap-4">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center bg-[#ed874a]/10 text-[#ed874a]`}>
                      <Users className="w-8 h-8" />
                    </div>
                    <div>
                      <p className="text-gray-700 text-lg leading-relaxed">
                        I&apos;m an <span className="font-semibold">affiliate</span>, I want to earn income by promoting courses.
                      </p>
                    </div>
                  </div>
                </button>
              </div>
              {/* Dynamic CTA */}
              <Button
                onClick={handleFinalSubmit}
                disabled={!formData.accountType || loading}
                className={`${
                  !formData.accountType || loading
                    ? 'w-full bg-gray-300 text-white text-lg py-3 mt-2 font-semibold rounded-xl cursor-not-allowed'
                    : 'w-full bg-[#5b0b45] hover:bg-[#4a0838] text-white text-lg py-3 mt-2 font-semibold rounded-xl'
                }`}
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin mr-2" />
                    Creating account...
                  </>
                ) : (
                  formData.accountType
                    ? `Continue as a ${formData.accountType === 'learner' ? 'learner' : 'affiliate'}`
                    : 'Choose a profile'
                )}
              </Button>

              <div className="w-full flex justify-center mt-2">
                <button
                  type="button"
                  onClick={handleGoBack}
                  className="flex items-center gap-1 text-[#ed874a] hover:underline text-base"
                >
                  <ArrowLeft className="w-4 h-4" /> Go back
                </button>
              </div>

              {error && <div className="text-red-600 text-sm text-center mt-2">{error}</div>}
            </div>
          )}
        </CardContent>
      </Card>

      <div className="w-full flex justify-center mt-8 mb-4">
        <Link 
          href="/legal-policies" 
          className="text-[#ed874a] underline text-sm hover:text-[#d76f32] transition"
        >
          Terms of Service and Privacy Policy
        </Link>
      </div>
    </div>
  )
}

export default SignupPage
