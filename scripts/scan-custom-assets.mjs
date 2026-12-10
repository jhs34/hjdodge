import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const customDir = path.join(rootDir, 'public', 'assets', 'custom');
const audioDir = path.join(customDir, 'audio');
const videoDir = path.join(customDir, 'video');
const manifestPath = path.join(customDir, 'manifest.json');

const IMAGE_SLOTS = [
  'granny_face',
  'granny_jumpscare',
  'granny_ending1',
  'granny_ending2',
  'teacher_park',
  'tv_static_photo',
  'portrait_1',
  'portrait_2',
  'portrait_3',
];

const AUDIO_SLOTS = [
  'bg_menu_loop',
  'bear_trap',
  'gun_shot',
  'gun_reload',
  'granny_jumpscare',
  'granny_laugh_1',
  'granny_laugh_2',
  'granny_step_wood_1',
  'granny_step_wood_2',
  'granny_step_stone_1',
  'granny_step_metal_1',
  'granny_step_metal_2',
  'granny_run_wood_1',
  'granny_run_wood_2',
  'granny_run_stone_1',
  'granny_run_metal_1',
  'granny_run_metal_2',
  'player_step_wood_1',
  'player_step_wood_2',
  'player_step_stone_1',
  'player_step_metal_1',
  'player_step_metal_2',
  'player_run_wood_1',
  'player_run_wood_2',
  'player_run_stone_1',
  'player_run_metal_1',
  'player_run_metal_2',
  'player_heartbeat',
  'slow_motor_loop',
  'clock_ticking',
  'clock_heavy_ring',
  'closet_open',
  'closet_close',
  'door_open',
  'door_close',
  'metal_door_open',
  // Legacy optional slots retained for backwards compatibility
  'granny_footstep',
  'teacher_wake',
  'ending_1',
  'ending_2',
];

const VIDEO_SLOTS = ['death_blackout'];

const IMAGE_EXTS = ['.png', '.jpg', '.jpeg', '.webp'];
const AUDIO_EXTS = ['.mp3', '.wav', '.ogg', '.m4a'];
const VIDEO_EXTS = ['.mp4', '.webm'];

mkdirSync(customDir, { recursive: true });
mkdirSync(audioDir, { recursive: true });
mkdirSync(videoDir, { recursive: true });

function scanSlotMap(dir, slots, exts, prefix) {
  if (!existsSync(dir)) return {};
  const entries = readdirSync(dir);
  const found = {};

  for (const slot of slots) {
    for (const ext of exts) {
      const candidate = entries.find(
        (name) => name.toLowerCase() === `${slot}${ext}`,
      );
      if (candidate) {
        found[slot] = `${prefix}/${candidate}`;
        break;
      }
    }
  }
  return found;
}

const manifest = {
  generatedAt: new Date().toISOString(),
  images: scanSlotMap(customDir, IMAGE_SLOTS, IMAGE_EXTS, 'assets/custom'),
  audio: scanSlotMap(audioDir, AUDIO_SLOTS, AUDIO_EXTS, 'assets/custom/audio'),
  video: scanSlotMap(videoDir, VIDEO_SLOTS, VIDEO_EXTS, 'assets/custom/video'),
};

writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');

const imgCount = Object.keys(manifest.images).length;
const audioCount = Object.keys(manifest.audio).length;
const videoCount = Object.keys(manifest.video).length;
console.log(
  `[scan-custom-assets] manifest.json updated (images: ${imgCount}, audio: ${audioCount}, video: ${videoCount})`,
);
