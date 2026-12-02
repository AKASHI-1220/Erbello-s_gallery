#!/usr/bin/env node
// Converts content/scheduled-posts/*.md into lib/scheduled-posts-data.json.
// Each file: front matter (title, description, tags, type) + Markdown body.
// Run: node scripts/build-scheduled-posts.js
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '..', 'content', 'scheduled-posts');
const out = path.join(__dirname, '..', 'lib', 'scheduled-posts-data.json');

function parse(file) {
  const raw = fs.readFileSync(path.join(dir, file), 'utf8').replace(/\r\n/g, '\n');
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error(`${file}: missing front matter`);
  const meta = {};
  for (const line of match[1].split('\n')) {
    const idx = line.indexOf(':');
    if (idx > 0) meta[line.slice(0, idx).trim()] = line.slice(idx + 1).trim();
  }
  const body = match[2].trim();
  if (!meta.title || !body) throw new Error(`${file}: title and body are required`);
  const plain = body.replace(/^#+\s+/gm, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\s+/g, ' ');
  return {
    key: file.replace(/\.md$/, ''),
    title: meta.title,
    description: meta.description || '',
    type: meta.type || 'other',
    tags: String(meta.tags || '').split(',').map(tag => tag.trim()).filter(Boolean),
    body,
    chars: plain.length
  };
}

const posts = fs.readdirSync(dir).filter(name => name.endsWith('.md')).sort().map(parse);
fs.writeFileSync(out, `${JSON.stringify(posts, null, 1)}\n`);
for (const post of posts) console.log(`${String(post.chars).padStart(5)}자  ${post.key}  ${post.title}`);
console.log(`${posts.length} posts -> ${path.relative(process.cwd(), out)}`);
