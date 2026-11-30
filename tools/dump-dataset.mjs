import { DATASETS } from '../src/data/matkul.js'
import { writeFileSync } from 'node:fs'
writeFileSync(process.argv[2], JSON.stringify(DATASETS, null, 1))
