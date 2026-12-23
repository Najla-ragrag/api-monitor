const fs = require('fs');
const newman = require('newman');
function loadJson(path) {
  try {
    return JSON.parse(fs.readFileSync(path, 'utf8').replace(/^\uFEFF/, ''));
  } catch (e) {
    const reason = e.code === 'ENOENT' ? 'file not found' : 'invalid JSON';
    console.error(`Cannot load ${path}: ${reason}`);
    process.exit(2);
  }
}

const options = {
  collection: loadJson('./collection.json'),
  reporters: ['cli', 'json'],
  reporter: { json: { export: './results/report.json' } },
  timeoutRequest: 10000
};

if (fs.existsSync('./environment.json')) {
  options.environment = loadJson('./environment.json');
}
const text = JSON.stringify(options.collection);
const used = [...text.matchAll(/\{\{([^{}]+)\}\}/g)].map(m => m[1]);
const setByScripts = [...text.matchAll(/pm\.(?:environment|collectionVariables|globals|variables)\.set\(\s*\\?["']([^"'\\]+)/g)].map(m => m[1]);
const defined = [
  ...(options.collection.variable || []),
  ...(options.environment?.values || [])
].filter(v => v.enabled !== false && !v.disabled && v.value !== '' && v.value != null)
 .map(v => v.key);

const missing = [...new Set(used)].filter(
  name => !name.startsWith('$') && !defined.includes(name) && !setByScripts.includes(name)
);

if (missing.length) {
  console.error(`Missing variables: ${missing.join(', ')}`);
  process.exit(2);
}
newman.run(options, (err, summary) => {
  if (err) {
    console.error('Run error:', err.message);
    process.exit(1);
  }
  const failed = summary.run.failures.length;
  console.log(failed ? `FAILED: ${failed} failure(s)` : 'ALL PASSED');
  process.exit(failed ? 1 : 0);
});