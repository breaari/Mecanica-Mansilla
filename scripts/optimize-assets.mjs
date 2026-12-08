import { mkdtemp, rm, readFile, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { execFileSync } from 'node:child_process'
import { createRequire } from 'node:module'

const temp = await mkdtemp(join(tmpdir(), 'mansilla-images-'))
try {
  const npm = process.env.npm_execpath
  const args = ['install', '--prefix', temp, '--no-save', '--package-lock=false', '--no-audit', '--no-fund', 'sharp@0.34.5']
  if (npm) execFileSync(process.execPath, [npm, ...args], {stdio:'inherit'})
  else execFileSync('npm', args, {stdio:'inherit', shell:process.platform === 'win32'})
  const sharp = createRequire(join(temp, 'package.json'))('sharp')
  const jobs = [
    ['logo.png','logo', [320, 720, 1400, 2048], 92],
    ['fotos/IMG_3122-hero.webp','fotos/IMG_3122-hero', [720, 960], 82],
    ...['3120','3127','3155'].map(id => ['fotos/IMG_'+id+'.jpeg','fotos/IMG_'+id,[640,960],82])
  ]
  for (const [source, target, widths, quality] of jobs) {
    for (const width of widths) {
      const output = 'dist/'+target+'-'+width+'.webp'
      const info = await sharp('public/'+source).autoOrient().resize({width,withoutEnlargement:true}).webp({quality,alphaQuality:100,effort:5}).toFile(output)
      console.log(output, info.width, info.height, info.size, 'bytes')
    }
  }
  const path = 'dist/index.html'
  const html = await readFile(path,'utf8')
  const old = '/fotos/IMG_3122.jpeg 960w, /fotos/IMG_3122-hero.webp 1400w'
  if (!html.includes(old)) throw new Error('Hero preload not found')
  await writeFile(path,html.replace(old,'/fotos/IMG_3122-hero-720.webp 720w, /fotos/IMG_3122-hero-960.webp 960w, /fotos/IMG_3122-hero.webp 1400w'))
} finally {
  await rm(temp,{recursive:true,force:true})
}
