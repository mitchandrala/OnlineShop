import { Button, Card, TextInput } from "@mantine/core"
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { forgotPasswordSchema, type ForgotPasswordData } from "../schemas/authSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { forgotPassword } from "../redux/slices/authSlice";
import toast from "react-hot-toast";
import ROUTES from "../api/routes";
import { useAppDispatch, useAppSelector } from "../redux/hooks/hooks";

const ForgotPassword = () => {

    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const {loading} = useAppSelector((state)=> state.auth);

    const {
        register,
        handleSubmit,
        formState: { errors },
      } = useForm<ForgotPasswordData>({resolver: zodResolver(forgotPasswordSchema),});

    const onSubmit = async (values: ForgotPasswordData) => {
        const result = await dispatch(forgotPassword(values.email));
        console.log(result)

        if(forgotPassword.fulfilled.match(result)){
            toast.success("Email verified");
            navigate(ROUTES.RESET_PASSWORD);
        }

        if(forgotPassword.rejected.match(result)){
            toast.error(result.payload as string);
        }
    };
  return (
    <>
    {/* <div>
       forgot password page
    </div> */}

    <div className="flex h-130 justify-center items-center bg-[#F3F4F6]">
       
        <Card className="h-70 w-90 flex flex-col items-center gap-4"  shadow="xl" padding="xl" component="div">

           <Card.Section>
              <div className="text-2xl text-center mt-9 font-semibold">Forgot Password</div>
            </Card.Section>

            <form className="w-full flex flex-col items-center gap-2" onSubmit={handleSubmit(onSubmit)}>
              <Card.Section>
                <TextInput withAsterisk label="Email"  className="w-60 my-2" placeholder="Enter email" {...register("email")} error={errors.email?.message}/>
              </Card.Section>

              <Card.Section className="w-[82%]">
                <Button className="mt-3 rounded-2xl" radius="md" fullWidth type="submit" loading={loading}>Send Email</Button>
              </Card.Section>
            </form>

        </Card>
      </div>
    </>
  )
}

export default ForgotPassword
