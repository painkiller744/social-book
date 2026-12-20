import { createSlice, nanoid } from '@reduxjs/toolkit';
const text = 'Сегодня было замечательное предложение пойти поужинать этим вечером. Главное, чтобы погода была преимущественно теплой.';
const initialState = [1,2].map(n=>({id:String(n),text,comments:[{id:`${n}-1`,text:'Первый комментарий о выше сказанном посте ...'},{id:`${n}-2`,text:'Второй комментарий о выше сказанном посте ...'}]}));
const slice=createSlice({name:'posts',initialState,reducers:{
 addPost:{prepare:text=>({payload:{id:nanoid(),text:text.trim(),comments:[]}}),reducer:(state,{payload})=>{if(payload.text)state.unshift(payload);}},
 deletePost:(state,{payload})=>state.filter(p=>p.id!==payload),
 editPost:(state,{payload})=>{const p=state.find(p=>p.id===payload.id);if(p&&payload.text.trim())p.text=payload.text.trim();},
 addComment:{prepare:(postId,text)=>({payload:{postId,id:nanoid(),text:text.trim()}}),reducer:(state,{payload})=>{const p=state.find(p=>p.id===payload.postId);if(p&&payload.text)p.comments.push({id:payload.id,text:payload.text});}},
 deleteComment:(state,{payload})=>{const p=state.find(p=>p.id===payload.postId);if(p)p.comments=p.comments.filter(c=>c.id!==payload.id);}
}});
export const {addPost,deletePost,editPost,addComment,deleteComment}=slice.actions;
export const selectPosts=state=>state.posts;
export default slice.reducer;
