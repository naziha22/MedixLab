import {configureStore} from '@reduxjs/toolkit' 
import userSlice from './userSlice/userSlice';
import analyseSlice from './analyseSlice/analyseSlice';
import rendezvousSlice from './rendezvousSlice/rendezvousSlice';


 
export const store = configureStore({
  reducer: {
    user: userSlice,
    analyse: analyseSlice,
    rendezvous: rendezvousSlice,
  },
});

