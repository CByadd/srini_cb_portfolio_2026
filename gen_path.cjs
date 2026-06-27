const fs = require('fs');
const https = require('https');
const opentype = require('opentype.js');

const fontUrl = 'https://raw.githubusercontent.com/google/fonts/main/ofl/sacramento/Sacramento-Regular.ttf';

https.get(fontUrl, (res) => {
  const chunks = [];
  res.on('data', (chunk) => chunks.push(chunk));
  res.on('end', () => {
    const buffer = Buffer.concat(chunks);
    const font = opentype.parse(buffer.buffer);
    
    // Get path for "Srinivash"
    const path = font.getPath('Srinivash', 0, 150, 200);
    
    fs.writeFileSync('sig_path.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 300">${path.toSVG()}</svg>`);
    console.log(path.toSVG());
  });
});
