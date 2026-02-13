import React, { useState } from 'react'
import {useForm} from 'react-hook-form'
import { Link } from 'react-router-dom'
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import {GoogleLogin} from "@react-oauth/google"
import { Logo,Button,Input } from './iconPart'
import {jwtDecode} from 'jwt-decode';
const Login = () => {
  const {register, handleSubmit} = useForm()
  const [error,setError]=useState("")
  const onSubmit = async (data) => {
    
    await new Promise((resolve) => setTimeout(resolve, 5000));
    console.log(data)
  }
  return (
    <div className='flex items-center justify-center w-full h-full min-h-screen px-4 bg-gray-200'>
      <div className={`mx-auto w-full max-w-lg bg-gray-100 rounded-xl p-10 border border-black/10`}>
        <div className="mb-2 flex justify-center">
                    <span className="inline-block w-full max-w-25">
                        <Logo width="100%" />
                    </span>
        </div>
        <h2 className="text-center text-2xl font-bold leading-tight">Sign in to your account</h2>
        <p className="mt-2 text-center text-base text-black/60">
                    Don&apos;t have any account?&nbsp;
                    <Link
                        to="/signup"
                        className="font-medium text-primary transition-all duration-200 hover:underline"
                    >
                        Sign Up
                    </Link>
        </p>
        {error && <p className='text-red-600 mt-8 text-center'>{error}</p>}
        <form onSubmit={handleSubmit(onSubmit)} className='mt-8'>
            <div className='space-y-5'>
                <Input
                label="Email: "
                placeholder="Enter your email"
                type="email"
                {...register("email",{required:true,
                  validate:{
                    matchPatern:(value)=>/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                        "Email address must be a valid address",
                  }
                })}
                />
                <Input
                label="Password: "
                placeholder="Enter your password"
                type="password"
                {...register("password",{required:true,})}
                />
                <label className="block mb-2 text-sm font-medium text-gray-700">Choose Role:</label>
                <select className='px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 border border-gray-200 w-full'
                  {...register("role",{required:true,})}
                >
                  <option value="">Select your role</option>
                  <option value="User">User</option>
                  <option value="Recruiter">Recruiter</option>
                  <option value="Admin">Admin</option>
                </select>
                <div className='flex flex-col items-center justify-center'>
                  <div>
                    <Button  type='submit'>
                    Sign In
                  </Button>
                  </div>
                  <h2 className='font-semibold mt-1'> 
                    OR
                  </h2>
                  <div className='flex items-center justify-between space-x-4 mt-2'>
                   
                     <GoogleLogin
                    className='hover:cursor-pointer bg-[#4285F4] p-2 rounded-full'
                    type='icon'
                    shape='circle'
                      onSuccess={credentialResponse => {
                        console.log(credentialResponse);
                        const decoded = jwtDecode(credentialResponse.credential);
                        console.log(decoded);
                      }}
                      onError={() => {
                        console.log('Login Failed');
                      }}
                    />
                   
                    <Link
                      to="/forgot-password"
                      className="font-medium text-primary transition-all duration-200 hover:underline"
                    >
                      <FaGithub />
                    </Link> 
                  </div>
                  <div>
                      <Link
                      to="/forgot-password"
                      className="font-medium text-primary transition-all duration-200 hover:underline"
                      >
                      Forgot your password?
                     </Link>
                     <h2 className='inline-block mx-2'>|</h2>
                     <Link to="/signUp"
                      className="font-medium text-primary transition-all duration-200 hover:underline"
                     >Create new account
                     </Link>
                  </div>
                  
                </div>

            </div>
        </form>
    </div>
  </div>
  )
}

export default Login