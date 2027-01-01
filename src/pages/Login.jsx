import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { login } from '../services/auth'

const fieldClass = 'w-full bg-transparent text-xs text-[#e8e8eb] outline-none placeholder:text-[#77787d]'
const inputWrapClass = 'flex h-10 items-center border border-transparent bg-[#191b20] px-3 transition focus-within:border-[#e76a4b]/60'

export default function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const { refreshUser, saveToken, setUser } = useAuth()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setLoading(true)

    const form = new FormData(event.currentTarget)
    try {
      const result = await login({
        email: form.get('email').trim(),
        password: form.get('password'),
      })

      if (result.token) {
        saveToken(result.token, form.get('remember') === 'on')
      }

      const authenticatedUser = await refreshUser(result.token)
      if (!authenticatedUser) {
        setUser(null)
        setError('Login succeeded, but the session could not be verified. Please check the server authentication settings and try again.')
        return
      }

      setUser(authenticatedUser)
      navigate(location.state?.from || '/home', { replace: true })
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Unable to log in. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-[#1d1f24] font-sans text-[#e8e8eb]">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[1fr_1.04fr]">
        <section className="relative hidden min-h-screen flex-col justify-between overflow-hidden bg-gradient-to-br from-[#272329] via-[#17191e] to-[#090b0e] px-8 py-7 lg:flex">
          <div className="flex items-center justify-between text-[9px] tracking-[0.7px] text-[#d6d6d8]">
            <span className="border border-white/5 bg-[#14161b]/75 px-2 py-1">● ACOUSTIC ENGINE V4.8</span>
            <span className="border border-white/5 bg-[#14161b]/75 px-2 py-1">◈ DIRECT BITSTREAM DSD512</span>
          </div>
          <div className="mb-20">
            <div className="mb-4 flex h-12 items-center gap-1" aria-hidden="true">
              {[4, 7, 10, 7, 11, 6, 9, 5, 8, 4].map((height, index) => (
                <span key={index} className="w-[3px] rounded-full bg-[#e76a4b]" style={{ height: `${height * 4}px` }} />
              ))}
            </div>
            <p className="mb-2 text-[11px] font-bold tracking-[1px] text-[#e76a4b]">STUDIO FIDELITY</p>
            <h1 className="max-w-xl text-4xl font-bold leading-[1.02] tracking-[-1.5px] xl:text-5xl">
              Lossless pure acoustic streaming.
            </h1>
            <p className="mt-3 max-w-[450px] text-[13px] leading-[1.55] text-[#c6c6ca]">
              24-bit/192kHz uncompressed studio masters, zero compromise. Tuned for physical acoustics and pure master analog capture.
            </p>
          </div>
          <p className="max-w-[430px] border-l-2 border-[#e76a4b] pl-2.5 text-[10px] italic leading-[1.5] text-[#c3c3c6]">
            “Sound is not merely recorded data; it is physical presence and breath captured in electromagnetic flux.”
          </p>
          <span className="absolute bottom-5 right-8 text-[10px] tracking-[0.8px] text-[#aaaab0]">MASTER TAPE 04</span>
        </section>

        <section className="flex min-h-screen items-center justify-center bg-[#1e2025] px-6 py-10 sm:px-10 lg:px-11">
          <div className="w-full max-w-[440px]">
            <div className="mb-10 flex items-center gap-2 text-lg font-bold">
              <span className="text-[#e76a4b]" aria-hidden="true">♫</span>
              <span>muzik.</span>
            </div>
            <p className="mb-1.5 text-[11px] font-bold tracking-[0.7px] text-[#e76a4b]">AUTHENTICATION</p>
            <h2 className="text-2xl font-bold leading-tight tracking-[-0.7px]">Log in to your account</h2>
            <p className="mb-7 mt-1.5 text-xs leading-relaxed text-[#a8a8ad]">
              Welcome back to your music, library, and lossless queue.
            </p>

            <form onSubmit={handleSubmit}>
              <div className="mb-[18px]">
                <label htmlFor="login-email" className="mb-1.5 block text-[11px] font-semibold text-[#c7c7ca]">Email</label>
                <div className={inputWrapClass}>
                  <span className="mr-2.5 text-[13px] text-[#9a9ba1]" aria-hidden="true">@</span>
                  <input
                    id="login-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    className={fieldClass}
                    required
                  />
                </div>
              </div>

              <div className="mb-[18px]">
                <label htmlFor="login-password" className="mb-1.5 block text-[11px] font-semibold text-[#c7c7ca]">Password</label>
                <div className={inputWrapClass}>
                  <span className="mr-2.5 text-[13px] text-[#9a9ba1]" aria-hidden="true">◈</span>
                  <input
                    id="login-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    className={fieldClass}
                    required
                  />
                  <button
                    type="button"
                    className="ml-2 text-xs text-[#8f9095] hover:text-white"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    onClick={() => setShowPassword((visible) => !visible)}
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
              </div>

              <label className="mb-[17px] flex cursor-pointer items-center gap-2 text-[10px] text-[#b9b9bd]">
                <input name="remember" type="checkbox" className="h-3 w-3 accent-[#e76a4b]" />
                Remember this device
              </label>

              {error && <p className="mb-4 text-sm text-red-300" role="alert">{error}</p>}

              <button
                type="submit"
                disabled={loading}
                className="flex h-10 w-full items-center justify-center gap-2.5 bg-[#e86b4b] text-[11px] font-semibold text-[#151619] transition hover:bg-[#ef7858] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span>{loading ? 'Logging in…' : 'Log In'}</span>
                {!loading && <span aria-hidden="true">→</span>}
              </button>
            </form>

            <p className="my-6 text-center text-[11px] text-[#aaaab0]">
              Don&apos;t have an account?
              <Link className="ml-1 font-semibold text-[#e7a08d] hover:text-[#efb1a1]" to="/register">Sign up for Muzik</Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}
