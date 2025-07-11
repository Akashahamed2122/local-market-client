import React from 'react';
import { useForm } from 'react-hook-form';

const Login = () => {
  const { register, handleSubmit } = useForm();

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <div className="card bg-base-100 w-full max-w-sm mx-auto shadow-2xl">
      <div className="card-body">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="label">
              <span className="label-text">Email</span>
            </label>
            <input
              type="email"
              {...register('email')}
              className="input input-bordered w-full"
              placeholder="Email"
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
              placeholder="Password"
              required
            />
          </div>

          <div className="text-right">
            <a href="#" className="link link-hover text-sm">Forgot password?</a>
          </div>

          <button type="submit" className="btn btn-neutral w-full">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
