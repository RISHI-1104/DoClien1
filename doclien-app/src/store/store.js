import { configureStore } from '@reduxjs/toolkit';
import onboardingReducer from './onboardingSlice';
import inventoryReducer from './inventorySlice';

export const store = configureStore({
  reducer: {
    onboarding: onboardingReducer,
    inventory: inventoryReducer,
  },
});

export default store;
