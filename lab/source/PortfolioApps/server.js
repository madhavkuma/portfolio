const express=require('express'),fs=require('node:fs'),{randomUUID}=require('node:crypto')
const app=express()
const catalog=[['USB-C hub',1299,'01'],['Ethernet cable',249,'02'],['Laptop stand',999,'03'],['Wireless mouse',649,'04']]
const db=process.env.MONGO_URI ? new (require('mongodb').MongoClient)(process.env.MONGO_URI).db('portfolio_demo'):null
function list(name){
 const file=name+'.json'
 const collection=db?.collection(name)
 const read=()=>fs.existsSync(file)?JSON.parse(fs.readFileSync(file)):[]
 return {
 all:()=>collection?collection.find().toArray():read(),
 save:row=>collection?collection.replaceOne({_id:row._id},row,{upsert:true}):fs.writeFileSync(file,JSON.stringify([...read().filter(x=>x._id!==row._id),row]))
 }
}
const tickets=list('tickets'),orders=list('orders')
app.use(express.json({limit:'8kb'}))
app.get('/catalog',(req,res)=>res.json(catalog))
app.post('/orders',async(req,res)=>{
 const q=req.body
 if(!Array.isArray(q)||q.length!==catalog.length||!q.some(Boolean)||!q.every(x=>Number.isInteger(x)&&x>=0&&x<=20))return res.sendStatus(400)
 const order={_id:randomUUID(),q,total:q.reduce((s,x,i)=>s+x*catalog[i][1],0)}
 await orders.save(order);res.status(201).json(order)
})
app.get('/tickets',async(req,res)=>res.json(await tickets.all()))
app.post('/tickets',async(req,res)=>{
 const {title,priority}=req.body
 if(typeof title!=='string'||!title.trim()||title.length>100||!['Normal','High'].includes(priority))return res.sendStatus(400)
 const ticket={_id:randomUUID(),title:title.trim(),priority,status:'Open'}
 await tickets.save(ticket);res.status(201).json(ticket)
})
app.patch('/tickets/:id',async(req,res)=>{
 const t=(await tickets.all()).find(x=>x._id===req.params.id)
 if(!t)return res.sendStatus(404)
 if(!['Open','In progress','Resolved'].includes(req.body.status))return res.sendStatus(400)
 t.status=req.body.status;await tickets.save(t);res.json(t)
})
app.use(express.static('public'))
if(require.main===module)app.listen(4180,'127.0.0.1')
module.exports=app
