// import React from 'react'

import { Button, Card, PasswordInput } from "@mantine/core"
import { useNavigate } from "react-router-dom";
import type { AppDispatch, RootState } from "../Type/types";
import { useDispatch, useSelector } from "react-redux";
import { resetPasswordSchema, type ResetPasswordData } from "../schemas/authSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { resetPassword } from "../redux/slices/authSlice";
import toast from "react-hot-toast";
// import { useEffect } from "react";

const ResetPassword = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();
    const {loading} = useSelector((state: RootState)=> state.auth);

    const {
        register,
        handleSubmit,
        formState: { errors },
        } = useForm<ResetPasswordData>({resolver: zodResolver(resetPasswordSchema),});

    const onSubmit = async (values: ResetPasswordData) => {
        const result = await dispatch(resetPassword(values.newPassword));

        if(resetPassword.fulfilled.match(result)){
            toast.success("Password reset successful");
            navigate("/login");
        }

        if(resetPassword.rejected.match(result)){
            toast.error(result.payload as string);
        }
    };

    // useEffect(()=>{
    //     if(!resetEmail){
    //         navigate("/forgot-password")
    //     }
    // },[]);


  return (
  <>
    {/* <div>
      reset password page
    </div> */}

    <div className="flex h-130 justify-center items-center bg-[#F3F4F6]">
           
        <Card className="h-90 w-90 flex flex-col items-center gap-4"  shadow="xl" padding="xl" component="div">
    
            <Card.Section>
                <div className="text-2xl text-center mt-9 font-semibold">Reset Password</div>
            </Card.Section>
    
            <form className="w-full flex flex-col items-center gap-2" onSubmit={handleSubmit(onSubmit)}>
                <Card.Section>
                <PasswordInput withAsterisk className="mt-4 w-60" label="New Password" placeholder="Enter new password" {...register("newPassword")} error={errors.newPassword?.message}/>
                <PasswordInput withAsterisk className="mt-4 w-60" label="Confirm Password" placeholder="Re-enter new password" {...register("confirmPassword")} error={errors.confirmPassword?.message}/>
                </Card.Section>
    
                <Card.Section className="w-[82%]">
                <Button className="mt-3 rounded-2xl" radius="md" fullWidth type="submit" loading={loading}>Change Password</Button>
                </Card.Section>
            </form>
    
        </Card>
    </div>
    </>
  )
}

export default ResetPassword
