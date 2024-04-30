import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { login } from '../../utils'
import { urlBakend } from '../constatnt'
//register
export const userRegister = createAsyncThunk("user/register", async (user) => {
  try {
    let result = await axios.post(`${urlBakend}/user/register`, user);
    // console.log(result.data)
    return result.data;
  } catch (error) {
    console.log(error);
  }
});
//activate accounte
export const activateAccount = createAsyncThunk(
  "user/verify-account",
  async ({ token }) => {
    try {
      let result = axios.post(
        `${urlBakend}/user/verify-account/${token}`
      );
      return result;
    } catch (error) {
      console.log(error);
    }
  }
);
//login
export const userLogin = createAsyncThunk("user/login", async (user) => {
  try {
    let result = await axios.post(`${urlBakend}/user/login`, user);
    // console.log(result.data)
    if (result.data.storage) {
      login(result.data);
    }
    return result.data;
  } catch (error) {
    console.log(error);
  }
});
//current user
export const userCurrent = createAsyncThunk("user/current", async () => {
  try {
    let result = await axios.get(`${urlBakend}/user/current`, {
      headers: {
        Authorization: localStorage.getItem("token"),
      },
    });
    // console.log(result.data)
    return result.data;
  } catch (error) {
    console.log(error);
  }
});
export const getusers = createAsyncThunk("user/getall", async () => {
  try {
    let result = await axios.get(`${urlBakend}/user/all`);
    console.log(result.data.users);
    return result?.data?.users;
    // console.log(result.data.data.users)
  } catch (error) {
    console.log(error);
  }
});

//forgot password
export const Forgot_password = createAsyncThunk(
  "user/forgot-password",
  async (email) => {
    try {
      let result = await axios.post(
        `${urlBakend}/user/forgot-password`,
        email
      );
      // console.log(result.data)
      return result.data;
    } catch (error) {
      console.log(error);
    }
  }
);
//reset password
export const resetpassword = createAsyncThunk(
  "user/reset-password",
  async ({ token, password }) => {
    try {
      const response = await axios.post(
        `${urlBakend}/user/reset-password/${token}`,
        { password }
      );
      return response.data;
    } catch (error) {
      console.log(error);
      throw error; // Re-throw the error to propagate it to the Redux store
    }
  }
);

const initialState = {
  user: null,
  status: null,
  users: null,
};
export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    logout: (state, action) => {
      state.user = null;
      localStorage.removeItem("token");
    },
  },
  extraReducers: (builder) => {
    // register extra reducers
    builder
      .addCase(userRegister.pending, (state) => {
        state.status = "loading";
      })
      .addCase(userRegister.fulfilled, (state, action) => {
        state.status = "success";
        state.user = action.payload.user;
        localStorage.setItem("token", action.payload.token);
      })
      .addCase(userRegister.rejected, (state) => {
        state.status = "fail";
      });
    // verify-account extra reducers
    builder
      .addCase(activateAccount.pending, (state) => {
        state.status = "loading";
      })
      .addCase(activateAccount.fulfilled, (state, action) => {
        state.status = "success";
        state.user = action.payload.user;
        // localStorage.setItem("token", action.payload.token);
      })
      .addCase(activateAccount.rejected, (state) => {
        state.status = "fail";
      });
    //forgot password
    builder
      .addCase(Forgot_password.pending, (state) => {
        state.status = "loading";
      })
      .addCase(Forgot_password.fulfilled, (state, action) => {
        state.status = "success";
        state.user = action.payload.user;
        localStorage.setItem("token", action.payload.token);
      })
      .addCase(Forgot_password.rejected, (state) => {
        state.status = "fail";
      });

    // resetpassword extra reducers
    builder
      .addCase(resetpassword.pending, (state) => {
        state.status = "loading";
      })
      .addCase(resetpassword.fulfilled, (state, action) => {
        state.status = "success";
        state.resetStatus = action.payload.status;
        // localStorage.setItem("token", action.payload.token);
      })
      .addCase(resetpassword.rejected, (state) => {
        state.status = "fail";
      });
    // login extra reducers
    builder
      .addCase(userLogin.pending, (state) => {
        state.status = "loading";
      })
      .addCase(userLogin.fulfilled, (state, action) => {
        state.status = "success";
        console.log("=========", action.payload);

        // Check if 'user' and 'token' properties exist in action.payload
        if (action.payload && action.payload.user && action.payload.token) {
          state.user = action.payload.user;
          localStorage.setItem("token", action.payload.token);
        } else {
          console.error("Invalid payload structure:", action.payload);
          // Optionally handle the error or set state to an appropriate value
        }

        return state;
      })

      .addCase(userLogin.rejected, (state) => {
        state.status = "fail";
      });

    builder
      // current user cases
      .addCase(userCurrent.pending, (state) => {
        state.status = "loading";
      })
      .addCase(userCurrent.fulfilled, (state, action) => {
        state.status = "success";
        state.user = action.payload?.user;
      })
      .addCase(userCurrent.rejected, (state) => {
        state.status = "fail";
      });

    builder
      // all  user
      .addCase(getusers.pending, (state) => {
        state.status = "loading";
      })
      .addCase(getusers.fulfilled, (state, action) => {
        state.status = "success";
        state.users = action.payload;
      })
      .addCase(getusers.rejected, (state) => {
        state.status = "fail";
      });
  },
});

export const updateUserProfilePicture = (newPictureUrl) => {
  // Suppose que vous avez un slice avec un state contenant les informations de l'utilisateur
  // Dans cet exemple, nous supposons que le state contient un champ `profilePictureUrl` pour l'URL de l'image de profil

  return (dispatch, getState) => {
    // Obtenez l'ID de l'utilisateur à partir du state si nécessaire
    const userId = getState().user.id;

    // Mettez à jour l'URL de l'image de profil dans la base de données ou où vous stockez les informations de l'utilisateur
    // Ici, nous simulons juste la mise à jour en changeant l'URL de l'image dans le state
    dispatch(setProfilePictureUrl({ userId, newPictureUrl }));
  };
};

const setProfilePictureUrl = (payload) => ({
  type: 'user/setProfilePictureUrl',
  payload,
});

// Action creators are generated for each case reducer function
export const { logout } = userSlice.actions;

export default userSlice.reducer;
