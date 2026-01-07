/**
 * Script para baixar imagens royalty-free do Unsplash
 * Rode com: npm run fetch-assets
 */

import * as fs from 'fs'
import * as path from 'path'
import * as https from 'https'

const IMAGES = [
  {
    name: 'hero.jpg',
    url: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=1920&q=85',
    description: 'Pessoa em ambiente calmo (hero)',
  },
  {
    name: 'portrait.jpg',
    url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=85',
    description: 'Retrato profissional',
  },
  {
    name: 'calm-1.jpg',
    url: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1200&q=85',
    description: 'Ambiente tranquilo - plantas',
  },
  {
    name: 'calm-2.jpg',
    url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1200&q=85',
    description: 'Café e notebook - trabalho calmo',
  },
  {
    name: 'calm-3.jpg',
    url: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=1200&q=85',
    description: 'Pessoa meditando',
  },
  {
    name: 'calm-4.jpg',
    url: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=1200&q=85',
    description: 'Ambiente acolhedor',
  },
]

const OUTPUT_DIR = path.join(process.cwd(), 'public', 'psy')

function downloadImage(url: string, filepath: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(filepath)

    https
      .get(url, (response) => {
        if (response.statusCode === 301 || response.statusCode === 302) {
          const redirectUrl = response.headers.location
          if (redirectUrl) {
            https.get(redirectUrl, (redirectResponse) => {
              redirectResponse.pipe(file)
              file.on('finish', () => {
                file.close()
                resolve()
              })
            })
          }
        } else {
          response.pipe(file)
          file.on('finish', () => {
            file.close()
            resolve()
          })
        }
      })
      .on('error', (err) => {
        fs.unlink(filepath, () => {})
        reject(err)
      })
  })
}

async function main() {
  console.log('📥 Baixando imagens...\n')

  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true })
  }

  for (const image of IMAGES) {
    const filepath = path.join(OUTPUT_DIR, image.name)

    try {
      console.log(`⬇️  Baixando: ${image.name} (${image.description})`)
      await downloadImage(image.url, filepath)
      console.log(`✅ Salvo: ${filepath}\n`)
    } catch (error) {
      console.error(`❌ Erro ao baixar ${image.name}:`, error)
    }
  }

  console.log('✨ Concluído! Imagens salvas em public/psy/')
}

main()
