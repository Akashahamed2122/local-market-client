import React from 'react';
import { useForm } from 'react-hook-form';
import UseAuth from '../Hooks/UseAuth';
import SocialLogin from './SocialLogin/SocialLogin';
import { toast } from 'react-toastify';
import { useNavigate, useLocation } from 'react-router';
import UseAxios from '../Hooks/UseAxios';


const Signup = () => {
  const { createUser, updateUser } = UseAuth();
  const navigate = useNavigate();
  const location = useLocation(); // location object পাচ্ছি redirection এর জন্য
  const axiosInstance = UseAxios()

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
        last_login: new Date().toISOString()


      }


      const userRes = await axiosInstance.post('/users', userInfo)
      console.log(userRes.data)





      const userCredential = await createUser(data.email, data.password);
      await updateUser({
        displayName: data.name,
        photoURL: data.photo,
      });

      toast.success("Signup successful!");
      navigate(location?.state?.from?.pathname || '/'); // আগের পেজে ফিরে যাও
    } catch (error) {
      console.error("Signup Error:", error);
      toast.error(error.message || "Signup failed");
    }
  };

  return (
    <div className="card bg-base-100 w-full max-w-sm mx-auto shadow-2xl">
      <div className="card-body">
        <h2 className="text-2xl font-semibold text-center mb-4">Sign Up</h2>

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
              placeholder="Email"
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
              placeholder="https://yourphoto.com/img.jpg"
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

        <SocialLogin />
      </div>
    </div>
  );
};

export default Signup;
