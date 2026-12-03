import fs from 'node:fs'
import zlib from 'node:zlib'

const crcTable = Array.from({ length: 256 }, (_, n) => {
  let c = n
  for (let k = 0; k < 8; k++) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
  }
  return c >>> 0
})

function crc32(data) {
  let c = 0xffffffff
  for (const byte of data) c = crcTable[(c ^ byte) & 255] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}

function chunk(type, data) {
  const name = Buffer.from(type)
  const body = Buffer.concat([name, data])
  const out = Buffer.alloc(12 + data.length)
  out.writeUInt32BE(data.length, 0)
  body.copy(out, 4)
  out.writeUInt32BE(crc32(body), 8 + data.length)
  return out
}

function insidePolygon(x, y, points) {
  let inside = false
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    const [xi, yi] = points[i]
    const [xj, yj] = points[j]
    if ((yi > y) !== (yj > y) &&
        x < (xj - xi) * (y - yi) / (yj - yi) + xi) {
      inside = !inside
    }
  }
  return inside
}

function roundedRect(x, y, size, radius) {
  const cx = Math.max(radius, Math.min(size - radius, x))
  const cy = Math.max(radius, Math.min(size - radius, y))
  return (x - cx) ** 2 + (y - cy) ** 2 <= radius ** 2
}

function createIcon(size) {
  const scale = 3
  const width = size * scale
  const pixels = Buffer.alloc(width * width * 4)

  const K = [
    [55,170],[105,170],[105,280],[195,170],[255,170],
    [155,305],[260,450],[195,450],[105,340],[105,450],[55,450]
  ]

  const D_OUTER = [
    [275,170],[360,170],[405,182],[440,210],
    [465,250],[480,310],[465,370],[440,410],
    [405,438],[360,450],[275,450]
  ]

  const D_INNER = [
    [330,225],[355,225],[385,237],[410,263],
    [425,310],[410,357],[385,383],[355,395],[330,395]
  ]

  for (let py = 0; py < width; py++) {
    for (let px = 0; px < width; px++) {
      const x = px / width * 512
      const y = py / width * 512
      const rounded = roundedRect(x, y, 512, 100)
      if (!rounded) continue

      const offset = (py * width + px) * 4
      let color = [8, 13, 24]

      if (insidePolygon(x, y, K)) {
        color = [244, 246, 255]
      } else if (insidePolygon(x, y, D_OUTER)) {
        const t = Math.max(0, Math.min(1, (x - 275) / 205))
        color = [
          Math.round(56 + 112 * t),
          Math.round(217 - 133 * t),
          Math.round(245 - 8 * t),
        ]

        if (insidePolygon(x, y, D_INNER)) {
          color = [8, 13, 24]
        }
      }

      pixels[offset] = color[0]
      pixels[offset + 1] = color[1]
      pixels[offset + 2] = color[2]
      pixels[offset + 3] = 255
    }
  }

  // Réduction avec moyenne des pixels pour un rendu plus net.
  const output = Buffer.alloc(size * size * 4)

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      for (let channel = 0; channel < 4; channel++) {
        let total = 0

        for (let dy = 0; dy < scale; dy++) {
          for (let dx = 0; dx < scale; dx++) {
            const source = (((y * scale + dy) * width + (x * scale + dx)) * 4) + channel
            total += pixels[source]
          }
        }

        output[(y * size + x) * 4 + channel] = Math.round(total / (scale * scale))
      }
    }
  }

  const rows = []
  for (let y = 0; y < size; y++) {
    rows.push(Buffer.concat([
      Buffer.from([0]),
      output.subarray(y * size * 4, (y + 1) * size * 4),
    ]))
  }

  const raw = zlib.deflateSync(Buffer.concat(rows))
  const header = Buffer.alloc(13)
  header.writeUInt32BE(size, 0)
  header.writeUInt32BE(size, 4)
  header[8] = 8
  header[9] = 6

  const png = Buffer.concat([
    Buffer.from([137,80,78,71,13,10,26,10]),
    chunk('IHDR', header),
    chunk('IDAT', raw),
    chunk('IEND', Buffer.alloc(0)),
  ])

  fs.writeFileSync(`public/icons/kd-${size}.png`, png)
  console.log(`Icône KD ${size}x${size} créée.`)
}

createIcon(192)
createIcon(512)
