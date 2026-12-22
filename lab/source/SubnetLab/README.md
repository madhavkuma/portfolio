# SubnetLab
Run node server.js from this folder with Node.js 22. Open http://127.0.0.1:4173 in a browser. Stop with Ctrl+C.
Run node test.js to check calculations. No dependencies or external network calls.
Try 192.168.1.42/26. With 6 host bits, the block contains 64 addresses. The first and last addresses are reserved, leaving 62 usable addresses. Compare /31 and /32 for special cases.
GET /api/subnet?cidr=192.168.1.42/26 returns JSON. Invalid inputs return HTTP 400.
