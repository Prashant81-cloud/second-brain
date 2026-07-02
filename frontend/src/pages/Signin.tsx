import { useForm, type SubmitHandler } from "react-hook-form"
import Button from "../components/Button"
import Input from "../components/Input"
import Label from "../components/Label"
import Brain from "../icos/Brain"
import { BACKEND_URL } from "../config"
import axios from "axios"
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"


interface Input{
    identifier:string,
    password:string
}

const url = `${BACKEND_URL}/login`

function Signin() {

    const [loading, setLoading] = useState(false)
    const {register,reset ,handleSubmit} = useForm<Input>()
    const navigate = useNavigate()

    const onSubmit:SubmitHandler<Input> = async (data) => {
    setLoading(true)
await axios.post(url, data).then((res) => {

if(res.status === 200){
;
    console.log(res.data);
setLoading(false);
    reset()
                localStorage.setItem('token', res.data.token)
    navigate('/app/dashboard')
}
}).catch((err) => {
    setLoading(false)
    console.log(err.response)
})
    }


return (
<section className="bg-gray-50 dark:bg-gray-900">
<div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">
    <div  className="flex items-center mb-6 text-2xl font-semibold text-gray-900 dark:text-white gap-2">
<Brain size="xl"/>
        Second Brain   
    </div>
    <div className="w-full bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-md xl:p-0 dark:bg-gray-800 dark:border-gray-700">
        <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
            <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">
                Sign in to your account
            </h1>
            <form className="space-y-4 md:space-y-6" onSubmit={handleSubmit(onSubmit)}>
                <div>
                    <Label  htmlFor="identifier" text="Username or Email" classname="block mb-2 text-sm font-medium text-gray-900" />
                    <Input {...register("identifier")} autoComplete="username"  type="text" id="identifier" required  placeholder="Username or Email"   />
                </div>
                <div>
                    <Label htmlFor="password" text="Your Password" classname="block mb-2 text-sm font-medium text-gray-900" />
                    <Input {...register("password")} type="password" autoComplete="current-password"  id="password" required  placeholder="••••••••"   />
                </div>
                <div className="flex items-center justify-between">
                    <div className="flex items-start">
                        <div className="flex items-center h-5">
                            <Input type="checkbox" id="remember"  placeholder=""   />
                        </div>
                        <div className="ml-3 text-sm">
                            <Label htmlFor="remember" text="Remember me" classname="text-gray-500 dark:text-gray-300" />
                        </div>
                    </div>

                </div>
<Button type="submit" dynamicStyle="hover:bg-indigo-700 hover:text-gray-100 text-md px-5 py-2 bg-indigo-600 text-white" text="Sign in" loading={loading} />
                <p className="text-sm font-light text-gray-500 dark:text-gray-400">
                    Don’t have an account yet? <Link to='/signup' className="font-medium text-indigo-600 hover:underline dark:text-indigo-500" >Signup</Link>
                </p>
            </form>
        </div>
    </div>
</div>
</section>
)
}

export default Signin