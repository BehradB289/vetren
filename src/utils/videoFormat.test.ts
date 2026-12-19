import test from 'node:test';
import assert from 'node:assert/strict';
import {
  detectVideoContainerFromBytes,
  getDisplayExtensionBadge,
  getFallbackVideoFilenames,
  inferPlayableMimeType,
  isVideoFilename,
  sortVideoCandidates,
} from './videoFormat';

function toBytes(text: string): Uint8Array {
  return new TextEncoder().encode(text);
}

test('isVideoFilename recognizes all common & HandBrake video extensions case-insensitively', () => {
  for (const name of [
    'demo.mp4',
    'demo.M4V',
    'compressed.mkv',
    'clip.webm',
    'recording.MOV',
    'video.ogv',
    'raw.avi',
    'mobile.3gp',
  ]) {
    assert.equal(isVideoFilename(name), true, `Expected ${name} to be a video`);
  }
  for (const nonVideo of ['README.txt', '1.png', 'presentation.pptx', 'doc.pdf']) {
    assert.equal(isVideoFilename(nonVideo), false, `Expected ${nonVideo} not to be a video`);
  }
});

test('sortVideoCandidates prioritizes MP4/WebM/M4V/MOV/MKV and demo.* filenames', () => {
  const sorted = sortVideoCandidates([
    'clip.avi',
    'handbrake.mkv',
    'my-video.mp4',
    'demo.m4v',
    'demo.mp4',
    'alt.webm',
  ]);
  assert.deepEqual(sorted, [
    'demo.mp4',
    'my-video.mp4',
    'alt.webm',
    'demo.m4v',
    'handbrake.mkv',
    'clip.avi',
  ]);
});

test('detectVideoContainerFromBytes identifies MP4/M4V/MOV, MKV/WebM, OGG, AVI, Git LFS pointer, and HTML fallback', () => {
  // MP4 / M4V ftyp box
  const mp4Bytes = new Uint8Array([0x00, 0x00, 0x00, 0x20, 0x66, 0x74, 0x79, 0x70, 0x69, 0x73, 0x6f, 0x6d]);
  assert.equal(detectVideoContainerFromBytes(mp4Bytes), 'mp4');

  // MKV / WebM EBML header
  const mkvBytes = new Uint8Array([0x1a, 0x45, 0xdf, 0xa3, 0x9f, 0x42, 0x86, 0x81]);
  assert.equal(detectVideoContainerFromBytes(mkvBytes), 'webm');

  // OGG
  assert.equal(detectVideoContainerFromBytes(toBytes('OggS\x00\x02')), 'ogg');

  // AVI
  assert.equal(detectVideoContainerFromBytes(toBytes('RIFF\x10\x00\x00\x00AVI LIST')), 'avi');

  // Git LFS pointer text file
  const lfsPointer = toBytes(
    'version https://git-lfs.github.com/spec/v1\noid sha256:abc123\nsize 48201920\n',
  );
  assert.equal(detectVideoContainerFromBytes(lfsPointer), 'git-lfs-pointer');

  // SPA HTML fallback
  assert.equal(
    detectVideoContainerFromBytes(toBytes('<!doctype html><html><body>404</body></html>')),
    'html-fallback',
  );
});

test('inferPlayableMimeType normalizes HandBrake .m4v, .mov, and .mkv to browser-playable MIME types', () => {
  assert.equal(inferPlayableMimeType('/vetren/projects/plant-doctor/demo.m4v'), 'video/mp4');
  assert.equal(inferPlayableMimeType('/vetren/projects/plant-doctor/demo.mov'), 'video/mp4');
  assert.equal(inferPlayableMimeType('/vetren/projects/plant-doctor/demo.mkv'), 'video/webm');
  assert.equal(inferPlayableMimeType('/vetren/projects/plant-doctor/demo.ogv'), 'video/ogg');

  // Magic bytes take priority even if filename has generic or mismatched extension
  const mp4Bytes = new Uint8Array([0x00, 0x00, 0x00, 0x18, 0x66, 0x74, 0x79, 0x70]);
  assert.equal(inferPlayableMimeType('custom.mkv', mp4Bytes), 'video/mp4');
});

test('getFallbackVideoFilenames includes HandBrake extensions and getDisplayExtensionBadge formats cleanly', () => {
  const fallbacks = getFallbackVideoFilenames();
  assert.ok(fallbacks.includes('demo.mp4'));
  assert.ok(fallbacks.includes('demo.m4v'));
  assert.ok(fallbacks.includes('demo.mkv'));
  assert.ok(fallbacks.includes('demo.webm'));
  assert.ok(fallbacks.includes('demo.mov'));
  assert.equal(getDisplayExtensionBadge('/vetren/projects/ear-anatomy/demo.m4v'), 'M4V');
});
