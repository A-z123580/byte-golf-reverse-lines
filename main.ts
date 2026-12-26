s=require('fs')
f=s.globSync`/input/*.in`[0]
a=(s.readFileSync(f||0)+'').split`\n`;a.at(-1)||a.pop()
s.writeFileSync(f?`/output/${f.slice(7,-3)}.out`:1,a.map(l=>[...l].reverse().join``+'\n').join``)
