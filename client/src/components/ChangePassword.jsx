import React from "react";
import { Navigate } from "react-router-dom";
import { useForm } from "react-hook-form"
import { useNavigate, Link } from "react-router-dom"
import { useState } from "react"
import { useChangeUserPassword, useCurrentUser } from "../hooks/authHooks";



export default function ChangePassword() {

    const { user } = useCurrentUser()

    const [showPassword, setShowPassword] = useState(false);
    const [success, setSuccess] = useState(false)
    const { register, handleSubmit, watch, formState: { errors} } = useForm({
        mode:'all'
    })


    const {mutate, isPending} = useChangeUserPassword()

    const submitNewPassword = (formdata) => {
        const {password} = formdata
        mutate({newPassword: password}, {
            onSuccess:()=>{
                setSuccess(true)
            }
        })
       
        
    }

    // When Passsword Chnage is succesful, show link to go to dashvoard

    if (success) return (
        <div>
            <p>Password updated successfully!</p>
            <Link to="/dashboard">Go to dashboard →</Link>
        </div>
    )


    if (!user.mustChangePassword) {
        return <Navigate to={'/dashboard'} replace />
    }

    return (
        
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-100 flex items-center justify-center px-4">
            <div className="w-full max-w-md">
                {/* Card */}
                <div className="bg-white rounded-3xl shadow-xl p-8 border border-slate-100">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-indigo-100 flex items-center justify-center">
                            🔒
                        </div>

                        <h1 className="text-3xl font-bold text-slate-800">
                            Create New Password
                        </h1>

                        <p className="text-slate-500 mt-2">
                            Your new password must be different from previously used
                            passwords.
                        </p>
                    </div>

                    {/* Form */}
                    <form
                        onSubmit={handleSubmit(submitNewPassword)}
                        className="space-y-5"
                    >
                        {/* Password */}
                        <div>
                            <label className="block mb-2 text-sm font-medium text-slate-700">
                                New Password
                            </label>

                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter new password"
                                className="w-full px-4 py-3 border rounded-xl outline-none transition-all focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                {...register("password", {
                                    required: "Password is required",
                                    minLength: {
                                        value: 8,
                                        message:
                                            "Password must be at least 8 characters",
                                    },
                                })}
                            />

                            {errors.password && (
                                <p className="mt-1 text-xs text-red-500">
                                    {errors.password.message}
                                </p>
                            )}
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <label className="block mb-2 text-sm font-medium text-slate-700">
                                Confirm Password
                            </label>

                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Confirm password"
                                className="w-full px-4 py-3 border rounded-xl outline-none transition-all focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                {...register("confirmPassword", {
                                    required: "Please confirm your password",
                                    validate: (value) =>
                                        value === watch("password") ||
                                        "Passwords do not match",
                                })}
                            />

                            {errors.confirmPassword && (
                                <p className="mt-1 text-xs text-red-500">
                                    {errors.confirmPassword.message}
                                </p>
                            )}
                        </div>

                        {/* Show Password */}
                        <div className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                id="showPassword"
                                onChange={() =>
                                    setShowPassword(!showPassword)
                                }
                                className="w-4 h-4"
                            />

                            <label
                                htmlFor="showPassword"
                                className="text-sm text-slate-600"
                            >
                                Show Password
                            </label>
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={isPending}
                            className="w-full bg-blue-500 hover:bg-blue-600 cursor-pointer text-white font-medium py-3 rounded-xl transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {isPending
                                ? "Changing Password..."
                                : "Change Password"}
                        </button>
                    </form>
                </div>

                {/* Footer */}
                <p className="text-center text-sm text-slate-500 mt-6">
                    Secure your account with a strong password.
                </p>
            </div>
        </div>
    )
}






