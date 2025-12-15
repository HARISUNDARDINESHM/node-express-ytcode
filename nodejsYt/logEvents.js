const fsPromises=require('fs').promises
const path=require('path')
const {format}=require('date-fns')
const uuid=require('uuid')

const logEvents=async(message)=>{
    const datetime=`${format(new Date(),'dd-MM-yyyy\thh:MM:ss')}`
    const logItem=`\n${datetime}\t${uuid.v1()}\t${message}`
    console.log(logItem)
    try{
        await fsPromises.appendFile(path.join(__dirname,'new','logFiles.txt'),logItem)
        console.log('appended')
    }
    catch(err){
        if (err) throw err;
    }
}
module.exports=logEvents