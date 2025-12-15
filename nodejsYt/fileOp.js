// const os= require('os') // import the os package
// console.log(os.type()) // print the type of the os
// console.log(os.version()) // print the version
// console.log(os.homedir()) // print the home directory
// console.log(__dirname) // builtin word to show the current directory name
// console.log(__filename) // builtin word to show the current filename

// const path=require('path')
// console.log(path.dirname(__filename)) // it returns directory name
// console.log(path.basename(__filename)) // base name
// console.log(path.extname(__filename)) // extension
// console.log(path.parse(__filename)) // it return the entire details about filename as object

// const math=require('./math')
// console.log(math.add(1,2))
// console.log(math.sub(2,1))
// console.log(math.mul(1,2))
// console.log(math.div(1,2))


const fsPromises=require('fs').promises
const path=require('path')

const fileOp=async()=>{
    try{
        await fsPromises.writeFile(path.join(__dirname,'files','file1.txt'),"hello hari sd")
        console.log("write")
        const data=await fsPromises.readFile(path.join(__dirname,'files','file1.txt'),'utf8')
        console.log(data)
        await fsPromises.appendFile(path.join(__dirname,'files','file1.txt'),"\nwelcome j")
        console.log("append")       
        await fsPromises.rename(path.join(__dirname,'files','file1.txt'),path.join(__dirname,"files",'write.txt'))
        console.log('rename')
        await fsPromises.unlink(path.join(__dirname,"files",'write.txt'))
        console.log('delete')
    }
    catch(err)
    {
        console.error(err)
    }
}
fileOp()
//without async and await
// fsPromises.readFile(path.join(__dirname,'files','file1.txt'),'utf8',(err,data)=>
// {
//     if(err) throw err;
//     console.log(data)
// });
// fsPromises.writeFile(path.join(__dirname,'files','writefile.txt'),"hello hari sd",(err)=>{
//     if(err) throw err;
//     console.log("success")
//     fsPromises.appendFile(path.join(__dirname,'files','writefile.txt'),"welcome j",(err)=>{
//     if(err) throw err;
//     console.log("append success")
//     fsPromises.rename(path.join(__dirname,'files','writefile.txt'),path.join(__dirname,"files",'write.txt'),(err)=>{
//         if(err) throw err;
//         console.log("rename success")
//     })
// })
// });

process.on('uncaughtException',err=>{
    console.error("error"+err)
    process.exit(1);

})
