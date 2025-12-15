const fsPromises=require('fs').promises;
const path=require('path');
const { format } = require('date-fns');
const uuid=require('uuid');
const { existsSync } = require('fs');
const { log } = require('console');

const logEvents=async(message)=>{
    const datetime=`${format(new Date(),'ddMMyyyy')}`;
    const logItem=`${datetime}\t${uuid.v1()}\t${message}`;
    if(!existsSync(path.join(__dirname,'public')))
    {
        await fsPromises.mkdir(path.join(__dirname,'public'));
    }
        await fsPromises.appendFile(path.join(__dirname,'public','hello.txt'),logItem);
}
module.exports=logEvents;