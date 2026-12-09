import paris from '../assets/about/01-paris.webp'
import aviacao from '../assets/about/02-aviacao.webp'
import lisboa from '../assets/about/03-lisboa.webp'
import basquete from '../assets/about/04-basquete.webp'
import brasilia from '../assets/about/05-brasilia.webp'
import porto from '../assets/about/06-porto.webp'
import rock from '../assets/about/07-rock.webp'
import max from '../assets/about/08-max.webp'
import serra from '../assets/about/09-serra-estrela.webp'
import gelato from '../assets/about/10-gelato.webp'
import type { PolaroidPhoto } from '../components/home/PolaroidWall'

/**
 * Fotos do mural do "sobre", na ordem das legendas em
 * home.about.photos.items. Posições em % do mural (proporção 3:4).
 */
export const aboutPhotos: readonly Omit<PolaroidPhoto, 'caption'>[] = [
  { src: paris, x: 4, y: 7, w: 33, rotate: -4 },
  { src: aviacao, x: 35, y: 3, w: 32, rotate: 1, focus: '50% 70%', tape: 'center' },
  { src: lisboa, x: 64, y: 8, w: 33, rotate: 4, tape: 'right' },
  { src: basquete, x: 3, y: 37, w: 33, rotate: -2 },
  { src: brasilia, x: 34, y: 31, w: 32, rotate: 1.5, z: 2 },
  { src: porto, x: 64, y: 38, w: 33, rotate: 2.5 },
  { src: rock, x: 4, y: 66, w: 31, rotate: -3, focus: '50% 30%', tape: 'left' },
  { src: max, x: 22, y: 56, w: 21, rotate: -6, z: 4 },
  { src: serra, x: 35, y: 65, w: 32, rotate: 1 },
  { src: gelato, x: 65, y: 66, w: 32, rotate: 3, focus: '50% 40%', tape: 'right' },
]
