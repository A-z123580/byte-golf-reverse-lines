f=require('fs')
f.writeSync(1,`${f.readFileSync(0)}`.replace(/[^\n]+/g,l=>[...l].reverse().join``))