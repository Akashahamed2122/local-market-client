import React from 'react';
import { useForm } from 'react-hook-form';
import UseAuth from '../Hooks/UseAuth';
import { toast } from 'react-toastify';
import { Link } from 'react-router';
import SocialLogin from './SocialLogin/SocialLogin';

const Login = () => {


  const {signIn}=UseAuth()




  const { register, handleSubmit } = useForm();

  const onSubmit = (data) => {
    console.log(data);
    signIn(data.email,data.password)
      .then(res=> {
        console.log(res)
        toast.success('singin succesfully')
      })
      .catch(error=>{
        console.log(error)
      })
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
        
        <SocialLogin></SocialLogin>
        <div className="card-actions justify-center">
          <Link to="/signup" className="link link-hover">Create an account</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
