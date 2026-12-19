import test from 'node:test';
import assert from 'node:assert/strict';
import {
  chooseTranscodeStrategy,
  detectCodecHintsFromBytes,
  detectVideoContainerFromBytes,
  getDisplayExtensionBadge,
  getFallbackVideoFilenames,
  inferPlayableMimeType,
  isEmptyOrTruncatedVideoBytes,
  isVideoFilename,
  parseFfmpegDurationSeconds,
  parseFfmpegProgressTimeSeconds,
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
    'legacy.wmv',
    'clip.mpg',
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

test('detectVideoContainerFromBytes identifies MP4/M4V/MOV, MKV/WebM, OGG, AVI, WMV, ZIP/PPTX, PDF, Git LFS pointer, and HTML fallback', () => {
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

  // WMV / ASF
  const wmvBytes = new Uint8Array([0x30, 0x26, 0xb2, 0x75, 0x8e, 0x66, 0xcf, 0x11, 0xa6, 0xd9]);
  assert.equal(detectVideoContainerFromBytes(wmvBytes), 'wmv');

  // ZIP / PPTX accidentally named demo.mp4
  const zipBytes = new Uint8Array([0x50, 0x4b, 0x03, 0x04, 0x14, 0x00, 0x06, 0x00]);
  assert.equal(detectVideoContainerFromBytes(zipBytes), 'zip-archive');

  // PDF accidentally named demo.mp4
  assert.equal(detectVideoContainerFromBytes(toBytes('%PDF-1.7\n')), 'pdf-document');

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

  // Empty / 2-byte CRLF placeholder check
  assert.equal(isEmptyOrTruncatedVideoBytes(0), true);
  assert.equal(isEmptyOrTruncatedVideoBytes(2), true);
  assert.equal(isEmptyOrTruncatedVideoBytes(1024), false);
});

test('detectCodecHintsFromBytes and chooseTranscodeStrategy choose fast remux vs full H.264 transcode accurately', () => {
  const hevcMp4 = toBytes('\x00\x00\x00\x18ftypmp42....moov....trak....hvc1....mp4a');
  const hevcHints = detectCodecHintsFromBytes(hevcMp4);
  assert.equal(hevcHints.hasHevc, true);
  assert.equal(hevcHints.hasAvc, false);
  assert.equal(chooseTranscodeStrategy('mp4', hevcHints, false), 'full-transcode');

  const mkvH264Ac3 = toBytes('\x1a\x45\xdf\xa3...matroska...V_MPEG4/ISO/AVC...A_AC3');
  const mkvHints = detectCodecHintsFromBytes(mkvH264Ac3);
  assert.equal(mkvHints.isMatroska, true);
  assert.equal(mkvHints.hasAvc, true);
  assert.equal(mkvHints.hasAc3OrDts, true);
  assert.equal(chooseTranscodeStrategy('webm', mkvHints, false), 'remux-then-transcode');

  // Audio-only playback failure always escalates straight to full H.264 transcode
  assert.equal(chooseTranscodeStrategy('mp4', mkvHints, true), 'full-transcode');

  // AVI / WMV containers jump straight to full H.264 transcode
  assert.equal(
    chooseTranscodeStrategy('avi', detectCodecHintsFromBytes(toBytes('RIFF....AVI XVID')), false),
    'full-transcode',
  );
  assert.equal(
    chooseTranscodeStrategy('wmv', detectCodecHintsFromBytes(new Uint8Array([0x30, 0x26, 0xb2, 0x75, 0x8e, 0x66, 0xcf, 0x11])), false),
    'full-transcode',
  );
});

test('FFmpeg log parsers extract duration and current progress time in seconds', () => {
  assert.equal(
    parseFfmpegDurationSeconds('  Duration: 00:05:12.50, start: 0.000000, bitrate: 1200 kb/s'),
    312.5,
  );
  assert.equal(parseFfmpegDurationSeconds('Stream #0:0: Video: hevc'), null);

  assert.equal(
    parseFfmpegProgressTimeSeconds('frame=  420 fps= 38 q=26.0 size= 1024kB time=00:01:15.25 bitrate= 650kbits/s'),
    75.25,
  );
  assert.equal(parseFfmpegProgressTimeSeconds('time=N/A'), null);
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
  assert.ok(fallbacks.includes('demo.avi'));
  assert.equal(getDisplayExtensionBadge('/vetren/projects/ear-anatomy/demo.m4v'), 'M4V');
});
