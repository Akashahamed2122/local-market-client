import React from 'react';
import { useForm } from 'react-hook-form';

const Signup = () => {
  const { register, handleSubmit } = useForm();

  const onSubmit = (data) => {
    console.log("Signup Data:", data);
    // এখানেই তুমি createUser বা API কল করতে পারো
  };

  return (
    <div className="card bg-base-100 w-full max-w-sm mx-auto shadow-2xl">
      <div className="card-body">
        <h2 className="text-2xl font-semibold text-center mb-4">Sign Up</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="label">
              <span className="label-text">Name</span>
            </label>
            <input
              type="text"
              {...register('name')}
              className="input input-bordered w-full"
              placeholder="Full Name"
              required
            />
          </div>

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
              <span className="label-text">Photo URL</span>
            </label>
            <input
              type="text"
              {...register('photo')}
              className="input input-bordered w-full"
              placeholder="https://yourphoto.com/img.jpg"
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

          <button type="submit" className="btn btn-primary w-full mt-2">Sign Up</button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
