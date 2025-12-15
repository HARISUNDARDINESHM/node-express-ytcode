// console.log("testing")
// const {format}=require('date-fns')
// console.log(format(new Date(),'ddMMyyyy/HH:mm:ss'))
// console.log(new Date())

// const uuid=require('uuid')
// console.log(uuid.v1())

const logEvents=require('./logEvents')
const EventEmitter =require('events')

class MyEmitter extends EventEmitter
{}
    const myEmitter =new MyEmitter();

    myEmitter.on('log',(msg)=>{
        logEvents(msg)
    });
    myEmitter.emit('log','hari sundar dinesh m')
