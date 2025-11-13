import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { userSchema } from './validations/userschema'
import { useState } from 'react'
import './App.css'
import errorIcon from './assets/error.svg'
import Confetti from 'react-confetti'
import { useWindowSize } from 'react-use'

function App() {
  const [correct, setCorrect] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const { width, height } = useWindowSize()

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(userSchema)
  })

  const onSubmit = (data) => {
    console.log(data)
    setCorrect(true)
    setSubmitted(true)
    setTimeout(() => setCorrect(false), 6000)
  }

  return (
    <>
      {correct && (
        <Confetti
          width={width}
          height={height}
          style={{ position: 'fixed', top: 0, left: 0, zIndex: 1000, pointerEvents: 'none' }}
        />
      )}

      <div className="container">
        <div className="left">
          <h1>Learn to code by watching others</h1>
          <p>
            See how experienced developers solve problems in real-time. Watching
            scripted tutorials is great, but understanding how developers think
            is invaluable.
          </p>
        </div>

        <div className="right">
          {submitted ? (
            <div className="thank-you">
              <h1>THANK YOU!</h1>
            </div>
          ) : (
            <>
              <div className="trial">
                <strong>Try it free 7 days</strong> then $20/mo. thereafter
              </div>

              <form onSubmit={handleSubmit(onSubmit)}>
                <div className="input-wrapper">
                  <input {...register('firstName')} type='text' placeholder='First Name' className={errors.firstName ? 'input-error' : ''} />
                  {errors.firstName && <img src={errorIcon} alt="error" className="error-icon" />}
                  {errors.firstName && <p className='error'>{errors.firstName.message}</p>}
                </div>

                <div className="input-wrapper">
                  <input {...register('lastName')} type='text' placeholder='Last Name' className={errors.lastName ? 'input-error' : ''} />
                  {errors.lastName && <img src={errorIcon} alt="error" className="error-icon" />}
                  {errors.lastName && <p className='error'>{errors.lastName.message}</p>}
                </div>

                <div className="input-wrapper">
                  <input {...register('email')} type='email' placeholder='Email Address' className={errors.email ? 'input-error' : ''} />
                  {errors.email && <img src={errorIcon} alt="error" className="error-icon" />}
                  {errors.email && <p className='error'>{errors.email.message}</p>}
                </div>

                <div className="input-wrapper">
                  <input {...register('password')} type='password' placeholder='Password' className={errors.password ? 'input-error' : ''} />
                  {errors.password && <img src={errorIcon} alt="error" className="error-icon" />}
                  {errors.password && <p className='error'>{errors.password.message}</p>}
                </div>

                <button type="submit">CLAIM YOUR FREE TRIAL</button>
                <p className="terms">
                  By clicking the button, you are agreeing to our <span>Terms and Services</span>
                </p>
              </form>
            </>
          )}
        </div>
      </div>
    </>
  )
}

export default App
