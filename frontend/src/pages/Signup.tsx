import { useState } from "react";
import Button from "../components/Button";
import Input from "../components/Input";
import Label from "../components/Label";
import Brain from "../icos/Brain";
import { useForm, type SubmitHandler } from "react-hook-form"
import api from "../utils/api";
import { BACKEND_URL } from "../config";
import { Link, useNavigate } from "react-router-dom";

type Input = {
firstname:string,
lastname:string,
username:string,
email:string,
password:string
}

const url = `${BACKEND_URL}/register`


function Signup() {


    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    const {register,reset ,handleSubmit} = useForm<Input>()
    const onSubmit:SubmitHandler<Input> = async (data) => {
        setLoading(true);
        await api.post(url, {
            fullname:{
                firstname:data.firstname,
                lastname:data.lastname
            },
            email:data.email,
            password:data.password,
            username:data.username
        }).then((res) => {
            console.log(res);
            if(res.status===201){
                setLoading(false);
                reset()
                localStorage.setItem('token', res.data.token)
                navigate('/app/dashboard')
            }
        }).catch((error)=>{
console.log(error.response.message)
setLoading(false)
        })
    }


return (
    <section className="bg-gray-50 dark:bg-gray-900">
    <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">
        <div className="flex items-center mb-6 text-2xl font-semibold text-gray-900 gap-2">
        <Brain size="xl" />
        Second Brain
        </div>

        <div className="w-full bg-white rounded-lg shadow md:mt-0 sm:max-w-md xl:p-0">
        <div className="p-6 space-y-5 sm:p-8">
            <h1 className="text-2xl font-bold text-gray-900">
            Create your account
            </h1>

            <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
            <div>
                <Label
                htmlFor="firstname"
                text="First Name"
                classname="block mb-2 text-sm font-medium text-gray-900"
                />
                <Input
                type="text"
                id="firstname"
                placeholder="Enter your first name"
                required
                {...register("firstname")}
                />
            </div>

            <div>
                <Label
                htmlFor="lastname"
                text="Last Name"
                classname="block mb-2 text-sm font-medium text-gray-900"
                />
                <Input
                type="text"
                id="lastname"
                placeholder="Enter your last name"
                required
                {...register("lastname")}
                />
            </div>

            <div>
                <Label
                htmlFor="username"
                text="Username"
                classname="block mb-2 text-sm font-medium text-gray-900"
                />
                <Input
                type="text"
                id="username"
                placeholder="Choose a username"
                required
                {...register("username")}
                />
            </div>

            <div>
                <Label
                htmlFor="email"
                text="Email"
                classname="block mb-2 text-sm font-medium text-gray-900"
                />
                <Input
                type="email"
                id="email"
                placeholder="name@example.com"
                required
                {...register("email")}
                />
            </div>

            <div>
                <Label
                htmlFor="password"
                text="Password"
                classname="block mb-2 text-sm font-medium text-gray-900"
                />
                <Input
                type="password"
                id="password"
                placeholder="••••••••"
                required
                {...register("password")}
                />
            </div>

            <Button
                type="submit"
                dynamicStyle="hover:bg-blue-700 hover:text-gray-100 text-md px-5 py-2 bg-blue-600 text-white"
                text="Sign Up"
                loading={loading}
            />

            <p className="text-sm text-gray-500">
                Already have an account?{" "}

<Link className="font-medium text-blue-600 hover:underline" to="/signin">Sign in</Link>

            </p>
            </form>
        </div>
        </div>
    </div>
    </section>
);
}

export default Signup;
