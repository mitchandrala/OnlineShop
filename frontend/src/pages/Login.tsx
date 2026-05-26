import { Button, Card, PasswordInput, TextInput,} from "@mantine/core"
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginFormData,} from "../schemas/authSchema";
import { Link, useNavigate } from "react-router-dom"
import type { AppDispatch, RootState} from "../Type/types";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../redux/slices/authSlice";
import toast from "react-hot-toast";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const {loading} = useSelector((state: RootState)=> state.auth);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({resolver: zodResolver(loginSchema),});

  const onSubmit = async (values: LoginFormData) => {
    const result = await dispatch(loginUser(values));
    console.log(result)
    console.log(loginUser.fulfilled)

    if (loginUser.fulfilled.match(result)) {
      toast.success("Login successful");
      navigate("/");
    }

    if (loginUser.rejected.match(result)) {
      toast.error(result.payload as string);
    }
  };

  return (
    <>
    {/* <Navbar /> */}
      {/* <h5 className="text-3xl text-center mt-6">Login Page</h5> */}
      <div className=" bg-[#F3F4F6]">
         {/* {(error && !isAuthenticated) ? <div className="text-center h-5  pt-2 text-red-600">{error}</div> : <div className="h-5  pt-2"></div>} */}
      
      <div className="flex h-130 justify-center items-center bg-[#F3F4F6]">
       
        <Card className="h-110 w-90 flex flex-col items-center gap-4"  shadow="xl" padding="xl" component="div">

           <Card.Section>
              <div className="text-2xl text-center mt-9 font-semibold">Login</div>
            </Card.Section>

            <form className="w-full flex flex-col items-center gap-2"
            onSubmit={handleSubmit(onSubmit)}
            >
              <Card.Section>
                <TextInput withAsterisk label="Email"  className="w-60 my-4" placeholder="Enter email" {...register("email")} error={errors.email?.message}/>
                <PasswordInput withAsterisk className="mt-4" label="Password" placeholder="Entert password" {...register("password")} error={errors.password?.message}/>
              </Card.Section>
            
              <Card.Section>
                <Link to="/forgot-password" ><div className=" relative left-15 text-sm hover:cursor-pointer hover:underline">Forgot Password?</div></Link>
              </Card.Section>

              <Card.Section className="w-[82%]">
                <Button className="mt-3 rounded-2xl" radius="md" fullWidth type="submit" loading={loading}>Login</Button>
              </Card.Section>

            </form>

            <Card.Section>
              <div className="text-sm text-center">Don't have an account? <Link className="cursor-pointer hover:underline" to="/signup">Sign Up</Link></div>
            </Card.Section>

        </Card>
      </div>
      </div>
      {/* <Footer  /> */}
    </>
  )
}

export default Login
