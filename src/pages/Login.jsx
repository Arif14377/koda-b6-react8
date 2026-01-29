import Input from "../components/Input"
import { useContext, useState } from "react"
import LoginContext from "../context/LoginContext"
import { useForm } from "react-hook-form"

const dataBase = [
    {
        id: 1,
        name: "Koda",
        email: "koda@mail.com",
        password: 1234
    }
]

function Login() {
    const {register, handleSubmit} = useForm()
    const [data, setData] = useState({})
    const loginSubmit = function(value) {
        setData(
            {
                email: value.email,
                password: value.password
            }
        )
        return data
    }

    dataBase.forEach(db => {
        
    })
    
    const isLogin = useContext(LoginContext)
    
    return (
        <form className="flex flex-col gap-3 px-auto justify-center items center mx-auto" onSubmit={handleSubmit(loginSubmit)}>
            <Input inputType={"email"} id={"email"} {...register("email")} placeholder={"Email Address"}/>
            <Input inputType={"password"} id={"password"} {...register("password")} placeholder={"Password"}/>
            <button type="submit" className="bg-black text-white h-8 w-100 rounded-lg">Login</button>
        </form>
    )
}

export default Login