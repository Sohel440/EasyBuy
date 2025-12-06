import { createSlice } from '@reduxjs/toolkit';
import { ForgotPasswordThunk, loadUser, logoutForReact, resetPasswordThunk, updatePasswordThunk, updateUserThunk, userLogin, userRegister } from './userAsyncThunk.js';

const initialState = {
  user:localStorage.getItem('user')? JSON.parse(localStorage.getItem('user')):null,
  loading: false,
  error: null,
  success: false,
  isAuthenticated: localStorage.getItem('isAuthenticated') ==='true',
  message:null
};

const userSlice = createSlice({
  name: "User",
  initialState,
  reducers: {
    removeError: (state) => {
      state.error = null;
    },
    removeSuccess: (state) => {
      state.success = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(userRegister.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(userRegister.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.isAuthenticated = true;
        state.user = action.payload.user || null;
        state.success = action.payload.success;

        localStorage.setItem('user', JSON.stringify(action.payload.user));
        localStorage.setItem('isAuthenticated',JSON.stringify(state.isAuthenticated));

      })
      .addCase(userRegister.rejected, (state, action) => {
        state.loading = false;
        state.isAuthenticated = false;
        state.user = null;
        state.error =
          action.payload?.message ||
          action.payload ||
          "Registration failed";
        state.success = false;
      });

    builder
      .addCase(userLogin.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(userLogin.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.isAuthenticated = true;
        state.user = action.payload.user || null;
        state.success = action.payload.success;

        localStorage.setItem('user', JSON.stringify(action.payload.user));
        localStorage.setItem('isAuthenticated',JSON.stringify(state.isAuthenticated));
      })
      .addCase(userLogin.rejected, (state, action) => {
        state.loading = false;
        state.isAuthenticated = false;
        state.user = null;
        state.error =
          action.payload?.message ||
          action.payload ||
          "Login failed";
        state.success = false;
      });


    builder
      .addCase(loadUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadUser.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.isAuthenticated = true;
        state.user = action.payload.user || null;

        localStorage.setItem('user', JSON.stringify(action.payload.user));
        localStorage.setItem('isAuthenticated',JSON.stringify(state.isAuthenticated));
      })
      .addCase(loadUser.rejected, (state, action) => {
        state.loading = false;
        state.isAuthenticated = false;
        state.user = null;
        state.error =
          action.payload?.message ||
          action.payload ||
          "Load user failed";
        state.success = false;

        if(action.payload?.statusCode===401){
          state.user = null;
          state.isAuthenticated= false;
          localStorage.removeItem('user');
          localStorage.removeItem('isAuthenticated');
        }


      });

      //logout 
    builder
      .addCase(logoutForReact.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(logoutForReact.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.isAuthenticated = false;
        state.user = null

        localStorage.removeItem('user');
        localStorage.removeItem('isAuthenticated');
      })
      .addCase(logoutForReact.rejected, (state, action) => {
        state.loading = false;
        // state.isAuthenticated = false;
        // state.user = null;
        state.error =
          action.payload?.message ||
          action.payload ||
          "logout user failed";
        // state.success = false;
      });
      
    builder
      .addCase(updateUserThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateUserThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.isAuthenticated = true;
        state.user = action.payload?.user || null;
        state.success = action.payload?.success||null;
        state.message =action.payload?.message || null;
        
        
      })
      .addCase(updateUserThunk.rejected, (state, action) => {
        state.loading = false;
        // state.isAuthenticated = false;
        // state.user = null;
        state.error =
          action.payload?.message ||
          action.payload ||
          "Error in user Update";
        // state.success = false;
      });
      //update password
    builder
      .addCase(updatePasswordThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updatePasswordThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.success = action.payload?.success||null;
      })
      .addCase(updatePasswordThunk.rejected, (state, action) => {
        state.loading = false;
        // state.isAuthenticated = false;
        // state.user = null;
        state.error =
          action.payload?.message ||
          action.payload ||
          "Password Update failed";
        // state.success = false;
      });

      // forget
    builder
      .addCase(ForgotPasswordThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(ForgotPasswordThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.success = action.payload?.success||null;
        state.message = action.payload?.message
      })
      .addCase(ForgotPasswordThunk.rejected, (state, action) => {
        state.loading = false;
        // state.isAuthenticated = false;
        // state.user = null;
        state.error =
          action.payload?.message ||
          action.payload ||
          "Email send failed";
        // state.success = false;
      });

            // reset password
    builder
      .addCase(resetPasswordThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(resetPasswordThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.success = action.payload?.success||null;
        state.user  = null,
        state.isAuthenticated= false,
        state.message = action.payload?.message
      })
      .addCase(resetPasswordThunk.rejected, (state, action) => {
        state.loading = false;
        // state.isAuthenticated = false;
        // state.user = null;
        state.error =
          action.payload?.message ||
          action.payload ||
          "Reset password failed";
        // state.success = false;
      });



  },
});

export const { removeError, removeSuccess } = userSlice.actions;
export default userSlice.reducer;
