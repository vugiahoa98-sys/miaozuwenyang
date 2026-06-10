import butterflyOriginal from '@/assets/patterns/original/butterfly_001.png'
import drumOriginal from '@/assets/patterns/original/drum_001.png'
import flowerOriginal from '@/assets/patterns/original/flower_001.png'
import geoOriginal from '@/assets/patterns/original/geo_001.png'
import silverOriginal from '@/assets/patterns/original/silver_001.png'
import comboOriginal from '@/assets/patterns/original/combo_001.png'

import butterflyThumbnail from '@/assets/patterns/thumbnails/butterfly_001.jpg'
import drumThumbnail from '@/assets/patterns/thumbnails/drum_001.jpg'
import flowerThumbnail from '@/assets/patterns/thumbnails/flower_001.jpg'
import geoThumbnail from '@/assets/patterns/thumbnails/geo_001.jpg'
import silverThumbnail from '@/assets/patterns/thumbnails/silver_001.jpg'
import comboThumbnail from '@/assets/patterns/thumbnails/combo_001.jpg'

import butterflyCrop from '@/assets/patterns/crops/butterfly_001_main.jpg'
import drumCrop from '@/assets/patterns/crops/drum_001_main.jpg'
import flowerCrop from '@/assets/patterns/crops/flower_001_main.jpg'
import geoCrop from '@/assets/patterns/crops/geo_001_main.jpg'
import silverCrop from '@/assets/patterns/crops/silver_001_main.jpg'
import comboCrop from '@/assets/patterns/crops/combo_001_main.jpg'

export const patternAssets = {
  butterfly_001: {
    original: butterflyOriginal,
    thumbnail: butterflyThumbnail,
    crop: butterflyCrop
  },
  drum_001: {
    original: drumOriginal,
    thumbnail: drumThumbnail,
    crop: drumCrop
  },
  flower_001: {
    original: flowerOriginal,
    thumbnail: flowerThumbnail,
    crop: flowerCrop
  },
  geo_001: {
    original: geoOriginal,
    thumbnail: geoThumbnail,
    crop: geoCrop
  },
  silver_001: {
    original: silverOriginal,
    thumbnail: silverThumbnail,
    crop: silverCrop
  },
  combo_001: {
    original: comboOriginal,
    thumbnail: comboThumbnail,
    crop: comboCrop
  }
} as const
