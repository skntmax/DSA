// A Transform Stream in Node.js is a special type of Duplex Stream that allows you to read data, modify/process it, and write the transformed data to another destination.

// In simple terms:

// Readable → Transform → Writable


const fs = require('node:fs');
const { Transform } = require('node:stream');

const readableStream = fs.createReadStream('./sample.txt');

const writableStream = fs.createWriteStream('./transformStreamOutput.txt');

const transformStream = new Transform({
    transform(chunk, encoding, callback) {
        const modifiedData = chunk.toString().toUpperCase();

        callback(null, modifiedData);
    }
});

readableStream
    .pipe(transformStream)
    .pipe(writableStream);

writableStream.on('finish', () => {
    console.log('Transformation completed!');
});


// 4. Important Transform methods
// Method	Purpose
// transform()	Processes each incoming chunk
// flush()	Performs final processing when input ends
// callback()	Signals processing completion or error