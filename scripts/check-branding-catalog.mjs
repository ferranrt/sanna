import { readdirSync, readFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const uiDir = join(root, "src/shared/ui")
const catalogPath = join(root, "src/modules/branding/domain/shared-components.ts")
const catalogSource = readFileSync(catalogPath, "utf8")

const catalogFiles = [...catalogSource.matchAll(/file:\s*"([^"]+)"/g)].map(
  (match) => match[1]
)
const excludedBlock = catalogSource.match(
  /sharedUiExcluded\s*=\s*\[([\s\S]*?)\]/
)
const excludedFiles = excludedBlock
  ? [...excludedBlock[1].matchAll(/"([^"]+)"/g)].map((match) => match[1])
  : []

const uiFiles = readdirSync(uiDir)
  .filter((file) => file.endsWith(".tsx"))
  .sort()

const missing = uiFiles.filter(
  (file) => !catalogFiles.includes(file) && !excludedFiles.includes(file)
)
const stale = catalogFiles.filter((file) => !uiFiles.includes(file))
const unusedExclusions = excludedFiles.filter((file) => !uiFiles.includes(file))

if (missing.length || stale.length || unusedExclusions.length) {
  if (missing.length) {
    console.error(
      `Afegeix aquests components compartits a /branding: ${missing.join(", ")}`
    )
  }
  if (stale.length) {
    console.error(
      `El catàleg de branding apunta a fitxers que ja no existeixen: ${stale.join(", ")}`
    )
  }
  if (unusedExclusions.length) {
    console.error(
      `Les exclusions del catàleg ja no existeixen: ${unusedExclusions.join(", ")}`
    )
  }
  process.exit(1)
}

console.log(
  `Catàleg de branding al dia: ${catalogFiles.length} components compartits.`
)
