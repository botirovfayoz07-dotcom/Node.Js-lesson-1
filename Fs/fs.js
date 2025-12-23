const fs = require('fs')
const path = require('path')

//papka yaratish fs moduli orqali

// fs.mkdir(path.join(__dirname, '/papka'), {}, (err)=>{
//     if (err) throw err
//     console.log('Papka yaratildi...') 
// })

//fayl yaratish 

// fs.writeFile(path.join(__dirname, '/papka', 'namuna.txt'), 'Nodejs orqali yaratildi', (err)=>{
//     if (err) throw err
//     console.log('file yaratildi...') 
// })

// //fayl ichidagi malumotlarga qoshimcha ma'lumot yozish uchun

// fs.appendFile(path.join(__dirname, '/papka', 'namuna.txt'), 'Hello world yaratildi', (err)=>{
//     if (err) throw err
//     console.log('file yaratildi...') 
// })

//Faylni oqish         utf8 rus tilidagi yoki boshqa farmatdagi narsalarni oqimaydi

fs.readFile(path.join (__dirname, '/papka', 'namuna.txt'), 'utf8', (err, data)=>{
    if(err) throw err;
    console.log(data)
})

//fayl nomini o'zgartirish uchun

fs.rename (
path.join (__dirname, '/papka', 'namuna.txt'),
path.join (__dirname, '/papka', 'example.txt'), 
(err)=>{
    if(err) throw err;
 }
)