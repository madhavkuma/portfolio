const http = require('node:http')
const page = require('node:fs').readFileSync(__dirname + '/index.html')
function subnet(input) {
  const match = /^(\d{1,3}(?:\.\d{1,3}){3})\/(\d{1,2})$/.exec(input.trim())
  if (!match) throw Error('Use IPv4/CIDR format, e.g. 192.168.1.42/26')
  const parts = match[1].split('.')
  const prefix = Number(match[2])
  if (prefix > 32 || parts.some(x => +x > 255 || String(+x) !== x))
    throw Error('Check each octet (0-255) and prefix (0-32).')
  const address = parts.reduce((n,x) => 256*n + Number(x),0)
  const size = 2 ** (32-prefix)
  const base = Math.floor(address/size)*size
  const last = base + size - 1
  const ip = n => [24,16,8,0].map(k => (n >>> k)&255).join('.')
  const offset = prefix < 31 ? 1 : 0
  return {network:ip(base)+'/'+prefix,mask:ip(2**32-size),
    broadcast:offset ? ip(last) : 'None',first:ip(base+offset),
    last:ip(last-offset),hosts:size-2*offset,prefix}
}
if (require.main === module) http.createServer((req,res)=>{
  const url = new URL('http://localhost'+req.url)
  if (url.pathname === '/') {
    res.setHeader('Content-Type','text/html; charset=utf-8')
    return res.end(page)
  }
  if (url.pathname !== '/api/subnet') return res.writeHead(404).end()
  res.setHeader('Content-Type','application/json')
  try {res.end(JSON.stringify(subnet(url.searchParams.get('cidr') || '')))}
  catch(e){res.statusCode=400;res.end(JSON.stringify({error:e.message}))}
}).listen(4173,'127.0.0.1',()=>console.log('http://127.0.0.1:4173'))
module.exports = subnet
