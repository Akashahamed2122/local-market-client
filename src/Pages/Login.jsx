import React from 'react';
import { useForm } from 'react-hook-form';
import UseAuth from '../Hooks/UseAuth';
import { toast } from 'react-toastify';
import { Link, useLocation, useNavigate } from 'react-router'; // fixed import
import SocialLogin from './SocialLogin/SocialLogin';
import MyLottee from './MyLottee';

const Login = () => {
  const navigate = useNavigate(); // fixed typo (navigatge)
  const location = useLocation();

  const { signIn } = UseAuth();

  const { register, handleSubmit } = useForm();

  const onSubmit = (data) => {
    signIn(data.email, data.password)
      .then(res => {
        toast.success('Sign in successfully');
        navigate(location?.state?.from || "/");
      })
      .catch(error => {
        console.error(error);
        toast.error('Sign in failed');
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="flex flex-col md:flex-row items-center justify-center w-full max-w-5xl p-6 gap-10">
        
        {/* Left side: Illustration */}
        <div className="hidden md:flex w-1/2 justify-center">
          <MyLottee />
        </div>

        {/* Right side: Form Card */}
        <div className="card w-full max-w-md shadow-2xl bg-base-100">
          <div className="card-body">
            <h2 className="text-2xl font-bold text-center mb-4">Sign In</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="label">
                  <span className="label-text">Email</span>
                </label>
                <input
                  type="email"
                  {...register('email')}
                  className="input input-bordered w-full"
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div>
                <label className="label">
                  <span className="label-text">Password</span>
                </label>
                <input
                  type="password"
                  {...register('password')}
                  className="input input-bordered w-full"
                  placeholder="Enter your password"
                  required
                />
              </div>

              <div className="text-right">
                <a href="#" className="link link-hover text-sm">Forgot password?</a>
              </div>

              <button type="submit" className="btn btn-primary w-full">
                Login
              </button>
            </form>

            <div className="divider">OR</div>

            <SocialLogin />

            <p className="text-center text-sm mt-4">
              Don’t have an account?{' '}
              <Link to="/signup" className="link link-hover text-pink-600">Create an account</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
