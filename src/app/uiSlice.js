import {createSlice} from '@reduxjs/toolkit';
const slice=createSlice({name:'ui',initialState:{expanded:{},editingId:null},reducers:{toggleComments:(s,{payload})=>{s.expanded[payload]=!s.expanded[payload];},openEditor:(s,{payload})=>{s.editingId=payload;},closeEditor:s=>{s.editingId=null;},forgetPost:(s,{payload})=>{delete s.expanded[payload];if(s.editingId===payload)s.editingId=null;}}});
export const {toggleComments,openEditor,closeEditor,forgetPost}=slice.actions;
export default slice.reducer;
