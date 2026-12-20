import {configureStore} from '@reduxjs/toolkit';
import posts from '../features/posts/postsSlice';
import ui from './uiSlice';
let preloadedState;
try {const saved=JSON.parse(localStorage.getItem('social-book-posts'));if(Array.isArray(saved)&&saved.every(p=>typeof p.id==='string'&&typeof p.text==='string'&&Array.isArray(p.comments)&&p.comments.every(c=>typeof c.id==='string'&&typeof c.text==='string')))preloadedState={posts:saved};}catch{}
export const store=configureStore({reducer:{posts,ui},preloadedState});
store.subscribe(()=>{try{localStorage.setItem('social-book-posts',JSON.stringify(store.getState().posts));}catch{}});
