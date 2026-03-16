"use client"

import { useState } from "react"
import { supabase } from "@/lib/Client"

export default function ForgotPasswordPage(){

const [email,setEmail] = useState("")
const [loading,setLoading] = useState(false)

const handleReset = async () => {

if(!email){
alert("Enter your email")
return
}

setLoading(true)

const { error } = await supabase.auth.resetPasswordForEmail(email)

setLoading(false)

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
Reset Password
</h1>

<input
type="email"
placeholder="Enter your email"
className="w-full border rounded-lg p-3 mb-4"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<button
onClick={handleReset}
className="w-full py-3 rounded-lg bg-gradient-to-r from-indigo-500 to-pink-500 text-white font-semibold"
>
{loading ? "Sending..." : "Send Reset Link"}
</button>

<p className="text-center mt-4 text-sm">
<a href="/login" className="text-indigo-600 hover:underline">
Back to Login
</a>
</p>

</div>

</div>

)

}