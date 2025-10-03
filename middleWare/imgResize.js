import sharp from 'sharp'


async function imgResize(image, name, width, height, filePath) {

    return sharp(image)
        .resize(width, height)
        .toFormat('png')
        .toFile(`${filePath}/${name}.png`)
}



export default imgResize;