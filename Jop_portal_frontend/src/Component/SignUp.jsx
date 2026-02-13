import React from 'react'
import { Link,useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { Logo,Button,Input } from './iconPart'
const SignUp = () => {
  const { handleSubmit, register,formState:{errors,isSubmitting}} = useForm()
  const navigate=useNavigate()
  const create = async (data) => {
    // e.preventDefault();
    console.log("Fuck off");
    
    await new Promise((resolve) => setTimeout(resolve, 5000));
    console.log(data)
    // navigate("/login")
  }
  return (
     <div className="flex items-center justify-center w-full h-full min-h-screen px-4 bg-gray-200">
      <div
        className={`mx-auto w-full max-w-lg bg-gray-100 rounded-xl p-10 border border-black/10`}
      >
        <div className="mb-2 flex justify-center">
          <span className="inline-block w-full max-w-25">
            <Logo width="100%" />
          </span>
        </div>
        <h2 className="text-center text-2xl font-bold leading-tight">
          Sign up to create account
        </h2>
        <p className="mt-2 text-center text-base text-black/60">
          Already have an account?&nbsp;
          <Link
            to="/login"
            className="font-medium text-primary transition-all duration-200 hover:underline"
          >
            Sign In
          </Link>
        </p>
        <form onSubmit={handleSubmit(create)}>
          <div className="space-y-5">
            <Input
              label="Full Name: "
              placeholder="Enter your full name"
              type="text"
              {...register("name", { required: true ,
                minLength:{
                  value: 3,
                  message: "Name must be at least 3 characters long"
                }
              })}
            />
              {errors.name && <p className="text-red-600 mt-8 text-center">{errors.name.message}</p>}

            <Input
              label="Email: "
              placeholder="Enter your email"
              type="email"
              {...register("email", {
                required: true,
                validate: {
                  matchPatern: (value) =>
                    /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                    "Email address must be a valid address",
                },
              })}
            />
            <Input
              label="Password: "
              placeholder="Enter your password"
              type="password"
              {...register("password", { required: true,
                minLength: {
                  value: 8,
                  message: "Password must be at least 8 characters long"
                }
               })}
            />
            {errors.password && <p className="text-red-600 mt-8 text-center">{errors.password.message}</p>}
            <Button type="submit" className="w-full" disabled={isSubmitting}>{isSubmitting ? "isSubmitting" :"Submit"}</Button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default SignUp