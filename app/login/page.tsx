"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/Client"

export default function LoginPage(){

const router = useRouter()

const [email,setEmail] = useState("")
const [password,setPassword] = useState("")
const [loading,setLoading] = useState(false)

const handleLogin = async () => {

if(!email || !password){
alert("Enter email and password")
return
}

setLoading(true)

const { error } = await supabase.auth.signInWithPassword({
email,
password
})

setLoading(false)

if(error){
alert(error.message)
}else{
router.push("/dashboard")
}

}

const handleForgotPassword = async () => {

if(!email){
alert("Please enter your email first")
return
}

const { error } = await supabase.auth.resetPasswordForEmail(email)

if(error){
alert(error.message)
}else{
alert("Password reset email sent. Check your inbox.")
}

}

return(

<div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100">

<div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">

<h1 className="text-3xl font-bold text-center mb-6">
Sign In
</h1>

<input
type="email"
placeholder="Email"
className="w-full border rounded-lg p-3 mb-4"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
placeholder="Password"
className="w-full border rounded-lg p-3 mb-2"
value={password}
onChange={(e)=>setPassword(e.target.value)}
/>

<div className="text-right mb-4">
<button
type="button"
onClick={handleForgotPassword}
className="text-sm text-indigo-600 hover:underline"
>
Forgot Password?
</button>
</div>

<button
onClick={handleLogin}
className="w-full py-3 rounded-lg bg-gradient-to-r from-indigo-500 to-pink-500 text-white font-semibold"
>
{loading ? "Signing in..." : "Login"}
</button>

<p className="text-center mt-4 text-sm">
Don't have an account?{" "}
<a href="/signup" className="text-indigo-600 hover:underline">
Sign Up
</a>
</p>

</div>

</div>

)

}