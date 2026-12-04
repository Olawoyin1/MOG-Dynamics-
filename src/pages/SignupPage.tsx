import { useState, useEffect } from 'react'
import { Link, useSearchParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import {
  User,
  Building2,
  Upload,
  Eye,
  EyeOff,
  Check,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  X,
  FileImage,
} from 'lucide-react'
import { countries } from '../data/countries'
import AuthSplitShell from '../components/AuthSplitShell'
import { Input } from '../components/ui/input'
import { Label } from '../components/ui/label'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '../components/ui/select'

type AccountType = 'regular' | 'sme'
type StepId = 'personal' | 'identity' | 'sme' | 'credentials'

interface StepDef {
  id: StepId
  label: string
  title: string
  subtitle: string
}

const stepMotionVariants = {
  enter: (dir: number) => ({
    opacity: 0,
    x: dir > 0 ? 28 : -28,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir > 0 ? -28 : 28,
  }),
}

const documentTypes = [
  'National Identification Number (NIN)',
  'Voters Card',
  'Drivers Licence',
  'Intl Passport',
]

const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png']
const ALLOWED_EXT_RE = /\.(jpe?g|png)$/i

function isValidImageFile(file: File | null): boolean {
  if (!file) return false
  return ALLOWED_IMAGE_TYPES.includes(file.type) || ALLOWED_EXT_RE.test(file.name)
}

function InputField({
  id,
  label,
  placeholder,
  value,
  onChange,
  type = 'text',
  required = false,
}: {
  id: string
  label: string
  placeholder: string
  value: string
  onChange: (v: string) => void
  type?: string
  required?: boolean
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>
        {label}
        {required && <span className="text-[#F59E0B] ml-1">*</span>}
      </Label>
      <Input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={e => onChange(e.target.value)}
      />
    </div>
  )
}

function PasswordField({
  id,
  label,
  placeholder,
  value,
  onChange,
  required = false,
}: {
  id: string
  label: string
  placeholder: string
  value: string
  onChange: (v: string) => void
  required?: boolean
}) {
  const [show, setShow] = useState(false)
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>
        {label}
        {required && <span className="text-[#F59E0B] ml-1">*</span>}
      </Label>
      <div className="relative">
        <Input
          id={id}
          type={show ? 'text' : 'password'}
          placeholder={placeholder}
          value={value}
          onChange={e => onChange(e.target.value)}
          className="pr-11"
        />
        <button
          type="button"
          aria-label={show ? `Hide ${label}` : `Show ${label}`}
          onClick={() => setShow(s => !s)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-white/45 hover:text-white transition-colors p-1"
        >
          {show ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>
    </div>
  )
}

function FileUploadField({
  id,
  label,
  file,
  onFileChange,
  required = false,
}: {
  id: string
  label: string
  file: File | null
  onFileChange: (file: File | null, errorMsg?: string) => void
  required?: boolean
}) {
  const handleSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const picked = e.target.files?.[0] ?? null
    if (!picked) {
      onFileChange(null)
      return
    }
    if (!isValidImageFile(picked)) {
      e.target.value = ''
      onFileChange(null, 'Only JPEG, PNG, or JPG image formats are accepted.')
      return
    }
    onFileChange(picked)
  }

  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>
        {label}
        {required && <span className="text-[#F59E0B] ml-1">*</span>}
      </Label>
      <label
        htmlFor={id}
        className={`flex items-center justify-between gap-3 w-full bg-[#1A1922] border border-dashed rounded-lg px-3.5 py-2.5 cursor-pointer transition-colors ${
          file ? 'border-[#F59E0B]' : 'border-white/[0.15] hover:border-white/30'
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-lg bg-[#24222D] flex items-center justify-center flex-shrink-0 text-[#F59E0B]">
            {file ? <FileImage size={16} /> : <Upload size={16} />}
          </div>
          <div className="min-w-0">
            <div className="font-body text-sm text-white truncate">
              {file ? file.name : 'Choose image file'}
            </div>
            <div className="font-body text-[11px] text-white/40">
              Images with (jpeg, png, jpg) formats only.
            </div>
          </div>
        </div>
        <span className="font-heading font-semibold text-xs text-[#F59E0B] flex-shrink-0">
          {file ? 'Change' : 'Browse'}
        </span>
      </label>
      <input
        id={id}
        type="file"
        accept=".jpeg,.jpg,.png,image/jpeg,image/png"
        onChange={handleSelect}
        className="sr-only"
      />
    </div>
  )
}

export default function SignupPage() {
  const navigate = useNavigate()
  const reduceMotion = Boolean(useReducedMotion())
  const [searchParams, setSearchParams] = useSearchParams()
  const initialType: AccountType = searchParams.get('type') === 'sme' ? 'sme' : 'regular'
  const [accountType, setAccountType] = useState<AccountType>(initialType)

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    gender: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    country: '',
    documentType: '',
    email: '',
    password: '',
    confirmPassword: '',
    businessName: '',
    rcNumber: '',
    businessAddress: '',
    agreedTerms: false,
  })

  const [idDocument, setIdDocument] = useState<File | null>(null)
  const [cacCertificate, setCacCertificate] = useState<File | null>(null)
  const [stepIndex, setStepIndex] = useState(0)
  const [stepDirection, setStepDirection] = useState(1)
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [termsOpen, setTermsOpen] = useState(false)

  const steps: StepDef[] =
    accountType === 'sme'
      ? [
          {
            id: 'personal',
            label: 'Personal',
            title: 'Personal & Address Details',
            subtitle: 'Tell us where you ship from and how our dispatch team can reach you.',
          },
          {
            id: 'identity',
            label: 'Identity',
            title: 'Identity Verification',
            subtitle: 'Select an official ID and upload a clear photo for account compliance.',
          },
          {
            id: 'sme',
            label: 'Business',
            title: 'SME Business Profile',
            subtitle: 'Add your registered enterprise details and CAC certificate.',
          },
          {
            id: 'credentials',
            label: 'Security',
            title: 'Account Credentials',
            subtitle: 'Set your sign-in email and password to activate your account.',
          },
        ]
      : [
          {
            id: 'personal',
            label: 'Personal',
            title: 'Personal & Address Details',
            subtitle: 'Tell us where you ship from and how our dispatch team can reach you.',
          },
          {
            id: 'identity',
            label: 'Identity',
            title: 'Identity Verification',
            subtitle: 'Select an official ID and upload a clear photo for account compliance.',
          },
          {
            id: 'credentials',
            label: 'Security',
            title: 'Account Credentials',
            subtitle: 'Set your sign-in email and password to activate your account.',
          },
        ]

  const safeIndex = Math.min(stepIndex, steps.length - 1)
  const currentStep = steps[safeIndex]

  useEffect(() => {
    const param = searchParams.get('type')
    if (param === 'sme' || param === 'regular') {
      setAccountType(param)
    }
  }, [searchParams])

  const switchAccountType = (type: AccountType) => {
    const nextLen = type === 'sme' ? 4 : 3
    setAccountType(type)
    setStepIndex(prev => Math.min(prev, nextLen - 1))
    setError('')
    setSearchParams({ type }, { replace: true })
  }

  const personalReady = Boolean(
    form.firstName.trim() &&
      form.lastName.trim() &&
      form.gender &&
      form.phone.trim() &&
      form.address.trim() &&
      form.city.trim() &&
      form.state.trim() &&
      form.country
  )
  const identityReady = Boolean(form.documentType && idDocument)
  const smeReady =
    accountType === 'regular' ||
    Boolean(
      form.businessName.trim() &&
        form.rcNumber.trim() &&
        form.businessAddress.trim() &&
        cacCertificate
    )

  const isStepDone = (id: StepId): boolean => {
    if (id === 'personal') return personalReady
    if (id === 'identity') return identityReady
    if (id === 'sme') return smeReady
    return Boolean(
      form.email.trim() &&
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()) &&
        form.password.length >= 6 &&
        form.password === form.confirmPassword &&
        form.agreedTerms
    )
  }

  const validateStep = (id: StepId): string => {
    if (id === 'personal' && !personalReady) {
      return 'Please complete all personal and address details.'
    }
    if (id === 'identity' && !identityReady) {
      return 'Please select a Document Type and upload a valid ID image (jpeg, png, jpg).'
    }
    if (id === 'sme' && accountType === 'sme' && !smeReady) {
      return 'Please complete all SME business details and upload your CAC Certificate image.'
    }
    if (id === 'credentials') {
      if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        return 'Please enter a valid Email Address.'
      }
      if (form.password.length < 6) {
        return 'Password must be at least 6 characters.'
      }
      if (form.password !== form.confirmPassword) {
        return 'Password and Confirm Password do not match.'
      }
      if (!form.agreedTerms) {
        return 'Please confirm that you have read the Terms and Conditions.'
      }
    }
    return ''
  }

  const handleNext = () => {
    const err = validateStep(currentStep.id)
    if (err) {
      setError(err)
      return
    }
    setError('')
    setStepDirection(1)
    setStepIndex(prev => Math.min(prev + 1, steps.length - 1))
  }

  const handleBack = () => {
    setError('')
    setStepDirection(-1)
    setStepIndex(prev => Math.max(prev - 1, 0))
  }

  const handleStepClick = (targetIdx: number) => {
    if (targetIdx === safeIndex) return
    if (targetIdx < safeIndex) {
      setError('')
      setStepDirection(-1)
      setStepIndex(targetIdx)
      return
    }
    for (let i = safeIndex; i < targetIdx; i++) {
      const err = validateStep(steps[i].id)
      if (err) {
        setError(err)
        return
      }
    }
    setError('')
    setStepDirection(1)
    setStepIndex(targetIdx)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (safeIndex < steps.length - 1) {
      handleNext()
      return
    }

    const err = validateStep('credentials')
    if (err) {
      setError(err)
      return
    }

    setError('')
    setSubmitted(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (submitted) {
    return (
      <main className="min-h-screen w-full bg-[#121117] flex flex-col justify-center items-center p-6">
        <div className="mb-8">
          <Link to="/" aria-label="MOG Dynamics Home">
            <img src="/Images/logo.png" alt="MOG Dynamics" className="h-10 w-auto brightness-0 invert" />
          </Link>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-xl w-full bg-[#1A1922] border border-white/[0.08] rounded-3xl p-8 sm:p-12 text-center"
        >
          <motion.div
            initial={reduceMotion ? false : { scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 320, damping: 20, delay: 0.08 }}
            className="w-16 h-16 rounded-full bg-[#F59E0B]/15 flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle2 size={32} className="text-[#F59E0B]" />
          </motion.div>

          <span className="inline-block font-heading font-bold text-xs px-3.5 py-1 rounded-full bg-[#24222D] text-[#FACC15] mb-4">
            {accountType === 'sme' ? 'SME Account' : 'Regular Account'}
          </span>

          <h1 className="display-md text-white mb-3">Registration Submitted</h1>
          <p className="font-body text-white/60 text-sm sm:text-base leading-relaxed mb-8">
            Welcome to MOG Dynamics,{' '}
            <strong className="text-white">
              {form.firstName} {form.lastName}
            </strong>
            {accountType === 'sme' && form.businessName ? ` (${form.businessName})` : ''}. Your verification details for{' '}
            <strong className="text-white">{form.email}</strong> have been received.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => navigate('/login')}
              className="btn btn-primary w-full sm:w-auto px-7 py-3.5 text-sm font-semibold"
            >
              Sign In <ArrowRight size={15} />
            </button>
            <button
              type="button"
              onClick={() => navigate('/booking')}
              className="btn btn-ghost w-full sm:w-auto px-7 py-3.5 text-sm font-semibold"
            >
              Book a Shipment
            </button>
          </div>
        </motion.div>
      </main>
    )
  }

  return (
    <AuthSplitShell
      variant={accountType}
      tag={accountType === 'sme' ? 'SME Business Account' : 'Personal Account'}
      headline={
        accountType === 'sme' ? (
          <>
            Scale your business <span className="text-[#F59E0B]">freight globally.</span>
          </>
        ) : (
          <>
            Ship smarter from <span className="text-[#F59E0B]">Lagos to the world.</span>
          </>
        )
      }
      subtitle={
        accountType === 'sme'
          ? 'Commercial shipping rates, CAC-verified billing, and priority cargo dispatch.'
          : 'Instant cargo bookings, doorstep pickup, and live milestone tracking.'
      }
      centerForm
    >
      <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto my-auto">
          {/* Header & Account Switcher */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-6 border-b border-white/[0.08]">
            <div>
              <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">
                {accountType === 'sme'
                  ? 'Register as a Small Medium Enterprise.'
                  : 'Register a new account'}
              </h2>
              <p className="font-body text-white/55 text-xs sm:text-sm mt-1.5">
                Already Signed Up?{' '}
                <Link
                  to="/login"
                  className="text-[#F59E0B] hover:text-[#FBBF24] font-medium underline underline-offset-4"
                >
                  Click Sign In
                </Link>{' '}
                to login your account.
              </p>
            </div>

            <div className="inline-grid grid-cols-2 p-1 rounded-full bg-[#1A1922] border border-white/[0.08] self-start sm:self-auto flex-shrink-0">
              {(['regular', 'sme'] as AccountType[]).map(typeOption => {
                const selected = accountType === typeOption
                return (
                  <button
                    key={typeOption}
                    type="button"
                    onClick={() => switchAccountType(typeOption)}
                    className={`relative flex items-center justify-center gap-1.5 px-4 py-2 rounded-full font-heading font-semibold text-xs transition-colors ${
                      selected ? 'text-[#121117]' : 'text-white/65 hover:text-white'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="signup-account-pill"
                        transition={
                          reduceMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 420, damping: 32 }
                        }
                        className="absolute inset-0 rounded-full bg-[#F59E0B]"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      {typeOption === 'regular' ? <User size={13} /> : <Building2 size={13} />}
                      {typeOption === 'regular' ? 'Regular User' : 'SME'}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Modern Connected Multi-Step Indicator */}
          <div className="mb-6">
            <div className="relative flex items-center justify-between">
              {/* Background Track */}
              <div className="absolute left-4 right-4 top-4 h-[2px] bg-[#24222D]" />
              {/* Animated Active Connector */}
              <motion.div
                className="absolute left-4 top-4 h-[2px] bg-[#F59E0B] origin-left"
                initial={false}
                animate={{
                  width:
                    steps.length > 1
                      ? `calc((100% - 2rem) * ${safeIndex / (steps.length - 1)})`
                      : '0%',
                }}
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 320, damping: 30 }
                }
              />

              {steps.map((s, idx) => {
                const isActive = idx === safeIndex
                const completed = idx < safeIndex && isStepDone(s.id)
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => handleStepClick(idx)}
                    className="relative z-10 flex flex-col items-center gap-2 group"
                  >
                    <div className="relative w-8 h-8 flex items-center justify-center">
                      {isActive && (
                        <motion.span
                          layoutId="signup-step-ring"
                          transition={
                            reduceMotion
                              ? { duration: 0 }
                              : { type: 'spring', stiffness: 380, damping: 28 }
                          }
                          className="absolute -inset-1 rounded-full border border-[#F59E0B]/50"
                        />
                      )}
                      <span
                        className={`w-8 h-8 rounded-full font-heading font-bold text-xs flex items-center justify-center border transition-colors ${
                          isActive
                            ? 'bg-[#F59E0B] border-[#F59E0B] text-[#121117]'
                            : completed
                              ? 'bg-[#16151D] border-[#10B981] text-[#34D399]'
                              : 'bg-[#16151D] border-white/[0.12] text-white/45 group-hover:border-white/30 group-hover:text-white/75'
                        }`}
                      >
                        {completed ? <Check size={13} strokeWidth={2.5} /> : `0${idx + 1}`}
                      </span>
                    </div>
                    <span
                      className={`font-body text-[11px] sm:text-xs transition-colors ${
                        isActive
                          ? 'text-white font-medium'
                          : completed
                            ? 'text-white/75'
                            : 'text-white/40 group-hover:text-white/65'
                      }`}
                    >
                      {s.label}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Framed Animated Step Stage */}
          <div className="rounded-2xl bg-[#16151D] border border-white/[0.08] p-5 sm:p-7 overflow-hidden">
            <div className="flex items-start justify-between gap-4 pb-5 mb-5 border-b border-white/[0.07]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`header-${currentStep.id}`}
                  initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                >
                  <h3 className="font-heading font-bold text-lg sm:text-xl text-white">
                    {currentStep.title}
                  </h3>
                  <p className="font-body text-white/50 text-xs sm:text-sm mt-1">
                    {currentStep.subtitle}
                  </p>
                </motion.div>
              </AnimatePresence>

              <span className="font-mono text-[11px] text-[#F59E0B] bg-[#121117] border border-white/[0.07] px-2.5 py-1 rounded-full flex-shrink-0">
                0{safeIndex + 1} / 0{steps.length}
              </span>
            </div>

            <AnimatePresence mode="wait" custom={stepDirection}>
              {currentStep.id === 'personal' && (
                <motion.div
                  key="step-personal"
                  custom={stepDirection}
                  variants={reduceMotion ? undefined : stepMotionVariants}
                  initial={reduceMotion ? false : 'enter'}
                  animate="center"
                  exit={reduceMotion ? undefined : 'exit'}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="grid gap-4"
                >
                <div className="grid sm:grid-cols-2 gap-4">
                  <InputField
                    id="first-name"
                    label="First Name"
                    placeholder="Enter first name"
                    value={form.firstName}
                    onChange={v => setForm({ ...form, firstName: v })}
                    required
                  />
                  <InputField
                    id="last-name"
                    label="Last Name"
                    placeholder="Enter last name"
                    value={form.lastName}
                    onChange={v => setForm({ ...form, lastName: v })}
                    required
                  />
                  <div className="space-y-1.5">
                    <Label htmlFor="gender-select">
                      Gender<span className="text-[#F59E0B] ml-1">*</span>
                    </Label>
                    <Select
                      value={form.gender}
                      onValueChange={v => setForm({ ...form, gender: v })}
                    >
                      <SelectTrigger id="gender-select">
                        <SelectValue placeholder="Select Gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Male">Male</SelectItem>
                        <SelectItem value="Female">Female</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <InputField
                    id="phone-no"
                    label="Phone No"
                    placeholder="+234 803 915 7772"
                    type="tel"
                    value={form.phone}
                    onChange={v => setForm({ ...form, phone: v })}
                    required
                  />
                </div>

                <InputField
                  id="street-address"
                  label="Address"
                  placeholder="Street address"
                  value={form.address}
                  onChange={v => setForm({ ...form, address: v })}
                  required
                />

                <div className="grid sm:grid-cols-3 gap-4">
                  <InputField
                    id="city-name"
                    label="City"
                    placeholder="Ikeja"
                    value={form.city}
                    onChange={v => setForm({ ...form, city: v })}
                    required
                  />
                  <InputField
                    id="state-name"
                    label="State"
                    placeholder="Lagos"
                    value={form.state}
                    onChange={v => setForm({ ...form, state: v })}
                    required
                  />
                  <div className="space-y-1.5">
                    <Label htmlFor="country-select">
                      Country<span className="text-[#F59E0B] ml-1">*</span>
                    </Label>
                    <Select
                      value={form.country}
                      onValueChange={v => setForm({ ...form, country: v })}
                    >
                      <SelectTrigger id="country-select">
                        <SelectValue placeholder="Select Location" />
                      </SelectTrigger>
                      <SelectContent searchable searchPlaceholder="Search country...">
                        {countries.map(c => (
                          <SelectItem key={c} value={c}>
                            {c}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </motion.div>
            )}

            {currentStep.id === 'identity' && (
              <motion.div
                key="step-identity"
                custom={stepDirection}
                variants={reduceMotion ? undefined : stepMotionVariants}
                initial={reduceMotion ? false : 'enter'}
                animate="center"
                exit={reduceMotion ? undefined : 'exit'}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="grid gap-4"
              >
                <div className="grid sm:grid-cols-2 gap-4 items-start">
                  <div className="space-y-1.5">
                    <Label htmlFor="doc-type-select">
                      Document Type<span className="text-[#F59E0B] ml-1">*</span>
                    </Label>
                    <Select
                      value={form.documentType}
                      onValueChange={v => setForm({ ...form, documentType: v })}
                    >
                      <SelectTrigger id="doc-type-select">
                        <SelectValue placeholder="Select Document Type" />
                      </SelectTrigger>
                      <SelectContent>
                        {documentTypes.map(doc => (
                          <SelectItem key={doc} value={doc}>
                            {doc}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <FileUploadField
                    id="upload-id-doc"
                    label="Upload Document Selected Above"
                    file={idDocument}
                    required
                    onFileChange={(file, err) => {
                      setIdDocument(file)
                      if (err) setError(err)
                      else setError('')
                    }}
                  />
                </div>
              </motion.div>
            )}

            {currentStep.id === 'sme' && (
              <motion.div
                key="step-sme"
                custom={stepDirection}
                variants={reduceMotion ? undefined : stepMotionVariants}
                initial={reduceMotion ? false : 'enter'}
                animate="center"
                exit={reduceMotion ? undefined : 'exit'}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="grid gap-4"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <InputField
                    id="sme-business-name"
                    label="Business Name"
                    placeholder="Your registered business name"
                    value={form.businessName}
                    onChange={v => setForm({ ...form, businessName: v })}
                    required
                  />
                  <InputField
                    id="sme-rc-number"
                    label="RC Number"
                    placeholder="RC 1234567"
                    value={form.rcNumber}
                    onChange={v => setForm({ ...form, rcNumber: v })}
                    required
                  />
                </div>

                <InputField
                  id="sme-business-address"
                  label="Business Address"
                  placeholder="Registered office / warehouse address"
                  value={form.businessAddress}
                  onChange={v => setForm({ ...form, businessAddress: v })}
                  required
                />

                <FileUploadField
                  id="upload-cac-cert"
                  label="Upload CAC Certificate"
                  file={cacCertificate}
                  required
                  onFileChange={(file, err) => {
                    setCacCertificate(file)
                    if (err) setError(err)
                    else setError('')
                  }}
                />
              </motion.div>
            )}

            {currentStep.id === 'credentials' && (
              <motion.div
                key="step-credentials"
                custom={stepDirection}
                variants={reduceMotion ? undefined : stepMotionVariants}
                initial={reduceMotion ? false : 'enter'}
                animate="center"
                exit={reduceMotion ? undefined : 'exit'}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="grid gap-4"
              >
                <InputField
                  id="email-address"
                  label="Email Address"
                  placeholder="you@example.com"
                  type="email"
                  value={form.email}
                  onChange={v => setForm({ ...form, email: v })}
                  required
                />

                <div className="grid sm:grid-cols-2 gap-4">
                  <PasswordField
                    id="password"
                    label="Password"
                    placeholder="Create a password"
                    value={form.password}
                    onChange={v => setForm({ ...form, password: v })}
                    required
                  />
                  <PasswordField
                    id="confirm-password"
                    label="Confirm Password"
                    placeholder="Re-enter password"
                    value={form.confirmPassword}
                    onChange={v => setForm({ ...form, confirmPassword: v })}
                    required
                  />
                </div>

                <label className="flex items-center gap-3 pt-1 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={form.agreedTerms}
                    onChange={e => setForm({ ...form, agreedTerms: e.target.checked })}
                    className="w-4 h-4 accent-[#F59E0B] rounded cursor-pointer"
                  />
                  <span className="font-body text-sm text-white/75">
                    I read{' '}
                    <button
                      type="button"
                      onClick={e => {
                        e.preventDefault()
                        setTermsOpen(true)
                      }}
                      className="text-[#F59E0B] hover:text-[#FBBF24] underline underline-offset-4 font-medium"
                    >
                      Terms and Conditions
                    </button>
                  </span>
                </label>
              </motion.div>
            )}
            </AnimatePresence>
          </div>

          <AnimatePresence>
            {error && (
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="flex items-start gap-2 rounded-xl bg-red-500/10 border border-red-400/25 p-3.5 mt-5 font-body text-red-400 text-xs"
              >
                <AlertCircle size={15} className="flex-shrink-0 mt-0.5" />
                <span>{error}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Step Navigation Footer */}
          <div className="flex items-center justify-between gap-3 pt-5 mt-6 border-t border-white/[0.08]">
            {safeIndex > 0 ? (
              <button
                type="button"
                onClick={handleBack}
                className="btn btn-ghost px-6 py-3 text-sm font-medium"
              >
                <ArrowLeft size={15} /> Back
              </button>
            ) : (
              <div />
            )}

            {safeIndex < steps.length - 1 ? (
              <button
                type="submit"
                className="btn btn-primary px-8 py-3 text-sm font-semibold"
              >
                Continue <ArrowRight size={15} />
              </button>
            ) : (
              <button
                type="submit"
                className="btn btn-primary px-9 py-3 text-sm font-semibold"
              >
                Register <ArrowRight size={15} />
              </button>
            )}
          </div>
        </form>

        {/* Terms and Conditions Modal */}
        <AnimatePresence>
          {termsOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setTermsOpen(false)}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
            >
              <div className="absolute inset-0 bg-black/80" />
              <motion.div
                initial={{ scale: 0.94, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.94, opacity: 0 }}
                onClick={e => e.stopPropagation()}
                className="relative max-w-lg w-full bg-[#1A1922] border border-white/[0.08] rounded-3xl p-6 sm:p-8"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-heading font-bold text-lg text-white">
                    Terms and Conditions
                  </h3>
                  <button
                    type="button"
                    aria-label="Close terms"
                    onClick={() => setTermsOpen(false)}
                    className="w-8 h-8 rounded-full bg-[#24222D] hover:bg-[#312E3D] flex items-center justify-center text-white/75 hover:text-white"
                  >
                    <X size={15} />
                  </button>
                </div>
                <div className="font-body text-white/65 text-sm leading-relaxed flex flex-col gap-3 mb-6">
                  <p>
                    By registering with MOG Dynamics Logistics Ltd, you confirm that all identification documents (NIN, Voters Card, Driver&apos;s Licence, or International Passport) and SME CAC records submitted are accurate and belong to you or your authorised business entity.
                  </p>
                  <p>
                    All shipments booked through your account are subject to international aviation, maritime, and customs compliance regulations. Prohibited or undeclared hazardous goods are strictly disallowed.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setForm(prev => ({ ...prev, agreedTerms: true }))
                    setTermsOpen(false)
                  }}
                  className="btn btn-primary text-xs px-6 py-2.5"
                >
                  Accept &amp; Close
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
    </AuthSplitShell>
  )
}
