
// 3. Important EventEmitter methods
// Method	Purpose
// on()	Registers an event listener
// emit()	Triggers an event
// once()	Executes listener only once
// off()	Removes a specific listener
// removeListener()	Removes a specific listener
// removeAllListeners()	Removes all listeners
// listenerCount()	Returns number of listeners
// listeners()	Returns registered listeners
// setMaxListeners()	Changes listener warning threshold

const EventEmitter = require('node:events');
let eventEmitter = new EventEmitter()

eventEmitter.on("greet", ({name , message})=>{
    console.log(name ,  "have greet message",  message);
})

// Emit the event
eventEmitter.emit('greet', {name:"skntmax", message:"hi good morning"});


// ------------------------------------------------------------------------------------------------------------------------------
// ------------------------------------------------------------------------------------------------------------------------------

// Understanding once() vs on()

const emitter = new EventEmitter();

emitter.on('normal', () => {
    console.log('ON executed');
});

emitter.once('single', () => {
    console.log('ONCE executed');
});

//  on executed so many times 
emitter.emit('normal');
emitter.emit('normal');

// while once executed only at one time 
emitter.emit('single');
emitter.emit('single');

