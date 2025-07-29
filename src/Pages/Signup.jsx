import React from 'react';
import { useForm } from 'react-hook-form';
import UseAuth from '../Hooks/UseAuth';
import SocialLogin from './SocialLogin/SocialLogin';
import { toast } from 'react-toastify';
import { useNavigate, useLocation, Link } from 'react-router'; // fixed
import UseAxios from '../Hooks/UseAxios';
import MyLottee from './MyLottee';

const Signup = () => {
  const { createUser, updateUser } = UseAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const axiosInstance = UseAxios();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      console.log("Signup Data:", data);

      const userInfo = {
        email: data.email,
        role: 'user',
        created_at: new Date().toISOString(),
        last_login: new Date().toISOString(),
      };

      const userRes = await axiosInstance.post('/users', userInfo);
      console.log(userRes.data);

      const userCredential = await createUser(data.email, data.password);
      await updateUser({
        displayName: data.name,
        photoURL: data.photo,
      });

      toast.success("Signup successful!");
      navigate(location?.state || "/");
    } catch (error) {
      console.error("Signup Error:", error);
      toast.error(error.message || "Signup failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="flex flex-col md:flex-row items-center justify-center w-full max-w-5xl p-6 gap-10">
        
        {/* Left side: Lottie animation */}
        <div className="hidden md:flex w-1/2 justify-center">
          <MyLottee />
        </div>

        {/* Right side: Signup Form Card */}
        <div className="card w-full max-w-md shadow-2xl bg-base-100">
          <div className="card-body">
            <h2 className="text-2xl font-bold text-center mb-4">Sign Up</h2>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              {/* Name */}
              <div>
                <label className="label"><span className="label-text">Name</span></label>
                <input
                  type="text"
                  {...register('name', { required: 'Name is required' })}
                  className="input input-bordered w-full"
                  placeholder="Full Name"
                />
                {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="label"><span className="label-text">Email</span></label>
                <input
                  type="email"
                  {...register('email', {
                    required: 'Email is required',
                    pattern: {
                      value: /^\S+@\S+\.\S+$/,
                      message: 'Invalid email address',
                    },
                  })}
                  className="input input-bordered w-full"
                  placeholder="you@example.com"
                />
                {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
              </div>

              {/* Photo URL */}
              <div>
                <label className="label"><span className="label-text">Photo URL</span></label>
                <input
                  type="text"
                  {...register('photo', {
                    required: 'Photo URL is required',
                    pattern: {
                      value: /^(https?:\/\/.*\.(?:png|jpg|jpeg|webp|gif))$/i,
                      message: 'Invalid image URL',
                    },
                  })}
                  className="input input-bordered w-full"
                  placeholder="https://yourphoto.com/photo.jpg"
                />
                {errors.photo && <p className="text-red-500 text-sm">{errors.photo.message}</p>}
              </div>

              {/* Password */}
              <div>
                <label className="label"><span className="label-text">Password</span></label>
                <input
                  type="password"
                  {...register('password', {
                    required: 'Password is required',
                    minLength: {
                      value: 6,
                      message: 'Password must be at least 6 characters',
                    },
                    pattern: {
                      value: /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/,
                      message: 'Must include uppercase, lowercase, and at least 6 characters',
                    },
                  })}
                  className="input input-bordered w-full"
                  placeholder="Password"
                />
                {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
              </div>

              <button type="submit" className="btn btn-primary w-full mt-2">Sign Up</button>
            </form>

            <div className="divider">OR</div>
            <SocialLogin />

            <p className="text-center text-sm mt-4">
              Already have an account?{' '}
              <Link to={"/login" } className="link link-hover text-pink-600">Login here</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
