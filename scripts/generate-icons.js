const fs = require('fs')
const path = require('path')
const sharp = require('sharp')

const iconsDir = path.join(__dirname, '..', 'public', 'icons')
fs.mkdirSync(iconsDir, { recursive: true })

const svgContent = (size) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">
  <rect width="${size}" height="${size}" fill="#0a0a0f"/>
  <text x="50%" y="55%" dominant-baseline="middle" text-anchor="middle" font-family="monospace" font-size="${Math.round(size * 0.39)}" font-weight="bold" fill="#00ff9d">X</text>
</svg>`

const svgPath = path.join(iconsDir, 'icon.svg')
fs.writeFileSync(svgPath,
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" fill="#0a0a0f"/><text x="50%" y="55%" dominant-baseline="middle" text-anchor="middle" font-family="monospace" font-size="200" font-weight="bold" fill="#00ff9d">X</text></svg>'
)
console.log('Written icon.svg')

async function generate() {
  const sizes = [192, 512]
  for (const size of sizes) {
    const svg = Buffer.from(svgContent(size))
    const outPath = path.join(iconsDir, `icon-${size}.png`)
    await sharp(svg).png().toFile(outPath)
    console.log(`Generated icon-${size}.png`)
  }
  console.log('Icons generated successfully.')
}

generate().catch((err) => {
  console.error('Error generating icons:', err)
  process.exit(1)
})
