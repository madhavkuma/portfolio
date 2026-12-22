import React,{useEffect,useState} from 'react'
import {createRoot} from 'react-dom/client'

const catalog=[['USB-C hub',1299,'01'],['Ethernet cable',249,'02'],['Laptop stand',999,'03'],['Wireless mouse',649,'04']]
async function api(path,method='GET',data){
 if(path==='/catalog')return catalog
 if(path==='/orders')return {_id:crypto.randomUUID(),total:data.reduce((s,x,i)=>s+x*catalog[i][1],0)}
 const rows=JSON.parse(sessionStorage.getItem('desk-demo-v1')||'[]')
 if(method==='GET')return rows
 if(method==='POST'){
 if(!data.title.trim())throw Error('Enter a ticket title')
 rows.push({...data,_id:crypto.randomUUID(),status:'Open'})
 }else rows.find(t=>t._id===path.split('/').pop()).status=data.status
 sessionStorage.setItem('desk-demo-v1',JSON.stringify(rows))
}
function Store(){
 const [items,set]=useState([]),[q,change]=useState([0,0,0,0]),[msg,say]=useState(''),[busy,lock]=useState(false)
 useEffect(()=>{api('/catalog').then(set).catch(e=>say(e.message))},[])
 async function order(){
 lock(true)
 try{const o=await api('/orders','POST',q);say('Demo order '+o._id.slice(0,8)+' · ₹'+o.total);change(q.map(()=>0))}
 catch(e){say(e.message)}finally{lock(false)}
 }
 return <><h1>DeskKit</h1><p>Workspace essentials · Demo checkout, no payments</p>
 <section>{items.map(([name,price,id],i)=><article key={id}><b>{id}</b><strong>{name}<br/>₹{price}</strong>{[-1,1].map(d=><React.Fragment key={d}>{d===1&&q[i]}<button disabled={busy||(d<0?q[i]===0:q[i]===20)} aria-label={(d<0?'Remove ':'Add ')+name} onClick={()=>change(q.map((x,j)=>i===j?x+d:x))}>{d<0?'−':'+'}</button></React.Fragment>)}</article>)}</section>
 <footer><strong>Total ₹{items.reduce((s,x,i)=>s+q[i]*x[1],0)}</strong><button disabled={busy||!q.some(Boolean)} onClick={order}>Place demo order</button></footer><output>{msg}</output></>
}
const statuses=['Open','In progress','Resolved']
function Desk(){
 const [rows,set]=useState([]),[filter,choose]=useState('All'),[msg,say]=useState('')
 async function refresh(){try{set(await api('/tickets'))}catch(e){say(e.message)}}
 useEffect(()=>{refresh()},[])
 async function submit(e){e.preventDefault();const form=e.currentTarget
 try{await api('/tickets','POST',Object.fromEntries(new FormData(form)));form.reset();choose('All');say('');refresh()}catch(e){say(e.message)}}
 return <><h1>Support Desk</h1><p>{rows.filter(t=>t.status!=='Resolved').length} active tickets · Demo · saved in this tab only</p>
 <form onSubmit={submit}><input required maxLength="100" name="title" placeholder="Describe the issue" aria-label="Issue"/><select name="priority" aria-label="Priority"><option>Normal</option><option>High</option></select><button>Create ticket</button></form>
 <label>Filter by status <select value={filter} onChange={e=>choose(e.target.value)}>{['All',...statuses].map(x=><option key={x}>{x}</option>)}</select></label>
 {rows.filter(t=>filter==='All'||t.status===filter).map(t=><article key={t._id}><small>{t.priority}</small><strong>{t.title}</strong><select aria-label="Status" value={t.status} onChange={async e=>{try{await api('/tickets/'+t._id,'PATCH',{status:e.target.value});refresh()}catch(err){say(err.message)}}}>{statuses.map(x=><option key={x}>{x}</option>)}</select></article>)}<output>{msg}</output></>
}
createRoot(document.getElementById('app')).render(<><nav><a href="../#projects">Portfolio</a><a href="./">DeskKit</a><a href="./?support">Support Desk</a></nav>{location.search?<Desk/>:<Store/>}</>)
