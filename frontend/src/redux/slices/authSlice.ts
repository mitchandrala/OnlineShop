import { createSlice,createAsyncThunk } from "@reduxjs/toolkit";
import bcrypt from "bcryptjs"
import type { CurrentUserType, LoginUserType, RegisterUserType, RootState, UserType } from "../../Type/types";

interface AuthState {
    user: CurrentUserType | null,
    users: UserType[],
    error: string | null,
    loading: boolean,
    resetEmail: string | null;
}

const initialState: AuthState = {
    user: null,
    users: [],
    error: null,
    loading: false,
    resetEmail: null,
}

export const registerUser = createAsyncThunk(
    "auth/registerUser",
    async (values: RegisterUserType,{ rejectWithValue, getState }) => {
        try {
            const state = getState() as RootState;
             const users = state.auth.users;
            // const users = JSON.parse(localStorage.getItem("users") || "[]");
            const existingUser = users.find((user: UserType) => user.email === values.email);
            
            if (existingUser) {
                return rejectWithValue("User already exists");
            }

            const hashedPassword = bcrypt.hashSync(values.password, 10);
            const newUser = {...values,password: hashedPassword,};

            // users.push(newUser);
            // localStorage.setItem("users",JSON.stringify(users));

            return newUser;
        } catch (error) {
            return rejectWithValue("Something went wrong");
        }
    }
);

export const loginUser = createAsyncThunk(
    "auth/loginUser",
    async ( values: LoginUserType,{ rejectWithValue,getState }) => {
        try {
            const state = getState() as RootState;
            const users = state.auth.users;
            // const users = JSON.parse(localStorage.getItem("users") || "[]");
            const findUser = users.find((user: UserType) => user.email === values.email);

            if (!findUser) {
                return rejectWithValue("User does not exist");
            }

            const matchPassword = bcrypt.compareSync(values.password,findUser.password);

            if (!matchPassword) {
                return rejectWithValue("Invalid email or password");
            }

            const loggedInUser = { name: findUser.name, email: findUser.email,};
            // localStorage.setItem("currentUser",JSON.stringify(loggedInUser));

            return loggedInUser;
        } catch (error) {
            return rejectWithValue("Something went wrong");
        }
    }
);

export const forgotPassword  = createAsyncThunk(
    "auth/forgotPassword",
    async(email: string, {rejectWithValue, getState}) => {
        try {
            const state = getState() as RootState;
            const users = state.auth.users;

            const existingUser = users.find((user: UserType) => user.email === email);

            if (!existingUser) {
                return rejectWithValue("No accound found with this email.");
            }

            return email;
        } catch (error) {
            return rejectWithValue("Something went wrong");
        }
    }
);

export const resetPassword = createAsyncThunk(
    "auth/resetPassword",
    async(newPassword: string, {rejectWithValue,getState}) =>{
        try {
            const state = getState() as RootState;
            const users = state.auth.users;
            const resetEmail = state.auth.resetEmail;

            if (!resetEmail) {
                return rejectWithValue("Unauthorized access");
            }
                        
            const findUser = users.find((user: UserType) => user.email === resetEmail);

            if (!findUser) {
                return rejectWithValue("User not found");
            }

            const matchPassword = bcrypt.compareSync(newPassword,findUser?.password);

            if(matchPassword){
                return rejectWithValue("New Password matches with old password, Try another password.")
            }

            const hashedPassword = bcrypt.hashSync(newPassword,10);

            return {resetEmail,hashedPassword};
        } catch (error) {
            return rejectWithValue("Something went wrong");
        }
    }
)


const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        logout(state){
            state.user = null;
            state.error = null;
            // localStorage.removeItem("currentUser");
        },
        clearError(state){
            state.error = null;
        },  
    },
    extraReducers: (builder) => {
        builder
        .addCase(registerUser.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
        
        .addCase(registerUser.fulfilled, (state,action) => {
            state.loading = false;
            state.users.push(action.payload)
        })

        .addCase(registerUser.rejected, (state, action) => {
            state.loading = false;
            state.error =
            action.payload as string;
        })


        .addCase(loginUser.pending, (state) => {
            state.loading = true;
            state.error = null;
        })

        .addCase(loginUser.fulfilled, (state, action) => {
            state.loading = false;
            state.user = action.payload;
        })

        .addCase(loginUser.rejected, (state, action) => {
            state.loading = false;
            state.error =
            action.payload as string;
        })

        .addCase(forgotPassword.pending, (state) => {
            state.loading = true;
            state.error = null;
        })

        .addCase(forgotPassword.fulfilled, (state, action) => {
            state.loading = false;
            state.resetEmail = action.payload;
        })

        .addCase(forgotPassword.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string;
        })

        .addCase(resetPassword.pending, (state) => {
            state.loading = true;
            state.error = null;
        })

        .addCase(resetPassword.fulfilled, (state, action) => {
            state.loading = false;

            state.users = state.users.map((user) =>
                user.email === action.payload.resetEmail ? {...user,password: action.payload.hashedPassword}:user);

            state.resetEmail = null;
        })

        .addCase(resetPassword.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string;
        });
    }
});

export const {logout, clearError,} = authSlice.actions
export default authSlice.reducer; 








