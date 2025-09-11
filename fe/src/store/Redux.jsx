
import { createSlice, configureStore } from "@reduxjs/toolkit";

const  emailSlice = createSlice({
    name:"totalEmail",
    initialState:{totalUnreadEmail:0},
    reducers:{
        displayTotalEmail : (state,action)=>{
            state.totalUnreadEmail = action.payload;
        },
    }
})

const impSlice = createSlice({
    name:"impCount",
    initialState:{totalImpEmail:0},
    reducers:{
        displayImpCount:(state,action)=>{
            state.totalImpEmail = action.payload;
        }
    }
})
const openEmailSlice = createSlice({
    name:"openEmail",
    initialState:{selectedEmailItem:[]},
    reducers:{
        EmailData:(state,action)=>{
            state.selectedEmailItem = action.payload;
        }
    }
})

const inboxSlice = createSlice({
    name:"inbox",
    initialState:{inboxToggle:false},
    reducers:{
        TogglerFun:(state,action)=>{
            state.inboxToggle = action.payload;
        }
    }
})

const authSlice = createSlice({
    name:"auth",
    initialState:{auth:false},
    reducers:{
        onLogin:(state,action)=>{
            state.auth = true;
        },
        onLogout:(state,action)=>{
            state.auth = false;
        },
        toggleLogin:(state,action)=>{
            state.auth = !state.auth;
        }
    }
})

const store = configureStore({
    reducer:{
        TotalEmailCount:emailSlice.reducer,
        TotalImpCount:impSlice.reducer,
        selectedEmailData:openEmailSlice.reducer,
        inboxToggler:inboxSlice.reducer,
        LoginStore:authSlice.reducer,
    }
})


export const TotalEmailActions = emailSlice.actions;
export const TotalImpActions = impSlice.actions;
export const selectedEmailActions = openEmailSlice.actions;
export const inboxActions = inboxSlice.actions;
export const LoginActions = authSlice.actions;

export default store