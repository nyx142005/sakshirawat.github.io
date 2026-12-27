import mushroomSubstrate from '../assets/mushroom-substrate.jpg'
import mushroomCoconutCover from '../assets/mushroom-coconut-cover.jpg'
import mushroomHarvest from '../assets/mushroom-harvest.jpg'
import nurserySowing from '../assets/nursery-sowing.jpg'
import nurseryWatering from '../assets/nursery-watering.jpg'
import nurseryKokedama from '../assets/nursery-kokedama.jpg'
import shreePolybags from '../assets/shree-polybags.jpg'
import shreePottingMix from '../assets/shree-potting-mix.jpg'
import shreeWeeding from '../assets/shree-weeding.jpg'
import shreeNadepTank from '../assets/shree-nadep-tank.jpg'
import shreeOrnamentals from '../assets/shree-ornamentals.jpg'
import shreePlantSection from '../assets/shree-plant-section.jpg'

export const projects = [
  {
    meta: ['8th semester, 2026', 'Experiential Learning Module'],
    title: 'Mushroom production technology',
    tone: 'forest',
    figures: [
      { value: '21.5 kg', label: 'oyster mushrooms harvested' },
      { value: 'Rs 8,450', label: 'cost of cultivation' },
      { value: 'Rs 10,770', label: 'income' },
    ],
    points: [
      'Grew oyster mushrooms (Pleurotus eous, sajor-caju and florida) for 3 months from 26 Nov 2025, filling 100 beds in 3 batches on wheat straw and harvesting 21.5 kg.',
      'Sterilised the straw, spawned the beds and kept temperature, humidity and hygiene in check, using coconut leaf shading and lime-washed walls to handle the summer heat.',
      'Calculated the full cost of cultivation (Rs 8,450) against an income of Rs 10,770, and explored selling cooked mushroom products.',
      'Worked in a team of 12 under Prof. Prasad Ogale.',
    ],
    result: 'Benefit-cost ratio 1 : 1.27',
    photos: [
      { src: mushroomSubstrate, width: 700, height: 407, caption: 'Preparing straw substrate and filling bags with the team' },
      { src: mushroomCoconutCover, width: 445, height: 334, caption: 'Weaving coconut leaf cover to keep the unit cool' },
      { src: mushroomHarvest, width: 415, height: 469, caption: 'Weighing a fresh oyster mushroom harvest' },
    ],
  },
  {
    meta: ['8th semester, 2026', 'Experiential Learning Module'],
    title: 'Nursery management of horticulture crops',
    tone: 'shoot',
    bars: [
      { value: 700, label: 'arecanut' },
      { value: 350, label: 'papaya' },
      { value: 300, label: 'lemon' },
    ],
    points: [
      'Ran a college nursery for 3 months from 26 Nov 2025 with 62 plant species, propagated by seed, softwood, semi-hardwood and hardwood cuttings, offsets and division.',
      'Raised 700 arecanut, 350 papaya and 300 lemon plants, and made kokedama as a value-added product.',
      'Costed the module at Rs 15,132 and projected Rs 26,000 from plants ready for sale; sales so far gave a 1 : 1.11 benefit-cost ratio.',
      'Visited other nurseries, including Konkan Srishti and the College of Horticulture, Mulde. Worked in a team of 12 under Dr. Siddesh Bhende.',
    ],
    result: 'Benefit-cost ratio 1 : 1.11 so far',
    photos: [
      { src: nurserySowing, width: 412, height: 547, caption: 'Sowing seeds in protrays with cocopeat' },
      { src: nurseryWatering, width: 422, height: 563, caption: 'Watering seedlings under shade net' },
      { src: nurseryKokedama, width: 455, height: 606, caption: 'A kokedama made from cuttings' },
    ],
  },
  {
    meta: ['June to Nov 2025', 'Salgaon, Maharashtra'],
    title: 'Rural agricultural work experience',
    tone: 'paddy',
    scene: true,
    points: [
      'Spent 20 weeks living in the village and putting crop practices to work on the ground.',
      'Conducted agro-economic surveys and recorded the field data.',
      'Organised community programmes and workshops for more than 50 villagers.',
      'Wrote detailed reports on the challenges rural families face, using the survey data.',
    ],
  },
  {
    meta: ['READY 2025-26', 'Agro-industrial attachment', 'Kudal, Sindhudurg'],
    title: 'Shree Nursery attachment',
    tone: 'soil',
    mix: [
      { parts: 2, label: 'soil' },
      { parts: 1, label: 'sand' },
      { parts: 1, label: 'NADEP compost' },
    ],
    points: [
      'Spent my Rural Entrepreneurship Awareness Development Yojana (READY) attachment at Shree Nursery, a commercial and landscape nursery set up in 1990.',
      'Took part in daily nursery work: filling polybags with a soil, sand and NADEP compost mix (2:1:1), weeding, watering, pruning, transplanting seedlings and removing diseased plants.',
      'Learned how NADEP composting with EM solution builds soil fertility, and mapped the process in a flowchart.',
      'Studied how the nursery sells through doorstep delivery and a landscape cafe that shows plants and designs to customers.',
    ],
    photos: [
      { src: shreePolybags, width: 611, height: 720, caption: 'Filling polybags with the soil, sand and NADEP compost mix' },
      { src: shreePottingMix, width: 720, height: 515, caption: 'Mixing the potting medium by hand' },
      { src: shreeWeeding, width: 720, height: 405, caption: 'Weeding around potted plants' },
      { src: shreeNadepTank, width: 720, height: 540, caption: 'NADEP compost tank used for soil fertility' },
      { src: shreeOrnamentals, width: 720, height: 540, caption: 'Ornamental plants in the nursery' },
      { src: shreePlantSection, width: 720, height: 540, caption: 'Plant section at Shree Nursery' },
    ],
  },
]
