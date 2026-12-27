#!/usr/bin/env node
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs'
import { join, dirname, extname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const errors = []
const fail = (msg) => errors.push(msg)

const slugRe = /^[a-z0-9][a-z0-9-]{1,40}$/
const keyRe = /^[a-z][a-z0-9_]{0,40}$/
const originRe = /^https?:\/\/[A-Za-z0-9.-]+(?::[0-9]{1,5})?$/
const allowedSettingTypes = new Set(['text', 'textarea', 'url', 'password', 'boolean', 'number', 'select'])
const allowedCapabilities = new Set(['embed', 'tracking', 'connector', 'crm', 'email', 'analytics', 'demo-import', 'ai', 'sync', 'clone'])
const allowedConnectors = new Set(['hubspot', 'brevo'])
const allowedSnippetExt = new Set(['.html', '.htm'])
const allowedDemoAssetExt = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.pdf'])

function readJSON(path, label) {
  try {
    return JSON.parse(readFileSync(path, 'utf8'))
  } catch (err) {
    fail(`${label}: ${err.message}`)
    return null
  }
}

function checkRelativeFile(slug, label, rel, allowedExts) {
  if (typeof rel !== 'string' || rel.trim() === '') return
  if (rel.includes('\\') || rel.startsWith('/') || rel.includes('..')) {
    fail(`${slug}: ${label} has an unsafe path "${rel}"`)
    return
  }
  if (!allowedExts.has(extname(rel).toLowerCase())) {
    fail(`${slug}: ${label} has an unsupported extension "${rel}"`)
    return
  }
  const full = join(root, 'plugins', slug, rel)
  if (!existsSync(full) || !statSync(full).isFile()) {
    fail(`${slug}: ${label} file "${rel}" is missing`)
  }
}

const catalog = readJSON(join(root, 'catalog.json'), 'catalog.json')
if (catalog) {
  if (catalog.version !== 1) fail('catalog.json: version must be 1')
  if (!Array.isArray(catalog.plugins) || catalog.plugins.length === 0) fail('catalog.json: plugins must be a non-empty array')
  const listed = new Set()
  for (const entry of catalog.plugins || []) {
    const slug = entry.slug
    if (!slugRe.test(slug || '')) {
      fail(`catalog.json: invalid slug "${slug}"`)
      continue
    }
    if (listed.has(slug)) fail(`catalog.json: duplicate slug "${slug}"`)
    listed.add(slug)
    if (entry.path !== `plugins/${slug}`) fail(`${slug}: catalog path must be plugins/${slug}`)
    if (!entry.name || !entry.version || !entry.description) fail(`${slug}: catalog entry needs name, version and description`)
    if (!/^\d+\.\d+\.\d+$/.test(entry.version || '')) fail(`${slug}: version must use semver like 1.0.0`)

    const manifestPath = join(root, 'plugins', slug, 'plugin.json')
    if (!existsSync(manifestPath)) {
      fail(`${slug}: plugins/${slug}/plugin.json is missing`)
      continue
    }
    const manifest = readJSON(manifestPath, `${slug}/plugin.json`)
    if (!manifest) continue
    if (manifest.slug !== slug) fail(`${slug}: plugin.json slug does not match folder and catalog`)
    if (manifest.name !== entry.name) fail(`${slug}: plugin.json name does not match catalog`)
    if (manifest.version !== entry.version) fail(`${slug}: plugin.json version does not match catalog`)
    if (!manifest.author || !manifest.description) fail(`${slug}: plugin.json needs author and description`)
    if (manifest.featured !== undefined && typeof manifest.featured !== 'boolean') fail(`${slug}: featured must be boolean`)

    checkRelativeFile(slug, 'head', manifest.head, allowedSnippetExt)
    checkRelativeFile(slug, 'body', manifest.body, allowedSnippetExt)
    checkRelativeFile(slug, 'demo', manifest.demo, new Set(['.json']))

    // admin: optional admin.html path, same extension/relative rules as head/body.
    checkRelativeFile(slug, 'admin', manifest.admin, allowedSnippetExt)

    // min_core_version: optional loose semver floor (M, M.m, or M.m.p).
    if (manifest.min_core_version !== undefined) {
      if (typeof manifest.min_core_version !== 'string' || !/^\d+\.\d+(\.\d+)?$/.test(manifest.min_core_version)) {
        fail(`${slug}: min_core_version must be a loose semver like 0.6.0`)
      }
    }

    // server: optional productplugins package slug (lowercase, hyphens).
    if (manifest.server !== undefined) {
      if (typeof manifest.server !== 'string' || !slugRe.test(manifest.server)) {
        fail(`${slug}: server must be a package slug like clone-translate`)
      }
    }

    if (manifest.connector && !allowedConnectors.has(manifest.connector)) {
      fail(`${slug}: unknown connector "${manifest.connector}"`)
    }
    for (const cap of manifest.capabilities || []) {
      if (!allowedCapabilities.has(cap)) fail(`${slug}: unknown capability "${cap}"`)
    }

    const seenKeys = new Set()
    for (const field of manifest.settings || []) {
      if (!keyRe.test(field.key || '')) fail(`${slug}: invalid setting key "${field.key}"`)
      if (seenKeys.has(field.key)) fail(`${slug}: duplicate setting key "${field.key}"`)
      seenKeys.add(field.key)
      if (!field.label) fail(`${slug}: setting ${field.key} needs a label`)
      if (!allowedSettingTypes.has(field.type || 'text')) fail(`${slug}: setting ${field.key} has unknown type "${field.type}"`)
      if (field.type === 'select') {
        if (!Array.isArray(field.options) || field.options.length === 0) {
          fail(`${slug}: select setting ${field.key} needs options`)
        } else {
          for (const opt of field.options) {
            if (!opt || typeof opt.value !== 'string' || opt.value === '') fail(`${slug}: select setting ${field.key} has an option without value`)
          }
        }
      }
      if (field.type === 'url' && typeof field.default === 'string' && field.default !== '') {
        try {
          const u = new URL(field.default)
          if (u.protocol !== 'http:' && u.protocol !== 'https:') fail(`${slug}: setting ${field.key} default must be http or https`)
        } catch {
          fail(`${slug}: setting ${field.key} default is not a valid URL`)
        }
      }
    }

    for (const kind of ['script', 'connect', 'frame']) {
      for (const origin of manifest.csp?.[kind] || []) {
        if (!originRe.test(origin)) fail(`${slug}: CSP ${kind} origin "${origin}" must be scheme and host only`)
      }
    }

    if (manifest.demo) {
      const demoPath = join(root, 'plugins', slug, manifest.demo)
      if (existsSync(demoPath)) {
        const demo = readJSON(demoPath, `${slug}/${manifest.demo}`)
        if (demo) {
          if (!Array.isArray(demo.entries) || demo.entries.length === 0) fail(`${slug}: demo dataset needs entries`)
          if (demo.content_types && !Array.isArray(demo.content_types)) fail(`${slug}: demo content_types must be an array`)
          if (demo.assets && !Array.isArray(demo.assets)) fail(`${slug}: demo assets must be an array`)
          const assetKeys = new Set()
          for (const asset of demo.assets || []) {
            if (!asset.key) fail(`${slug}: demo asset without key`)
            if (assetKeys.has(asset.key)) fail(`${slug}: duplicate demo asset key "${asset.key}"`)
            assetKeys.add(asset.key)
            checkRelativeFile(slug, `demo asset ${asset.key}`, asset.file, allowedDemoAssetExt)
          }
          for (const e of demo.entries || []) {
            if (!e.type || !e.title || !e.slug) fail(`${slug}: demo entry needs type, title and slug`)
          }
        }
      }
    }
    console.log(`ok ${slug} ${manifest.version}`)
  }

  const pluginsDir = join(root, 'plugins')
  if (existsSync(pluginsDir)) {
    for (const name of readdirSync(pluginsDir)) {
      const dir = join(pluginsDir, name)
      if (!statSync(dir).isDirectory()) continue
      if (!listed.has(name)) fail(`plugins/${name}: folder is not listed in catalog.json`)
    }
  }
}

if (errors.length > 0) {
  for (const err of errors) console.error(`error: ${err}`)
  process.exitCode = 1
} else {
  console.log(`validated ${catalog.plugins.length} plugins`)
}
