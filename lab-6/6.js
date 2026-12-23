// Create an EventEmitter instance, Register an event "greet" and print a message
// when triggered. Fire that event manually using .emit()
const EventEmitter = require('events');
const emitter = new EventEmitter();

emitter.on('greet', () => {
    console.log('Hello, World!');
});

emitter.emit('greet');