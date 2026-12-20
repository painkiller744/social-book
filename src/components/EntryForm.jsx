import React,{useState} from 'react';
export default function EntryForm({placeholder,onAdd}){const [text,setText]=useState('');return <form className="entry" onSubmit={e=>{e.preventDefault();if(text.trim()){onAdd(text);setText('');}}}><input aria-label={placeholder} placeholder={placeholder} value={text} onChange={e=>setText(e.target.value)}/><button type="submit">Добавить</button></form>}
