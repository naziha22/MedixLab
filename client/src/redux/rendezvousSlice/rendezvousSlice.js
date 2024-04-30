import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

// Get rendezvous
export const getRendezVous = createAsyncThunk(
  "rendezvous/get",
  async () => {
    try {
      let result = await axios.get(
        `http://localhost:5000/rendezvous/all/`,
      );
      console.log(result);
      return result.data;
    } catch (error) {
      console.log(error);
    }
  }
);

export const createRendezVous = createAsyncThunk(
  "rendezvous/create",
  async (newRendezVous) => {
    try {
      let result = await axios.post(
        `http://localhost:5000/rendezvous/create`,
        newRendezVous
      );
      console.log(result);
      return result.data;
    } catch (error) {
      console.log(error);
    }
  }
);

export const updateRendezVous = createAsyncThunk(
  "rendezvous/update",
  async (updatedRendezVous) => {
    try {
      let result = await axios.put(
        `http://localhost:5000/rendezvous/update/${updatedRendezVous.id}`,
        updatedRendezVous
      );
      console.log(result);
      return result.data;
    } catch (error) {
      console.log(error);
    }
  }
);

export const deleteRendezVous = createAsyncThunk(
  "rendezvous/delete",
  async (id) => {
    try {
      let result = await axios.delete(
        `http://localhost:5000/rendezvous/delete/${id}`
      );
      console.log(result);
      return id;
    } catch (error) {
      console.log(error);
    }
  }
);

const initialState = {
  rendezVous: null,
  status: null,
};

export const rendezVousSlice = createSlice({
  name: "rendezvous",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getRendezVous.pending, (state) => {
        state.status = "loading";
      })
      .addCase(getRendezVous.fulfilled, (state, action) => {
        state.status = "fulfilled";
        state.rendezVous = action.payload?.rendezvouss;
      })
      .addCase(getRendezVous.rejected, (state) => {
        state.status = "failed";
      });

    builder
      .addCase(createRendezVous.pending, (state) => {
        state.status = "loading";
      })
      .addCase(createRendezVous.fulfilled, (state, action) => {
        state.status = "fulfilled";
        // Ajoutez le nouveau rendez-vous à la liste des rendez-vous existants
        state.rendezVous.push(action.payload?.newRendezVous);
      })
      .addCase(createRendezVous.rejected, (state) => {
        state.status = "failed";
      });

    builder
      .addCase(updateRendezVous.pending, (state) => {
        state.status = "loading";
      })
      .addCase(updateRendezVous.fulfilled, (state, action) => {
        state.status = "fulfilled";
        // Mettre à jour le rendez-vous dans la liste des rendez-vous existants
        const index = state.rendezVous.findIndex((r) => r.id === action.payload?.updatedRendezVous.id);
        if (index !== -1) {
          state.rendezVous[index] = action.payload?.updatedRendezVous;
        }
      })
      .addCase(updateRendezVous.rejected, (state) => {
        state.status = "failed";
      });

    builder
      .addCase(deleteRendezVous.pending, (state) => {
        state.status = "loading";
      })
      .addCase(deleteRendezVous.fulfilled, (state, action) => {
        state.status = "fulfilled";
        // Supprimer le rendez-vous de la liste des rendez-vous existants
        state.rendezVous = state.rendezVous.filter((r) => r.id !== action.payload);
      })
      .addCase(deleteRendezVous.rejected, (state) => {
        state.status = "failed";
      });
  },
});

export default rendezVousSlice.reducer;