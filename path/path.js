const path = require('path')

//Basename (fayl nomini qaytarubvchi metod)
console.log(path.basename(__filename))

//papka nomi 
console.log(path.dirname(__filename))

//Extname 
console.log(path.extname(__filename))

//object bu umumiy fayl haqida malumot beradi
const pathObj = path.parse(__filename)
console.log(pathObj)

//stringga konkatenatsiya qiladi ya,ni biz bergan yolni string holatda qaytaradi

// /database/mon/db.js shu korinishda boladigan string

console.log(path.join(__dirname, 'database', 'mon', 'db.js'))