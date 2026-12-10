const fs = require('fs')
const path = require('path')
const { MIN_TAG_GROUP_SIZE, buildTagGroups } = require('./lib/pokedexTags')

const root = path.join(__dirname, '..')

function readJson(file) {
  return JSON.parse(fs.readFileSync(path.join(root, file), 'utf8').replace(/^﻿/, ''))
}

function writeJson(file, data) {
  const filePath = path.join(root, file)
  const nextContent = `${JSON.stringify(data, null, 2)}\n`
  if (fs.existsSync(filePath) && fs.readFileSync(filePath, 'utf8') === nextContent) return
  fs.writeFileSync(filePath, nextContent)
}

const pokedex = readJson('src/data/pokedex-verified.json')
const groups = buildTagGroups(pokedex.pokemon)

writeJson('src/data/pokedex-tags.json', {
  min_tag_group_size: MIN_TAG_GROUP_SIZE,
  reviewed_at: pokedex.reviewed_at,
  groups,
})

const published = groups.filter((group) => group.count >= MIN_TAG_GROUP_SIZE)
console.log(`Generated ${groups.length} Pokédex tag groups (${published.length} published as pages).`)
