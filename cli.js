#!/usr/bin/env node
'use strict';
const fs = require('fs');
const path = require('path');
const Rhei = require('./rhei.js');

const HELP = `Rhei ${Rhei.version} - type arrows, get a living diagram

  rhei diagram.rhei              write diagram.svg next to it
  rhei docs/*.rhei               several at once
  rhei diagram.rhei -o out.svg   choose where it goes
  rhei < diagram.rhei > out.svg  read and write through pipes

Reads its own text, Mermaid (.mmd) and pictures it made before (.svg).

  -o, --out <file>     output file, or - for the terminal
  --theme <name>       ${Rhei.settings.theme.join(', ')}
  --direction <way>    ${Rhei.settings.direction.join(', ')}
  --play <mode>        ${Rhei.settings.play.join(', ')}
  --speed <pace>       ${Rhei.settings.speed.join(', ')}
  --numbers <when>     ${Rhei.settings.numbers.join(', ')}
  --icons <on|off>     icons in the boxes
  --check              only look for mistakes, write nothing
  -h, --help           this text
  -v, --version        the version number
`;

function fail(message) {
  process.stderr.write(message + '\n');
  process.exit(1);
}

function readArguments(args) {
  const files = [], options = {};
  let out = null, check = false;
  for (let i = 0; i < args.length; i++) {
    const [flag, joined] = args[i].startsWith('--') ? args[i].split(/=(.*)/s) : [args[i]];
    const value = () => {
      const v = joined !== undefined ? joined : args[++i];
      if (v === undefined) fail(`${flag} needs a value`);
      return v;
    };
    if (flag === '-h' || flag === '--help') { process.stdout.write(HELP); process.exit(0); }
    else if (flag === '-v' || flag === '--version') { process.stdout.write(Rhei.version + '\n'); process.exit(0); }
    else if (flag === '-o' || flag === '--out') out = value();
    else if (flag === '--check') check = true;
    else if (flag.startsWith('--') && Rhei.settings[flag.slice(2)]) {
      const key = flag.slice(2), v = value();
      if (!Rhei.settings[key].includes(v)) fail(`${flag} can be ${Rhei.settings[key].join(', ')}`);
      options[key] = v;
    }
    else if (flag.startsWith('-') && flag !== '-') fail(`Unknown option ${flag}. Try rhei --help`);
    else files.push(args[i]);
  }
  return { files, options, out, check };
}

const { files, options, out, check } = readArguments(process.argv.slice(2));
if (!files.length) {
  if (process.stdin.isTTY) { process.stdout.write(HELP); process.exit(0); }
  files.push('-');
}
if (out && out !== '-' && files.length > 1) fail('-o works with one diagram at a time');

let mistakes = 0;
for (const file of files) {
  let text;
  try { text = fs.readFileSync(file === '-' ? 0 : file, 'utf8'); } catch (e) { fail(`Cannot read ${file}: ${e.code || e.message}`); }
  if (/^\s*(<\?xml|<svg)/.test(text)) {
    text = Rhei.sourceOf(text);
    if (text === null) fail(`${file} was not made with Rhei, so there is no text inside to read`);
  }
  const picture = Rhei.render(text, options);
  const name = file === '-' ? 'input' : file;
  for (const issue of picture.issues) process.stderr.write(`${name}:${issue.line}: ${issue.message}\n`);
  mistakes += picture.issues.length;
  if (check) continue;
  const target = out || (file === '-' ? '-' : file.replace(/(\.[^./\\]*)?$/, '.svg'));
  if (target === '-') process.stdout.write(picture.svg + '\n');
  else {
    if (path.resolve(target) === path.resolve(file) && !/\.svg$/i.test(file)) fail(`${file} would overwrite itself`);
    try { fs.writeFileSync(target, picture.svg + '\n'); } catch (e) { fail(`Cannot write ${target}: ${e.code || e.message}`); }
    process.stderr.write(`${target}  ${picture.width}×${picture.height}  ${(picture.svg.length / 1024).toFixed(0)} KB\n`);
  }
}
if (check && mistakes) process.exit(1);
