f=require('fs')
g=f.globSync('/input/*.in')[0]
t=''+f.readFileSync(g||0)
o=t?t.replace(/\n$/,'').split`\n`.map(l=>[...l].reverse().join``).join`\n`+'\n':''
f.writeFileSync(g?'/output/'+g.slice(7,-2)+'out':1,o)
