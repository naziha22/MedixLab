import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";


//get analyse 
export const getAnalyse = createAsyncThunk(
  "analyse/get",
  async () => {
    try {
      let result = await axios.get(
        `http://localhost:5000/analyse/all/`,
      );
      console.log(result);
      return result.data;
    } catch (error) {
      console.log(error);
    }
  }
);

export const createAnalyse = createAsyncThunk(
  "analyse/create",
  async (newAnalyse) => {
    try {
      let result = await axios.post(
        `http://localhost:5000/analyse/create`,
        newAnalyse
      );
      console.log(result);
      return result.data;
    } catch (error) {
      console.log(error);
    }
  }
);
export const updateAnalyse = createAsyncThunk(
  "analyse/update",
  async (updatedAnalyse) => {
    try {
      let result = await axios.put(
        `http://localhost:5000/analyse/update/${updatedAnalyse.id}`,
        updatedAnalyse
      );
      console.log(result);
      return result.data;
    } catch (error) {
      console.log(error);
    }
  }
);
export const deleteAnalyse = createAsyncThunk(
  "analyse/delete",
  async (id) => {
    try {
      let result = await axios.delete(
        `http://localhost:5000/analyse/delete/${id}`
      );
      console.log(result);
      return id;
    } catch (error) {
      console.log(error);
    }
  }
);






const initialState = {
  analyse: null,
  status: null,
};

export const analyseSlice = createSlice({
  name: "analyse",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
   
    // ------------------ GET PACK---------------------------
    builder
      .addCase(getAnalyse.pending, (state) => {
        state.status = "loading";
      })
      .addCase(getAnalyse.fulfilled, (state, action) => {
        state.status = "fulfilled";
        state.analyse = action.payload?.analyses;
      })
      .addCase(getAnalyse.rejected, (state) => {
        state.status = "failed";
      });

      builder
      .addCase(createAnalyse.pending, (state) => {
        state.status = "loading";
      })
      .addCase(createAnalyse.fulfilled, (state, action) => {
        state.status = "fulfilled";
        // Ajoutez la nouvelle analyse à la liste des analyses existantes
        state.analyse.push(action.payload?.newAnalyse);
      })
      .addCase(createAnalyse.rejected, (state) => {
        state.status = "failed";
      });
      builder
  .addCase(updateAnalyse.pending, (state) => {
    state.status = "loading";
  })
  .addCase(updateAnalyse.fulfilled, (state, action) => {
    state.status = "fulfilled";
    // Mettre à jour l'analyse dans la liste des analyses existantes
    const index = state.analyse.findIndex((a) => a.id === action.payload?.updatedAnalyse.id);
    if (index !== -1) {
      state.analyse[index] = action.payload?.updatedAnalyse;
    }
  })
  .addCase(updateAnalyse.rejected, (state) => {
    state.status = "failed";
  });
  },
      
  },
);

export default analyseSlice.reducer;
