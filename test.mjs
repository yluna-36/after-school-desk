import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';

const read = name => readFile(new URL(name, import.meta.url), 'utf8');
const index = JSON.parse(await read('motion.json'));
const sizes = JSON.parse(await read('packs.json'));
const used = new Set();
let opens = 0, closes = 0, frameCount = 0;
const context = {
  async fetch(url) {
    if (url === 'motion.json') return Response.json(index);
    const path = new URL(url).pathname.split('/noa-pet/')[1];
    assert.ok(Object.hasOwn(sizes, path));
    used.add(path);
    // Exercise the production loader without fetching or decoding artwork.
    const stub = {slice(start, end, type) {
      assert.ok(Number.isInteger(start) && start >= 0 && start < end && end <= sizes[path]);
      assert.equal(type, 'image/webp');
      return { size: end - start };
    }};
    return {ok:true, blob:async () => stub};
  },
  async createImageBitmap() {
    opens++;
    return {close() {closes++;}};
  }
};
const player = vm.runInNewContext((await read('motion.js'))+'\nmotion', context);
for (const [cast, clips] of Object.entries(index)) {
  for (const [name, rows] of Object.entries(clips)) {
    const clip = await player.load(cast, name, new AbortController().signal);
    assert.ok(clip.duration > 0);
    assert.equal(clip.duration, rows.reduce((ms, row) => ms + row[3], 0));
    assert.equal(clip.frames.length, rows.reduce((n, row) => n+(row[5]?33:1),0));
    frameCount += clip.frames.length;
    assert.equal(clip.frames[0].start, 0);
    for (const [i, frame] of clip.frames.entries()) {
      assert.ok(frame.start < clip.duration && (!i || frame.start > clip.frames[i-1].start));
      if (frame.fade) assert.ok(frame.fade.from < i && frame.fade.ms > 0);
    }
    if (name === 'recital') {
      assert.equal(clip.frames.length, 184);
      assert.equal(Math.round(clip.duration), 8620);
      const turns = clip.frames.filter(f => f.phase !== null);
      assert.equal(turns.length, 33);
      assert.equal(new Set(turns.map(f => f.blob)).size, 1);
    }
    clip.dispose();
    assert.equal(opens, closes);
  }
}
const cancelled = new AbortController();
cancelled.abort();
await assert.rejects(player.load('uniform','idle',cancelled.signal), /Unable to open scene/);
assert.equal(opens,closes);
assert.equal(used.size,27);
assert.equal(used.size,Object.keys(sizes).length);
console.log({packs:used.size,frameCount,opens,closes});
