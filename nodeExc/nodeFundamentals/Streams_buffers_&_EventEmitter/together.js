const fs = require('node:fs');

// 1. Stream is created (inherits from EventEmitter)
const data = "./nodeExc/nodeFundamentals/Streams_buffers_&_EventEmitter/Me at the zoo.mp4"
const readStream = fs.createReadStream(data);

// 2. EventEmitter fires 'data' whenever a chunk is ready
readStream.on('data', (chunk) => {
  // 3. 'chunk' is a Buffer containing raw binary bytes
  console.log(`Received ${chunk.length} bytes`);
});

readStream.on('end', () => console.log('Finished reading.'));
readStream.on('error', (err) => console.error('Stream failed:', err));
