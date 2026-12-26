// Keep this test independent of the packer. It never logs HTML, sample
// data or locally measured attacks, including when an assertion fails.
import {existsSync,readFileSync} from 'node:fs';
import assert from 'node:assert/strict';

const root=new URL('../',import.meta.url);
const file=path=>new URL(path,root);
const read=path=>readFileSync(file(path),'utf8');
const release=read('Parade.html');
const element='<audio id="soundtrack" preload="metadata"';
assert(release===read('dist/Parade.html'),'The public and tracked builds differ');
assert(release.includes(element+' data-online></audio>'),'Expected an empty soundtrack element');
assert(!/data:(?:audio|video)\/|;base64,|window\.PARADE_(?:RESPONSE|HITS)\s*=\s*["'{]/i.test(release),
  'A recording or private analysis entered the public build');
assert(!/<script\s+src=|<link\s+rel="stylesheet"/i.test(release),'Viewer is not self-contained');
assert(release.includes('https://music.163.com/#/song?id=28872585'),'Missing link to the official track');
console.log('PASS public standalone viewer has no embedded media or measurements');

if(existsSync(file('local/Parade.local.html'))){
  const local=read('local/Parade.local.html');
  const script='<script>window.PARADE_RESPONSE="';
  const src=element+' src="data:audio/mpeg;base64,';
  const start=local.indexOf(script),body=local.indexOf(src);
  assert(start>0 && body>start,'Missing local soundtrack or measurements');
  const end=local.indexOf('"',body+src.length);
  const audio=Buffer.from(local.slice(body+src.length,end),'base64');
  assert(audio.equals(readFileSync(file('local/parade.mp3'))),'Embedded file differs from the local conversion');
  const response=local.slice(start+'<script>'.length,local.indexOf('</script>',start));
  const checked=read('local/response.js').split('\n');
  const embedded=response.split('\n');
  assert(checked[0]===embedded[0],'The dynamics were changed');
  function events(row){
    const prefix='window.PARADE_HITS=';
    assert(row.startsWith(prefix)&&row.endsWith(';'),'Missing attack table');
    return JSON.parse(row.slice(prefix.length,-1));
  }
  assert(JSON.stringify(events(checked[1]))===JSON.stringify(events(embedded[1])),'Attack tables disagree');
  const stripped=local.slice(0,start)+element+' data-online'+local.slice(end+1);
  assert(stripped===release,'The local and public film code differs. Rebuild both editions.');
  console.log('PASS private audio matches the local file byte for byte and both viewers run the same code');
}
