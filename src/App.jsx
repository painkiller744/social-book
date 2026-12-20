import React from 'react';
import {useDispatch,useSelector} from 'react-redux';
import {addPost,selectPosts} from './features/posts/postsSlice';
import EntryForm from './components/EntryForm';
import PostCard from './components/PostCard';
import EditModal from './components/EditModal';
export default function App(){const posts=useSelector(selectPosts);const editingId=useSelector(s=>s.ui.editingId);const dispatch=useDispatch();const editing=posts.find(p=>p.id===editingId);return <main><div className="panel composer"><EntryForm placeholder="Новый пост ..." onAdd={text=>dispatch(addPost(text))}/></div><section className="feed" aria-label="Публикации">{posts.map(post=><PostCard key={post.id} post={post}/> )}</section>{editing&&<EditModal key={editing.id} post={editing}/>}</main>}
