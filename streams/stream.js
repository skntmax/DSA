


const fs = require('node:fs');

const readableStream = fs.createReadStream("./sample.txt", {})
const writableStream = fs.createWriteStream("simpleStreamOutput.txt")

readableStream.on('error', (err, data) => {
    console.error('Read error:', err);
});


// first way 
// readableStream.pipe(writableStream) 

//swcond way 
    // Important: Understand backpressure
    // There is one important thing missing from the above basic implementation.

    // If the readable stream produces chunks faster than the writable stream can handle them, its internal buffer can fill up.

    // writableStream.write(chunk) returns:
    // - true → Buffer has capacity.
    // - false → Buffer is full. Stop reading temporarily.
    // For production-ready manual chunk handling:
readableStream.on('data', (chunk, err) => {
    // console.error('Read error:', chunk.toString());
    const canContinue =  writableStream.write(chunk) //return true/false ,  weather buffer has capacity or not 
    if(!canContinue) {
        readableStream.pause()
    }
});

// drain	Writable buffer is ready again
writableStream.on('drain', () => {
    readableStream.resume();
});

readableStream.on('end', () => {
    console.log(" readable stream ended ");
    writableStream.end();
});

writableStream.on('finish', () => {
    console.log('File copied successfully!');
});


// Event / Method	Purpose
// data	Receive chunks
// write()	Write each chunk
// pause()	Stop reading temporarily
// drain	Writable buffer is ready again
// resume()	Continue reading
// end()	Signal no more data will be written