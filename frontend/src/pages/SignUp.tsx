import { Button, Card, PasswordInput, TextInput } from "@mantine/core"
import { useForm,} from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import type { AppDispatch, RootState,} from "../Type/types";
import { registerSchema,type RegisterFormData,} from "../schemas/authSchema";
import { useDispatch, useSelector } from "react-redux";
import { registerUser} from "../redux/slices/authSlice";
import toast from "react-hot-toast";

const SignUp = () => {

  const {loading} = useSelector((state: RootState)=> state.auth);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({resolver: zodResolver(registerSchema),});

  const onSubmit = async (values: RegisterFormData) => {
    const result = await dispatch(registerUser(values));

    if (registerUser.fulfilled.match(result)) {
      toast.success("Registration successful");
      navigate("/login");
    }

    if (registerUser.rejected.match(result)) {
      toast.error(result.payload as string);
    }
  };

 
  return (
    <div>
      <div className=" bg-[#F3F4F6]">
         {/* {(error && !isAuthenticated) ? <div className="text-center h-9  pt-2 text-red-600">{error}</div> : <div className="h-9  pt-2"></div>} */}
         
        {/* <h5 className="text-3xl text-center mt-6">Sign Up Page</h5> */}
        <div className="flex h-130 justify-center items-center bg-[#F3F4F6]">
                <Card className="h-120 w-90 flex flex-col items-center gap-4"  shadow="xl" padding="xl" component="div">
        
                   <Card.Section>
                      <div className="text-2xl text-center mt-9 font-semibold">Sign Up</div>
                    </Card.Section>
        
                    <form className="w-full flex flex-col items-center gap-2"
                    onSubmit={handleSubmit(onSubmit)}
                    >
                      <Card.Section>
                        <TextInput withAsterisk label="Name" className="w-60 my-1" placeholder="Enter name" {...register("name")} error={errors.name?.message}/>
                        <TextInput withAsterisk label="Email"  className="w-60 my-4" placeholder="Enter email" {...register("email")} error={errors.email?.message}/>
                        <PasswordInput withAsterisk className="mt-4" label="Password" placeholder="Entert password" {...register("password")} error={errors.password?.message}/>
                      </Card.Section>
        
                      <Card.Section className="w-[82%]">
                        <Button className="mt-3 rounded-2xl" radius="md" fullWidth type="submit" loading={loading}>Sign Up</Button>
                      </Card.Section>
        
                    </form>
        
                    <Card.Section>
                      <div className="text-sm text-center">Already have an account? <Link className="cursor-pointer hover:underline" to="/login">Login</Link></div>
                    </Card.Section>
        
                </Card>
              </div>
              </div>
    </div>
  )
}

export default SignUp
