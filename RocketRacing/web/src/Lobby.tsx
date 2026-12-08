import { memo, useEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import {
  ArrowLeft,
  Award,
  BarChart2,
  Bell,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Coins,
  Copy,
  Crosshair,
  Crown,
  Flag,
  Flame,
  Gamepad2,
  Gem,
  Globe,
  GripVertical,
  Home,
  Info,
  Mail,
  MapPin,
  Monitor,
  Package,
  Pencil,
  Plus,
  RotateCw,
  Search,
  Settings,
  Share2,
  Shield,
  Shirt,
  Star,
  Swords,
  Trophy,
  User,
  UserCheck,
  UserPlus,
  UserSearch,
  Users,
  Volume2,
  X,
  Zap,
} from 'lucide-react';

export interface Vec3Tuple {
  x: number;
  y: number;
  z: number;
}

export const LOBBY_CAMERA_DEFAULTS = {
  basePos: { x: -0.15, y: 1.56, z: 8.6 } as Vec3Tuple,
  baseTarget: { x: 0.15, y: 1.72, z: -2.2 } as Vec3Tuple,
  fov: 50,
  minDistance: 4.8,
  maxDistance: 10.6,
  minPolarAngle: 1.32,
  maxPolarAngle: 1.62,
  minAzimuthAngle: -0.26,
  maxAzimuthAngle: 0.26,
  interiorBounds: {
    minX: -5.2,
    maxX: 5.2,
    minY: 0.88,
    maxY: 3.65,
    minZ: 2.2,
    maxZ: 9.6,
  },
};

export const LOBBY_PALETTE = {
  skyTop: 0x1a68db,
  skyHorizon: 0x0f1724,
  fogColor: 0x182230,
  amberAccent: 0xf59e0b,
  amberTrim: 0xea580c,
  cyanLed: 0x7dd3fc,
  cyanGlow: 0x38bdf8,
  concreteFloor: 0x3c4552,
  toolRed: 0xc82323,
  bayYellow: 0xfacc15,
};

export const CITY_WINDOW_BACKDROP_URL =
  '/src/assets/images/city_skyline_vista_1796557816423.jpg';

export const PROFILE_SHOWCASE_IMAGE_URL =
  '/assets/aistudio/file_00000000ef808211834c9fad2d2f8785_d94440ab.png';

export const ARMORY_IMAGE_URL =
  '/assets/aistudio/file_00000000975c81f5aef2a76256379c34_6fd04682.png';

export const CHARACTER_SELECT_IMAGE_URL =
  '/assets/aistudio/file_000000003e2c81f58aeec68ce09f8823_3e08cd68.png';

export const SETTINGS_IMAGE_URL =
  '/assets/aistudio/file_00000000666081f5998b93de91003a82_0ae4858b.png';

export const KABIR_UID = '80650905';

export type BottomDockTab = 'LOBBY' | 'WEAPON' | 'CHARACTER' | 'SQUAD';
export type LobbyModalKind =
  | 'none'
  | 'profile'
  | 'search'
  | 'mail'
  | 'settings'
  | 'weapon'
  | 'character'
  | 'rank';

export type AvatarVariant =
  | 'kabir'
  | 'riya'
  | 'axel'
  | 'turbo'
  | 'racer'
  | 'queen'
  | 'progamer'
  | 'darkrider'
  | 'legend';

export type PlayerPresenceStatus = 'Online' | 'In Team' | 'Offline';

export interface FriendEntry {
  id: string;
  uid: string;
  name: string;
  level: number;
  online: boolean;
  avatarVariant: AvatarVariant;
}

export interface SearchPlayerEntry {
  id: string;
  uid: string;
  name: string;
  level: number;
  status: PlayerPresenceStatus;
  avatarVariant: AvatarVariant;
}

export const INITIAL_FRIENDS: FriendEntry[] = [
  { id: 'riya', uid: '80650911', name: 'Riya_Racer', level: 62, online: true, avatarVariant: 'riya' },
  { id: 'axel', uid: '80650922', name: 'Axel.Speed', level: 70, online: true, avatarVariant: 'axel' },
  { id: 'turbo', uid: '80650933', name: 'Turbo_Kid', level: 55, online: false, avatarVariant: 'turbo' },
];

export const SEARCH_FRIENDS_DIRECTORY: SearchPlayerEntry[] = [
  { id: 'riya', uid: '80650911', name: 'Riya_Racer', level: 62, status: 'Online', avatarVariant: 'riya' },
  { id: 'turbo', uid: '80650933', name: 'Turbo_Kid', level: 55, status: 'In Team', avatarVariant: 'turbo' },
  { id: 'axel', uid: '80650922', name: 'Axel.Speed', level: 70, status: 'Offline', avatarVariant: 'axel' },
  { id: 'racer_boy', uid: '80650944', name: 'RACER_Boy', level: 60, status: 'Offline', avatarVariant: 'racer' },
  { id: 'racing_queen', uid: '80650955', name: 'Racing_Queen', level: 58, status: 'Offline', avatarVariant: 'queen' },
];

export const WORLD_PLAYERS_DIRECTORY: SearchPlayerEntry[][] = [
  [
    { id: 'progamer_786', uid: '80651786', name: 'ProGamer#786', level: 67, status: 'Online', avatarVariant: 'progamer' },
    { id: 'dark_rider', uid: '80651640', name: 'DarkRider', level: 64, status: 'In Team', avatarVariant: 'darkrider' },
    { id: 'legend_999', uid: '80651999', name: 'Legend_999', level: 66, status: 'Offline', avatarVariant: 'legend' },
  ],
  [
    { id: 'nitro_viper', uid: '80652110', name: 'Nitro_Viper', level: 71, status: 'Online', avatarVariant: 'racer' },
    { id: 'apex_drift', uid: '80652245', name: 'Apex_Drift', level: 65, status: 'Online', avatarVariant: 'axel' },
    { id: 'shadow_fox', uid: '80652390', name: 'ShadowFox', level: 59, status: 'Offline', avatarVariant: 'queen' },
  ],
];

export interface RankTier {
  id: string;
  name: string;
  badgeColor: string;
}

export const RANK_TIERS: RankTier[] = [
  { id: 'bronze', name: 'Bronze III', badgeColor: '#d97706' },
  { id: 'silver', name: 'Silver II', badgeColor: '#cbd5e1' },
  { id: 'gold', name: 'Gold I', badgeColor: '#facc15' },
  { id: 'platinum', name: 'Platinum IV', badgeColor: '#38bdf8' },
  { id: 'diamond', name: 'Diamond II', badgeColor: '#818cf8' },
  { id: 'heroic', name: 'Heroic', badgeColor: '#ef4444' },
  { id: 'grandmaster', name: 'Grandmaster', badgeColor: '#f59e0b' },
];

export interface RankMapOption {
  id: string;
  name: string;
  tagline: string;
  accentColor: string;
}

export const RANK_MAPS: RankMapOption[] = [
  { id: 'neo-city', name: 'Neo City', tagline: 'Neon Skyline · Urban Circuits', accentColor: '#38bdf8' },
  { id: 'bermuda', name: 'Bermuda Track', tagline: 'Coastal Drop · Tactical Zone', accentColor: '#facc15' },
  { id: 'cyber-highway', name: 'Cyber Highway', tagline: 'High-Speed Overpass · Night', accentColor: '#a855f7' },
  { id: 'alpine', name: 'Alpine Circuit', tagline: 'Snow Peaks · Precision Sightlines', accentColor: '#22d3ee' },
  { id: 'purgatory', name: 'Purgatory Drift', tagline: 'Canyon Bridges · Ranked Arena', accentColor: '#ef4444' },
];

export const GAME_MODES = [
  { id: 'ranked', name: 'Ranked Match', players: '50 Players · BR' },
  { id: 'clash', name: 'Clash Squad', players: '4v4 Tactical Arena' },
  { id: 'battle-royale', name: 'Battle Royale', players: 'Classic Survival' },
  { id: 'lone-wolf', name: 'Lone Wolf', players: '1v1 / 2v2 Duel' },
] as const;

export type SettingsTabId =
  | 'SENSITIVITY'
  | 'CUSTOM HUD'
  | 'SOUND'
  | 'GRAPHICS'
  | 'LANGUAGE'
  | 'NOTIFICATIONS'
  | 'PRIVACY'
  | 'ABOUT';

export interface SensitivitySettings {
  general: number;
  redDot: number;
  scope2x: number;
  scope4x: number;
  sniperScope: number;
  freeLook: number;
}

export const DEFAULT_SENSITIVITY_SETTINGS: SensitivitySettings = {
  general: 100,
  redDot: 90,
  scope2x: 80,
  scope4x: 70,
  sniperScope: 60,
  freeLook: 50,
};

export interface GameSettingsState {
  autoPickup: boolean;
  quickReload: boolean;
  holdToScope: boolean;
  grenadeSlot: 'Single' | 'Double';
  damageIndicator: 'Classic' | 'New';
  hitEffect: 'Classic' | 'Modern';
  killFeed: 'Classic' | 'Simplified';
  showHelmet: boolean;
}

export const DEFAULT_GAME_SETTINGS: GameSettingsState = {
  autoPickup: true,
  quickReload: true,
  holdToScope: true,
  grenadeSlot: 'Single',
  damageIndicator: 'Classic',
  hitEffect: 'Classic',
  killFeed: 'Classic',
  showHelmet: true,
};

export const WEAPON_LOADOUT_OPTIONS = [
  { id: 'valkyrie', name: 'Valkyrie SMG', stat: 'Fire Rate 92 · Close-Mid' },
  { id: 'railgun', name: 'Apex Railgun', stat: 'Damage 98 · Precision' },
  { id: 'striker', name: 'Striker Shotgun', stat: 'Burst 94 · Tactical' },
  { id: 'plasma', name: 'Plasma Rifle', stat: 'Armor Break 90 · Assault' },
] as const;

export type ArmoryCategoryId =
  | 'RIFLE'
  | 'SMG'
  | 'SHOTGUN'
  | 'SNIPER'
  | 'PISTOL'
  | 'MELEE'
  | 'GRENADE'
  | 'OTHERS';

export const ARMORY_CATEGORIES: Array<{ id: ArmoryCategoryId; label: string }> = [
  { id: 'RIFLE', label: 'RIFLE' },
  { id: 'SMG', label: 'SMG' },
  { id: 'SHOTGUN', label: 'SHOTGUN' },
  { id: 'SNIPER', label: 'SNIPER' },
  { id: 'PISTOL', label: 'PISTOL' },
  { id: 'MELEE', label: 'MELEE' },
  { id: 'GRENADE', label: 'GRENADE' },
  { id: 'OTHERS', label: 'OTHERS' },
];

export interface ArmorySkinVariant {
  id: string;
  label: string;
  accentColor: string;
  glowRgba: string;
  cssFilter: string;
  bottomCrop: { x: number; y: number; w: number; h: number };
  sideCrop?: { x: number; y: number; w: number; h: number };
  deltas: {
    damage: number;
    fireRate: number;
    range: number;
    accuracy: number;
  };
}

export const ARMORY_SKIN_VARIANTS: ArmorySkinVariant[] = [
  {
    id: 'inferno',
    label: 'INFERNO DRAGON',
    accentColor: '#ef4444',
    glowRgba: 'rgba(239, 68, 68, 0.55)',
    cssFilter: 'none',
    bottomCrop: { x: 0.134, y: 0.824, w: 0.15, h: 0.102 },
    sideCrop: { x: 0.844, y: 0.212, w: 0.138, h: 0.095 },
    deltas: { damage: 2, fireRate: 1, range: -1, accuracy: 2 },
  },
  {
    id: 'frost',
    label: 'FROST WYRM',
    accentColor: '#38bdf8',
    glowRgba: 'rgba(56, 189, 248, 0.55)',
    cssFilter: 'hue-rotate(195deg) saturate(1.25) brightness(1.06)',
    bottomCrop: { x: 0.312, y: 0.822, w: 0.152, h: 0.11 },
    sideCrop: { x: 0.844, y: 0.326, w: 0.138, h: 0.095 },
    deltas: { damage: 1, fireRate: 2, range: 1, accuracy: 1 },
  },
  {
    id: 'gold',
    label: 'ROYAL GOLD',
    accentColor: '#facc15',
    glowRgba: 'rgba(250, 204, 21, 0.5)',
    cssFilter: 'hue-rotate(36deg) saturate(0.85) brightness(1.16)',
    bottomCrop: { x: 0.482, y: 0.822, w: 0.152, h: 0.11 },
    sideCrop: { x: 0.844, y: 0.441, w: 0.138, h: 0.095 },
    deltas: { damage: 2, fireRate: 0, range: 2, accuracy: 2 },
  },
  {
    id: 'plasma',
    label: 'SHADOW PLASMA',
    accentColor: '#a855f7',
    glowRgba: 'rgba(168, 85, 247, 0.55)',
    cssFilter: 'hue-rotate(265deg) saturate(1.3) brightness(0.98)',
    bottomCrop: { x: 0.652, y: 0.822, w: 0.152, h: 0.11 },
    sideCrop: { x: 0.844, y: 0.556, w: 0.138, h: 0.095 },
    deltas: { damage: 1, fireRate: 2, range: 0, accuracy: 2 },
  },
  {
    id: 'venom',
    label: 'VENOM STRIKE',
    accentColor: '#22c55e',
    glowRgba: 'rgba(34, 197, 94, 0.52)',
    cssFilter: 'hue-rotate(96deg) saturate(1.35) brightness(1.05)',
    bottomCrop: { x: 0.822, y: 0.822, w: 0.152, h: 0.11 },
    deltas: { damage: 2, fireRate: 1, range: 1, accuracy: -1 },
  },
];

export interface ArmoryWeaponSpec {
  id: string;
  category: ArmoryCategoryId;
  name: string;
  baseLevel: number;
  description: string;
  baseStats: {
    damage: number;
    fireRate: number;
    range: number;
    accuracy: number;
  };
}

export const ARMORY_WEAPONS: ArmoryWeaponSpec[] = [
  {
    id: 'm4a1',
    category: 'RIFLE',
    name: 'M4A1',
    baseLevel: 7,
    description:
      'A legendary rifle with fire dragon skin. High damage and excellent accuracy.',
    baseStats: { damage: 72, fireRate: 68, range: 64, accuracy: 74 },
  },
  {
    id: 'ak47',
    category: 'RIFLE',
    name: 'AK-47',
    baseLevel: 6,
    description:
      'Heavy-caliber assault rifle built for devastating armor penetration.',
    baseStats: { damage: 84, fireRate: 56, range: 66, accuracy: 60 },
  },
  {
    id: 'mp5',
    category: 'SMG',
    name: 'MP5',
    baseLevel: 6,
    description:
      'Ultra-fast tactical SMG engineered for rapid close-quarters dominance.',
    baseStats: { damage: 54, fireRate: 90, range: 44, accuracy: 72 },
  },
  {
    id: 'm1887',
    category: 'SHOTGUN',
    name: 'M1887',
    baseLevel: 5,
    description:
      'Double-barrel close-range breaker capable of one-burst eliminations.',
    baseStats: { damage: 94, fireRate: 38, range: 28, accuracy: 58 },
  },
  {
    id: 'awm',
    category: 'SNIPER',
    name: 'AWM',
    baseLevel: 7,
    description:
      'Long-range precision bolt-action sniper rifle with lethal stopping power.',
    baseStats: { damage: 96, fireRate: 26, range: 96, accuracy: 94 },
  },
  {
    id: 'deagle',
    category: 'PISTOL',
    name: 'DESERT EAGLE',
    baseLevel: 5,
    description:
      'High-impact sidearm delivering rifle-grade punch in a compact frame.',
    baseStats: { damage: 76, fireRate: 48, range: 52, accuracy: 70 },
  },
  {
    id: 'katana',
    category: 'MELEE',
    name: 'CYBER KATANA',
    baseLevel: 6,
    description:
      'Razor-edged plasma blade built for silent takedowns and sprint mobility.',
    baseStats: { damage: 88, fireRate: 78, range: 18, accuracy: 92 },
  },
  {
    id: 'frag',
    category: 'GRENADE',
    name: 'FRAG NOVA',
    baseLevel: 4,
    description:
      'High-explosive tactical charge with wide blast radius and thermal pulse.',
    baseStats: { damage: 92, fireRate: 30, range: 55, accuracy: 76 },
  },
  {
    id: 'crossbow',
    category: 'OTHERS',
    name: 'APEX CROSSBOW',
    baseLevel: 5,
    description:
      'Stealth tactical launcher firing high-velocity explosive bolts.',
    baseStats: { damage: 82, fireRate: 40, range: 74, accuracy: 86 },
  },
];

export type CharacterRoleFilter = 'ALL' | 'FIGHTER' | 'DEFENDER' | 'SUPPORT';
export type CharacterSubTab = 'CHARACTER' | 'LOADOUT' | 'VAULT';

export interface CharacterEntry {
  id: string;
  name: string;
  genderSymbol: '♂' | '♀';
  role: Exclude<CharacterRoleFilter, 'ALL'>;
  level: number;
  xp: number;
  maxXp: number;
  gridCol: number;
  gridRow: number;
  accentColor: string;
  skillName: string;
  skillLevel: number;
  skillDesc: string;
  defaultBio: string;
  vaultOutfit: string;
}

export const CHARACTER_ROSTER: CharacterEntry[] = [
  {
    id: 'kabir',
    name: 'KABIR',
    genderSymbol: '♂',
    role: 'FIGHTER',
    level: 68,
    xp: 68,
    maxXp: 1000,
    gridCol: 0,
    gridRow: 0,
    accentColor: '#ef4444',
    skillName: 'Racing Spirit',
    skillLevel: 6,
    skillDesc: 'Increases movement speed while driving by 25%.',
    defaultBio: 'A true racer, never gives up. Dreams big, races harder!',
    vaultOutfit: 'Crimson Apex Jacket',
  },
  {
    id: 'riya',
    name: 'Riya',
    genderSymbol: '♀',
    role: 'SUPPORT',
    level: 62,
    xp: 420,
    maxXp: 1000,
    gridCol: 1,
    gridRow: 0,
    accentColor: '#f43f5e',
    skillName: 'Nitro Aura',
    skillLevel: 5,
    skillDesc: 'Boosts squad acceleration and shield recovery by 18%.',
    defaultBio: 'Precision drift specialist and fearless squad tactician.',
    vaultOutfit: 'Scarlet Drift Suit',
  },
  {
    id: 'veer',
    name: 'Veer',
    genderSymbol: '♂',
    role: 'DEFENDER',
    level: 64,
    xp: 510,
    maxXp: 1000,
    gridCol: 2,
    gridRow: 0,
    accentColor: '#f97316',
    skillName: 'Iron Chassis',
    skillLevel: 6,
    skillDesc: 'Reduces incoming collision and weapon damage by 20%.',
    defaultBio: 'Frontline enforcer who never yields a single corner.',
    vaultOutfit: 'Titan Street Armor',
  },
  {
    id: 'aarav',
    name: 'Aarav',
    genderSymbol: '♂',
    role: 'FIGHTER',
    level: 59,
    xp: 310,
    maxXp: 1000,
    gridCol: 0,
    gridRow: 1,
    accentColor: '#38bdf8',
    skillName: 'Apex Surge',
    skillLevel: 5,
    skillDesc: 'Grants +15% weapon reload speed after eliminations.',
    defaultBio: 'Night-circuit challenger powered by neon reflexes.',
    vaultOutfit: 'Cobalt Neon Hoodie',
  },
  {
    id: 'zara',
    name: 'Zara',
    genderSymbol: '♀',
    role: 'SUPPORT',
    level: 65,
    xp: 640,
    maxXp: 1000,
    gridCol: 1,
    gridRow: 1,
    accentColor: '#a855f7',
    skillName: 'Cyber Pulse',
    skillLevel: 6,
    skillDesc: 'Reveals nearby rivals and restores 12 HP on boost.',
    defaultBio: 'Tech prodigy mapping every shortcut across Neo City.',
    vaultOutfit: 'Violet Pulse Rig',
  },
  {
    id: 'dev',
    name: 'Dev',
    genderSymbol: '♂',
    role: 'DEFENDER',
    level: 61,
    xp: 280,
    maxXp: 1000,
    gridCol: 2,
    gridRow: 1,
    accentColor: '#eab308',
    skillName: 'Tactical Armor',
    skillLevel: 5,
    skillDesc: 'Deploys reinforced ballistic plating in squad fights.',
    defaultBio: 'Calm under fire, built for high-stakes ranked battles.',
    vaultOutfit: 'Stealth Shade Vest',
  },
  {
    id: 'sana',
    name: 'Sana',
    genderSymbol: '♀',
    role: 'SUPPORT',
    level: 57,
    xp: 190,
    maxXp: 1000,
    gridCol: 0,
    gridRow: 2,
    accentColor: '#facc15',
    skillName: 'Swift Reflex',
    skillLevel: 5,
    skillDesc: 'Improves strafe agility and sprint speed by 22%.',
    defaultBio: 'Fastest getaway driver on the coastal highway.',
    vaultOutfit: 'Gold Rush Bomber',
  },
  {
    id: 'rohan',
    name: 'Rohan',
    genderSymbol: '♂',
    role: 'FIGHTER',
    level: 66,
    xp: 775,
    maxXp: 1000,
    gridCol: 1,
    gridRow: 2,
    accentColor: '#ef4444',
    skillName: 'Blaze Striker',
    skillLevel: 6,
    skillDesc: 'Increases critical headshot damage by 18% in ranked.',
    defaultBio: 'Street-track champion chasing Grandmaster glory.',
    vaultOutfit: 'Crimson Bandana Gear',
  },
  {
    id: 'ishita',
    name: 'Ishita',
    genderSymbol: '♀',
    role: 'DEFENDER',
    level: 63,
    xp: 480,
    maxXp: 1000,
    gridCol: 2,
    gridRow: 2,
    accentColor: '#06b6d4',
    skillName: 'Aegis Matrix',
    skillLevel: 5,
    skillDesc: 'Absorbs 25% explosive damage and stabilizes recoil.',
    defaultBio: 'Cyber-ops strategist anchoring the squad defense.',
    vaultOutfit: 'Aegis Cyber Jacket',
  },
];

export const FRIEND_DRAWER_MAX_OFFSET_PX = 258;

export function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.max(min, Math.min(max, value));
}

export function dampValue(
  current: number,
  target: number,
  lambda: number,
  deltaSec: number,
): number {
  const dt = clamp(deltaSec, 0, 0.1);
  const alpha = 1 - Math.exp(-lambda * dt);
  return current + (target - current) * alpha;
}

export function clampOrbitCameraDistance(distance: number): number {
  return clamp(
    distance,
    LOBBY_CAMERA_DEFAULTS.minDistance,
    LOBBY_CAMERA_DEFAULTS.maxDistance,
  );
}

/**
 * Guarantees camera coordinates stay strictly inside the enclosed garage lobby walls,
 * floor, and ceiling — never leaving the showroom interior.
 */
export function clampCameraInsideLobby(pos: Vec3Tuple): Vec3Tuple {
  const b = LOBBY_CAMERA_DEFAULTS.interiorBounds;
  return {
    x: clamp(pos.x, b.minX, b.maxX),
    y: clamp(pos.y, b.minY, b.maxY),
    z: clamp(pos.z, b.minZ, b.maxZ),
  };
}

/**
 * Clamps horizontal drag offset of the Team/Friends Request List drawer
 * between 0 (fully open inside lobby) and FRIEND_DRAWER_MAX_OFFSET_PX (slid out to right edge).
 */
export function clampFriendDrawerOffset(offsetPx: number): number {
  return clamp(offsetPx, 0, FRIEND_DRAWER_MAX_OFFSET_PX);
}

/**
 * Snaps horizontal drag offset after pointer release to either open (0) or tucked out.
 */
export function snapFriendDrawerOffset(offsetPx: number): number {
  const clamped = clampFriendDrawerOffset(offsetPx);
  return clamped > FRIEND_DRAWER_MAX_OFFSET_PX * 0.42
    ? FRIEND_DRAWER_MAX_OFFSET_PX
    : 0;
}

/**
 * Invites a friend into the active squad (max 4 total including host), creating the squad
 * automatically if not yet formed.
 */
export function addMemberToSquad(currentSquadIds: string[], friendId: string): string[] {
  if (currentSquadIds.includes(friendId)) return currentSquadIds;
  if (currentSquadIds.length >= 3) return currentSquadIds;
  return [...currentSquadIds, friendId];
}

export function removeMemberFromSquad(currentSquadIds: string[], friendId: string): string[] {
  return currentSquadIds.filter((id) => id !== friendId);
}

/**
 * Filters a player list by case-insensitive player name or UID substring.
 */
export function searchPlayersByQuery<T extends { name: string; uid: string }>(
  players: T[],
  query: string,
): T[] {
  const q = query.trim().toLowerCase();
  if (!q) return players;
  return players.filter(
    (p) => p.name.toLowerCase().includes(q) || p.uid.toLowerCase().includes(q),
  );
}

/**
 * Builds a deterministic lookup result when a user searches a specific UID or player name
 * not already present in the Friends or World directories.
 */
export function resolveCustomUidLookup(
  query: string,
  existingPlayers: Array<{ name: string; uid: string }>,
): SearchPlayerEntry | null {
  const q = query.trim();
  if (!q) return null;
  const lower = q.toLowerCase();
  const alreadyPresent = existingPlayers.some(
    (p) => p.name.toLowerCase().includes(lower) || p.uid.toLowerCase().includes(lower),
  );
  if (alreadyPresent) return null;
  const isNumeric = /^\d+$/.test(q);
  const uid = isNumeric ? q.padEnd(8, '0').slice(0, 10) : `8065${String(q.length * 137).padStart(4, '0')}`;
  const name = isNumeric ? `Racer_${q.slice(-4)}` : q;
  return {
    id: `uid_${uid}_${name.toLowerCase().replace(/[^a-z0-9]/g, '_')}`,
    uid,
    name,
    level: 54,
    status: 'Online',
    avatarVariant: 'progamer',
  };
}

export function getRankTierById(rankId: string): RankTier {
  return RANK_TIERS.find((r) => r.id === rankId) ?? RANK_TIERS[2];
}

export function normalizeProfileBio(raw: string): string {
  return raw.replace(/\r\n/g, '\n').trim().slice(0, 140);
}

export function computeCropBackgroundStyle(
  imageUrl: string,
  crop: { x: number; y: number; w: number; h: number },
  cssFilter?: string,
) {
  const sizeX = (1 / crop.w) * 100;
  const sizeY = (1 / crop.h) * 100;
  const posX = (crop.x / (1 - crop.w)) * 100;
  const posY = (crop.y / (1 - crop.h)) * 100;
  return {
    backgroundImage: `url(${imageUrl})`,
    backgroundSize: `${sizeX.toFixed(2)}% ${sizeY.toFixed(2)}%`,
    backgroundPosition: `${posX.toFixed(2)}% ${posY.toFixed(2)}%`,
    backgroundRepeat: 'no-repeat' as const,
    ...(cssFilter && cssFilter !== 'none' ? { filter: cssFilter } : {}),
  };
}

export function getCharacterPortraitCrop(col: number, row: number) {
  const colXs = [0.019, 0.1145, 0.210];
  const rowYs = [0.268, 0.466, 0.663];
  return {
    x: colXs[col] ?? colXs[0],
    y: rowYs[row] ?? rowYs[0],
    w: 0.086,
    h: 0.135,
  };
}

export function filterArmoryWeaponsByCategory(
  category: ArmoryCategoryId,
): ArmoryWeaponSpec[] {
  return ARMORY_WEAPONS.filter((w) => w.category === category);
}

export function computeWeaponAttributes(
  weapon: ArmoryWeaponSpec,
  skin: ArmorySkinVariant,
  level: number,
) {
  const levelBonus = Math.max(0, level - weapon.baseLevel) * 3;
  return {
    damage: clamp(weapon.baseStats.damage + skin.deltas.damage * 4 + levelBonus, 10, 100),
    fireRate: clamp(weapon.baseStats.fireRate + skin.deltas.fireRate * 4 + levelBonus, 10, 100),
    range: clamp(weapon.baseStats.range + skin.deltas.range * 4 + Math.floor(levelBonus / 2), 10, 100),
    accuracy: clamp(weapon.baseStats.accuracy + skin.deltas.accuracy * 4 + levelBonus, 10, 100),
    deltas: skin.deltas,
  };
}

export function upgradeWeaponLevel(
  currentLevel: number,
  currentCoins: number,
): { upgraded: boolean; nextLevel: number; nextCoins: number; cost: number } {
  const cost = 2500 + currentLevel * 500;
  if (currentLevel >= 15 || currentCoins < cost) {
    return { upgraded: false, nextLevel: currentLevel, nextCoins: currentCoins, cost };
  }
  return {
    upgraded: true,
    nextLevel: currentLevel + 1,
    nextCoins: currentCoins - cost,
    cost,
  };
}

export function filterCharactersByRole(
  role: CharacterRoleFilter,
): CharacterEntry[] {
  if (role === 'ALL') return CHARACTER_ROSTER;
  return CHARACTER_ROSTER.filter((c) => c.role === role);
}

export function cycleCharacterId(
  currentId: string,
  direction: -1 | 1,
  role: CharacterRoleFilter = 'ALL',
): string {
  const list = filterCharactersByRole(role);
  if (list.length === 0) return currentId;
  const idx = list.findIndex((c) => c.id === currentId);
  if (idx === -1) return list[0].id;
  const nextIdx = (idx + direction + list.length) % list.length;
  return list[nextIdx].id;
}

export function resetSensitivitySettings(): SensitivitySettings {
  return { ...DEFAULT_SENSITIVITY_SETTINGS };
}

export function getRankMapById(mapId: string): RankMapOption {
  return RANK_MAPS.find((m) => m.id === mapId) ?? RANK_MAPS[0];
}

function configureTexture(
  tex: THREE.CanvasTexture,
  isColor: boolean,
  maxAnisotropy: number,
  repeatX = 1,
  repeatY = 1,
): THREE.CanvasTexture {
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = Math.max(1, maxAnisotropy);
  tex.needsUpdate = true;
  return tex;
}

function buildShowroomEnvScene(): THREE.Scene {
  const envScene = new THREE.Scene();

  const groundMat = new THREE.MeshBasicMaterial({
    color: 0x0a0e14,
    side: THREE.BackSide,
  });
  const lowerSphere = new THREE.Mesh(
    new THREE.SphereGeometry(28, 24, 12, 0, Math.PI * 2, Math.PI * 0.48, Math.PI * 0.52),
    groundMat,
  );
  envScene.add(lowerSphere);

  const skyMat = new THREE.MeshBasicMaterial({
    color: 0xd5e4f5,
    side: THREE.BackSide,
  });
  const upperSphere = new THREE.Mesh(
    new THREE.SphereGeometry(28, 24, 12, 0, Math.PI * 2, 0, Math.PI * 0.52),
    skyMat,
  );
  envScene.add(upperSphere);

  const horizonBand = new THREE.Mesh(
    new THREE.CylinderGeometry(26, 26, 5.5, 24, 1, true),
    new THREE.MeshBasicMaterial({ color: 0xf4f8ff, side: THREE.BackSide }),
  );
  horizonBand.position.y = 2.4;
  envScene.add(horizonBand);

  const sunPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 10),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(5.0, 4.6, 3.8) }),
  );
  sunPanel.position.set(-15, 14, 10);
  sunPanel.lookAt(0, 0, 0);
  envScene.add(sunPanel);

  const ledColor = new THREE.MeshBasicMaterial({
    color: new THREE.Color(2.6, 4.2, 5.2),
  });
  for (const [lx, lz] of [
    [3.5, -2.5],
    [7.0, -2.5],
    [3.5, 1.5],
    [7.0, 1.5],
    [-2.5, 1.8],
  ]) {
    const strip = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 0.72), ledColor);
    strip.position.set(lx, 9.5, lz);
    strip.rotation.x = Math.PI / 2;
    envScene.add(strip);
  }

  const darkBounce = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 3.2),
    new THREE.MeshBasicMaterial({ color: 0x111722 }),
  );
  darkBounce.position.set(0, 1.4, 22);
  darkBounce.lookAt(0, 1.4, 0);
  envScene.add(darkBounce);

  return envScene;
}

interface FloorTextureSet {
  map: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
}

function createGarageFloorTextures(maxAnisotropy: number): FloorTextureSet {
  const size = 1024;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d')!;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;

  const bgGrad = ctx.createLinearGradient(0, 0, size, size);
  bgGrad.addColorStop(0, '#444c57');
  bgGrad.addColorStop(0.5, '#343b45');
  bgGrad.addColorStop(1, '#262c34');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, size, size);

  rCtx.fillStyle = '#383838';
  rCtx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  let seed = 1337;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < 3200; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const w = 8 + rand() * 38;
    const h = 2 + rand() * 7;
    const alpha = 0.016 + rand() * 0.026;
    const bright = rand() > 0.5;
    ctx.fillStyle = bright
      ? `rgba(205, 215, 228, ${alpha})`
      : `rgba(10, 14, 18, ${alpha})`;
    ctx.fillRect(x, y, w, h);

    rCtx.fillStyle = bright ? 'rgba(28, 28, 28, 0.16)' : 'rgba(95, 95, 95, 0.14)';
    rCtx.fillRect(x, y, w, h);
  }

  const worldToUV = (wx: number, wz: number): [number, number] => [
    ((wx + 14) / 28) * size,
    ((wz + 8) / 22) * size,
  ];

  const [, backWallV] = worldToUV(0, -5.55);
  const backAO = ctx.createLinearGradient(0, backWallV, 0, backWallV + 75);
  backAO.addColorStop(0, 'rgba(6, 9, 14, 0.72)');
  backAO.addColorStop(1, 'rgba(6, 9, 14, 0)');
  ctx.fillStyle = backAO;
  ctx.fillRect(size * 0.45, backWallV, size * 0.55, 75);

  const [rightWallU] = worldToUV(10.4, 0);
  const rightAO = ctx.createLinearGradient(rightWallU, 0, rightWallU - 65, 0);
  rightAO.addColorStop(0, 'rgba(6, 9, 14, 0.72)');
  rightAO.addColorStop(1, 'rgba(6, 9, 14, 0)');
  ctx.fillStyle = rightAO;
  ctx.fillRect(rightWallU - 65, 0, 65, size);

  const [sunX, sunY] = worldToUV(-3.0, 2.2);
  const sunWash = ctx.createRadialGradient(sunX, sunY, 12, sunX, sunY, size * 0.34);
  sunWash.addColorStop(0, 'rgba(210, 228, 248, 0.2)');
  sunWash.addColorStop(0.55, 'rgba(150, 185, 220, 0.08)');
  sunWash.addColorStop(1, 'rgba(80, 130, 190, 0)');
  ctx.fillStyle = sunWash;
  ctx.fillRect(0, 0, size, size);

  for (const [lx, lz, lw] of [
    [3.4, 2.5, 90],
    [6.6, 2.5, 90],
    [4.4, 5.2, 110],
    [7.4, 5.2, 100],
  ]) {
    const [u, v] = worldToUV(lx, lz);
    const ledGrad = ctx.createRadialGradient(u, v, 4, u, v, lw);
    ledGrad.addColorStop(0, 'rgba(170, 225, 255, 0.16)');
    ledGrad.addColorStop(0.5, 'rgba(96, 189, 248, 0.06)');
    ledGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = ledGrad;
    ctx.beginPath();
    ctx.ellipse(u, v, lw * 0.58, lw * 1.2, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  const step = size / 4;
  ctx.strokeStyle = 'rgba(10, 14, 20, 0.88)';
  ctx.lineWidth = 3;
  bCtx.strokeStyle = '#222222';
  bCtx.lineWidth = 4;
  rCtx.strokeStyle = '#929292';
  rCtx.lineWidth = 3;

  for (let i = 1; i < 4; i++) {
    const p = i * step;
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, size);
    ctx.moveTo(0, p);
    ctx.lineTo(size, p);
    ctx.stroke();

    bCtx.beginPath();
    bCtx.moveTo(p, 0);
    bCtx.lineTo(p, size);
    bCtx.moveTo(0, p);
    bCtx.lineTo(size, p);
    bCtx.stroke();
  }

  const drawYellowLine = (
    x1: number,
    z1: number,
    x2: number,
    z2: number,
    widthPx = 9,
  ) => {
    const [u1, v1] = worldToUV(x1, z1);
    const [u2, v2] = worldToUV(x2, z2);
    ctx.save();
    ctx.strokeStyle = 'rgba(217, 163, 14, 0.9)';
    ctx.lineWidth = widthPx;
    ctx.lineCap = 'butt';
    ctx.beginPath();
    ctx.moveTo(u1, v1);
    ctx.lineTo(u2, v2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(250, 224, 120, 0.45)';
    ctx.lineWidth = Math.max(2, widthPx * 0.25);
    ctx.beginPath();
    ctx.moveTo(u1, v1);
    ctx.lineTo(u2, v2);
    ctx.stroke();
    ctx.restore();
  };

  drawYellowLine(-13.5, 4.1, 13.5, 4.1, 10);
  drawYellowLine(-13.5, -2.1, 13.5, -2.1, 8);
  drawYellowLine(-5.1, -5.5, -5.1, 10.5, 8);
  drawYellowLine(0.4, -5.5, 0.4, 10.5, 9);
  drawYellowLine(6.6, -5.5, 6.6, 10.5, 8);
  drawYellowLine(-3.8, 4.1, -1.2, 4.1, 10);
  drawYellowLine(1.9, 4.1, 4.9, 4.1, 10);

  return {
    map: configureTexture(new THREE.CanvasTexture(colorCanvas), true, maxAnisotropy),
    roughnessMap: configureTexture(
      new THREE.CanvasTexture(roughCanvas),
      false,
      maxAnisotropy,
    ),
    bumpMap: configureTexture(new THREE.CanvasTexture(bumpCanvas), false, maxAnisotropy),
  };
}

function createTelemetryScreenTexture(): THREE.CanvasTexture {
  const w = 256;
  const h = 160;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#071320';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(56, 189, 248, 0.22)';
  ctx.lineWidth = 1;
  for (let x = 16; x < w; x += 24) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 16; y < h; y += 24) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(12, 128);
  ctx.bezierCurveTo(65, 118, 125, 38, 244, 28);
  ctx.stroke();

  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(12, 138);
  ctx.bezierCurveTo(85, 85, 155, 55, 244, 62);
  ctx.stroke();

  ctx.fillStyle = '#bae6fd';
  ctx.font = 'bold 14px monospace';
  ctx.fillText('DYNO BOOST // 980 HP', 14, 20);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createGlowSpriteTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2,
  );
  grad.addColorStop(0, 'rgba(224, 245, 255, 0.96)');
  grad.addColorStop(0.24, 'rgba(125, 211, 252, 0.58)');
  grad.addColorStop(0.6, 'rgba(56, 189, 248, 0.16)');
  grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

interface SignTextureSet {
  map: THREE.CanvasTexture;
  emissiveMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
}

function createRollerDoorSignTexture(maxAnisotropy: number): SignTextureSet {
  const w = 1024;
  const h = 512;

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = w;
  colorCanvas.height = h;
  const ctx = colorCanvas.getContext('2d')!;

  const emissiveCanvas = document.createElement('canvas');
  emissiveCanvas.width = w;
  emissiveCanvas.height = h;
  const eCtx = emissiveCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = w;
  bumpCanvas.height = h;
  const bCtx = bumpCanvas.getContext('2d')!;

  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#16202e');
  bg.addColorStop(0.32, '#243144');
  bg.addColorStop(1, '#101722');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  eCtx.fillStyle = '#000000';
  eCtx.fillRect(0, 0, w, h);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, w, h);

  const slatCount = 28;
  const slatH = h / slatCount;
  for (let i = 0; i < slatCount; i++) {
    const y = i * slatH;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.07)';
    ctx.fillRect(0, y, w, 3);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.44)';
    ctx.fillRect(0, y + slatH - 3, w, 3);

    bCtx.fillStyle = '#bababa';
    bCtx.fillRect(0, y, w, slatH * 0.45);
    bCtx.fillStyle = '#424242';
    bCtx.fillRect(0, y + slatH * 0.55, w, slatH * 0.45);
  }

  const glow = ctx.createLinearGradient(0, 0, 0, 155);
  glow.addColorStop(0, 'rgba(125, 211, 252, 0.38)');
  glow.addColorStop(1, 'rgba(125, 211, 252, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, 155);

  const drawLogo = (
    targetCtx: CanvasRenderingContext2D,
    fill: string,
    shadow: boolean,
  ) => {
    targetCtx.save();
    targetCtx.translate(w * 0.5, h * 0.39);
    targetCtx.transform(1, 0, -0.18, 1, 0, 0);
    targetCtx.textAlign = 'center';
    targetCtx.textBaseline = 'middle';
    targetCtx.font = '900 84px "Chakra Petch", Impact, "Arial Black", sans-serif';
    if (shadow) {
      targetCtx.shadowColor = 'rgba(56, 189, 248, 0.5)';
      targetCtx.shadowBlur = 24;
    }
    targetCtx.fillStyle = fill;
    targetCtx.fillText('ROCKET', 0, -40);
    targetCtx.fillText('RACING', 0, 42);
    targetCtx.restore();
  };

  drawLogo(ctx, '#eef6ff', true);
  drawLogo(eCtx, '#cfe8ff', false);

  return {
    map: configureTexture(new THREE.CanvasTexture(colorCanvas), true, maxAnisotropy),
    emissiveMap: configureTexture(
      new THREE.CanvasTexture(emissiveCanvas),
      true,
      maxAnisotropy,
    ),
    bumpMap: configureTexture(new THREE.CanvasTexture(bumpCanvas), false, maxAnisotropy),
  };
}

function createTireTreadTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const w = 256;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#191d23';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = '#090b0f';
  ctx.lineWidth = 8;
  for (let y = -32; y < h + 32; y += 28) {
    ctx.beginPath();
    ctx.moveTo(0, y + 24);
    ctx.lineTo(w * 0.5, y);
    ctx.lineTo(w, y + 24);
    ctx.stroke();
  }
  return configureTexture(new THREE.CanvasTexture(canvas), true, maxAnisotropy, 4, 1);
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.08,
    size / 2,
    size / 2,
    size * 0.48,
  );
  grad.addColorStop(0, 'rgba(6, 10, 16, 0.85)');
  grad.addColorStop(0.55, 'rgba(8, 12, 18, 0.5)');
  grad.addColorStop(1, 'rgba(8, 12, 18, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createTireWithRim(
  tireMat: THREE.Material,
  rimMat: THREE.Material,
  darkMat: THREE.Material,
  radius = 0.43,
  width = 0.3,
): THREE.Group {
  const g = new THREE.Group();

  const hw = width * 0.5;
  const rInner = radius * 0.62;
  const lathePts = [
    new THREE.Vector2(rInner, -hw * 0.84),
    new THREE.Vector2(radius * 0.82, -hw),
    new THREE.Vector2(radius * 0.96, -hw * 0.88),
    new THREE.Vector2(radius, -hw * 0.66),
    new THREE.Vector2(radius, hw * 0.66),
    new THREE.Vector2(radius * 0.96, hw * 0.88),
    new THREE.Vector2(radius * 0.82, hw),
    new THREE.Vector2(rInner, hw * 0.84),
  ];
  const tireGeo = new THREE.LatheGeometry(lathePts, 28);
  const tire = new THREE.Mesh(tireGeo, tireMat);
  tire.castShadow = true;
  tire.receiveShadow = true;
  g.add(tire);

  const hub = new THREE.Mesh(
    new THREE.CylinderGeometry(rInner, rInner, width * 0.88, 22),
    darkMat,
  );
  g.add(hub);

  const spokeGeo = new THREE.BoxGeometry(rInner * 1.9, width * 0.86, 0.032);
  for (let i = 0; i < 6; i++) {
    const spoke = new THREE.Mesh(spokeGeo, rimMat);
    spoke.rotation.y = (i * Math.PI) / 6;
    g.add(spoke);
  }

  const lipGeo = new THREE.TorusGeometry(rInner, 0.02, 10, 28);
  lipGeo.rotateX(Math.PI / 2);
  for (const side of [-1, 1]) {
    const lip = new THREE.Mesh(lipGeo, rimMat);
    lip.position.y = side * (width * 0.42);
    g.add(lip);
  }
  return g;
}

function createToolCabinet(
  redMat: THREE.Material,
  chromeMat: THREE.Material,
): THREE.Group {
  const g = new THREE.Group();
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x151920, roughness: 0.6 });

  const body = new THREE.Mesh(new THREE.BoxGeometry(1.18, 1.12, 0.62), redMat);
  body.position.y = 0.64;
  body.castShadow = true;
  body.receiveShadow = true;
  g.add(body);

  const topMat = new THREE.MeshStandardMaterial({ color: 0x0f1318, roughness: 0.8 });
  const topPad = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.045, 0.65), topMat);
  topPad.position.y = 1.21;
  g.add(topPad);

  const drawerHeights = [0.09, 0.09, 0.11, 0.11, 0.14, 0.16, 0.22];
  let curY = 1.12;
  for (const dh of drawerHeights) {
    curY -= dh / 2 + 0.018;
    const face = new THREE.Mesh(new THREE.BoxGeometry(1.08, dh, 0.03), redMat);
    face.position.set(0, curY, 0.315);
    g.add(face);

    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.018, 0.028), chromeMat);
    handle.position.set(0, curY + dh * 0.22, 0.335);
    g.add(handle);
    curY -= dh / 2;
  }

  const pushBar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.018, 0.018, 0.52, 8),
    chromeMat,
  );
  pushBar.rotation.x = Math.PI / 2;
  pushBar.position.set(-0.64, 1.05, 0);
  g.add(pushBar);

  const casterGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.04, 10);
  casterGeo.rotateZ(Math.PI / 2);
  for (const [cx, cz] of [
    [-0.48, -0.22],
    [0.48, -0.22],
    [-0.48, 0.22],
    [0.48, 0.22],
  ]) {
    const caster = new THREE.Mesh(casterGeo, darkMat);
    caster.position.set(cx, 0.055, cz);
    g.add(caster);
  }
  return g;
}

function buildGarageEnvironment(maxAnisotropy: number): {
  group: THREE.Group;
  dustPoints: THREE.Points;
  backdropTexture: THREE.Texture;
} {
  const group = new THREE.Group();

  const floorTex = createGarageFloorTextures(maxAnisotropy);
  const signTex = createRollerDoorSignTexture(maxAnisotropy);
  const tireTreadMap = createTireTreadTexture(maxAnisotropy);
  const contactShadowMap = createContactShadowTexture();
  const telemetryMap = createTelemetryScreenTexture();
  const glowMap = createGlowSpriteTexture();

  // 1. Glossy Polished Concrete Garage Floor
  const floorGeo = new THREE.PlaneGeometry(28, 22);
  floorGeo.rotateX(-Math.PI / 2);
  const floorMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: floorTex.map,
    roughnessMap: floorTex.roughnessMap,
    bumpMap: floorTex.bumpMap,
    bumpScale: 0.012,
    roughness: 0.24,
    metalness: 0.22,
    envMapIntensity: 0.95,
  });
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.position.set(0, 0, 3);
  floor.receiveShadow = true;
  group.add(floor);

  const steelMat = new THREE.MeshStandardMaterial({
    color: 0x2b3543,
    metalness: 0.78,
    roughness: 0.34,
    envMapIntensity: 1.35,
  });

  const darkSteelMat = new THREE.MeshStandardMaterial({
    color: 0x181f2a,
    metalness: 0.82,
    roughness: 0.32,
    envMapIntensity: 1.3,
  });

  const amberTrimMat = new THREE.MeshStandardMaterial({
    color: 0xea580c,
    emissive: 0x7c2d12,
    emissiveIntensity: 0.45,
    metalness: 0.52,
    roughness: 0.26,
  });

  const ledTubeMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xbae6fd,
    emissiveIntensity: 3.9,
    roughness: 0.08,
  });

  const addLedHalo = (
    x: number,
    y: number,
    z: number,
    sx: number,
    sy: number,
    opacity = 0.24,
  ) => {
    const sprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowMap,
        color: 0x7dd3fc,
        transparent: true,
        opacity,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    sprite.position.set(x, y, z);
    sprite.scale.set(sx, sy, 1);
    group.add(sprite);
  };

  // 2. Center Vertical Steel Column
  const colGroup = new THREE.Group();
  colGroup.position.set(0.48, 0, -5.0);

  const mainCol = new THREE.Mesh(new THREE.BoxGeometry(0.86, 4.7, 0.92), steelMat);
  mainCol.position.y = 2.35;
  mainCol.castShadow = true;
  mainCol.receiveShadow = true;
  colGroup.add(mainCol);

  const flange = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.24, 1.08), darkSteelMat);
  flange.position.y = 0.12;
  colGroup.add(flange);

  const hazardBand = new THREE.Mesh(
    new THREE.BoxGeometry(0.9, 0.14, 0.96),
    new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.45, metalness: 0.25 }),
  );
  hazardBand.position.y = 0.31;
  colGroup.add(hazardBand);

  const topGusset = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.3, 1.12), darkSteelMat);
  topGusset.position.y = 4.42;
  colGroup.add(topGusset);

  const safetySign = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.34, 0.03),
    new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.4 }),
  );
  safetySign.position.set(0.05, 1.85, 0.47);
  colGroup.add(safetySign);

  const safetyHeader = new THREE.Mesh(
    new THREE.BoxGeometry(0.22, 0.08, 0.034),
    new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.4 }),
  );
  safetyHeader.position.set(0.05, 1.98, 0.472);
  colGroup.add(safetyHeader);

  const reel = new THREE.Mesh(
    new THREE.TorusGeometry(0.18, 0.045, 10, 20),
    new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.4 }),
  );
  reel.rotation.y = Math.PI / 2;
  reel.position.set(0.48, 1.45, 0.15);
  colGroup.add(reel);

  const colLedHousing = new THREE.Mesh(
    new THREE.BoxGeometry(0.12, 1.85, 0.12),
    darkSteelMat,
  );
  colLedHousing.position.set(0.48, 2.6, 0.36);
  colGroup.add(colLedHousing);

  const colLed = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.75, 0.07), ledTubeMat);
  colLed.position.set(0.51, 2.6, 0.41);
  colGroup.add(colLed);

  group.add(colGroup);
  addLedHalo(0.99, 2.6, -4.57, 1.25, 2.85);

  // 3. Left Panoramic Tempered-Glass Window Bay + 3D City Skyline Backdrop Image
  const textureLoader = new THREE.TextureLoader();
  const backdropMaterial = new THREE.MeshBasicMaterial({
    color: 0x9ec5eb,
    fog: false,
  });
  const backdropTexture = textureLoader.load(
    CITY_WINDOW_BACKDROP_URL,
    (loaded) => {
      loaded.colorSpace = THREE.SRGBColorSpace;
      loaded.anisotropy = Math.max(1, maxAnisotropy);
      loaded.repeat.set(0.62, 0.84);
      loaded.offset.set(0.19, 0.09);
      backdropMaterial.color.setHex(0xffffff);
      backdropMaterial.map = loaded;
      backdropMaterial.needsUpdate = true;
    },
    undefined,
    () => {
      backdropMaterial.color.setHex(0x28548a);
      backdropMaterial.needsUpdate = true;
    },
  );
  backdropTexture.colorSpace = THREE.SRGBColorSpace;
  backdropTexture.anisotropy = Math.max(1, maxAnisotropy);
  backdropTexture.repeat.set(0.62, 0.84);
  backdropTexture.offset.set(0.19, 0.09);
  backdropMaterial.map = backdropTexture;

  const backdropGeo = new THREE.PlaneGeometry(11.8, 5.1, 20, 1);
  const posAttr = backdropGeo.getAttribute('position') as THREE.BufferAttribute;
  for (let i = 0; i < posAttr.count; i++) {
    const px = posAttr.getX(i);
    const normX = px / 5.9;
    posAttr.setZ(i, -0.45 * (1 - normX * normX));
  }
  backdropGeo.computeVertexNormals();

  const backdropMesh = new THREE.Mesh(backdropGeo, backdropMaterial);
  backdropMesh.position.set(-5.35, 2.48, -5.85);
  group.add(backdropMesh);

  const windowGlass = new THREE.Mesh(
    new THREE.PlaneGeometry(10.6, 4.4),
    new THREE.MeshPhysicalMaterial({
      color: 0xdbeafe,
      transparent: true,
      opacity: 0.14,
      roughness: 0.05,
      metalness: 0.25,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      envMapIntensity: 1.8,
      depthWrite: false,
    }),
  );
  windowGlass.position.set(-5.15, 2.35, -5.48);
  group.add(windowGlass);

  const windowSill = new THREE.Mesh(new THREE.BoxGeometry(11.0, 0.24, 0.42), darkSteelMat);
  windowSill.position.set(-5.15, 0.12, -5.45);
  group.add(windowSill);

  const windowHeader = new THREE.Mesh(new THREE.BoxGeometry(11.0, 0.42, 0.55), darkSteelMat);
  windowHeader.position.set(-5.15, 4.46, -5.4);
  group.add(windowHeader);

  for (const mx of [-8.2, -4.8, -1.6]) {
    const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.11, 4.35, 0.18), darkSteelMat);
    mullion.position.set(mx, 2.25, -5.45);
    group.add(mullion);
  }

  // 4. Right Back Corrugated Roller Shutter Door with ROCKET RACING Sign
  const shutterGeo = new THREE.PlaneGeometry(9.8, 4.4);
  const shutterMat = new THREE.MeshStandardMaterial({
    map: signTex.map,
    emissive: 0xffffff,
    emissiveMap: signTex.emissiveMap,
    emissiveIntensity: 0.66,
    bumpMap: signTex.bumpMap,
    bumpScale: 0.045,
    metalness: 0.7,
    roughness: 0.36,
    envMapIntensity: 1.25,
  });
  const shutterDoor = new THREE.Mesh(shutterGeo, shutterMat);
  shutterDoor.position.set(5.4, 2.2, -5.55);
  shutterDoor.receiveShadow = true;
  group.add(shutterDoor);

  const frameHeader = new THREE.Mesh(new THREE.BoxGeometry(10.2, 0.42, 0.55), darkSteelMat);
  frameHeader.position.set(5.4, 4.46, -5.4);
  group.add(frameHeader);

  const signLedBar = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.08, 0.1), ledTubeMat);
  signLedBar.position.set(5.4, 4.05, -5.22);
  group.add(signLedBar);
  addLedHalo(5.4, 4.05, -5.15, 7.2, 0.9);

  // 5. Full Side Interior Garage Walls + Structural Pilasters
  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.6, 4.9, 20.5), darkSteelMat);
  rightWall.position.set(10.55, 2.45, 3.6);
  rightWall.receiveShadow = true;
  group.add(rightWall);

  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.6, 4.9, 20.5), darkSteelMat);
  leftWall.position.set(-10.55, 2.45, 3.6);
  leftWall.receiveShadow = true;
  group.add(leftWall);

  for (const pz of [-2.5, 1.2, 4.8, 8.4]) {
    const rightPilaster = new THREE.Mesh(
      new THREE.BoxGeometry(0.75, 4.7, 0.85),
      steelMat,
    );
    rightPilaster.position.set(9.85, 2.35, pz);
    group.add(rightPilaster);

    const leftPilaster = new THREE.Mesh(
      new THREE.BoxGeometry(0.75, 4.7, 0.85),
      steelMat,
    );
    leftPilaster.position.set(-9.85, 2.35, pz);
    group.add(leftPilaster);
  }

  for (const [lx, lz] of [
    [9.45, -2.08],
    [9.45, 1.62],
    [-9.45, -2.08],
    [-9.45, 1.62],
  ]) {
    const wallLed = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.0, 0.08), ledTubeMat);
    wallLed.position.set(lx, 2.6, lz);
    group.add(wallLed);
    addLedHalo(lx, 2.6, lz + 0.04, 1.15, 2.85);
  }

  // 6. Full-Span Enclosed Garage Ceiling + Overhead Steel Beams & LED Light Bars
  const ceiling = new THREE.Mesh(new THREE.BoxGeometry(22.4, 0.36, 17.6), darkSteelMat);
  ceiling.position.set(0.0, 4.68, 2.6);
  group.add(ceiling);

  const pStart = new THREE.Vector3(-10.2, 4.46, 3.6);
  const pEnd = new THREE.Vector3(0.48, 4.38, -1.2);
  const beamDir = new THREE.Vector3().subVectors(pEnd, pStart);
  const beamLen = beamDir.length();
  const beamMid = new THREE.Vector3().addVectors(pStart, pEnd).multiplyScalar(0.5);

  const diagBeamGroup = new THREE.Group();
  diagBeamGroup.position.copy(beamMid);
  diagBeamGroup.lookAt(pEnd);

  const beamCore = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.42, beamLen), steelMat);
  diagBeamGroup.add(beamCore);

  const beamOrange = new THREE.Mesh(
    new THREE.BoxGeometry(0.86, 0.085, beamLen),
    amberTrimMat,
  );
  beamOrange.position.y = -0.23;
  diagBeamGroup.add(beamOrange);
  group.add(diagBeamGroup);

  for (let iz = 0; iz < 5; iz++) {
    const zPos = -4.2 + iz * 2.4;
    const rib = new THREE.Mesh(new THREE.BoxGeometry(21.4, 0.14, 0.22), steelMat);
    rib.position.set(0, 4.45, zPos);
    group.add(rib);
  }

  for (const [lx, lz, len] of [
    [-6.2, -2.6, 2.4],
    [-2.8, -2.6, 2.4],
    [-5.8, 0.6, 2.6],
    [-2.4, 0.6, 2.6],
    [3.2, -2.6, 2.4],
    [6.6, -2.6, 2.4],
    [3.4, 0.6, 2.6],
    [6.8, 0.6, 2.6],
    [4.4, 3.4, 2.6],
    [-4.4, 3.4, 2.6],
  ]) {
    const housing = new THREE.Mesh(
      new THREE.BoxGeometry(len + 0.16, 0.07, 0.24),
      steelMat,
    );
    housing.position.set(lx, 4.47, lz);
    group.add(housing);

    const tube = new THREE.Mesh(new THREE.BoxGeometry(len, 0.055, 0.14), ledTubeMat);
    tube.position.set(lx, 4.43, lz);
    group.add(tube);
    addLedHalo(lx, 4.4, lz, len * 1.05, 0.34, 0.18);
  }

  // 7. Garage Interior Props
  const redToolMat = new THREE.MeshStandardMaterial({
    color: 0xc82323,
    metalness: 0.48,
    roughness: 0.26,
    envMapIntensity: 1.4,
  });
  const chromeMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    metalness: 0.94,
    roughness: 0.15,
    envMapIntensity: 1.65,
  });

  const cabinet1 = createToolCabinet(redToolMat, chromeMat);
  cabinet1.position.set(1.48, 0, -4.55);
  cabinet1.rotation.y = 0.12;
  group.add(cabinet1);

  const cabinet2 = createToolCabinet(redToolMat, chromeMat);
  cabinet2.position.set(9.15, 0, -3.25);
  cabinet2.rotation.y = -Math.PI / 2;
  group.add(cabinet2);

  const cart = new THREE.Mesh(new THREE.BoxGeometry(0.68, 1.05, 0.48), darkSteelMat);
  cart.position.set(3.95, 0.525, -4.85);
  group.add(cart);

  const screenBezel = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.4, 0.04), darkSteelMat);
  screenBezel.position.set(3.95, 1.24, -4.66);
  screenBezel.rotation.x = -0.2;
  group.add(screenBezel);

  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.52, 0.34),
    new THREE.MeshBasicMaterial({ map: telemetryMap }),
  );
  screen.position.set(3.95, 1.24, -4.635);
  screen.rotation.x = -0.2;
  group.add(screen);

  const tankStand = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.14, 0.5), darkSteelMat);
  tankStand.position.set(2.85, 0.07, -5.05);
  group.add(tankStand);

  const tankGeo = new THREE.CylinderGeometry(0.16, 0.16, 1.05, 20);
  const tankDomeGeo = new THREE.SphereGeometry(0.16, 20, 12);
  for (const tx of [2.62, 3.05]) {
    const tank = new THREE.Mesh(tankGeo, chromeMat);
    tank.position.set(tx, 0.65, -5.05);
    tank.castShadow = true;
    group.add(tank);

    const dome = new THREE.Mesh(tankDomeGeo, chromeMat);
    dome.position.set(tx, 1.17, -5.05);
    group.add(dome);

    const valve = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.04, 0.14, 8),
      redToolMat,
    );
    valve.position.set(tx, 1.35, -5.05);
    group.add(valve);
  }

  for (const [rx, rColor] of [
    [7.45, 0xc82323],
    [7.8, 0x94a3b8],
  ] as Array<[number, number]>) {
    const cylMat = new THREE.MeshStandardMaterial({
      color: rColor,
      metalness: 0.58,
      roughness: 0.28,
    });
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 1.28, 16), cylMat);
    cyl.position.set(rx, 0.64, -5.12);
    group.add(cyl);
  }

  const rackGroup = new THREE.Group();
  rackGroup.position.set(5.65, 0, -5.05);

  for (const px of [-1.0, 1.0]) {
    for (const pz of [-0.24, 0.24]) {
      const post = new THREE.Mesh(
        new THREE.CylinderGeometry(0.025, 0.025, 1.9, 8),
        steelMat,
      );
      post.position.set(px, 0.95, pz);
      rackGroup.add(post);
    }
  }
  for (const sy of [0.22, 0.85, 1.48, 1.86]) {
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(2.08, 0.04, 0.54), steelMat);
    shelf.position.set(0, sy, 0);
    rackGroup.add(shelf);
  }

  const helmetColors = [0xf8fafc, 0xdc2626, 0x2563eb, 0xf59e0b, 0x1e293b, 0xe2e8f0];
  helmetColors.forEach((hCol, idx) => {
    const hx = -0.78 + (idx % 3) * 0.72;
    const hy = idx < 3 ? 1.65 : 1.02;
    const hMat = new THREE.MeshPhysicalMaterial({
      color: hCol,
      roughness: 0.14,
      metalness: 0.3,
      clearcoat: 1.0,
    });
    const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.16, 18, 14), hMat);
    helmet.position.set(hx, hy, 0.02);
    rackGroup.add(helmet);

    const visor = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.09, 0.14),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.08, metalness: 0.78 }),
    );
    visor.position.set(hx, hy - 0.01, 0.12);
    rackGroup.add(visor);
  });
  group.add(rackGroup);

  // 8. Foreground Left & Column Tire Stacks
  const rubberMat = new THREE.MeshStandardMaterial({
    color: 0x1c2026,
    map: tireTreadMap,
    roughness: 0.82,
    metalness: 0.06,
  });
  const alloyRimMat = new THREE.MeshStandardMaterial({
    color: 0xa3b0c2,
    metalness: 0.9,
    roughness: 0.18,
    envMapIntensity: 1.5,
  });

  const leftStack = new THREE.Group();
  leftStack.position.set(-4.35, 0, 1.35);
  for (let i = 0; i < 4; i++) {
    const flatTire = createTireWithRim(rubberMat, alloyRimMat, darkSteelMat, 0.42, 0.26);
    flatTire.position.set((i % 2) * 0.015, 0.13 + i * 0.255, 0);
    flatTire.rotation.y = i * 0.6;
    leftStack.add(flatTire);
  }
  const topWheel = createTireWithRim(rubberMat, alloyRimMat, darkSteelMat, 0.42, 0.26);
  topWheel.position.set(0.02, 1.44, 0.04);
  topWheel.rotation.z = Math.PI / 2;
  topWheel.rotation.y = 0.24;
  leftStack.add(topWheel);

  const leaningWheel = createTireWithRim(rubberMat, alloyRimMat, darkSteelMat, 0.4, 0.25);
  leaningWheel.position.set(0.74, 0.4, 0.18);
  leaningWheel.rotation.z = Math.PI / 2 - 0.22;
  leaningWheel.rotation.y = 0.35;
  leftStack.add(leaningWheel);

  const stackShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(2.4, 2.2),
    new THREE.MeshBasicMaterial({
      map: contactShadowMap,
      transparent: true,
      opacity: 0.82,
      depthWrite: false,
    }),
  );
  stackShadow.rotation.x = -Math.PI / 2;
  stackShadow.position.set(0.25, 0.015, 0.05);
  leftStack.add(stackShadow);
  group.add(leftStack);

  const colTireStack = new THREE.Group();
  colTireStack.position.set(-0.35, 0, -4.45);
  for (let i = 0; i < 4; i++) {
    const t = createTireWithRim(rubberMat, alloyRimMat, darkSteelMat, 0.39, 0.24);
    t.position.set(0, 0.12 + i * 0.245, 0);
    colTireStack.add(t);
  }
  group.add(colTireStack);

  // 9. Atmospheric Dust Motes Inside Showroom Light
  const dustCount = 72;
  const dustPos = new Float32Array(dustCount * 3);
  let dSeed = 5151;
  const dRand = () => {
    dSeed = (dSeed * 16807) % 2147483647;
    return (dSeed - 1) / 2147483646;
  };
  for (let i = 0; i < dustCount; i++) {
    dustPos[i * 3] = -7.5 + dRand() * 15.0;
    dustPos[i * 3 + 1] = 0.35 + dRand() * 3.8;
    dustPos[i * 3 + 2] = -4.2 + dRand() * 8.5;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  const dustMat = new THREE.PointsMaterial({
    map: glowMap,
    color: 0xe0f2fe,
    size: 0.1,
    transparent: true,
    opacity: 0.45,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const dustPoints = new THREE.Points(dustGeo, dustMat);
  group.add(dustPoints);

  return { group, dustPoints, backdropTexture };
}

function isSoftwareWebGLContext(gl: WebGLRenderingContext | WebGL2RenderingContext | null): boolean {
  if (!gl) return true;
  try {
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return false;
  }
}

const LobbyCanvasViewport = memo(function LobbyCanvasViewport({
  resetSignal,
}: {
  resetSignal: number;
}) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const resetCallbackRef = useRef<(() => void) | null>(null);
  const [contextLost, setContextLost] = useState(false);
  const [webglFallback, setWebglFallback] = useState(false);

  useEffect(() => {
    if (resetSignal > 0) {
      resetCallbackRef.current?.();
    }
  }, [resetSignal]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const canvas = document.createElement('canvas');
    let glCtx: WebGLRenderingContext | WebGL2RenderingContext | null = null;
    try {
      const attrs: WebGLContextAttributes = {
        alpha: false,
        antialias: true,
        depth: true,
        stencil: true,
        powerPreference: 'default',
        failIfMajorPerformanceCaveat: false,
      };
      glCtx =
        (canvas.getContext('webgl2', attrs) as WebGL2RenderingContext | null) ||
        (canvas.getContext('webgl', attrs) as WebGLRenderingContext | null);
    } catch {
      glCtx = null;
    }

    if (!glCtx) {
      setWebglFallback(true);
      return;
    }

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        context: glCtx,
        antialias: true,
        powerPreference: 'default',
        failIfMajorPerformanceCaveat: false,
      });
    } catch {
      setWebglFallback(true);
      return;
    }

    const isSoftwareGl = isSoftwareWebGLContext(glCtx);
    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 240);

    try {
      renderer.setSize(width, height);
      renderer.setPixelRatio(
        isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 1.75),
      );
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      renderer.shadowMap.enabled = !isSoftwareGl;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    } catch {
      renderer.dispose();
      setWebglFallback(true);
      return;
    }

    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.touchAction = 'none';
    container.appendChild(canvas);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onContextRestored = () => {
      setContextLost(false);
    };
    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(LOBBY_PALETTE.skyHorizon);
    scene.fog = new THREE.FogExp2(LOBBY_PALETTE.fogColor, 0.008);

    let envTexture: THREE.Texture | null = null;
    try {
      const pmremGenerator = new THREE.PMREMGenerator(renderer);
      const envScene = buildShowroomEnvScene();
      envTexture = pmremGenerator.fromScene(envScene, 0.03).texture;
      scene.environment = envTexture;
      pmremGenerator.dispose();
      envScene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
    } catch {
      envTexture = null;
    }

    const camera = new THREE.PerspectiveCamera(
      LOBBY_CAMERA_DEFAULTS.fov,
      width / height,
      0.2,
      120,
    );
    const { basePos, baseTarget } = LOBBY_CAMERA_DEFAULTS;
    camera.position.set(basePos.x, basePos.y, basePos.z);

    const controls = new OrbitControls(camera, canvas);
    controls.target.set(baseTarget.x, baseTarget.y, baseTarget.z);
    controls.enableRotate = true;
    controls.enableZoom = true;
    controls.enablePan = false;
    controls.rotateSpeed = 0.72;
    controls.zoomSpeed = 0.95;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.minDistance = LOBBY_CAMERA_DEFAULTS.minDistance;
    controls.maxDistance = LOBBY_CAMERA_DEFAULTS.maxDistance;
    controls.minPolarAngle = LOBBY_CAMERA_DEFAULTS.minPolarAngle;
    controls.maxPolarAngle = LOBBY_CAMERA_DEFAULTS.maxPolarAngle;
    controls.minAzimuthAngle = LOBBY_CAMERA_DEFAULTS.minAzimuthAngle;
    controls.maxAzimuthAngle = LOBBY_CAMERA_DEFAULTS.maxAzimuthAngle;
    controls.update();

    const windowSun = new THREE.DirectionalLight(0xfff4dc, 2.35);
    windowSun.position.set(-8, 10, 6);
    windowSun.castShadow = !isSoftwareGl;
    windowSun.shadow.mapSize.set(1024, 1024);
    windowSun.shadow.camera.left = -12;
    windowSun.shadow.camera.right = 12;
    windowSun.shadow.camera.top = 10;
    windowSun.shadow.camera.bottom = -10;
    windowSun.shadow.camera.near = 1;
    windowSun.shadow.camera.far = 35;
    windowSun.shadow.bias = -0.0005;
    windowSun.shadow.normalBias = 0.02;
    scene.add(windowSun);

    const hemiFill = new THREE.HemisphereLight(0xaad6ff, 0x1a212d, 0.95);
    scene.add(hemiFill);

    const frontBounce = new THREE.DirectionalLight(0xdceeff, 0.65);
    frontBounce.position.set(2, 3.2, 10);
    scene.add(frontBounce);

    const bayLedLight1 = new THREE.PointLight(0x9ee2ff, 18, 16, 1.5);
    bayLedLight1.position.set(4.0, 4.0, 0.5);
    scene.add(bayLedLight1);

    const bayLedLight2 = new THREE.PointLight(0x9ee2ff, 16, 15, 1.5);
    bayLedLight2.position.set(-4.0, 4.0, 0.5);
    scene.add(bayLedLight2);

    const baySpotLeft = new THREE.SpotLight(0xfff7e8, 22, 16, Math.PI * 0.34, 0.55, 1.4);
    baySpotLeft.position.set(-2.8, 4.35, 2.2);
    baySpotLeft.target.position.set(-2.8, 0, 0.5);
    scene.add(baySpotLeft);
    scene.add(baySpotLeft.target);

    const baySpotRight = new THREE.SpotLight(0xdbeafe, 24, 16, Math.PI * 0.34, 0.55, 1.4);
    baySpotRight.position.set(3.4, 4.35, 2.2);
    baySpotRight.target.position.set(3.4, 0, 0.5);
    scene.add(baySpotRight);
    scene.add(baySpotRight.target);

    if (!isSoftwareGl) {
      try {
        RectAreaLightUniformsLib.init();
        const ceilingSoftbox = new THREE.RectAreaLight(0xcbeeff, 3.4, 10.5, 2.4);
        ceilingSoftbox.position.set(0.0, 4.35, 0.4);
        ceilingSoftbox.lookAt(0.0, 0, 1.2);
        scene.add(ceilingSoftbox);
      } catch {
        // Optional softbox skipped on restricted GPU drivers
      }
    }

    let maxAnisotropy = 1;
    try {
      maxAnisotropy = isSoftwareGl ? 1 : renderer.capabilities.getMaxAnisotropy();
    } catch {
      maxAnisotropy = 1;
    }

    const garage = buildGarageEnvironment(maxAnisotropy);
    scene.add(garage.group);

    if (!isSoftwareGl) {
      try {
        renderer.compile(scene, camera);
      } catch {
        // Proceed with lazy shader compilation
      }
    }

    let resettingCamera = false;
    const onControlStart = () => {
      resettingCamera = false;
    };
    controls.addEventListener('start', onControlStart);

    const resetCamera = () => {
      resettingCamera = true;
    };
    resetCallbackRef.current = resetCamera;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'r' || e.key === 'R') {
        resetCamera();
      }
    };

    canvas.addEventListener('dblclick', resetCamera);
    window.addEventListener('keydown', onKeyDown);

    const handleResize = (wRaw: number, hRaw: number) => {
      if (!renderer) return;
      const w = Math.max(Math.floor(wRaw), 1);
      const h = Math.max(Math.floor(hRaw), 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      try {
        renderer.render(scene, camera);
      } catch {
        // Ignore transient resize render error
      }
    };

    let resizeObserver: ResizeObserver | null = null;
    const onWindowResize = () => {
      handleResize(container.clientWidth, container.clientHeight);
    };

    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver((entries) => {
        const entry = entries[0];
        if (!entry) return;
        handleResize(entry.contentRect.width, entry.contentRect.height);
      });
      resizeObserver.observe(container);
    } else {
      window.addEventListener('resize', onWindowResize);
    }

    let frameId = 0;
    let disposed = false;
    const startMs = performance.now();
    let lastMs = startMs;
    const dustAttr = garage.dustPoints.geometry.getAttribute(
      'position',
    ) as THREE.BufferAttribute;
    const dustBaseY = Float32Array.from(dustAttr.array as Float32Array);

    function afterDraw(cb: () => void) {
      if (!renderer) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 70);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const status = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.ALREADY_SIGNALED;
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 70);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function updateScene(dt: number, elapsed: number) {
      if (resettingCamera) {
        camera.position.x = dampValue(camera.position.x, basePos.x, 7, dt);
        camera.position.y = dampValue(camera.position.y, basePos.y, 7, dt);
        camera.position.z = dampValue(camera.position.z, basePos.z, 7, dt);
        controls.target.x = dampValue(controls.target.x, baseTarget.x, 7, dt);
        controls.target.y = dampValue(controls.target.y, baseTarget.y, 7, dt);
        controls.target.z = dampValue(controls.target.z, baseTarget.z, 7, dt);

        if (
          Math.abs(camera.position.x - basePos.x) < 0.01 &&
          Math.abs(camera.position.y - basePos.y) < 0.01 &&
          Math.abs(camera.position.z - basePos.z) < 0.01
        ) {
          camera.position.set(basePos.x, basePos.y, basePos.z);
          controls.target.set(baseTarget.x, baseTarget.y, baseTarget.z);
          resettingCamera = false;
        }
      }

      controls.update();

      const clampedPos = clampCameraInsideLobby(camera.position);
      camera.position.set(clampedPos.x, clampedPos.y, clampedPos.z);

      const arr = dustAttr.array as Float32Array;
      for (let i = 0; i < dustAttr.count; i++) {
        const yIdx = i * 3 + 1;
        arr[yIdx] = dustBaseY[yIdx] + Math.sin(elapsed * 0.7 + i * 0.9) * 0.14;
      }
      dustAttr.needsUpdate = true;
    }

    try {
      updateScene(0, 0);
      renderer.render(scene, camera);
    } catch {
      setWebglFallback(true);
    }

    function tick() {
      if (disposed || !renderer) return;
      const nowMs = performance.now();
      const dt = Math.min((nowMs - lastMs) * 0.001, 0.05);
      lastMs = nowMs;
      const elapsed = (nowMs - startMs) * 0.001;
      updateScene(dt, elapsed);
      try {
        renderer.render(scene, camera);
      } catch {
        setWebglFallback(true);
        return;
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    if (isSoftwareGl) {
      afterDraw(tick);
    } else {
      frameId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver?.disconnect();
      window.removeEventListener('resize', onWindowResize);
      controls.removeEventListener('start', onControlStart);
      controls.dispose();
      canvas.removeEventListener('dblclick', resetCamera);
      window.removeEventListener('keydown', onKeyDown);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      resetCallbackRef.current = null;

      envTexture?.dispose();
      garage.backdropTexture.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      renderer?.dispose();
      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      data-testid="lobby-canvas"
      className="absolute inset-0 w-full h-full overflow-hidden bg-[#141c26] cursor-grab active:cursor-grabbing"
      aria-label="Rocket Racing 3D Garage Lobby"
    >
      {(webglFallback || contextLost) && (
        <div
          data-testid="lobby-fallback-backdrop"
          className="absolute inset-0 overflow-hidden bg-gradient-to-b from-[#0d1624] via-[#162233] to-[#26303d]"
        >
          <img
            src={CITY_WINDOW_BACKDROP_URL}
            alt="Rocket Racing Garage Panorama"
            className="h-full w-full object-cover opacity-55"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0b111c]/45 via-[#0b111c]/25 to-[#0b111c]/75"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#1f2733] via-[#273140]/85 to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute right-[18%] top-[34%] font-['Chakra_Petch',sans-serif] text-3xl sm:text-5xl font-black italic tracking-widest text-sky-100/25 select-none"
          >
            ROCKET RACING
          </div>
        </div>
      )}
    </div>
  );
});

function DriverAvatar({
  variant,
  size = 40,
}: {
  variant: AvatarVariant;
  size?: number;
}) {
  const palettes: Record<
    AvatarVariant,
    { bg: string; jacket: string; accent: string; skin: string; hair: string; visor?: boolean; purpleHair?: boolean }
  > = {
    kabir: { bg: '#1e3a5f', jacket: '#b91c1c', accent: '#38bdf8', skin: '#e5b899', hair: '#1e1b18' },
    riya: { bg: '#3b1d45', jacket: '#dc2626', accent: '#f59e0b', skin: '#f0c4a8', hair: '#451a10' },
    axel: { bg: '#1c2b36', jacket: '#ea580c', accent: '#facc15', skin: '#c48f68', hair: '#18181b', visor: true },
    turbo: { bg: '#27272a', jacket: '#334155', accent: '#38bdf8', skin: '#d8a684', hair: '#27201c', visor: true },
    racer: { bg: '#1e293b', jacket: '#0284c7', accent: '#facc15', skin: '#e8bca0', hair: '#1c1917' },
    queen: { bg: '#311b3b', jacket: '#991b1b', accent: '#f43f5e', skin: '#f1c7ae', hair: '#18181b' },
    progamer: { bg: '#172536', jacket: '#111827', accent: '#ef4444', skin: '#dfb191', hair: '#0f172a', visor: true },
    darkrider: { bg: '#3b1b59', jacket: '#4c1d95', accent: '#a855f7', skin: '#f2d0be', hair: '#9333ea', purpleHair: true },
    legend: { bg: '#452c14', jacket: '#92400e', accent: '#f59e0b', skin: '#d9a47e', hair: '#29201b', visor: true },
  };

  const p = palettes[variant];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      aria-hidden="true"
      className="shrink-0 rounded-[2px] border border-white/25"
    >
      <defs>
        <linearGradient id={`av-${variant}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={p.bg} />
          <stop offset="100%" stopColor="#0b1220" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" fill={`url(#av-${variant})`} />
      {/* Jacket shoulders */}
      <path d="M4 48 C6 36 14 33 24 33 C34 33 42 36 44 48 Z" fill={p.jacket} />
      <path d="M18 33 L24 44 L30 33 Z" fill="#f8fafc" opacity="0.9" />
      <path d="M15 34 L19 48 M33 34 L29 48" stroke={p.accent} strokeWidth="2.2" />
      {/* Neck & face */}
      <rect x="20" y="27" width="8" height="8" rx="3" fill={p.skin} />
      <ellipse cx="24" cy="21" rx="8.5" ry="10.2" fill={p.skin} />
      {/* Hair */}
      {variant === 'riya' || variant === 'queen' || p.purpleHair ? (
        <path
          d="M14 24 C14 11 20 8 24 8 C30 8 34 12 34 24 C32 16 28 14 24 14 C19 14 16 17 14 24 Z"
          fill={p.hair}
        />
      ) : (
        <path
          d="M15 19 C15 10 20 8 25 8 C31 8 33 13 33 19 C30 14 27 13 23 13 C19 13 17 15 15 19 Z"
          fill={p.hair}
        />
      )}
      {p.visor ? (
        <rect x="17" y="18" width="14" height="4.2" rx="1.5" fill="#090d16" />
      ) : (
        <>
          <circle cx="20.5" cy="20.5" r="1.2" fill="#0f172a" />
          <circle cx="27.5" cy="20.5" r="1.2" fill="#0f172a" />
        </>
      )}
    </svg>
  );
}

function KabirPhotoAvatar({
  size = 40,
  className = '',
}: {
  size?: number;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        backgroundImage: `url(${PROFILE_SHOWCASE_IMAGE_URL})`,
        backgroundSize: '990% auto',
        backgroundPosition: '66.5% 26.6%',
        backgroundRepeat: 'no-repeat',
      }}
      className={`shrink-0 rounded-[2px] border border-white/35 bg-[#3b0a12] shadow-inner ${className}`}
    />
  );
}

function ArmoryCategoryIcon({
  category,
  className = 'h-5 w-8 shrink-0',
}: {
  category: ArmoryCategoryId;
  className?: string;
}) {
  switch (category) {
    case 'RIFLE':
      return (
        <svg viewBox="0 0 64 28" className={className} fill="currentColor" aria-hidden="true">
          <path d="M4 11h12l4-3h18l2 2h18v3H42l-2 2h-7l3 10h-6l-4-10h-5l-4 7h-5l3-7H4z" />
          <rect x="24" y="4" width="12" height="3" rx="1" />
        </svg>
      );
    case 'SMG':
      return (
        <svg viewBox="0 0 64 28" className={className} fill="currentColor" aria-hidden="true">
          <path d="M10 9h14l3-2h16v3h11v3H43v3h-6l-1 9h-5l1-9h-7l-4 8h-5l3-8H10z" />
          <rect x="28" y="4" width="10" height="2.5" rx="1" />
        </svg>
      );
    case 'SHOTGUN':
      return (
        <svg viewBox="0 0 64 28" className={className} fill="currentColor" aria-hidden="true">
          <path d="M3 16l11-4h43v3H37v2H22l-12 6-5-3z" />
          <rect x="26" y="15" width="14" height="3.5" rx="1" />
        </svg>
      );
    case 'SNIPER':
      return (
        <svg viewBox="0 0 64 28" className={className} fill="currentColor" aria-hidden="true">
          <path d="M2 13h14l4-2h16v2h25v2.5H36v2.5h-6l-2 6h-5l1-6h-6l-8 5H4l3-7H2z" />
          <path d="M23 5h14v3.5H23zM21 6h2v2h-2zM37 5.5h3v2.5h-3z" />
          <path d="M44 15.5l4 7M44 15.5l-3 7" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    case 'PISTOL':
      return (
        <svg viewBox="0 0 64 28" className={className} fill="currentColor" aria-hidden="true">
          <path d="M14 7h34v6H29l-3 11h-8l3-11h-7z" />
          <path d="M29 13h7v4h-7z" opacity="0.65" />
        </svg>
      );
    case 'MELEE':
      return (
        <svg viewBox="0 0 64 28" className={className} fill="currentColor" aria-hidden="true">
          <path d="M10 21l7-5 29-11 8 1-30 14-7 4-7-3z" />
          <rect x="17" y="12" width="3" height="9" transform="rotate(-28 18 16)" />
        </svg>
      );
    case 'GRENADE':
      return (
        <svg viewBox="0 0 64 28" className={className} fill="currentColor" aria-hidden="true">
          <rect x="27" y="3" width="10" height="4" rx="1" />
          <path d="M37 4l6 3-2 4-4-2z" />
          <ellipse cx="32" cy="17" rx="9" ry="9.5" />
          <path d="M24 14h16M24 20h16M32 8v18" stroke="#0b0f19" strokeWidth="1.5" />
        </svg>
      );
    case 'OTHERS':
    default:
      return (
        <svg viewBox="0 0 64 28" className={className} fill="currentColor" aria-hidden="true">
          <rect x="16" y="8" width="32" height="16" rx="2.5" />
          <path d="M25 8V5h14v3" fill="none" stroke="currentColor" strokeWidth="2.5" />
          <path d="M29 16h6M32 13v6" stroke="#0b0f19" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
  }
}

function ArmoryWeaponArtwork({
  weaponId,
  skin,
  compact = false,
}: {
  weaponId: string;
  skin: ArmorySkinVariant;
  compact?: boolean;
}) {
  const accent = skin.accentColor;
  const glow = skin.glowRgba;

  if (weaponId === 'm4a1' && !compact) {
    return (
      <div
        className="relative h-full w-full max-w-[680px] max-h-[380px] rounded-[8px] overflow-hidden"
        style={{
          ...computeCropBackgroundStyle(
            ARMORY_IMAGE_URL,
            { x: 0.305, y: 0.242, w: 0.445, h: 0.495 },
            skin.cssFilter,
          ),
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 78% at 50% 50%, #000 50%, transparent 95%)',
          maskImage:
            'radial-gradient(ellipse 80% 78% at 50% 50%, #000 50%, transparent 95%)',
        }}
      />
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center ${
        compact ? 'h-full w-full p-2' : 'h-full w-full max-w-[620px] max-h-[340px] p-6'
      }`}
    >
      {!compact && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 bottom-5 h-12 rounded-full border-2 blur-[1px]"
          style={{
            borderColor: accent,
            background: `radial-gradient(ellipse at center, ${glow} 0%, transparent 72%)`,
            boxShadow: `0 0 38px ${glow}`,
          }}
        />
      )}
      <svg
        viewBox="0 0 420 170"
        className="relative z-10 h-full w-full"
        style={{
          filter: `drop-shadow(0 0 ${compact ? '6px' : '16px'} ${glow})`,
        }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`wp-body-${weaponId}-${skin.id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="45%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#090d16" />
          </linearGradient>
          <linearGradient id={`wp-metal-${weaponId}-${skin.id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#94a3b8" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#1e293b" />
            <stop offset="100%" stopColor={accent} stopOpacity="0.55" />
          </linearGradient>
          <linearGradient id={`wp-neon-${weaponId}-${skin.id}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={accent} />
            <stop offset="50%" stopColor="#fef08a" />
            <stop offset="100%" stopColor={accent} />
          </linearGradient>
        </defs>

        {weaponId === 'ak47' && (
          <g>
            <path d="M22 108l64-24 22-14h156l14 10h108v12H278l-14 14h-46l18 44-24 6-24-44-42 2-20 34-22-4 14-30-78 14z" fill={`url(#wp-body-${weaponId}-${skin.id})`} stroke={accent} strokeWidth="2.5" />
            <path d="M110 72h152l12 8H110z" fill={`url(#wp-neon-${weaponId}-${skin.id})`} opacity="0.92" />
            <path d="M214 96c8 22 18 40 34 54l-22 6c-16-16-24-34-30-56z" fill={`url(#wp-metal-${weaponId}-${skin.id})`} stroke={accent} strokeWidth="1.8" />
            <rect x="278" y="80" width="96" height="8" rx="2" fill={`url(#wp-metal-${weaponId}-${skin.id})`} />
            <rect x="378" y="76" width="22" height="16" rx="2" fill={accent} />
          </g>
        )}

        {weaponId === 'mp5' && (
          <g>
            <path d="M54 78h56l16-14h132l12 10h86v16h-82l-10 12h-42l-6 46h-24l5-46h-42l-18 40h-22l12-40H54z" fill={`url(#wp-body-${weaponId}-${skin.id})`} stroke={accent} strokeWidth="2.5" />
            <rect x="132" y="48" width="58" height="12" rx="3" fill={`url(#wp-metal-${weaponId}-${skin.id})`} stroke={accent} strokeWidth="1.5" />
            <rect x="328" y="68" width="56" height="22" rx="4" fill="#0b1120" stroke={accent} strokeWidth="2.5" />
            <path d="M132 76h128" stroke={`url(#wp-neon-${weaponId}-${skin.id})`} strokeWidth="5" strokeLinecap="round" />
            <path d="M198 106h18l-4 32h-16z" fill={accent} opacity="0.6" />
          </g>
        )}

        {weaponId === 'm1887' && (
          <g>
            <path d="M24 118l66-26 30-16h254v14H152l-16 14-88 34z" fill={`url(#wp-body-${weaponId}-${skin.id})`} stroke={accent} strokeWidth="2.5" />
            <rect x="160" y="90" width="128" height="16" rx="3" fill={`url(#wp-metal-${weaponId}-${skin.id})`} stroke={accent} strokeWidth="1.5" />
            <path d="M126 78h244" stroke={`url(#wp-neon-${weaponId}-${skin.id})`} strokeWidth="4" />
            <circle cx="150" cy="108" r="10" fill="#0f172a" stroke={accent} strokeWidth="3" />
          </g>
        )}

        {weaponId === 'awm' && (
          <g>
            <path d="M14 98l72-18 28-10h132v14h156v11H246l-18 14h-44l-8 42h-22l6-42h-44l-20 34H62l16-34-54 6z" fill={`url(#wp-body-${weaponId}-${skin.id})`} stroke={accent} strokeWidth="2.5" />
            <path d="M134 42h94v18h-94z" fill={`url(#wp-metal-${weaponId}-${skin.id})`} stroke={accent} strokeWidth="2.5" />
            <rect x="122" y="38" width="18" height="26" rx="3" fill={accent} />
            <rect x="224" y="38" width="22" height="26" rx="3" fill={accent} />
            <circle cx="242" cy="51" r="6" fill="#fef08a" opacity="0.85" />
            <path d="M276 96l28 42M276 96l-18 42" stroke={accent} strokeWidth="4" strokeLinecap="round" />
            <path d="M116 74h132" stroke={`url(#wp-neon-${weaponId}-${skin.id})`} strokeWidth="4" />
            <rect x="260" y="84" width="134" height="5" rx="2" fill={`url(#wp-neon-${weaponId}-${skin.id})`} opacity="0.7" />
          </g>
        )}

        {weaponId === 'deagle' && (
          <g>
            <path d="M92 42h216l16 14v18H198l-28 74h-54l22-74H92z" fill={`url(#wp-body-${weaponId}-${skin.id})`} stroke={accent} strokeWidth="3" />
            <path d="M102 48h204v12H102z" fill={`url(#wp-neon-${weaponId}-${skin.id})`} />
            <path d="M188 74h48v24h-48z" fill="#0f172a" stroke={accent} strokeWidth="3" />
            <path d="M132 104h26l-10 34h-26z" fill={`url(#wp-metal-${weaponId}-${skin.id})`} stroke={accent} strokeWidth="1.5" />
          </g>
        )}

        {weaponId === 'katana' && (
          <g>
            <path d="M42 132l44-22 252-76 42-6-22 24-252 68-42 22z" fill={`url(#wp-metal-${weaponId}-${skin.id})`} stroke={accent} strokeWidth="2.5" />
            <path d="M88 110L342 36" stroke={`url(#wp-neon-${weaponId}-${skin.id})`} strokeWidth="5" strokeLinecap="round" />
            <rect x="78" y="88" width="14" height="40" rx="3" transform="rotate(-18 85 108)" fill={accent} />
          </g>
        )}

        {weaponId === 'frag' && (
          <g>
            <rect x="184" y="18" width="52" height="18" rx="4" fill={accent} />
            <path d="M236 22l34 16-10 18-24-12z" fill="#e2e8f0" />
            <ellipse cx="210" cy="96" rx="58" ry="56" fill={`url(#wp-body-${weaponId}-${skin.id})`} stroke={accent} strokeWidth="4" />
            <path d="M158 76h104M156 102h108M166 126h88M210 40v112" stroke={accent} strokeWidth="3" />
            <circle cx="210" cy="96" r="18" fill={`url(#wp-neon-${weaponId}-${skin.id})`} opacity="0.85" />
          </g>
        )}

        {weaponId === 'crossbow' && (
          <g>
            <path d="M62 84h296v14H62z" fill={`url(#wp-body-${weaponId}-${skin.id})`} stroke={accent} strokeWidth="2.5" />
            <path d="M270 18c44 26 60 66 60 73s-16 47-60 73" fill="none" stroke={`url(#wp-neon-${weaponId}-${skin.id})`} strokeWidth="8" strokeLinecap="round" />
            <path d="M270 18L142 91l128 73" fill="none" stroke="#e2e8f0" strokeWidth="2.5" />
            <rect x="148" y="64" width="66" height="16" rx="3" fill={`url(#wp-metal-${weaponId}-${skin.id})`} stroke={accent} strokeWidth="1.5" />
          </g>
        )}
      </svg>
    </div>
  );
}

export function Lobby() {
  const [activeTab, setActiveTab] = useState<BottomDockTab>('LOBBY');
  const [activeModal, setActiveModal] = useState<LobbyModalKind>('none');
  const [unreadMail, setUnreadMail] = useState(1);

  const [friends, setFriends] = useState<FriendEntry[]>(INITIAL_FRIENDS);
  const [squadCreated, setSquadCreated] = useState(false);
  const [squadMemberIds, setSquadMemberIds] = useState<string[]>([]);

  const [drawerCollapsed, setDrawerCollapsed] = useState(false);
  const [drawerOffsetX, setDrawerOffsetX] = useState(0);
  const [isDraggingDrawer, setIsDraggingDrawer] = useState(false);
  const dragStartRef = useRef<{ startX: number; initialOffset: number; moved: boolean } | null>(
    null,
  );

  const [selectedRankId, setSelectedRankId] = useState<string>('gold');
  const [selectedMapId, setSelectedMapId] = useState<string>('neo-city');
  const [selectedModeId, setSelectedModeId] = useState<string>('ranked');
  const [rankMenuOpen, setRankMenuOpen] = useState(false);

  const [settingsTab, setSettingsTab] = useState<SettingsTabId>('SENSITIVITY');
  const [sensitivity, setSensitivity] = useState<SensitivitySettings>(() => ({
    ...DEFAULT_SENSITIVITY_SETTINGS,
  }));
  const [gameSettings, setGameSettings] = useState<GameSettingsState>(() => ({
    ...DEFAULT_GAME_SETTINGS,
  }));
  const [hudPreset, setHudPreset] = useState<'Classic' | '2-Finger' | '4-Finger Claw'>('Classic');
  const [hudScale, setHudScale] = useState<number>(100);
  const [hudOpacity, setHudOpacity] = useState<number>(85);
  const [soundVolumes, setSoundVolumes] = useState({
    master: 90,
    music: 65,
    sfx: 95,
    voice: 80,
  });
  const [graphicsQuality, setGraphicsQuality] = useState<'Smooth' | 'Standard' | 'Ultra' | 'Max'>('Ultra');
  const [highFps, setHighFps] = useState<'Normal' | 'High'>('High');
  const [shadowsEnabled, setShadowsEnabled] = useState(true);
  const [highResMode, setHighResMode] = useState<'Normal' | 'High'>('High');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('English');
  const [notifSettings, setNotifSettings] = useState({
    squadInvites: true,
    friendRequests: true,
    matchAlerts: true,
    armoryDrops: false,
  });
  const [privacySettings, setPrivacySettings] = useState({
    showRankBadge: true,
    strangerInvites: true,
    showOnline: true,
    spectatorMode: true,
  });
  const [settingsToast, setSettingsToast] = useState('');

  const [coins, setCoins] = useState<number>(125750);
  const [diamonds, setDiamonds] = useState<number>(8420);

  const [armoryCategory, setArmoryCategory] = useState<ArmoryCategoryId>('RIFLE');
  const [selectedWeaponByCategory, setSelectedWeaponByCategory] = useState<
    Record<ArmoryCategoryId, string>
  >({
    RIFLE: 'm4a1',
    SMG: 'mp5',
    SHOTGUN: 'm1887',
    SNIPER: 'awm',
    PISTOL: 'deagle',
    MELEE: 'katana',
    GRENADE: 'frag',
    OTHERS: 'crossbow',
  });
  const [selectedSkinId, setSelectedSkinId] = useState<string>('inferno');
  const [equippedWeaponId, setEquippedWeaponId] = useState<string>('m4a1');
  const [equippedSkinId, setEquippedSkinId] = useState<string>('inferno');
  const [weaponLevels, setWeaponLevels] = useState<Record<string, number>>(() =>
    Object.fromEntries(ARMORY_WEAPONS.map((w) => [w.id, w.baseLevel])),
  );
  const [favoriteWeapons, setFavoriteWeapons] = useState<string[]>(['m4a1']);
  const [showWeaponCompare, setShowWeaponCompare] = useState(false);
  const [armoryToast, setArmoryToast] = useState('');

  const [equippedCharacterId, setEquippedCharacterId] = useState<string>('kabir');
  const [selectedCharacterId, setSelectedCharacterId] = useState<string>('kabir');
  const [characterRoleFilter, setCharacterRoleFilter] =
    useState<CharacterRoleFilter>('ALL');
  const [characterSubTab, setCharacterSubTab] =
    useState<CharacterSubTab>('CHARACTER');
  const [selectedVaultOutfitIdx, setSelectedVaultOutfitIdx] = useState<number>(0);
  const [characterBios, setCharacterBios] = useState<Record<string, string>>(() => {
    const defaults = Object.fromEntries(
      CHARACTER_ROSTER.map((c) => [c.id, c.defaultBio]),
    );
    try {
      const saved = window.localStorage.getItem('rocket_racing_char_bios');
      if (saved) {
        return { ...defaults, ...(JSON.parse(saved) as Record<string, string>) };
      }
    } catch {
      // Ignore invalid localStorage payload
    }
    return defaults;
  });
  const [isEditingCharBio, setIsEditingCharBio] = useState(false);
  const [charBioDraft, setCharBioDraft] = useState('');
  const [characterToast, setCharacterToast] = useState('');

  const [profileBio, setProfileBio] = useState<string>(() => {
    try {
      return window.localStorage.getItem('rocket_racing_kabir_bio') || '';
    } catch {
      return '';
    }
  });
  const [isEditingBio, setIsEditingBio] = useState(false);
  const [bioDraft, setBioDraft] = useState('');
  const [uidCopied, setUidCopied] = useState(false);

  const [matchmaking, setMatchmaking] = useState(false);
  const [queueSeconds, setQueueSeconds] = useState(0);

  const [soundEnabled, setSoundEnabled] = useState(true);
  const [searchInput, setSearchInput] = useState('');
  const [submittedSearch, setSubmittedSearch] = useState('');
  const [searchTab, setSearchTab] = useState<'FRIENDS' | 'WORLD'>('FRIENDS');
  const [worldPageIdx, setWorldPageIdx] = useState(0);
  const [addedFriendIds, setAddedFriendIds] = useState<string[]>([
    'riya',
    'turbo',
    'axel',
    'racer_boy',
    'racing_queen',
  ]);
  const [extraDirectoryPlayers, setExtraDirectoryPlayers] = useState<SearchPlayerEntry[]>([]);
  const [searchToast, setSearchToast] = useState('');
  const [resetCameraSignal, setResetCameraSignal] = useState(0);

  useEffect(() => {
    document.body.dataset.state = matchmaking ? 'matchmaking' : 'lobby';
  }, [matchmaking]);

  useEffect(() => {
    if (!matchmaking) {
      setQueueSeconds(0);
      return;
    }
    const timer = window.setInterval(() => {
      setQueueSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [matchmaking]);

  const handleDrawerPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartRef.current = {
      startX: e.clientX,
      initialOffset: drawerOffsetX,
      moved: false,
    };
    setIsDraggingDrawer(true);
  };

  const handleDrawerPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.startX;
    if (Math.abs(dx) > 4) {
      dragStartRef.current.moved = true;
    }
    setDrawerOffsetX(clampFriendDrawerOffset(dragStartRef.current.initialOffset + dx));
  };

  const handleDrawerPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    const snapped = snapFriendDrawerOffset(drawerOffsetX);
    setDrawerOffsetX(snapped);
    dragStartRef.current = null;
    setIsDraggingDrawer(false);
  };

  const handleInviteFriend = (friendId: string) => {
    setSquadCreated(true);
    setSquadMemberIds((prev) => addMemberToSquad(prev, friendId));
    setActiveTab('SQUAD');
  };

  const handleRemoveFromSquad = (friendId: string) => {
    setSquadMemberIds((prev) => removeMemberFromSquad(prev, friendId));
  };

  const handleToggleSquadGroup = () => {
    setActiveTab('SQUAD');
    setSquadCreated((prev) => {
      if (prev) {
        setSquadMemberIds([]);
        return false;
      }
      return true;
    });
  };

  const activeSearchQuery = (submittedSearch || searchInput).trim();
  const baseFriendsDirectory = [
    ...SEARCH_FRIENDS_DIRECTORY,
    ...extraDirectoryPlayers.filter((p) => addedFriendIds.includes(p.id)),
  ];
  const currentWorldPool = WORLD_PLAYERS_DIRECTORY[worldPageIdx] ?? WORLD_PLAYERS_DIRECTORY[0];
  const customLookupEntry = resolveCustomUidLookup(activeSearchQuery, [
    ...baseFriendsDirectory,
    ...currentWorldPool,
  ]);
  const filteredFriendsDirectory = searchPlayersByQuery(baseFriendsDirectory, activeSearchQuery);
  const filteredWorldPlayers = searchPlayersByQuery(currentWorldPool, activeSearchQuery);

  const handleExecutePlayerSearch = () => {
    setSubmittedSearch(searchInput.trim());
    if (!searchInput.trim()) {
      setSearchToast('');
      return;
    }
    setSearchToast(`Showing results for "${searchInput.trim()}"`);
  };

  const handleAddPlayerFromSearch = (player: SearchPlayerEntry) => {
    setAddedFriendIds((prev) => (prev.includes(player.id) ? prev : [...prev, player.id]));
    if (!baseFriendsDirectory.some((p) => p.id === player.id)) {
      setExtraDirectoryPlayers((prev) =>
        prev.some((p) => p.id === player.id) ? prev : [player, ...prev],
      );
    }
    setFriends((prev) => {
      if (prev.some((f) => f.id === player.id)) return prev;
      return [
        {
          id: player.id,
          uid: player.uid,
          name: player.name,
          level: player.level,
          online: player.status !== 'Offline',
          avatarVariant: player.avatarVariant,
        },
        ...prev,
      ];
    });
    setSearchToast(`Friend request sent & added ${player.name} (${player.uid})`);
  };

  const handleInviteFromSearch = (player: SearchPlayerEntry) => {
    if (!friends.some((f) => f.id === player.id)) {
      setFriends((prev) => [
        {
          id: player.id,
          uid: player.uid,
          name: player.name,
          level: player.level,
          online: true,
          avatarVariant: player.avatarVariant,
        },
        ...prev,
      ]);
    }
    setSquadCreated(true);
    setSquadMemberIds((prev) => addMemberToSquad(prev, player.id));
    setSearchToast(`Invited ${player.name} to Squad!`);
  };

  const selectedRank = getRankTierById(selectedRankId);
  const selectedMap = getRankMapById(selectedMapId);
  const selectedMode =
    GAME_MODES.find((m) => m.id === selectedModeId) ?? GAME_MODES[0];

  const handleCopyUid = async () => {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(KABIR_UID);
      } else {
        const ta = document.createElement('textarea');
        ta.value = KABIR_UID;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
    } catch {
      // Clipboard fallback completed
    }
    setUidCopied(true);
    window.setTimeout(() => setUidCopied(false), 2200);
  };

  const handleStartEditBio = () => {
    setBioDraft(profileBio);
    setIsEditingBio(true);
  };

  const handleSaveBio = () => {
    const cleaned = normalizeProfileBio(bioDraft);
    setProfileBio(cleaned);
    try {
      window.localStorage.setItem('rocket_racing_kabir_bio', cleaned);
    } catch {
      // Ignore storage quota errors
    }
    setIsEditingBio(false);
  };

  const categoryWeapons = filterArmoryWeaponsByCategory(armoryCategory);
  const currentArmoryWeapon =
    categoryWeapons.find((w) => w.id === selectedWeaponByCategory[armoryCategory]) ??
    categoryWeapons[0] ??
    ARMORY_WEAPONS[0];
  const currentSkin =
    ARMORY_SKIN_VARIANTS.find((s) => s.id === selectedSkinId) ??
    ARMORY_SKIN_VARIANTS[0];
  const currentWeaponLevel =
    weaponLevels[currentArmoryWeapon.id] ?? currentArmoryWeapon.baseLevel;
  const currentWeaponAttrs = computeWeaponAttributes(
    currentArmoryWeapon,
    currentSkin,
    currentWeaponLevel,
  );
  const isCurrentWeaponEquipped =
    equippedWeaponId === currentArmoryWeapon.id &&
    equippedSkinId === currentSkin.id;
  const isWeaponFavorite = favoriteWeapons.includes(currentArmoryWeapon.id);

  const handleUpgradeCurrentWeapon = () => {
    const res = upgradeWeaponLevel(currentWeaponLevel, coins);
    if (!res.upgraded) {
      setArmoryToast(
        currentWeaponLevel >= 15
          ? `${currentArmoryWeapon.name} is already Max Level!`
          : `Need ${res.cost.toLocaleString()} coins to upgrade.`,
      );
      return;
    }
    setWeaponLevels((prev) => ({
      ...prev,
      [currentArmoryWeapon.id]: res.nextLevel,
    }));
    setCoins(res.nextCoins);
    setArmoryToast(
      `Upgraded ${currentArmoryWeapon.name} to Lv. ${res.nextLevel}! (-${res.cost.toLocaleString()} coins)`,
    );
  };

  const handleEquipCurrentWeapon = () => {
    setEquippedWeaponId(currentArmoryWeapon.id);
    setEquippedSkinId(currentSkin.id);
    setArmoryToast(
      `Equipped ${currentArmoryWeapon.name} - ${currentSkin.label}`,
    );
  };

  const filteredCharacters = filterCharactersByRole(characterRoleFilter);
  const selectedCharacter =
    CHARACTER_ROSTER.find((c) => c.id === selectedCharacterId) ??
    CHARACTER_ROSTER[0];
  const equippedCharacter =
    CHARACTER_ROSTER.find((c) => c.id === equippedCharacterId) ??
    CHARACTER_ROSTER[0];
  const isSelectedCharEquipped = equippedCharacterId === selectedCharacter.id;
  const currentCharBio =
    characterBios[selectedCharacter.id] ?? selectedCharacter.defaultBio;

  const handleStartEditCharBio = () => {
    setCharBioDraft(currentCharBio);
    setIsEditingCharBio(true);
  };

  const handleSaveCharBio = () => {
    const cleaned = normalizeProfileBio(charBioDraft) || selectedCharacter.defaultBio;
    setCharacterBios((prev) => {
      const next = { ...prev, [selectedCharacter.id]: cleaned };
      try {
        window.localStorage.setItem('rocket_racing_char_bios', JSON.stringify(next));
      } catch {
        // Ignore quota errors
      }
      return next;
    });
    setIsEditingCharBio(false);
    setCharacterToast(`Updated bio for ${selectedCharacter.name}`);
  };

  const handleEquipCharacter = () => {
    setEquippedCharacterId(selectedCharacter.id);
    setCharacterToast(`Equipped ${selectedCharacter.name} for Lobby!`);
  };

  const onlineFriends = friends.filter((f) => f.online);
  const offlineFriends = friends.filter((f) => !f.online);
  const squadMembers = friends.filter((f) => squadMemberIds.includes(f.id));
  const drawerSlidOut = drawerOffsetX > FRIEND_DRAWER_MAX_OFFSET_PX * 0.5;
  const isFullScreenModal =
    activeModal === 'search' ||
    activeModal === 'profile' ||
    activeModal === 'weapon' ||
    activeModal === 'character' ||
    activeModal === 'settings' ||
    activeModal === 'rank';

  return (
    <div className="relative w-full h-full overflow-hidden select-none">
      {/* Isolated 3D Showroom Canvas */}
      <LobbyCanvasViewport resetSignal={resetCameraSignal} />

      {/* Full-Viewport Game HUD Overlay (hidden cleanly when full-screen overlays are open) */}
      {!isFullScreenModal && (
        <div className="pointer-events-none fixed inset-0 z-10 flex flex-col justify-between p-2.5 sm:p-4 lg:p-5">
        {/* TOP ROW: Left Profile Button + Right Utility Buttons */}
        <div className="flex items-start justify-between gap-2 sm:gap-4">
          {/* Top-Left: Profile Header Button */}
          <button
            type="button"
            data-testid="profile-button"
            onClick={() => {
              setRankMenuOpen(false);
              setIsEditingBio(false);
              setActiveModal((prev) => (prev === 'profile' ? 'none' : 'profile'));
            }}
            className="pointer-events-auto group flex min-w-0 max-w-[58vw] sm:max-w-none items-center gap-2 sm:gap-3 rounded-[4px] border border-white/15 bg-[#0e1522]/85 px-2 py-1.5 sm:px-2.5 sm:py-2 text-left shadow-[0_10px_28px_rgba(0,0,0,0.45)] transition-colors hover:border-amber-400/60 hover:bg-[#131d2f]/95 focus-visible:outline-2 focus-visible:outline-amber-400"
            aria-label="Open KABIR profile"
          >
            {equippedCharacter.id === 'kabir' ? (
              <KabirPhotoAvatar size={38} />
            ) : (
              <div
                aria-hidden="true"
                style={{
                  width: 38,
                  height: 38,
                  ...computeCropBackgroundStyle(
                    CHARACTER_SELECT_IMAGE_URL,
                    getCharacterPortraitCrop(
                      equippedCharacter.gridCol,
                      equippedCharacter.gridRow,
                    ),
                  ),
                }}
                className="shrink-0 rounded-[2px] border border-white/35 bg-[#121622] shadow-inner"
              />
            )}
            <div className="min-w-0 sm:min-w-[155px]">
              <div className="flex items-center justify-between gap-2 sm:gap-4">
                <span className="truncate font-['Chakra_Petch',sans-serif] text-[14px] sm:text-[17px] font-bold tracking-wider text-white leading-none">
                  KABIR
                </span>
                <span className="shrink-0 font-['Chakra_Petch',sans-serif] text-[11px] sm:text-xs font-semibold text-slate-200 tabular-nums">
                  Lv. 68
                </span>
              </div>
              <div className="mt-1 sm:mt-1.5 flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-[11px] font-medium text-slate-300 tabular-nums truncate">
                <span className="truncate">UID: {KABIR_UID}</span>
                <span aria-hidden="true" className="hidden sm:inline text-slate-500">
                  ·
                </span>
                <span className="hidden sm:inline-flex items-center gap-1 text-amber-300">
                  <Flag className="w-3 h-3" aria-hidden="true" />
                  Banner
                </span>
              </div>
            </div>
          </button>

          {/* Top-Right: Player+Lens, Mail, Settings Cluster */}
          <div className="pointer-events-auto flex shrink-0 items-center gap-0.5 sm:gap-1 rounded-[4px] border border-white/15 bg-[#0e1522]/85 px-1 sm:px-2 py-1 sm:py-1.5 shadow-[0_10px_28px_rgba(0,0,0,0.45)]">
            <button
              type="button"
              data-testid="btn-player-search"
              onClick={() =>
                setActiveModal((prev) => (prev === 'search' ? 'none' : 'search'))
              }
              aria-label="Find players"
              title="Find Players"
              className="flex h-8 w-8 sm:h-9 sm:w-10 items-center justify-center rounded-[3px] text-slate-100 transition-colors hover:bg-white/10 hover:text-amber-300 focus-visible:outline-2 focus-visible:outline-amber-400"
            >
              <UserSearch className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>

            <div className="h-5 w-px bg-white/12" aria-hidden="true" />

            <button
              type="button"
              data-testid="btn-mail"
              onClick={() => {
                setUnreadMail(0);
                setActiveModal((prev) => (prev === 'mail' ? 'none' : 'mail'));
              }}
              aria-label="Open mail"
              title="Mail"
              className="relative flex h-8 w-8 sm:h-9 sm:w-10 items-center justify-center rounded-[3px] text-slate-100 transition-colors hover:bg-white/10 hover:text-amber-300 focus-visible:outline-2 focus-visible:outline-amber-400"
            >
              <Mail className="h-4 w-4 sm:h-5 sm:w-5" />
              {unreadMail > 0 && (
                <span className="absolute right-0.5 top-0.5 sm:right-1 sm:top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-bold text-white tabular-nums">
                  {unreadMail}
                </span>
              )}
            </button>

            <div className="h-5 w-px bg-white/12" aria-hidden="true" />

            <button
              type="button"
              data-testid="btn-settings"
              onClick={() =>
                setActiveModal((prev) => (prev === 'settings' ? 'none' : 'settings'))
              }
              aria-label="Open settings"
              title="Settings"
              className="flex h-8 w-8 sm:h-9 sm:w-10 items-center justify-center rounded-[3px] text-slate-100 transition-colors hover:bg-white/10 hover:text-amber-300 focus-visible:outline-2 focus-visible:outline-amber-400"
            >
              <Settings className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>
          </div>
        </div>

        {/* MIDDLE RIGHT: Fixed Overlay Drawer so it never pushes START or bottom dock off-screen on mobile landscape */}
        <aside
          data-testid="friends-drawer"
          aria-label="Team/Friends Request List"
          style={{
            transform: `translate3d(${drawerOffsetX}px, 0, 0)`,
            transition: isDraggingDrawer
              ? 'none'
              : 'transform 340ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className="pointer-events-auto fixed right-2.5 sm:right-4 lg:right-5 top-[54px] md:top-[76px] z-10 w-[228px] sm:w-[272px] rounded-[4px] border border-white/15 bg-[#0e1522]/86 shadow-[0_14px_38px_rgba(0,0,0,0.55)]"
        >
          {/* Slim Side Grab Tab when slid out to the right */}
          {drawerSlidOut && (
            <button
              type="button"
              data-testid="friends-pull-in"
              onClick={() => setDrawerOffsetX(0)}
              aria-label="Pull Team/Friends Request List back in"
              className="absolute -left-8 top-1/2 -translate-y-1/2 flex h-16 w-7 items-center justify-center rounded-l-[4px] border border-r-0 border-cyan-400/50 bg-[#0e1522]/92 text-cyan-300 shadow-lg hover:bg-[#162238]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          )}

          {/* Draggable Header Bar */}
          <div
            data-testid="friends-drag-handle"
            onPointerDown={handleDrawerPointerDown}
            onPointerMove={handleDrawerPointerMove}
            onPointerUp={handleDrawerPointerUp}
            onPointerCancel={handleDrawerPointerUp}
            title="Drag horizontally to hide or show list"
            className="flex items-center justify-between gap-2 border-b border-white/12 bg-white/[0.04] px-2.5 sm:px-3 py-1.5 sm:py-2.5 cursor-grab active:cursor-grabbing touch-none"
          >
            <span className="font-['Chakra_Petch',sans-serif] text-[12px] sm:text-[13px] font-bold tracking-wide text-white whitespace-nowrap truncate">
              Team/Friends Request List
            </span>
            <GripVertical className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
          </div>

          {/* Futuristic Vertical Fold/Shrink Body */}
          <div
            data-testid="friends-drawer-body"
            data-collapsed={drawerCollapsed ? 'true' : 'false'}
            style={{
              transformOrigin: 'top center',
              transform: drawerCollapsed ? 'scaleY(0.02) translateY(-6px)' : 'scaleY(1) translateY(0)',
              opacity: drawerCollapsed ? 0 : 1,
              maxHeight: drawerCollapsed ? '0px' : 'min(380px, calc(100dvh - 218px))',
              transition:
                'transform 340ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease, max-height 340ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className="overflow-y-auto overflow-x-hidden"
          >
            <div className="p-2.5 sm:p-3 space-y-2.5 sm:space-y-3">
              {/* ONLINE */}
              <div>
                <div className="mb-1.5 text-[10px] sm:text-[11px] font-bold tracking-wider text-emerald-400 uppercase">
                  ONLINE
                </div>
                <div className="space-y-1.5 sm:space-y-2">
                  {onlineFriends.map((friend) => {
                    const inSquad = squadMemberIds.includes(friend.id);
                    const isAxel = friend.id === 'axel';
                    return (
                      <div
                        key={friend.id}
                        className="flex items-center justify-between gap-2 rounded-[3px] bg-white/[0.04] px-2 py-1.5 border border-white/5"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <DriverAvatar variant={friend.avatarVariant} size={32} />
                          <div className="min-w-0">
                            <div className="truncate text-[12px] sm:text-[13px] font-semibold text-white leading-tight">
                              {friend.name}
                            </div>
                            <div className="text-[10px] sm:text-[11px] text-slate-400 tabular-nums">
                              Lv. {friend.level}
                            </div>
                          </div>
                        </div>

                        {inSquad ? (
                          <button
                            type="button"
                            onClick={() => handleRemoveFromSquad(friend.id)}
                            className="shrink-0 rounded-[3px] border border-cyan-400/50 bg-cyan-500/15 px-2 py-1 text-[10px] font-bold tracking-wide text-cyan-200 hover:bg-cyan-500/25 whitespace-nowrap"
                          >
                            IN SQUAD
                          </button>
                        ) : (
                          <button
                            type="button"
                            data-testid={`invite-${friend.id}`}
                            onClick={() => handleInviteFriend(friend.id)}
                            className={`shrink-0 rounded-[3px] px-2 sm:px-2.5 py-1 text-[10px] sm:text-[11px] font-extrabold tracking-wide transition-colors whitespace-nowrap ${
                              isAxel
                                ? 'bg-[#facc15] text-slate-950 hover:bg-yellow-300'
                                : 'border border-white/20 bg-white/10 text-white hover:bg-amber-400 hover:text-slate-950'
                            }`}
                          >
                            INVITE
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* OFFLINE */}
              <div>
                <div className="mb-1.5 text-[10px] sm:text-[11px] font-bold tracking-wider text-rose-400 uppercase">
                  OFFLINE
                </div>
                <div className="space-y-1.5">
                  {offlineFriends.map((friend) => (
                    <div
                      key={friend.id}
                      className="flex items-center justify-between gap-2 rounded-[3px] bg-white/[0.025] px-2 py-1.5 opacity-75"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <DriverAvatar variant={friend.avatarVariant} size={32} />
                        <div className="min-w-0">
                          <div className="truncate text-[12px] sm:text-[13px] font-medium text-slate-200 leading-tight">
                            {friend.name}
                          </div>
                          <div className="text-[10px] sm:text-[11px] text-slate-400 tabular-nums">
                            Lv. {friend.level}
                          </div>
                        </div>
                      </div>
                      <span className="text-[10px] font-medium text-slate-500 uppercase">
                        Offline
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Futuristic Scan Seam Highlight during/after Collapse */}
          <div
            aria-hidden="true"
            className={`h-[1px] w-full transition-opacity duration-300 ${
              drawerCollapsed
                ? 'bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-100'
                : 'bg-white/10 opacity-100'
            }`}
          />

          {/* Bottom Fold / Unfold Futuristic Toggle Button */}
          <button
            type="button"
            data-testid="friends-collapse-btn"
            onClick={() => setDrawerCollapsed((prev) => !prev)}
            aria-expanded={!drawerCollapsed}
            aria-label={
              drawerCollapsed
                ? 'Expand Team/Friends Request List'
                : 'Collapse Team/Friends Request List'
            }
            className="flex w-full items-center justify-center py-1.5 sm:py-2 text-slate-200 hover:bg-white/10 hover:text-cyan-300 transition-colors focus-visible:outline-2 focus-visible:outline-cyan-400"
          >
            {drawerCollapsed ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronUp className="h-4 w-4" />
            )}
          </button>
        </aside>

        {/* BOTTOM ROW: Left RANK + START CTA, Right-Aligned Bottom Dock + Active Squad Strip */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          {/* Bottom-Left: Styled RANK + Map Button + Bold Yellow START Button */}
          <div className="pointer-events-auto relative flex flex-col gap-1.5 sm:gap-2 w-[205px] sm:w-[242px]">
            <button
              type="button"
              data-testid="rank-button"
              onClick={() => {
                setRankMenuOpen(false);
                setActiveModal('rank');
              }}
              className="group flex items-center justify-between gap-2 rounded-[4px] border border-red-500/45 bg-gradient-to-r from-[#240b13]/92 via-[#111726]/92 to-[#0e1522]/92 px-3 py-2 text-left shadow-[0_10px_28px_rgba(0,0,0,0.5)] transition-all hover:border-amber-400 hover:bg-[#1a1524] focus-visible:outline-2 focus-visible:outline-amber-400"
            >
              <span className="flex items-center gap-2 min-w-0">
                <Trophy
                  className="h-4 w-4 shrink-0"
                  style={{ color: selectedRank.badgeColor }}
                  aria-hidden="true"
                />
                <span className="flex flex-col leading-tight min-w-0">
                  <span className="font-['Chakra_Petch',sans-serif] text-xs sm:text-sm font-black tracking-wider uppercase text-white">
                    RANK
                  </span>
                  <span className="truncate text-[9px] sm:text-[10px] font-semibold text-slate-300">
                    {selectedMap.name}
                  </span>
                </span>
              </span>
              <span
                data-testid="selected-rank-name"
                className="flex shrink-0 items-center gap-1 rounded-[2px] border border-amber-400/45 bg-amber-400/15 px-2 py-0.5 text-[11px] sm:text-xs font-extrabold text-amber-300"
              >
                <span>{selectedRank.name}</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </button>

            {matchmaking ? (
              <button
                type="button"
                data-testid="start-button"
                data-start="true"
                onClick={() => setMatchmaking(false)}
                className="flex h-10 sm:h-12 w-full items-center justify-between rounded-[4px] bg-amber-300 px-3 sm:px-4 font-['Chakra_Petch',sans-serif] text-sm sm:text-base font-extrabold tracking-wider text-slate-950 shadow-[0_10px_28px_rgba(250,204,21,0.35)] hover:bg-amber-200 transition-colors"
              >
                <span>MATCHING {queueSeconds}s</span>
                <span className="text-xs font-bold uppercase underline">Cancel</span>
              </button>
            ) : (
              <button
                type="button"
                data-testid="start-button"
                data-start="true"
                onClick={() => setMatchmaking(true)}
                className="flex h-10 sm:h-12 w-full items-center justify-center rounded-[4px] bg-[#facc15] font-['Chakra_Petch',sans-serif] text-[22px] sm:text-[26px] font-black tracking-[0.08em] text-slate-950 shadow-[0_10px_28px_rgba(250,204,21,0.32)] transition-transform active:scale-[0.98] hover:bg-yellow-300 focus-visible:outline-2 focus-visible:outline-white"
              >
                START
              </button>
            )}
          </div>

          {/* Bottom-Center/Right: Active Squad Group Strip (when created) + Bottom Navigation Dock */}
          <div className="pointer-events-auto flex flex-col items-start sm:items-end gap-2 max-w-full">
            {squadCreated && (
              <div
                data-testid="squad-group-bar"
                className="flex flex-wrap items-center gap-2 rounded-[4px] border border-cyan-400/35 bg-[#0e1522]/90 px-3 py-1.5 text-xs text-slate-100 shadow-lg max-w-full"
              >
                <span className="font-['Chakra_Petch',sans-serif] font-bold text-cyan-300 uppercase tracking-wider">
                  Squad ({1 + squadMembers.length}/4)
                </span>
                <span className="text-slate-500">·</span>
                <span className="font-semibold text-white">KABIR (Host)</span>
                {squadMembers.map((member) => (
                  <span
                    key={member.id}
                    className="inline-flex items-center gap-1 rounded-[2px] bg-white/10 px-2 py-0.5 text-[11px] font-medium text-amber-200"
                  >
                    {member.name}
                    <button
                      type="button"
                      onClick={() => handleRemoveFromSquad(member.id)}
                      aria-label={`Remove ${member.name} from squad`}
                      className="text-slate-300 hover:text-white"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
                {squadMembers.length === 0 && (
                  <span className="text-slate-400">
                    Click INVITE in list to add players
                  </span>
                )}
              </div>
            )}

            <nav
              aria-label="Lobby navigation"
              className="flex max-w-full overflow-x-auto items-center rounded-[4px] border border-white/15 bg-[#0e1522]/88 p-1 shadow-[0_12px_32px_rgba(0,0,0,0.5)]"
            >
              {(
                [
                  { id: 'LOBBY', label: 'LOBBY', icon: Home },
                  { id: 'WEAPON', label: 'WEAPON', icon: Crosshair },
                  { id: 'CHARACTER', label: 'CHARACTER', icon: User },
                  { id: 'SQUAD', label: 'SQUAD', icon: Users },
                ] as const
              ).map(({ id, label, icon: Icon }) => {
                const isActive = activeTab === id;
                const onClick = () => {
                  setRankMenuOpen(false);
                  if (id === 'SQUAD') {
                    handleToggleSquadGroup();
                  } else if (id === 'WEAPON') {
                    setActiveTab('WEAPON');
                    setArmoryToast('');
                    setActiveModal('weapon');
                  } else if (id === 'CHARACTER') {
                    setActiveTab('CHARACTER');
                    setIsEditingCharBio(false);
                    setCharacterToast('');
                    setActiveModal('character');
                  } else {
                    setActiveTab('LOBBY');
                    setActiveModal('none');
                  }
                };
                return (
                  <button
                    key={id}
                    type="button"
                    data-testid={`nav-${id.toLowerCase()}`}
                    onClick={onClick}
                    className={`flex items-center gap-1.5 sm:gap-2 rounded-[3px] px-2.5 sm:px-4 py-1.5 sm:py-2 font-['Chakra_Petch',sans-serif] text-[11px] sm:text-sm font-bold tracking-wider whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-amber-400 ${
                      isActive
                        ? 'bg-white text-slate-950 shadow-sm'
                        : 'text-slate-200 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" aria-hidden="true" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
        </div>
      )}

      {/* Full Photo-Matched PLAYER SEARCH Display Overlay */}
      {activeModal === 'search' && (
        <div
          data-testid="player-search-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Player Search"
          className="pointer-events-auto fixed inset-0 z-30 flex flex-col bg-[#060a13]/82 p-3 sm:p-6 text-slate-100 overflow-hidden"
        >
          {/* Top Bar: PLAYER SEARCH Badge + Close X */}
          <div className="flex items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2.5 border-b-2 border-red-500 bg-gradient-to-r from-[#2c0d14] via-[#17121b] to-transparent px-4 py-2 pr-10 shadow-lg">
              <Users className="h-5 w-5 text-white" aria-hidden="true" />
              <h2 className="font-['Chakra_Petch',sans-serif] text-xl font-black italic tracking-wider uppercase text-white">
                PLAYER SEARCH
              </h2>
            </div>
            <button
              type="button"
              data-testid="close-player-search"
              onClick={() => setActiveModal('none')}
              aria-label="Close player search"
              className="flex h-10 w-10 items-center justify-center rounded-[3px] text-white/85 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-amber-400"
            >
              <X className="h-7 w-7" />
            </button>
          </div>

          {/* Search Input Row: Enter Player UID... + Yellow SEARCH Button */}
          <div className="mx-auto mt-3 flex w-full max-w-[760px] items-center gap-2.5">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-300"
                aria-hidden="true"
              />
              <input
                type="text"
                data-testid="player-search-input"
                value={searchInput}
                onChange={(e) => {
                  setSearchInput(e.target.value);
                  if (!e.target.value.trim()) setSubmittedSearch('');
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleExecutePlayerSearch();
                }}
                placeholder="Enter Player UID..."
                className="h-10 w-full rounded-[3px] border border-white/25 bg-[#0b111c]/95 pl-10 pr-20 text-sm italic text-white placeholder:text-slate-400 focus:border-amber-400 focus:outline-none"
              />
              {searchInput && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchInput('');
                    setSubmittedSearch('');
                    setSearchToast('');
                  }}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>
            <button
              type="button"
              data-testid="player-search-submit"
              onClick={handleExecutePlayerSearch}
              className="h-10 shrink-0 rounded-[3px] bg-[#facc15] px-7 font-['Chakra_Petch',sans-serif] text-base font-black tracking-wider text-slate-950 shadow-[0_6px_18px_rgba(250,204,21,0.3)] transition-colors hover:bg-yellow-300"
            >
              SEARCH
            </button>
          </div>

          {searchToast && (
            <div className="mx-auto mt-2 w-full max-w-[760px] text-xs font-medium text-cyan-300">
              {searchToast}
            </div>
          )}

          {/* Main Content: Left FRIENDS/WORLD Tabs + Right Player Lists */}
          <div className="mt-4 flex flex-1 flex-col gap-4 overflow-hidden sm:flex-row">
            {/* Left Vertical Tabs */}
            <div className="flex shrink-0 flex-row gap-1.5 sm:w-44 sm:flex-col">
              <button
                type="button"
                data-testid="search-tab-friends"
                onClick={() => setSearchTab('FRIENDS')}
                className={`flex items-center gap-2.5 rounded-[3px] px-4 py-3 font-['Chakra_Petch',sans-serif] text-sm font-extrabold tracking-wider uppercase transition-colors ${
                  searchTab === 'FRIENDS'
                    ? 'bg-[#facc15] text-slate-950 shadow-[0_6px_20px_rgba(250,204,21,0.28)]'
                    : 'border border-white/15 bg-[#101724]/90 text-slate-200 hover:bg-[#182235]'
                }`}
              >
                <Users className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>FRIENDS</span>
              </button>

              <button
                type="button"
                data-testid="search-tab-world"
                onClick={() => setSearchTab('WORLD')}
                className={`flex items-center gap-2.5 rounded-[3px] px-4 py-3 font-['Chakra_Petch',sans-serif] text-sm font-extrabold tracking-wider uppercase transition-colors ${
                  searchTab === 'WORLD'
                    ? 'bg-[#facc15] text-slate-950 shadow-[0_6px_20px_rgba(250,204,21,0.28)]'
                    : 'border border-white/15 bg-[#101724]/90 text-slate-200 hover:bg-[#182235]'
                }`}
              >
                <Globe className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>WORLD</span>
              </button>
            </div>

            {/* Right Lists Container */}
            <div className="flex-1 overflow-y-auto pr-1 space-y-4 max-w-[960px]">
              {/* Direct Custom UID Lookup Result (if typed UID/name isn't in static lists) */}
              {customLookupEntry && (
                <section data-testid="custom-uid-result" className="border border-cyan-400/40 bg-[#0d1421]/92">
                  <div className="flex items-center justify-between border-b border-cyan-400/30 bg-[#132238] px-3 py-1.5">
                    <span className="font-['Chakra_Petch',sans-serif] text-xs font-extrabold tracking-wider uppercase text-cyan-300">
                      UID LOOKUP MATCH
                    </span>
                    <span className="text-[11px] text-slate-300 tabular-nums">
                      UID: {customLookupEntry.uid}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3 px-3 py-2">
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <DriverAvatar variant={customLookupEntry.avatarVariant} size={38} />
                      <div className="min-w-0">
                        <div className="truncate text-sm font-bold text-white">
                          {customLookupEntry.name}
                        </div>
                        <div className="text-xs text-slate-400 tabular-nums">
                          UID: {customLookupEntry.uid}
                        </div>
                      </div>
                    </div>
                    <div className="w-20 text-xs font-medium text-slate-200 tabular-nums">
                      Lv. {customLookupEntry.level}
                    </div>
                    <div className="w-24 text-xs font-semibold text-emerald-400">
                      ● Online
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleAddPlayerFromSearch(customLookupEntry)}
                        aria-label={`Add ${customLookupEntry.name} as friend`}
                        className="flex h-8 w-8 items-center justify-center rounded-[3px] text-white hover:bg-white/10 hover:text-amber-300"
                      >
                        <UserPlus className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleInviteFromSearch(customLookupEntry)}
                        aria-label={`Invite ${customLookupEntry.name} to squad`}
                        className="flex h-8 w-8 items-center justify-center rounded-[3px] border border-[#facc15] text-[#facc15] hover:bg-[#facc15] hover:text-slate-950"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </section>
              )}

              {/* Section 1: FRIENDS (5/50) */}
              {searchTab === 'FRIENDS' && (
                <section data-testid="search-friends-section">
                  <div className="flex items-end justify-between">
                    <div className="inline-flex items-center gap-2 border-b-2 border-red-500 bg-gradient-to-r from-[#58141c] via-[#2b121c] to-[#121824] px-3.5 py-1.5 pr-8">
                      <Users className="h-4 w-4 text-white" aria-hidden="true" />
                      <span className="font-['Chakra_Petch',sans-serif] text-sm font-extrabold tracking-wider uppercase text-white">
                        FRIENDS <span className="text-amber-300">({baseFriendsDirectory.length}/50)</span>
                      </span>
                    </div>
                  </div>

                  <div className="border border-white/15 bg-[#0c121e]/92 divide-y divide-white/10">
                    {filteredFriendsDirectory.length === 0 ? (
                      <div className="px-4 py-4 text-xs text-slate-400">
                        No matching friend for "{activeSearchQuery}".
                      </div>
                    ) : (
                      filteredFriendsDirectory.map((player) => {
                        const inSquad = squadMemberIds.includes(player.id);
                        const displayStatus: PlayerPresenceStatus = inSquad
                          ? 'In Team'
                          : player.status;
                        const statusColor =
                          displayStatus === 'Online'
                            ? 'text-emerald-400'
                            : displayStatus === 'In Team'
                              ? 'text-cyan-400'
                              : 'text-slate-400';

                        return (
                          <div
                            key={player.id}
                            className="flex items-center justify-between gap-3 px-3 py-2 hover:bg-white/[0.04] transition-colors"
                          >
                            <div className="flex items-center gap-3 min-w-0 flex-1">
                              <DriverAvatar variant={player.avatarVariant} size={38} />
                              <div className="min-w-0">
                                <div className="truncate text-sm font-semibold text-white">
                                  {player.name}
                                </div>
                                <div className="text-[10px] text-slate-400 tabular-nums">
                                  UID: {player.uid}
                                </div>
                              </div>
                            </div>

                            <div className="w-20 text-xs font-medium text-slate-200 tabular-nums">
                              Lv. {player.level}
                            </div>

                            <div className={`w-24 text-xs font-semibold ${statusColor}`}>
                              ● {displayStatus}
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() => handleAddPlayerFromSearch(player)}
                                aria-label={`Send request to ${player.name}`}
                                title="Friend / Add"
                                className="flex h-8 w-8 items-center justify-center rounded-[3px] text-white/90 hover:bg-white/10 hover:text-amber-300"
                              >
                                <UserPlus className="h-4 w-4" />
                              </button>
                              <div className="h-5 w-px bg-white/15" aria-hidden="true" />
                              <button
                                type="button"
                                onClick={() => handleInviteFromSearch(player)}
                                aria-label={`Invite ${player.name} to squad`}
                                title="Invite to Squad"
                                className={`flex h-8 w-8 items-center justify-center rounded-[3px] border transition-colors ${
                                  inSquad
                                    ? 'border-cyan-400 bg-cyan-500/20 text-cyan-200'
                                    : 'border-[#facc15] bg-[#facc15]/10 text-[#facc15] hover:bg-[#facc15] hover:text-slate-950'
                                }`}
                              >
                                <ChevronRight className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </section>
              )}

              {/* Section 2: WORLD PLAYERS (50+) */}
              <section data-testid="search-world-section">
                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 border-b-2 border-red-500 bg-gradient-to-r from-[#58141c] via-[#2b121c] to-[#121824] px-3.5 py-1.5 pr-8">
                    <Globe className="h-4 w-4 text-white" aria-hidden="true" />
                    <span className="font-['Chakra_Petch',sans-serif] text-sm font-extrabold tracking-wider uppercase text-white">
                      WORLD PLAYERS <span className="text-amber-300">(50+)</span>
                    </span>
                  </div>
                  <button
                    type="button"
                    data-testid="refresh-world-players"
                    onClick={() =>
                      setWorldPageIdx((idx) => (idx + 1) % WORLD_PLAYERS_DIRECTORY.length)
                    }
                    aria-label="Refresh world players"
                    title="Refresh World Players"
                    className="flex h-8 w-8 items-center justify-center rounded-[3px] text-slate-200 hover:bg-white/10 hover:text-amber-300 transition-colors"
                  >
                    <RotateCw className="h-4 w-4" />
                  </button>
                </div>

                <div className="border border-white/15 bg-[#0c121e]/92 divide-y divide-white/10">
                  {filteredWorldPlayers.length === 0 ? (
                    <div className="px-4 py-4 text-xs text-slate-400">
                      No matching world players for "{activeSearchQuery}".
                    </div>
                  ) : (
                    filteredWorldPlayers.map((player) => {
                      const isFriend = addedFriendIds.includes(player.id);
                      const inSquad = squadMemberIds.includes(player.id);
                      const displayStatus: PlayerPresenceStatus = inSquad
                        ? 'In Team'
                        : player.status;
                      const statusColor =
                        displayStatus === 'Online'
                          ? 'text-emerald-400'
                          : displayStatus === 'In Team'
                            ? 'text-cyan-400'
                            : 'text-slate-400';

                      return (
                        <div
                          key={player.id}
                          className="flex items-center justify-between gap-3 px-3 py-2 hover:bg-white/[0.04] transition-colors"
                        >
                          <div className="flex items-center gap-3 min-w-0 flex-1">
                            <DriverAvatar variant={player.avatarVariant} size={38} />
                            <div className="min-w-0">
                              <div className="truncate text-sm font-semibold text-white">
                                {player.name}
                              </div>
                              <div className="text-[10px] text-slate-400 tabular-nums">
                                UID: {player.uid}
                              </div>
                            </div>
                          </div>

                          <div className="w-20 text-xs font-medium text-slate-200 tabular-nums">
                            Lv. {player.level}
                          </div>

                          <div className={`w-24 text-xs font-semibold ${statusColor}`}>
                            ● {displayStatus}
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              data-testid={`add-world-${player.id}`}
                              onClick={() => handleAddPlayerFromSearch(player)}
                              aria-label={`Add ${player.name} as friend`}
                              title={isFriend ? 'Added to Friends' : 'Add Friend'}
                              className={`flex h-8 w-8 items-center justify-center rounded-[3px] transition-colors ${
                                isFriend
                                  ? 'text-emerald-400 bg-emerald-500/15'
                                  : 'text-white/90 hover:bg-white/10 hover:text-amber-300'
                              }`}
                            >
                              {isFriend ? (
                                <UserCheck className="h-4 w-4" />
                              ) : (
                                <UserPlus className="h-4 w-4" />
                              )}
                            </button>
                            <div className="h-5 w-px bg-white/15" aria-hidden="true" />
                            <button
                              type="button"
                              onClick={() => handleInviteFromSearch(player)}
                              aria-label={`Invite ${player.name} to squad`}
                              title="Invite to Squad"
                              className={`flex h-8 w-8 items-center justify-center rounded-[3px] border transition-colors ${
                                inSquad
                                  ? 'border-cyan-400 bg-cyan-500/20 text-cyan-200'
                                  : 'border-[#facc15] bg-[#facc15]/10 text-[#facc15] hover:bg-[#facc15] hover:text-slate-950'
                              }`}
                            >
                              <ChevronRight className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </section>
            </div>
          </div>
        </div>
      )}

      {/* Full-Screen Photo-Matched Interactive Profile Screen */}
      {activeModal === 'profile' && (
        <div
          data-testid="profile-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Player Profile"
          className="pointer-events-auto fixed inset-0 z-30 flex items-center justify-end overflow-hidden bg-[#0b070c] text-slate-100"
        >
          {/* Left Character Showcase from User Profile Image (cropped cleanly so static right card never leaks) */}
          <div className="absolute inset-0 pointer-events-none">
            <img
              src={PROFILE_SHOWCASE_IMAGE_URL}
              alt="KABIR Character Showcase"
              className="h-full w-full object-cover object-left"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(8,10,16,0.04) 0%, rgba(16,8,14,0.12) 45%, rgba(36,6,12,0.97) 56%, rgb(18,4,8) 60%, rgb(16,4,8) 100%)',
              }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-y-0 right-0 w-1/2 opacity-55"
              style={{
                background:
                  'radial-gradient(circle at 88% 35%, rgba(220,38,38,0.45), transparent 60%)',
              }}
            />
          </div>

          {/* Top-Right Close / Back Button */}
          <button
            type="button"
            data-testid="close-profile"
            onClick={() => {
              setIsEditingBio(false);
              setActiveModal('none');
            }}
            aria-label="Close profile"
            className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-[3px] border border-white/20 bg-black/55 text-white transition-colors hover:border-amber-400 hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-amber-400"
          >
            <X className="h-6 w-6" />
          </button>

          {/* Right Interactive Profile Card (Matches photo crimson/black/gold card) */}
          <div className="relative z-10 flex w-full sm:w-[min(520px,54vw)] lg:w-[min(560px,48vw)] flex-col gap-3 px-4 py-6 sm:mr-6 lg:mr-10">
            {/* Upper Crimson Card: Avatar + KABIR + Level + Click-to-Copy UID */}
            <div className="overflow-hidden rounded-[4px] border border-red-500/75 bg-[#12090d]/92 shadow-[0_18px_48px_rgba(0,0,0,0.75)]">
              <div className="relative flex items-center gap-4 border-b border-red-500/40 bg-gradient-to-r from-[#5a0b15]/90 via-[#2a0910]/95 to-[#120a10] p-3.5 sm:p-4">
                <KabirPhotoAvatar
                  size={84}
                  className="border-2 border-white/85 shadow-[0_0_20px_rgba(239,68,68,0.5)]"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2.5">
                    <h2 className="font-['Chakra_Petch',sans-serif] text-2xl sm:text-3xl font-black italic tracking-wider text-white">
                      KABIR
                    </h2>
                    <span
                      aria-label="Male"
                      className="text-xl sm:text-2xl font-bold text-sky-400 leading-none"
                    >
                      ♂
                    </span>
                  </div>
                  <div className="mt-2 inline-flex items-center gap-1.5 rounded-[2px] border border-white/15 bg-black/45 px-2.5 py-0.5 text-xs font-bold text-amber-300">
                    <Trophy
                      className="h-3.5 w-3.5"
                      style={{ color: selectedRank.badgeColor }}
                      aria-hidden="true"
                    />
                    <span>{selectedRank.name}</span>
                  </div>
                </div>
              </div>

              {/* Level Ribbon + Click-to-Copy UID Row */}
              <div className="flex flex-wrap items-center justify-between gap-2 bg-[#11131b]/95 pr-3">
                <div
                  className="flex items-center bg-gradient-to-r from-amber-500 to-yellow-400 px-4 py-1.5 pr-7 font-['Chakra_Petch',sans-serif] text-sm sm:text-base font-black text-slate-950"
                  style={{ clipPath: 'polygon(0 0, 100% 0, 88% 100%, 0 100%)' }}
                >
                  Lv. 68
                </div>

                <div className="flex items-center gap-2.5 py-1.5">
                  <span className="text-white/25" aria-hidden="true">
                    |
                  </span>
                  <button
                    type="button"
                    data-testid="copy-uid-btn"
                    onClick={handleCopyUid}
                    title="Click to copy UID"
                    className="group flex items-center gap-2 rounded-[3px] px-2 py-0.5 font-['Chakra_Petch',sans-serif] text-sm sm:text-base font-bold tracking-wide text-white tabular-nums transition-colors hover:bg-white/10 hover:text-amber-300 focus-visible:outline-2 focus-visible:outline-amber-400"
                  >
                    <span>UID: {KABIR_UID}</span>
                    {uidCopied ? (
                      <span
                        data-testid="uid-copied-badge"
                        className="inline-flex items-center gap-1 rounded-[2px] bg-emerald-500/20 px-1.5 py-0.5 text-[11px] font-bold text-emerald-300"
                      >
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        Copied
                      </span>
                    ) : (
                      <Copy
                        className="h-3.5 w-3.5 text-slate-400 group-hover:text-amber-300"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Lower BIO Card: Clickable & Editable Bio Box with Pencil Trigger */}
            <div className="rounded-[4px] border border-red-500/45 bg-[#12151f]/94 p-3.5 sm:p-4 shadow-[0_16px_40px_rgba(0,0,0,0.7)]">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="h-4 w-1 bg-amber-400" aria-hidden="true" />
                  <span className="font-['Chakra_Petch',sans-serif] text-sm font-bold tracking-wider uppercase text-slate-200">
                    BIO
                  </span>
                </div>
                <button
                  type="button"
                  data-testid="edit-bio-btn"
                  onClick={handleStartEditBio}
                  aria-label="Edit player bio"
                  title="Edit Bio"
                  className="flex h-8 w-8 items-center justify-center rounded-[3px] text-slate-200 transition-colors hover:bg-white/10 hover:text-amber-300 focus-visible:outline-2 focus-visible:outline-amber-400"
                >
                  <Pencil className="h-4 w-4" />
                </button>
              </div>

              {isEditingBio ? (
                <div className="mt-2.5 space-y-2.5">
                  <textarea
                    data-testid="bio-textarea"
                    value={bioDraft}
                    onChange={(e) => setBioDraft(e.target.value.slice(0, 140))}
                    rows={3}
                    maxLength={140}
                    placeholder="Write your racing bio here..."
                    className="w-full resize-none rounded-[3px] border border-amber-400/50 bg-[#0b0e15] p-2.5 text-sm text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
                  />
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] text-slate-400 tabular-nums">
                      {bioDraft.length}/140
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setIsEditingBio(false)}
                        className="rounded-[3px] border border-white/15 px-3 py-1 text-xs font-semibold text-slate-300 hover:bg-white/10"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        data-testid="save-bio-btn"
                        onClick={handleSaveBio}
                        className="rounded-[3px] bg-[#facc15] px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-slate-950 hover:bg-yellow-300"
                      >
                        Save
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  data-testid="bio-display-btn"
                  onClick={handleStartEditBio}
                  className="mt-2.5 min-h-[76px] w-full rounded-[3px] border border-white/5 bg-black/25 p-2.5 text-left text-sm text-slate-200 transition-colors hover:border-white/15 hover:bg-black/40"
                >
                  {profileBio ? (
                    <span className="whitespace-pre-wrap break-words">{profileBio}</span>
                  ) : (
                    <span className="italic text-slate-400">
                      Tap pencil to write your bio...
                    </span>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Full-Screen Photo-Matched ARMORY Screen (opened via WEAPON button) */}
      {activeModal === 'weapon' && (
        <div
          data-testid="armory-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Weapon Armory"
          className="pointer-events-auto fixed inset-0 z-30 flex flex-col overflow-hidden bg-[#070a12] text-slate-100"
        >
          {/* Hangar Ambient Lighting Backdrop (zero static UI bleed) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background: `radial-gradient(circle at 56% 52%, ${currentSkin.glowRgba.replace('0.55', '0.22').replace('0.52', '0.22').replace('0.5', '0.22')} 0%, rgba(18, 28, 48, 0.85) 45%, #06080f 100%)`,
            }}
          />

          {/* Top Bar */}
          <header className="relative z-20 flex h-12 sm:h-14 shrink-0 items-center justify-between gap-2 border-b border-red-500/45 bg-gradient-to-r from-[#2c0912]/95 via-[#0e1422]/95 to-[#121622]/95 px-2.5 sm:px-5">
            <div className="flex items-center gap-2 sm:gap-5 min-w-0">
              {/* Player Pill */}
              <div className="flex items-center gap-2 rounded-[3px] border border-red-500/40 bg-black/50 px-2 py-1">
                <KabirPhotoAvatar size={32} />
                <div className="leading-tight">
                  <div className="flex items-center gap-1 font-['Chakra_Petch',sans-serif] text-xs sm:text-sm font-bold text-white">
                    <span>KABIR</span>
                    <span className="text-sky-400">♂</span>
                  </div>
                  <div className="text-[10px] text-slate-300 tabular-nums">
                    Lv. 68 UID: {KABIR_UID}
                  </div>
                </div>
              </div>

              {/* Coins & Diamonds */}
              <div className="hidden sm:flex items-center gap-3 text-xs sm:text-sm font-bold tabular-nums">
                <div className="flex items-center gap-1.5 rounded-[3px] border border-white/15 bg-black/45 px-2.5 py-1">
                  <Coins className="h-4 w-4 text-amber-400" aria-hidden="true" />
                  <span data-testid="armory-coins">{coins.toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-1.5 rounded-[3px] border border-white/15 bg-black/45 px-2 py-1">
                  <Gem className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  <span data-testid="armory-diamonds">{diamonds.toLocaleString()}</span>
                  <button
                    type="button"
                    data-testid="armory-topup-btn"
                    onClick={() => {
                      setDiamonds((d) => d + 500);
                      setCoins((c) => c + 5000);
                      setArmoryToast('Added +500 Diamonds & +5,000 Coins');
                    }}
                    aria-label="Top up coins and diamonds"
                    className="ml-1 flex h-5 w-5 items-center justify-center rounded-[2px] bg-white/15 text-white hover:bg-amber-400 hover:text-slate-950 transition-colors"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <div className="inline-flex items-center gap-2 border border-amber-400/50 bg-gradient-to-r from-[#2c1d0c] to-[#1a1114] px-3 sm:px-5 py-1 text-xs sm:text-sm font-['Chakra_Petch',sans-serif] font-black tracking-widest text-amber-300">
                <Award className="h-4 w-4 text-amber-400" aria-hidden="true" />
                <span>ARMORY</span>
              </div>
              <button
                type="button"
                data-testid="close-armory"
                onClick={() => {
                  setActiveModal('none');
                  setActiveTab('LOBBY');
                }}
                aria-label="Close Armory"
                className="flex h-9 w-9 items-center justify-center rounded-[3px] border border-white/15 bg-black/50 text-white hover:border-amber-400 hover:bg-black/80 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </header>

          {/* Main Armory Body */}
          <div className="relative z-10 flex flex-1 flex-col overflow-hidden p-2 sm:p-4 gap-2 sm:gap-3">
            {armoryToast && (
              <div
                data-testid="armory-toast"
                className="pointer-events-none absolute left-1/2 top-2 -translate-x-1/2 z-30 rounded-[3px] border border-amber-400/60 bg-[#0d1421]/95 px-3 py-1 text-xs font-bold text-amber-300 shadow-lg"
              >
                {armoryToast}
              </div>
            )}

            <div className="flex flex-1 min-h-0 gap-2 sm:gap-4 overflow-hidden">
              {/* Left Category Rail */}
              <aside
                aria-label="Weapon Categories"
                className="flex w-[98px] sm:w-[144px] shrink-0 flex-col gap-1 sm:gap-1.5 overflow-y-auto pr-0.5"
              >
                {ARMORY_CATEGORIES.map((cat) => {
                  const active = armoryCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      data-testid={`armory-cat-${cat.id.toLowerCase()}`}
                      onClick={() => {
                        setArmoryCategory(cat.id);
                        setArmoryToast('');
                      }}
                      className={`flex items-center gap-2.5 rounded-[3px] border px-2.5 sm:px-3 py-2 sm:py-2.5 text-left font-['Chakra_Petch',sans-serif] text-[11px] sm:text-xs font-extrabold tracking-wider uppercase transition-colors ${
                        active
                          ? 'border-amber-300 bg-gradient-to-r from-[#facc15] to-[#eab308] text-slate-950 shadow-[0_0_16px_rgba(250,204,21,0.35)]'
                          : 'border-red-500/35 bg-[#120b12]/90 text-slate-200 hover:border-amber-400/50 hover:bg-[#1e121b]'
                      }`}
                    >
                      <ArmoryCategoryIcon
                        category={cat.id}
                        className="h-4 w-7 shrink-0"
                      />
                      <span className="truncate">{cat.label}</span>
                    </button>
                  );
                })}
              </aside>

              {/* Center-Left Weapon Details & Attributes */}
              <div className="flex w-[195px] sm:w-[268px] shrink-0 flex-col justify-between gap-2 overflow-y-auto">
                <div>
                  {categoryWeapons.length > 1 && (
                    <div className="mb-1.5 flex flex-wrap gap-1">
                      {categoryWeapons.map((w) => (
                        <button
                          key={w.id}
                          type="button"
                          data-testid={`armory-weapon-${w.id}`}
                          onClick={() =>
                            setSelectedWeaponByCategory((prev) => ({
                              ...prev,
                              [armoryCategory]: w.id,
                            }))
                          }
                          className={`rounded-[2px] border px-2 py-0.5 text-[10px] font-bold uppercase ${
                            currentArmoryWeapon.id === w.id
                              ? 'border-amber-400 bg-amber-400/20 text-amber-300'
                              : 'border-white/15 bg-black/40 text-slate-300 hover:border-white/35'
                          }`}
                        >
                          {w.name}
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="flex items-start gap-2">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] border border-red-500/60 bg-gradient-to-br from-red-600/40 to-black/70">
                      <Flame className="h-5 w-5 text-amber-400" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h2
                        data-testid="armory-weapon-title"
                        className="font-['Chakra_Petch',sans-serif] text-sm sm:text-xl font-black italic tracking-wide text-white leading-tight"
                      >
                        {currentArmoryWeapon.name} - {currentSkin.label}
                      </h2>
                      <div className="mt-1 flex items-center gap-2">
                        <span
                          data-testid="armory-weapon-level"
                          className="inline-flex items-center gap-1 rounded-[2px] border border-amber-400/60 bg-amber-500/20 px-2 py-0.5 font-['Chakra_Petch',sans-serif] text-xs font-black text-amber-300"
                        >
                          Lv. {currentWeaponLevel}
                        </span>
                        {isCurrentWeaponEquipped && (
                          <span className="rounded-[2px] bg-emerald-500/25 border border-emerald-400/50 px-1.5 py-0.5 text-[10px] font-bold uppercase text-emerald-300">
                            Equipped
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <p className="mt-2 text-[11px] sm:text-xs leading-relaxed text-slate-300">
                    {currentArmoryWeapon.description}
                  </p>
                </div>

                {/* ATTRIBUTES Box */}
                <div
                  data-testid="armory-attributes"
                  className="rounded-[4px] border border-red-500/45 bg-[#0b101a]/92 p-2.5 sm:p-3 shadow-xl"
                >
                  <div className="mb-2 border-b border-red-500/60 pb-1 font-['Chakra_Petch',sans-serif] text-xs sm:text-sm font-black italic tracking-wider uppercase text-white">
                    ATTRIBUTES
                  </div>
                  <div className="space-y-2 text-[11px] sm:text-xs">
                    {(
                      [
                        {
                          label: 'Damage',
                          value: currentWeaponAttrs.damage,
                          delta: currentWeaponAttrs.deltas.damage,
                        },
                        {
                          label: 'Rate of Fire',
                          value: currentWeaponAttrs.fireRate,
                          delta: currentWeaponAttrs.deltas.fireRate,
                        },
                        {
                          label: 'Range',
                          value: currentWeaponAttrs.range,
                          delta: currentWeaponAttrs.deltas.range,
                        },
                        {
                          label: 'Accuracy',
                          value: currentWeaponAttrs.accuracy,
                          delta: currentWeaponAttrs.deltas.accuracy,
                        },
                      ] as const
                    ).map((stat) => {
                      const positive = stat.delta >= 0;
                      return (
                        <div key={stat.label}>
                          <div className="mb-0.5 flex items-center justify-between">
                            <span className="font-semibold text-slate-200">
                              {stat.label}
                            </span>
                            <div className="flex items-center gap-1.5">
                              {showWeaponCompare && (
                                <span className="text-[10px] font-bold text-slate-300 tabular-nums">
                                  {stat.value}
                                </span>
                              )}
                              <span
                                className={`text-[10px] font-black ${
                                  positive ? 'text-emerald-400' : 'text-rose-500'
                                }`}
                              >
                                {positive ? '▲' : '▼'}
                              </span>
                            </div>
                          </div>
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/12">
                            <div
                              className={`h-full transition-all duration-300 ${
                                positive ? 'bg-emerald-400' : 'bg-rose-500'
                              }`}
                              style={{ width: `${stat.value}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Center Hero Weapon Stage + Top Utility Icons */}
              <div className="relative flex flex-1 min-w-0 flex-col items-center justify-center overflow-hidden rounded-[6px] border border-white/10 bg-[#080d18]/75">
                {/* Top-Right Action Icons (Share, Compare Stats, Favorite) */}
                <div className="absolute right-3 top-2.5 z-20 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setArmoryToast(
                        `Shared ${currentArmoryWeapon.name} - ${currentSkin.label} loadout!`,
                      )
                    }
                    aria-label="Share weapon"
                    title="Share Weapon"
                    className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-[3px] border border-white/20 bg-black/55 text-white hover:border-amber-400 hover:text-amber-300 transition-colors"
                  >
                    <Share2 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    data-testid="armory-compare-btn"
                    onClick={() => setShowWeaponCompare((v) => !v)}
                    aria-label="Toggle stat numbers"
                    title="Toggle Attribute Values"
                    className={`flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-[3px] border transition-colors ${
                      showWeaponCompare
                        ? 'border-amber-400 bg-amber-400/20 text-amber-300'
                        : 'border-white/20 bg-black/55 text-white hover:border-amber-400'
                    }`}
                  >
                    <BarChart2 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    data-testid="armory-favorite-btn"
                    onClick={() =>
                      setFavoriteWeapons((prev) =>
                        prev.includes(currentArmoryWeapon.id)
                          ? prev.filter((id) => id !== currentArmoryWeapon.id)
                          : [...prev, currentArmoryWeapon.id],
                      )
                    }
                    aria-label="Toggle favorite weapon"
                    title="Favorite Weapon"
                    className={`flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-[3px] border transition-colors ${
                      isWeaponFavorite
                        ? 'border-amber-400 bg-amber-400/25 text-amber-300'
                        : 'border-white/20 bg-black/55 text-white hover:border-amber-400'
                    }`}
                  >
                    <Star
                      className="h-4 w-4"
                      fill={isWeaponFavorite ? 'currentColor' : 'none'}
                    />
                  </button>
                </div>

                {/* Category Pill Tag */}
                <div className="absolute left-3 top-2.5 z-20 rounded-[2px] border border-white/15 bg-black/55 px-2.5 py-0.5 font-['Chakra_Petch',sans-serif] text-[10px] sm:text-xs font-bold tracking-widest uppercase text-slate-200">
                  {armoryCategory} · {currentSkin.label}
                </div>

                {/* Weapon Showcase Stage (Photo for M4A1 + Distinct Tactical Art per Category) */}
                <div className="relative flex h-full w-full items-center justify-center p-2 sm:p-6">
                  <ArmoryWeaponArtwork
                    weaponId={currentArmoryWeapon.id}
                    skin={currentSkin}
                  />
                  {/* Dynamic Skin Pedestal Ring Accent */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-[8%] h-8 w-[64%] rounded-full blur-md transition-colors duration-300"
                    style={{
                      background: `radial-gradient(ellipse at center, ${currentSkin.glowRgba} 0%, transparent 72%)`,
                    }}
                  />
                </div>
              </div>

              {/* Right SKIN VARIANTS Stack + EQUIP / UPGRADE Buttons */}
              <aside className="flex w-[148px] sm:w-[205px] shrink-0 flex-col justify-between gap-2">
                <div className="flex flex-1 min-h-0 flex-col gap-1.5 overflow-hidden">
                  <div className="border-b border-red-500/60 bg-gradient-to-r from-[#58141c] to-transparent px-2.5 py-1 font-['Chakra_Petch',sans-serif] text-xs font-black italic tracking-wider uppercase text-white">
                    SKIN VARIANTS
                  </div>
                  <div className="flex flex-1 flex-col gap-1.5 overflow-y-auto">
                    {ARMORY_SKIN_VARIANTS.slice(0, 4).map((skin) => {
                      const active = skin.id === currentSkin.id;
                      return (
                        <button
                          key={skin.id}
                          type="button"
                          data-testid={`armory-side-skin-${skin.id}`}
                          onClick={() => {
                            setSelectedSkinId(skin.id);
                            setArmoryToast(`Selected ${skin.label}`);
                          }}
                          className={`group relative h-[52px] sm:h-[68px] w-full shrink-0 overflow-hidden rounded-[3px] border bg-[#0c121e] transition-all ${
                            active
                              ? 'border-2 border-amber-400 shadow-[0_0_16px_rgba(250,204,21,0.45)]'
                              : 'border-white/15 hover:border-white/45'
                          }`}
                        >
                          {currentArmoryWeapon.id === 'm4a1' ? (
                            <div
                              className="h-full w-full"
                              style={computeCropBackgroundStyle(
                                ARMORY_IMAGE_URL,
                                skin.sideCrop ?? skin.bottomCrop,
                              )}
                            />
                          ) : (
                            <ArmoryWeaponArtwork
                              weaponId={currentArmoryWeapon.id}
                              skin={skin}
                              compact
                            />
                          )}
                          <span className="absolute bottom-0.5 right-1 rounded bg-black/75 px-1 text-[9px] font-bold text-slate-200">
                            {skin.label.split(' ')[0]}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* EQUIP + UPGRADE CTA Row */}
                <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                  <button
                    type="button"
                    data-testid="armory-equip-btn"
                    onClick={handleEquipCurrentWeapon}
                    className={`h-9 sm:h-11 rounded-[3px] border font-['Chakra_Petch',sans-serif] text-xs sm:text-sm font-black tracking-wider uppercase transition-colors ${
                      isCurrentWeaponEquipped
                        ? 'border-emerald-400 bg-emerald-500 text-slate-950'
                        : 'border-white/30 bg-[#141a28] text-white hover:border-amber-400 hover:bg-[#1d263b]'
                    }`}
                  >
                    {isCurrentWeaponEquipped ? 'EQUIPPED' : 'EQUIP'}
                  </button>
                  <button
                    type="button"
                    data-testid="armory-upgrade-btn"
                    onClick={handleUpgradeCurrentWeapon}
                    className="flex h-9 sm:h-11 items-center justify-center gap-1 rounded-[3px] bg-[#facc15] font-['Chakra_Petch',sans-serif] text-xs sm:text-sm font-black tracking-wider uppercase text-slate-950 shadow-[0_6px_16px_rgba(250,204,21,0.3)] hover:bg-yellow-300 transition-colors"
                  >
                    <ChevronUp className="h-4 w-4 stroke-[3]" aria-hidden="true" />
                    <span>UPGRADE</span>
                  </button>
                </div>
              </aside>
            </div>

            {/* Bottom 5-Skin Variant Strip */}
            <div
              aria-label="Weapon Skin Variants"
              className="grid h-[64px] sm:h-[86px] shrink-0 grid-cols-5 gap-2"
            >
              {ARMORY_SKIN_VARIANTS.map((skin) => {
                const active = skin.id === currentSkin.id;
                const equippedHere =
                  equippedWeaponId === currentArmoryWeapon.id &&
                  equippedSkinId === skin.id;
                return (
                  <button
                    key={skin.id}
                    type="button"
                    data-testid={`armory-skin-${skin.id}`}
                    onClick={() => {
                      setSelectedSkinId(skin.id);
                      setArmoryToast(`Previewing ${skin.label}`);
                    }}
                    className={`relative h-full w-full overflow-hidden rounded-[3px] border bg-[#0c121e] transition-all ${
                      active
                        ? 'border-2 border-amber-400 shadow-[0_0_18px_rgba(250,204,21,0.45)]'
                        : 'border-white/20 hover:border-white/50'
                    }`}
                  >
                    {currentArmoryWeapon.id === 'm4a1' ? (
                      <div
                        className="h-full w-full"
                        style={computeCropBackgroundStyle(
                          ARMORY_IMAGE_URL,
                          skin.bottomCrop,
                        )}
                      />
                    ) : (
                      <ArmoryWeaponArtwork
                        weaponId={currentArmoryWeapon.id}
                        skin={skin}
                        compact
                      />
                    )}
                    <span className="absolute left-1.5 top-1 rounded bg-black/75 px-1.5 py-0.5 text-[9px] sm:text-[10px] font-bold tracking-wide text-slate-100">
                      {skin.label}
                    </span>
                    {(active || equippedHere) && (
                      <span className="absolute bottom-0 right-0 flex h-5 w-5 items-center justify-center rounded-tl-[4px] bg-amber-400 text-slate-950">
                        <Check className="h-3.5 w-3.5 stroke-[3]" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Full-Screen Photo-Matched CHARACTER SELECTION Screen (opened via CHARACTER button) */}
      {activeModal === 'character' && (
        <div
          data-testid="character-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Character Selection"
          className="pointer-events-auto fixed inset-0 z-30 flex flex-col overflow-hidden bg-[#070b14] text-slate-100"
        >
          {/* Ambient Hangar + Pedestal Aura */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 62%, rgba(56, 189, 248, 0.22) 0%, rgba(15, 25, 44, 0.9) 48%, #060911 100%)',
            }}
          />

          {/* Top Bar */}
          <header className="relative z-20 flex h-12 sm:h-14 shrink-0 items-center justify-between gap-2 border-b border-red-500/45 bg-gradient-to-r from-[#2c0912]/95 via-[#0e1422]/95 to-[#121622]/95 px-2.5 sm:px-5">
            <div className="flex items-center gap-2 sm:gap-5 min-w-0">
              <div className="flex items-center gap-2 rounded-[3px] border border-red-500/40 bg-black/50 px-2 py-1">
                <KabirPhotoAvatar size={32} />
                <div className="leading-tight">
                  <div className="flex items-center gap-1 font-['Chakra_Petch',sans-serif] text-xs sm:text-sm font-bold text-white">
                    <span>KABIR</span>
                    <span className="text-sky-400">♂</span>
                  </div>
                  <div className="text-[10px] text-slate-300 tabular-nums">
                    Lv. 68 UID: {KABIR_UID}
                  </div>
                </div>
              </div>

              <div className="hidden sm:flex items-center gap-3 text-xs sm:text-sm font-bold tabular-nums">
                <div className="flex items-center gap-1.5 rounded-[3px] border border-white/15 bg-black/45 px-2.5 py-1">
                  <Coins className="h-4 w-4 text-amber-400" aria-hidden="true" />
                  <span>{coins.toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-1.5 rounded-[3px] border border-white/15 bg-black/45 px-2 py-1">
                  <Gem className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  <span>{diamonds.toLocaleString()}</span>
                  <button
                    type="button"
                    data-testid="char-topup-btn"
                    onClick={() => {
                      setDiamonds((d) => d + 500);
                      setCoins((c) => c + 5000);
                      setCharacterToast('Added +500 Diamonds & +5,000 Coins');
                    }}
                    aria-label="Top up diamonds"
                    className="ml-1 flex h-5 w-5 items-center justify-center rounded-[2px] bg-white/15 text-white hover:bg-amber-400 hover:text-slate-950 transition-colors"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Top-Right Utility Icons (Crown Rank, Friends, Settings, Back Arrow) */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() =>
                  setCharacterToast(`Current Rank: ${selectedRank.name}`)
                }
                aria-label="Rank info"
                title={`Rank: ${selectedRank.name}`}
                className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-[3px] border border-amber-400/35 bg-black/45 text-amber-400 hover:bg-amber-400/15 transition-colors"
              >
                <Crown className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setActiveModal('search')}
                aria-label="Open player search"
                title="Friends & Player Search"
                className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-[3px] border border-white/15 bg-black/45 text-white hover:border-amber-400 hover:text-amber-300 transition-colors"
              >
                <Users className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setActiveModal('settings')}
                aria-label="Open settings"
                title="Settings"
                className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-[3px] border border-white/15 bg-black/45 text-white hover:border-amber-400 hover:text-amber-300 transition-colors"
              >
                <Settings className="h-4 w-4" />
              </button>
              <button
                type="button"
                data-testid="close-character"
                onClick={() => {
                  setIsEditingCharBio(false);
                  setActiveModal('none');
                  setActiveTab('LOBBY');
                }}
                aria-label="Back to Lobby"
                title="Back to Lobby"
                className="flex h-8 w-8 sm:h-9 sm:w-10 items-center justify-center rounded-[3px] border border-white/20 bg-black/60 text-white hover:border-amber-400 hover:text-amber-300 transition-colors"
              >
                <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>
            </div>
          </header>

          {/* Main 3-Column Body */}
          <div className="relative z-10 flex flex-1 min-h-0 flex-col justify-between p-2 sm:p-4 gap-2">
            {characterToast && (
              <div
                data-testid="character-toast"
                className="pointer-events-none absolute left-1/2 top-2 -translate-x-1/2 z-30 rounded-[3px] border border-cyan-400/60 bg-[#0d1421]/95 px-3 py-1 text-xs font-bold text-cyan-200 shadow-lg"
              >
                {characterToast}
              </div>
            )}

            <div className="flex flex-1 min-h-0 gap-2 sm:gap-4 overflow-hidden">
              {/* Left Panel: CHARACTER SELECTION Grid / Loadout / Vault */}
              <div className="flex w-[238px] sm:w-[310px] lg:w-[340px] shrink-0 flex-col overflow-hidden rounded-[4px] border border-red-500/45 bg-[#0b0f19]/92 shadow-2xl">
                <div className="border-b border-red-500/60 bg-gradient-to-r from-[#68111c] via-[#340d17] to-[#111521] px-3 py-1.5 sm:py-2">
                  <h2 className="font-['Chakra_Petch',sans-serif] text-sm sm:text-lg font-black italic tracking-wider uppercase text-white">
                    CHARACTER SELECTION
                  </h2>
                </div>

                {/* Role Filter Tabs */}
                {characterSubTab === 'CHARACTER' && (
                  <div className="grid grid-cols-4 border-b border-white/15 bg-[#101624]">
                    {(
                      ['ALL', 'FIGHTER', 'DEFENDER', 'SUPPORT'] as const
                    ).map((role) => {
                      const active = characterRoleFilter === role;
                      return (
                        <button
                          key={role}
                          type="button"
                          data-testid={`char-filter-${role.toLowerCase()}`}
                          onClick={() => setCharacterRoleFilter(role)}
                          className={`py-1.5 text-[10px] sm:text-xs font-extrabold tracking-wide uppercase transition-colors ${
                            active
                              ? 'bg-[#facc15] text-slate-950'
                              : 'text-slate-300 hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          {role}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Panel Content */}
                <div className="flex-1 overflow-y-auto p-2 sm:p-2.5">
                  {characterSubTab === 'CHARACTER' && (
                    <div
                      data-testid="character-grid"
                      className="grid grid-cols-3 gap-1.5 sm:gap-2"
                    >
                      {filteredCharacters.map((char) => {
                        const selected = char.id === selectedCharacter.id;
                        const equipped = char.id === equippedCharacterId;
                        return (
                          <button
                            key={char.id}
                            type="button"
                            data-testid={`char-card-${char.id}`}
                            onClick={() => {
                              setSelectedCharacterId(char.id);
                              setIsEditingCharBio(false);
                              setCharacterToast('');
                            }}
                            className={`group relative flex flex-col overflow-hidden rounded-[3px] border bg-[#141a29] text-left transition-all ${
                              selected
                                ? 'border-2 border-[#facc15] shadow-[0_0_14px_rgba(250,204,21,0.5)]'
                                : 'border-white/15 hover:border-white/50'
                            }`}
                          >
                            <div
                              className="aspect-[1/1.05] w-full"
                              style={computeCropBackgroundStyle(
                                CHARACTER_SELECT_IMAGE_URL,
                                getCharacterPortraitCrop(char.gridCol, char.gridRow),
                              )}
                            />
                            {equipped && (
                              <span
                                aria-label="Equipped"
                                className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-400 text-slate-950 shadow"
                              >
                                <Check className="h-3 w-3 stroke-[3]" />
                              </span>
                            )}
                            <div className="bg-gradient-to-t from-black via-black/90 to-[#111522] px-1 py-0.5 text-center font-['Chakra_Petch',sans-serif] text-[10px] sm:text-xs font-bold text-white truncate">
                              {char.name}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {characterSubTab === 'LOADOUT' && (
                    <div
                      data-testid="char-loadout-panel"
                      className="space-y-2.5 text-xs"
                    >
                      <div className="rounded-[3px] border border-white/15 bg-white/5 p-2.5">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                          Equipped Weapon
                        </div>
                        <div className="mt-1 font-['Chakra_Petch',sans-serif] text-sm font-black text-white">
                          {(
                            ARMORY_WEAPONS.find((w) => w.id === equippedWeaponId) ??
                            ARMORY_WEAPONS[0]
                          ).name}{' '}
                          -{' '}
                          {(
                            ARMORY_SKIN_VARIANTS.find(
                              (s) => s.id === equippedSkinId,
                            ) ?? ARMORY_SKIN_VARIANTS[0]
                          ).label}
                        </div>
                        <button
                          type="button"
                          onClick={() => setActiveModal('weapon')}
                          className="mt-2 rounded-[2px] bg-[#facc15] px-2.5 py-1 text-[10px] font-black uppercase text-slate-950 hover:bg-yellow-300"
                        >
                          Change in Armory
                        </button>
                      </div>
                      <div className="rounded-[3px] border border-white/15 bg-white/5 p-2.5">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                          Active Rank & Skill
                        </div>
                        <div className="mt-1 font-bold text-white">
                          {selectedRank.name} · {selectedCharacter.skillName} (Lv.{' '}
                          {selectedCharacter.skillLevel})
                        </div>
                      </div>
                    </div>
                  )}

                  {characterSubTab === 'VAULT' && (
                    <div
                      data-testid="char-vault-panel"
                      className="space-y-2 text-xs"
                    >
                      {[
                        selectedCharacter.vaultOutfit,
                        'Neo City Streetwear',
                        'Grandmaster Apex Suit',
                      ].map((outfit, idx) => {
                        const active = selectedVaultOutfitIdx === idx;
                        return (
                          <button
                            key={outfit}
                            type="button"
                            onClick={() => {
                              setSelectedVaultOutfitIdx(idx);
                              setCharacterToast(`Equipped outfit: ${outfit}`);
                            }}
                            className={`flex w-full items-center justify-between rounded-[3px] border px-3 py-2 text-left ${
                              active
                                ? 'border-amber-400 bg-amber-400/15 text-amber-200'
                                : 'border-white/15 bg-white/5 text-slate-200 hover:border-white/35'
                            }`}
                          >
                            <span className="font-bold">{outfit}</span>
                            {active && (
                              <span className="text-[10px] font-black uppercase text-amber-300">
                                Active
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              {/* Center Character Showcase + < / > Navigation Arrows */}
              <div className="relative flex flex-1 min-w-0 items-center justify-center overflow-hidden">
                <button
                  type="button"
                  data-testid="char-prev-btn"
                  onClick={() => {
                    setSelectedCharacterId((id) =>
                      cycleCharacterId(id, -1, characterRoleFilter),
                    );
                    setIsEditingCharBio(false);
                  }}
                  aria-label="Previous character"
                  className="absolute left-1 sm:left-3 z-20 flex h-10 w-8 sm:h-12 sm:w-10 items-center justify-center rounded-[3px] text-[#facc15] hover:bg-black/40 transition-colors"
                >
                  <ChevronLeft className="h-8 w-8 stroke-[3]" />
                </button>

                {selectedCharacter.id === 'kabir' ? (
                  <div className="relative flex h-full w-full items-center justify-center">
                    <div
                      className="h-full w-full max-w-[490px]"
                      style={{
                        ...computeCropBackgroundStyle(
                          CHARACTER_SELECT_IMAGE_URL,
                          { x: 0.354, y: 0.095, w: 0.292, h: 0.795 },
                        ),
                        WebkitMaskImage:
                          'radial-gradient(ellipse 72% 86% at 50% 50%, #000 60%, transparent 96%)',
                        maskImage:
                          'radial-gradient(ellipse 72% 86% at 50% 50%, #000 60%, transparent 96%)',
                      }}
                    />
                  </div>
                ) : (
                  <div className="relative flex flex-col items-center justify-center gap-4">
                    <div
                      className="relative h-[220px] w-[190px] sm:h-[320px] sm:w-[270px] overflow-hidden rounded-[8px] border-2 bg-[#0d1524] shadow-[0_0_40px_rgba(56,189,248,0.35)]"
                      style={{ borderColor: selectedCharacter.accentColor }}
                    >
                      <div
                        className="h-full w-full"
                        style={computeCropBackgroundStyle(
                          CHARACTER_SELECT_IMAGE_URL,
                          getCharacterPortraitCrop(
                            selectedCharacter.gridCol,
                            selectedCharacter.gridRow,
                          ),
                        )}
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/80 to-transparent px-3 py-2 text-center">
                        <div className="font-['Chakra_Petch',sans-serif] text-lg font-black tracking-wider text-white">
                          {selectedCharacter.name} {selectedCharacter.genderSymbol}
                        </div>
                        <div className="text-[11px] font-bold uppercase tracking-widest text-cyan-300">
                          {selectedCharacter.role}
                        </div>
                      </div>
                    </div>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none h-7 w-[240px] sm:w-[320px] rounded-full border-2 border-cyan-400/70 shadow-[0_0_28px_rgba(34,211,238,0.6)]"
                      style={{
                        background:
                          'radial-gradient(ellipse at center, rgba(34,211,238,0.35) 0%, transparent 70%)',
                      }}
                    />
                  </div>
                )}

                <button
                  type="button"
                  data-testid="char-next-btn"
                  onClick={() => {
                    setSelectedCharacterId((id) =>
                      cycleCharacterId(id, 1, characterRoleFilter),
                    );
                    setIsEditingCharBio(false);
                  }}
                  aria-label="Next character"
                  className="absolute right-1 sm:right-3 z-20 flex h-10 w-8 sm:h-12 sm:w-10 items-center justify-center rounded-[3px] text-[#facc15] hover:bg-black/40 transition-colors"
                >
                  <ChevronRight className="h-8 w-8 stroke-[3]" />
                </button>
              </div>

              {/* Right Details Panel: Name, Level/XP, SKILLS, CHARACTER BIO */}
              <aside className="flex w-[224px] sm:w-[290px] lg:w-[325px] shrink-0 flex-col gap-2.5 overflow-y-auto rounded-[4px] border border-red-500/45 bg-[#0b101b]/92 p-3 sm:p-4 shadow-2xl">
                {/* Character Name + Crest */}
                <div className="flex items-center justify-between border-b border-red-500/50 pb-2">
                  <div className="flex items-center gap-2">
                    <h3
                      data-testid="char-detail-name"
                      className="font-['Chakra_Petch',sans-serif] text-xl sm:text-3xl font-black italic tracking-wide text-white"
                    >
                      {selectedCharacter.name}
                    </h3>
                    <span className="text-lg sm:text-2xl font-bold text-sky-400">
                      {selectedCharacter.genderSymbol}
                    </span>
                  </div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-[3px] border border-amber-400/60 bg-gradient-to-br from-red-600/45 to-black/70">
                    <Shield className="h-5 w-5 text-amber-400" aria-hidden="true" />
                  </div>
                </div>

                {/* Level & XP Bar */}
                <div>
                  <div className="flex items-baseline justify-between">
                    <span className="font-['Chakra_Petch',sans-serif] text-base sm:text-lg font-black text-amber-400">
                      Lv. {selectedCharacter.level}
                    </span>
                    <span className="text-xs font-semibold text-slate-300 tabular-nums">
                      {selectedCharacter.xp} / {selectedCharacter.maxXp}
                    </span>
                  </div>
                  <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-white/15">
                    <div
                      className="h-full bg-gradient-to-r from-amber-500 to-yellow-300"
                      style={{
                        width: `${Math.max(
                          8,
                          Math.round(
                            (selectedCharacter.xp / selectedCharacter.maxXp) * 100,
                          ),
                        )}%`,
                      }}
                    />
                  </div>
                </div>

                {/* SKILLS Box */}
                <div className="rounded-[4px] border border-white/15 bg-[#121826]/95 overflow-hidden">
                  <div className="flex items-center gap-2 border-b border-red-500/50 bg-gradient-to-r from-[#4b0e18] to-transparent px-3 py-1.5">
                    <Swords className="h-3.5 w-3.5 text-red-400" aria-hidden="true" />
                    <span className="font-['Chakra_Petch',sans-serif] text-xs font-black tracking-wider uppercase text-white">
                      SKILLS
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5 p-2.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[3px] border border-red-500/60 bg-gradient-to-br from-red-600/40 to-black">
                      <Zap className="h-5 w-5 text-red-400" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-white truncate">
                          {selectedCharacter.skillName}
                        </span>
                        <span className="shrink-0 font-bold text-amber-400">
                          Lv. {selectedCharacter.skillLevel}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] leading-snug text-slate-300">
                        {selectedCharacter.skillDesc}
                      </p>
                    </div>
                  </div>
                </div>

                {/* CHARACTER BIO Box */}
                <div className="flex-1 rounded-[4px] border border-white/15 bg-[#121826]/95 p-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="h-3.5 w-1 bg-amber-400" aria-hidden="true" />
                      <span className="font-['Chakra_Petch',sans-serif] text-xs font-black tracking-wider uppercase text-white">
                        CHARACTER BIO
                      </span>
                    </div>
                    <button
                      type="button"
                      data-testid="edit-char-bio-btn"
                      onClick={handleStartEditCharBio}
                      aria-label="Edit character bio"
                      className="flex h-7 w-7 items-center justify-center rounded-[2px] text-slate-200 hover:bg-white/10 hover:text-amber-300"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {isEditingCharBio ? (
                    <div className="mt-2 space-y-2">
                      <textarea
                        data-testid="char-bio-textarea"
                        value={charBioDraft}
                        onChange={(e) => setCharBioDraft(e.target.value.slice(0, 140))}
                        rows={3}
                        maxLength={140}
                        className="w-full resize-none rounded-[3px] border border-amber-400/50 bg-[#090d14] p-2 text-xs text-white focus:border-amber-400 focus:outline-none"
                      />
                      <div className="flex justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => setIsEditingCharBio(false)}
                          className="rounded-[2px] border border-white/15 px-2.5 py-1 text-[11px] text-slate-300 hover:bg-white/10"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          data-testid="save-char-bio-btn"
                          onClick={handleSaveCharBio}
                          className="rounded-[2px] bg-[#facc15] px-3 py-1 text-[11px] font-extrabold uppercase text-slate-950 hover:bg-yellow-300"
                        >
                          Save
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p
                      data-testid="char-bio-text"
                      className="mt-2 text-xs leading-relaxed text-slate-200"
                    >
                      {currentCharBio}
                    </p>
                  )}
                </div>
              </aside>
            </div>

            {/* Bottom Row: CHARACTER / LOADOUT / VAULT Tabs + EQUIP CTA */}
            <div className="flex shrink-0 items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                {(
                  [
                    { id: 'CHARACTER', label: 'CHARACTER', icon: Users },
                    { id: 'LOADOUT', label: 'LOADOUT', icon: Shirt },
                    { id: 'VAULT', label: 'VAULT', icon: Package },
                  ] as const
                ).map(({ id, label, icon: Icon }) => {
                  const active = characterSubTab === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      data-testid={`char-subtab-${id.toLowerCase()}`}
                      onClick={() => setCharacterSubTab(id)}
                      className={`flex items-center gap-1.5 rounded-[3px] border px-3 sm:px-4 py-2 font-['Chakra_Petch',sans-serif] text-[11px] sm:text-xs font-extrabold tracking-wider uppercase transition-colors ${
                        active
                          ? 'border-amber-300 bg-[#facc15] text-slate-950 shadow-[0_6px_18px_rgba(250,204,21,0.3)]'
                          : 'border-white/20 bg-[#111726]/90 text-slate-200 hover:bg-[#192236]'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                data-testid="equip-character-btn"
                onClick={handleEquipCharacter}
                className={`flex h-10 sm:h-12 min-w-[140px] sm:min-w-[200px] items-center justify-center rounded-[3px] px-6 font-['Chakra_Petch',sans-serif] text-base sm:text-xl font-black tracking-wider uppercase shadow-lg transition-colors ${
                  isSelectedCharEquipped
                    ? 'bg-emerald-400 text-slate-950 hover:bg-emerald-300'
                    : 'bg-[#facc15] text-slate-950 hover:bg-yellow-300'
                }`}
              >
                {isSelectedCharEquipped ? 'EQUIPPED' : 'EQUIP'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Full-Screen Photo-Matched SETTINGS Screen */}
      {activeModal === 'settings' && (
        <div
          data-testid="settings-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Game Settings"
          className="pointer-events-auto fixed inset-0 z-30 flex flex-col overflow-hidden bg-[#070a12] text-slate-100"
        >
          {/* Ambient Crimson-Blue Backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 60% 25%, rgba(220, 38, 38, 0.16) 0%, rgba(16, 26, 48, 0.9) 48%, #060911 100%)',
            }}
          />

          {/* Top Bar */}
          <header className="relative z-20 flex h-12 sm:h-14 shrink-0 items-center justify-between gap-2 border-b border-red-500/45 bg-gradient-to-r from-[#2c0912]/95 via-[#0e1422]/95 to-[#121622]/95 px-2.5 sm:px-5">
            <div className="flex items-center gap-2 sm:gap-5 min-w-0">
              <div className="flex items-center gap-2 rounded-[3px] border border-red-500/40 bg-black/50 px-2 py-1">
                <KabirPhotoAvatar size={32} />
                <div className="leading-tight">
                  <div className="flex items-center gap-1 font-['Chakra_Petch',sans-serif] text-xs sm:text-sm font-bold text-white">
                    <span>KABIR</span>
                    <span className="text-sky-400">♂</span>
                  </div>
                  <div className="text-[10px] text-slate-300 tabular-nums">
                    Lv. 68 UID: {KABIR_UID}
                  </div>
                </div>
              </div>

              <div className="hidden sm:flex items-center gap-3 text-xs sm:text-sm font-bold tabular-nums">
                <div className="flex items-center gap-1.5 rounded-[3px] border border-white/15 bg-black/45 px-2.5 py-1">
                  <Coins className="h-4 w-4 text-amber-400" aria-hidden="true" />
                  <span>{coins.toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-1.5 rounded-[3px] border border-white/15 bg-black/45 px-2 py-1">
                  <Gem className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  <span>{diamonds.toLocaleString()}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setDiamonds((d) => d + 500);
                      setCoins((c) => c + 5000);
                      setSettingsToast('Added +500 Diamonds & +5,000 Coins');
                    }}
                    aria-label="Top up coins and diamonds"
                    className="ml-1 flex h-5 w-5 items-center justify-center rounded-[2px] bg-white/15 text-white hover:bg-amber-400 hover:text-slate-950 transition-colors"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <div className="inline-flex items-center gap-2 border border-amber-400/45 bg-gradient-to-r from-[#2c1d0c] to-[#1a1114] px-3 sm:px-5 py-1 text-xs sm:text-sm font-['Chakra_Petch',sans-serif] font-black italic tracking-widest text-white">
                <Settings className="h-4 w-4 text-amber-400" aria-hidden="true" />
                <span>SETTINGS</span>
              </div>
              <button
                type="button"
                data-testid="close-settings"
                onClick={() => {
                  setSettingsToast('');
                  setActiveModal('none');
                }}
                aria-label="Close Settings"
                className="flex h-9 w-9 items-center justify-center rounded-[3px] border border-white/15 bg-black/50 text-white hover:border-amber-400 hover:bg-black/80 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </header>

          {/* Main Settings Body */}
          <div className="relative z-10 flex flex-1 min-h-0 gap-2 sm:gap-4 overflow-hidden p-2 sm:p-4">
            {settingsToast && (
              <div
                data-testid="settings-toast"
                className="pointer-events-none absolute left-1/2 top-2 -translate-x-1/2 z-30 rounded-[3px] border border-amber-400/60 bg-[#0d1421]/95 px-3 py-1 text-xs font-bold text-amber-300 shadow-lg"
              >
                {settingsToast}
              </div>
            )}

            {/* Left Sidebar Tabs (8 tabs matching photo) */}
            <aside
              aria-label="Settings Categories"
              className="flex w-[124px] sm:w-[196px] shrink-0 flex-col gap-1 sm:gap-1.5 overflow-y-auto pr-0.5"
            >
              {(
                [
                  { id: 'SENSITIVITY', label: 'SENSITIVITY', icon: Settings },
                  { id: 'CUSTOM HUD', label: 'CUSTOM HUD', icon: Gamepad2 },
                  { id: 'SOUND', label: 'SOUND', icon: Volume2 },
                  { id: 'GRAPHICS', label: 'GRAPHICS', icon: Monitor },
                  { id: 'LANGUAGE', label: 'LANGUAGE', icon: Globe },
                  { id: 'NOTIFICATIONS', label: 'NOTIFICATIONS', icon: Bell },
                  { id: 'PRIVACY', label: 'PRIVACY', icon: Shield },
                  { id: 'ABOUT', label: 'ABOUT', icon: Info },
                ] as const
              ).map(({ id, label, icon: Icon }) => {
                const active = settingsTab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    data-testid={`settings-tab-${id.toLowerCase().replace(/\s+/g, '-')}`}
                    onClick={() => {
                      setSettingsTab(id);
                      setSettingsToast('');
                    }}
                    className={`flex items-center gap-2 sm:gap-2.5 rounded-[3px] border px-2.5 sm:px-3.5 py-2 sm:py-2.5 text-left font-['Chakra_Petch',sans-serif] text-[10px] sm:text-xs font-extrabold tracking-wider uppercase transition-colors ${
                      active
                        ? 'border-amber-300 bg-gradient-to-r from-[#facc15] to-[#eab308] text-slate-950 shadow-[0_0_16px_rgba(250,204,21,0.35)]'
                        : 'border-red-500/35 bg-[#120b12]/90 text-slate-200 hover:border-amber-400/50 hover:bg-[#1e121b]'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">{label}</span>
                  </button>
                );
              })}
            </aside>

            {/* Right Active Tab Content */}
            <div className="flex-1 min-w-0 overflow-y-auto pr-1">
              {settingsTab === 'SENSITIVITY' && (
                <div className="flex flex-col gap-3">
                  {/* Top Row: SENSITIVITY Sliders + CUSTOM HUD PREVIEW */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
                    {/* Sensitivity Sliders Panel */}
                    <section className="lg:col-span-6 rounded-[4px] border border-red-500/45 bg-[#0b101b]/92 p-3 shadow-xl">
                      <div className="mb-2.5 flex items-center justify-between border-b border-red-500/50 pb-1.5">
                        <div className="flex items-center gap-2">
                          <span className="h-4 w-1 bg-red-500" aria-hidden="true" />
                          <h2 className="font-['Chakra_Petch',sans-serif] text-sm sm:text-base font-black italic tracking-wider uppercase text-white">
                            SENSITIVITY
                          </h2>
                        </div>
                        <button
                          type="button"
                          data-testid="sensitivity-reset-btn"
                          onClick={() => {
                            setSensitivity(resetSensitivitySettings());
                            setSettingsToast('Sensitivity reset to defaults');
                          }}
                          className="inline-flex items-center gap-1.5 rounded-[3px] border border-white/25 bg-black/50 px-2.5 py-1 text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-white hover:border-amber-400 hover:text-amber-300"
                        >
                          <RotateCw className="h-3 w-3" aria-hidden="true" />
                          <span>RESET</span>
                        </button>
                      </div>

                      <div className="space-y-2.5 text-xs sm:text-sm">
                        {(
                          [
                            { key: 'general', label: 'General' },
                            { key: 'redDot', label: 'Red Dot' },
                            { key: 'scope2x', label: '2x Scope' },
                            { key: 'scope4x', label: '4x Scope' },
                            { key: 'sniperScope', label: 'Sniper Scope' },
                            { key: 'freeLook', label: 'Free Look' },
                          ] as const
                        ).map(({ key, label }) => {
                          const val = sensitivity[key];
                          return (
                            <div key={key} className="flex items-center gap-3">
                              <span className="w-24 sm:w-28 shrink-0 font-medium text-slate-200">
                                {label}
                              </span>
                              <span
                                data-testid={`sens-val-${key}`}
                                className="w-10 shrink-0 text-right font-bold text-white tabular-nums"
                              >
                                {val}%
                              </span>
                              <input
                                type="range"
                                data-testid={`sens-slider-${key}`}
                                min={0}
                                max={100}
                                value={val}
                                onChange={(e) =>
                                  setSensitivity((prev) => ({
                                    ...prev,
                                    [key]: Number(e.target.value),
                                  }))
                                }
                                aria-label={label}
                                className="h-2 flex-1 cursor-pointer accent-[#facc15]"
                              />
                            </div>
                          );
                        })}
                      </div>
                    </section>

                    {/* CUSTOM HUD PREVIEW Card */}
                    <section className="lg:col-span-6 flex flex-col justify-between rounded-[4px] border border-red-500/45 bg-[#0b101b]/92 p-3 shadow-xl">
                      <div>
                        <div className="mb-2 flex items-center gap-2 border-b border-red-500/50 pb-1.5">
                          <span className="h-4 w-1 bg-red-500" aria-hidden="true" />
                          <h2 className="font-['Chakra_Petch',sans-serif] text-sm sm:text-base font-black italic tracking-wider uppercase text-white">
                            CUSTOM HUD PREVIEW
                          </h2>
                        </div>
                        <div className="relative h-[168px] sm:h-[200px] w-full overflow-hidden rounded-[3px] border border-white/20 bg-black">
                          <div
                            className="h-full w-full"
                            style={computeCropBackgroundStyle(SETTINGS_IMAGE_URL, {
                              x: 0.601,
                              y: 0.178,
                              w: 0.386,
                              h: 0.385,
                            })}
                          />
                          <div className="absolute bottom-1.5 left-2 rounded border border-amber-400/40 bg-black/80 px-2 py-0.5 text-[10px] font-bold text-amber-300">
                            {hudPreset} · {hudScale}%
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        data-testid="customize-hud-btn"
                        onClick={() => setSettingsTab('CUSTOM HUD')}
                        className="mt-2.5 flex items-center justify-center gap-2 rounded-[3px] border border-amber-400/70 bg-black/70 px-4 py-2 font-['Chakra_Petch',sans-serif] text-xs sm:text-sm font-black tracking-wider uppercase text-amber-300 hover:bg-amber-400 hover:text-slate-950 transition-colors"
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>CUSTOMIZE HUD</span>
                      </button>
                    </section>
                  </div>

                  {/* Bottom Row: GAME SETTINGS (all 8 interactive toggle rows) */}
                  <section className="rounded-[4px] border border-red-500/45 bg-[#0b101b]/92 p-3 shadow-xl">
                    <div className="mb-2.5 flex items-center gap-2 border-b border-red-500/50 pb-1.5">
                      <span className="h-4 w-1 bg-red-500" aria-hidden="true" />
                      <h2 className="font-['Chakra_Petch',sans-serif] text-sm sm:text-base font-black italic tracking-wider uppercase text-white">
                        GAME SETTINGS
                      </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 text-xs sm:text-sm">
                      {/* Left Column */}
                      <div className="space-y-2">
                        {(
                          [
                            { key: 'autoPickup', label: 'Auto Pickup' },
                            { key: 'quickReload', label: 'Quick Reload' },
                            { key: 'holdToScope', label: 'Hold to Scope' },
                          ] as const
                        ).map(({ key, label }) => {
                          const on = gameSettings[key];
                          return (
                            <div
                              key={key}
                              className="flex items-center justify-between gap-3"
                            >
                              <span className="font-medium text-slate-200">{label}</span>
                              <div className="grid w-40 grid-cols-2 overflow-hidden rounded-[2px] border border-white/20 bg-black/50">
                                <button
                                  type="button"
                                  data-testid={`setting-${key}-off`}
                                  onClick={() =>
                                    setGameSettings((g) => ({ ...g, [key]: false }))
                                  }
                                  className={`py-1 text-xs font-bold transition-colors ${
                                    !on
                                      ? 'bg-[#facc15] text-slate-950'
                                      : 'text-slate-300 hover:text-white'
                                  }`}
                                >
                                  Off
                                </button>
                                <button
                                  type="button"
                                  data-testid={`setting-${key}-on`}
                                  onClick={() =>
                                    setGameSettings((g) => ({ ...g, [key]: true }))
                                  }
                                  className={`py-1 text-xs font-bold transition-colors ${
                                    on
                                      ? 'bg-[#facc15] text-slate-950'
                                      : 'text-slate-300 hover:text-white'
                                  }`}
                                >
                                  On
                                </button>
                              </div>
                            </div>
                          );
                        })}

                        <div className="flex items-center justify-between gap-3">
                          <span className="font-medium text-slate-200">Grenade Slot</span>
                          <div className="grid w-40 grid-cols-2 overflow-hidden rounded-[2px] border border-white/20 bg-black/50">
                            {(['Single', 'Double'] as const).map((opt) => (
                              <button
                                key={opt}
                                type="button"
                                data-testid={`setting-grenade-${opt.toLowerCase()}`}
                                onClick={() =>
                                  setGameSettings((g) => ({ ...g, grenadeSlot: opt }))
                                }
                                className={`py-1 text-xs font-bold transition-colors ${
                                  gameSettings.grenadeSlot === opt
                                    ? 'bg-[#facc15] text-slate-950'
                                    : 'text-slate-300 hover:text-white'
                                }`}
                              >
                                {opt}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Right Column */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-3">
                          <span className="font-medium text-slate-200">Damage Indicator</span>
                          <div className="grid w-40 grid-cols-2 overflow-hidden rounded-[2px] border border-white/20 bg-black/50">
                            {(['Classic', 'New'] as const).map((opt) => (
                              <button
                                key={opt}
                                type="button"
                                onClick={() =>
                                  setGameSettings((g) => ({ ...g, damageIndicator: opt }))
                                }
                                className={`py-1 text-xs font-bold transition-colors ${
                                  gameSettings.damageIndicator === opt
                                    ? 'bg-[#facc15] text-slate-950'
                                    : 'text-slate-300 hover:text-white'
                                }`}
                              >
                                {opt}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-3">
                          <span className="font-medium text-slate-200">Hit Effect</span>
                          <div className="grid w-40 grid-cols-2 overflow-hidden rounded-[2px] border border-white/20 bg-black/50">
                            {(['Classic', 'Modern'] as const).map((opt) => (
                              <button
                                key={opt}
                                type="button"
                                onClick={() =>
                                  setGameSettings((g) => ({ ...g, hitEffect: opt }))
                                }
                                className={`py-1 text-xs font-bold transition-colors ${
                                  gameSettings.hitEffect === opt
                                    ? 'bg-[#facc15] text-slate-950'
                                    : 'text-slate-300 hover:text-white'
                                }`}
                              >
                                {opt}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-3">
                          <span className="font-medium text-slate-200">Kill Feed</span>
                          <div className="grid w-40 grid-cols-2 overflow-hidden rounded-[2px] border border-white/20 bg-black/50">
                            {(['Classic', 'Simplified'] as const).map((opt) => (
                              <button
                                key={opt}
                                type="button"
                                onClick={() =>
                                  setGameSettings((g) => ({ ...g, killFeed: opt }))
                                }
                                className={`py-1 text-xs font-bold transition-colors ${
                                  gameSettings.killFeed === opt
                                    ? 'bg-[#facc15] text-slate-950'
                                    : 'text-slate-300 hover:text-white'
                                }`}
                              >
                                {opt}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-3">
                          <span className="font-medium text-slate-200">Show Helmet</span>
                          <div className="grid w-40 grid-cols-2 overflow-hidden rounded-[2px] border border-white/20 bg-black/50">
                            <button
                              type="button"
                              onClick={() =>
                                setGameSettings((g) => ({ ...g, showHelmet: false }))
                              }
                              className={`py-1 text-xs font-bold transition-colors ${
                                !gameSettings.showHelmet
                                  ? 'bg-[#facc15] text-slate-950'
                                  : 'text-slate-300 hover:text-white'
                              }`}
                            >
                              Off
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setGameSettings((g) => ({ ...g, showHelmet: true }))
                              }
                              className={`py-1 text-xs font-bold transition-colors ${
                                gameSettings.showHelmet
                                  ? 'bg-[#facc15] text-slate-950'
                                  : 'text-slate-300 hover:text-white'
                              }`}
                            >
                              On
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>
                </div>
              )}

              {settingsTab === 'CUSTOM HUD' && (
                <div
                  data-testid="settings-custom-hud-panel"
                  className="rounded-[4px] border border-red-500/45 bg-[#0b101b]/92 p-4 space-y-4 shadow-xl"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-red-500/50 pb-2">
                    <h2 className="font-['Chakra_Petch',sans-serif] text-base font-black italic uppercase text-white">
                      CUSTOM HUD LAYOUT EDITOR
                    </h2>
                    <div className="flex gap-1.5">
                      {(['Classic', '2-Finger', '4-Finger Claw'] as const).map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => {
                            setHudPreset(preset);
                            setSettingsToast(`HUD Preset: ${preset}`);
                          }}
                          className={`rounded-[2px] border px-3 py-1 text-xs font-bold ${
                            hudPreset === preset
                              ? 'border-amber-300 bg-[#facc15] text-slate-950'
                              : 'border-white/20 bg-black/50 text-slate-200 hover:border-amber-400'
                          }`}
                        >
                          {preset}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="relative h-[220px] sm:h-[260px] w-full overflow-hidden rounded-[4px] border border-white/20 bg-black">
                    <div
                      className="h-full w-full"
                      style={{
                        ...computeCropBackgroundStyle(SETTINGS_IMAGE_URL, {
                          x: 0.598,
                          y: 0.180,
                          w: 0.390,
                          h: 0.448,
                        }),
                        opacity: hudOpacity / 100,
                      }}
                    />
                    <div
                      className="pointer-events-none absolute bottom-4 right-5 flex h-14 w-14 items-center justify-center rounded-full border-2 border-amber-400 bg-black/60 text-[10px] font-extrabold text-amber-300"
                      style={{ transform: `scale(${hudScale / 100})` }}
                    >
                      FIRE
                    </div>
                    <div
                      className="pointer-events-none absolute bottom-5 left-6 flex h-14 w-14 items-center justify-center rounded-full border-2 border-cyan-400 bg-black/50 text-[10px] font-extrabold text-cyan-300"
                      style={{ transform: `scale(${hudScale / 100})` }}
                    >
                      MOVE
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <label className="flex items-center gap-3">
                      <span className="w-28 font-semibold">Button Size ({hudScale}%)</span>
                      <input
                        type="range"
                        min={70}
                        max={130}
                        value={hudScale}
                        onChange={(e) => setHudScale(Number(e.target.value))}
                        className="flex-1 accent-[#facc15]"
                      />
                    </label>
                    <label className="flex items-center gap-3">
                      <span className="w-28 font-semibold">Opacity ({hudOpacity}%)</span>
                      <input
                        type="range"
                        min={30}
                        max={100}
                        value={hudOpacity}
                        onChange={(e) => setHudOpacity(Number(e.target.value))}
                        className="flex-1 accent-[#facc15]"
                      />
                    </label>
                  </div>

                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setHudPreset('Classic');
                        setHudScale(100);
                        setHudOpacity(85);
                        setSettingsToast('HUD layout reset to default');
                      }}
                      className="rounded-[3px] border border-white/25 px-4 py-2 text-xs font-bold uppercase text-white hover:bg-white/10"
                    >
                      Reset
                    </button>
                    <button
                      type="button"
                      onClick={() => setSettingsToast(`Saved ${hudPreset} HUD layout!`)}
                      className="rounded-[3px] bg-[#facc15] px-5 py-2 text-xs font-black uppercase text-slate-950 hover:bg-yellow-300"
                    >
                      Save Layout
                    </button>
                  </div>
                </div>
              )}

              {settingsTab === 'SOUND' && (
                <div
                  data-testid="settings-sound-panel"
                  className="rounded-[4px] border border-red-500/45 bg-[#0b101b]/92 p-4 space-y-4 shadow-xl"
                >
                  <div className="flex items-center justify-between border-b border-red-500/50 pb-2">
                    <h2 className="font-['Chakra_Petch',sans-serif] text-base font-black italic uppercase text-white">
                      SOUND & AUDIO
                    </h2>
                    <button
                      type="button"
                      onClick={() => setSoundEnabled((s) => !s)}
                      className={`rounded-[3px] px-3 py-1 text-xs font-black uppercase ${
                        soundEnabled
                          ? 'bg-[#facc15] text-slate-950'
                          : 'border border-white/20 bg-black/50 text-slate-300'
                      }`}
                    >
                      Lobby Audio: {soundEnabled ? 'ON' : 'OFF'}
                    </button>
                  </div>
                  {(
                    [
                      { key: 'master', label: 'Master Volume' },
                      { key: 'music', label: 'Lobby Music' },
                      { key: 'sfx', label: 'Weapon & Engine SFX' },
                      { key: 'voice', label: 'Squad Voice Chat' },
                    ] as const
                  ).map(({ key, label }) => (
                    <div key={key} className="flex items-center gap-4 text-xs sm:text-sm">
                      <span className="w-36 font-medium text-slate-200">{label}</span>
                      <span className="w-10 text-right font-bold tabular-nums">
                        {soundVolumes[key]}%
                      </span>
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={soundVolumes[key]}
                        onChange={(e) =>
                          setSoundVolumes((prev) => ({
                            ...prev,
                            [key]: Number(e.target.value),
                          }))
                        }
                        className="flex-1 accent-[#facc15]"
                      />
                    </div>
                  ))}
                </div>
              )}

              {settingsTab === 'GRAPHICS' && (
                <div
                  data-testid="settings-graphics-panel"
                  className="rounded-[4px] border border-red-500/45 bg-[#0b101b]/92 p-4 space-y-4 shadow-xl text-xs sm:text-sm"
                >
                  <div className="border-b border-red-500/50 pb-2 font-['Chakra_Petch',sans-serif] text-base font-black italic uppercase text-white">
                    DISPLAY & GRAPHICS
                  </div>
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-slate-200">Graphics Quality</span>
                      <div className="flex gap-1.5">
                        {(['Smooth', 'Standard', 'Ultra', 'Max'] as const).map((q) => (
                          <button
                            key={q}
                            type="button"
                            onClick={() => setGraphicsQuality(q)}
                            className={`rounded-[2px] border px-3 py-1 text-xs font-bold ${
                              graphicsQuality === q
                                ? 'border-amber-300 bg-[#facc15] text-slate-950'
                                : 'border-white/20 bg-black/50 text-slate-200'
                            }`}
                          >
                            {q}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-slate-200">High FPS</span>
                      <div className="flex gap-1.5">
                        {(['Normal', 'High'] as const).map((f) => (
                          <button
                            key={f}
                            type="button"
                            onClick={() => setHighFps(f)}
                            className={`rounded-[2px] border px-3 py-1 text-xs font-bold ${
                              highFps === f
                                ? 'border-amber-300 bg-[#facc15] text-slate-950'
                                : 'border-white/20 bg-black/50 text-slate-200'
                            }`}
                          >
                            {f}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-slate-200">Showroom Shadows</span>
                      <div className="flex gap-1.5">
                        {[false, true].map((val) => (
                          <button
                            key={String(val)}
                            type="button"
                            onClick={() => setShadowsEnabled(val)}
                            className={`rounded-[2px] border px-3 py-1 text-xs font-bold ${
                              shadowsEnabled === val
                                ? 'border-amber-300 bg-[#facc15] text-slate-950'
                                : 'border-white/20 bg-black/50 text-slate-200'
                            }`}
                          >
                            {val ? 'On' : 'Off'}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-slate-200">High Resolution</span>
                      <div className="flex gap-1.5">
                        {(['Normal', 'High'] as const).map((r) => (
                          <button
                            key={r}
                            type="button"
                            onClick={() => setHighResMode(r)}
                            className={`rounded-[2px] border px-3 py-1 text-xs font-bold ${
                              highResMode === r
                                ? 'border-amber-300 bg-[#facc15] text-slate-950'
                                : 'border-white/20 bg-black/50 text-slate-200'
                            }`}
                          >
                            {r}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setResetCameraSignal((n) => n + 1);
                      setSettingsToast('Lobby Camera Angle Reset!');
                    }}
                    className="rounded-[3px] border border-cyan-400/50 bg-cyan-500/15 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-cyan-200 hover:bg-cyan-500/25"
                  >
                    Reset Lobby Camera Angle
                  </button>
                </div>
              )}

              {settingsTab === 'LANGUAGE' && (
                <div
                  data-testid="settings-language-panel"
                  className="rounded-[4px] border border-red-500/45 bg-[#0b101b]/92 p-4 space-y-3 shadow-xl"
                >
                  <div className="border-b border-red-500/50 pb-2 font-['Chakra_Petch',sans-serif] text-base font-black italic uppercase text-white">
                    SELECT LANGUAGE
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {['English', 'Hindi', 'Hinglish', 'Español', 'Bahasa', 'العربية'].map(
                      (lang) => (
                        <button
                          key={lang}
                          type="button"
                          onClick={() => {
                            setSelectedLanguage(lang);
                            setSettingsToast(`Language switched to ${lang}`);
                          }}
                          className={`flex items-center justify-between rounded-[3px] border px-3 py-2.5 text-xs sm:text-sm font-bold ${
                            selectedLanguage === lang
                              ? 'border-amber-300 bg-[#facc15] text-slate-950'
                              : 'border-white/15 bg-black/45 text-slate-200 hover:border-amber-400/50'
                          }`}
                        >
                          <span>{lang}</span>
                          {selectedLanguage === lang && <Check className="h-4 w-4" />}
                        </button>
                      ),
                    )}
                  </div>
                </div>
              )}

              {settingsTab === 'NOTIFICATIONS' && (
                <div
                  data-testid="settings-notifications-panel"
                  className="rounded-[4px] border border-red-500/45 bg-[#0b101b]/92 p-4 space-y-2.5 shadow-xl text-xs sm:text-sm"
                >
                  <div className="border-b border-red-500/50 pb-2 font-['Chakra_Petch',sans-serif] text-base font-black italic uppercase text-white">
                    NOTIFICATIONS
                  </div>
                  {(
                    [
                      { key: 'squadInvites', label: 'Squad Invite Alerts' },
                      { key: 'friendRequests', label: 'Friend Request Popups' },
                      { key: 'matchAlerts', label: 'Ranked Match Ready Chime' },
                      { key: 'armoryDrops', label: 'Armory Skin Drop Updates' },
                    ] as const
                  ).map(({ key, label }) => (
                    <div key={key} className="flex items-center justify-between py-1">
                      <span className="text-slate-200">{label}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setNotifSettings((p) => ({ ...p, [key]: !p[key] }))
                        }
                        className={`w-24 rounded-[2px] py-1 text-xs font-extrabold uppercase ${
                          notifSettings[key]
                            ? 'bg-[#facc15] text-slate-950'
                            : 'border border-white/20 bg-black/50 text-slate-300'
                        }`}
                      >
                        {notifSettings[key] ? 'On' : 'Off'}
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {settingsTab === 'PRIVACY' && (
                <div
                  data-testid="settings-privacy-panel"
                  className="rounded-[4px] border border-red-500/45 bg-[#0b101b]/92 p-4 space-y-2.5 shadow-xl text-xs sm:text-sm"
                >
                  <div className="border-b border-red-500/50 pb-2 font-['Chakra_Petch',sans-serif] text-base font-black italic uppercase text-white">
                    PRIVACY & ACCESS
                  </div>
                  {(
                    [
                      { key: 'showRankBadge', label: 'Show Rank Badge in Lobby' },
                      { key: 'strangerInvites', label: 'Allow Stranger Squad Invites' },
                      { key: 'showOnline', label: 'Display Online Status' },
                      { key: 'spectatorMode', label: 'Allow Friends to Spectate' },
                    ] as const
                  ).map(({ key, label }) => (
                    <div key={key} className="flex items-center justify-between py-1">
                      <span className="text-slate-200">{label}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setPrivacySettings((p) => ({ ...p, [key]: !p[key] }))
                        }
                        className={`w-24 rounded-[2px] py-1 text-xs font-extrabold uppercase ${
                          privacySettings[key]
                            ? 'bg-[#facc15] text-slate-950'
                            : 'border border-white/20 bg-black/50 text-slate-300'
                        }`}
                      >
                        {privacySettings[key] ? 'Allowed' : 'Hidden'}
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {settingsTab === 'ABOUT' && (
                <div
                  data-testid="settings-about-panel"
                  className="rounded-[4px] border border-red-500/45 bg-[#0b101b]/92 p-4 space-y-3 shadow-xl text-xs sm:text-sm"
                >
                  <div className="border-b border-red-500/50 pb-2 font-['Chakra_Petch',sans-serif] text-base font-black italic uppercase text-white">
                    ABOUT ROCKET RACING LOBBY
                  </div>
                  <div className="grid grid-cols-2 gap-2 rounded-[3px] border border-white/10 bg-black/40 p-3">
                    <span className="text-slate-400">Build Version</span>
                    <span className="font-bold text-white">v2.4.0 Ranked Season</span>
                    <span className="text-slate-400">Player UID</span>
                    <span className="font-bold text-amber-300 tabular-nums">{KABIR_UID}</span>
                    <span className="text-slate-400">Server Region</span>
                    <span className="font-bold text-emerald-400">Asia-South (18ms)</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSensitivity(resetSensitivitySettings());
                      setGameSettings({ ...DEFAULT_GAME_SETTINGS });
                      setSettingsToast('All settings restored to factory defaults');
                    }}
                    className="rounded-[3px] border border-red-500/60 bg-red-600/20 px-4 py-2 text-xs font-extrabold uppercase text-red-200 hover:bg-red-600/35"
                  >
                    Restore Factory Defaults
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Full-Screen Crimson-Gold RANK & MAP Selector Screen (opened via RANK button) */}
      {activeModal === 'rank' && (
        <div
          data-testid="rank-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Rank and Map Selection"
          className="pointer-events-auto fixed inset-0 z-30 flex flex-col overflow-hidden bg-[#070a12] text-slate-100"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 28%, rgba(250, 204, 21, 0.14) 0%, rgba(16, 22, 42, 0.92) 52%, #060911 100%)',
            }}
          />

          {/* Top Bar */}
          <header className="relative z-20 flex h-12 sm:h-14 shrink-0 items-center justify-between gap-2 border-b border-red-500/45 bg-gradient-to-r from-[#2c0912]/95 via-[#0e1422]/95 to-[#121622]/95 px-3 sm:px-5">
            <div className="inline-flex items-center gap-2.5 border-b-2 border-red-500 bg-gradient-to-r from-[#4b0e18] to-transparent px-3 py-1">
              <Trophy className="h-5 w-5 text-amber-400" aria-hidden="true" />
              <h2 className="font-['Chakra_Petch',sans-serif] text-base sm:text-xl font-black italic tracking-wider uppercase text-white">
                RANK & MAP SELECTION
              </h2>
            </div>

            <button
              type="button"
              data-testid="close-rank"
              onClick={() => setActiveModal('none')}
              aria-label="Close Rank Selection"
              className="flex h-9 w-9 items-center justify-center rounded-[3px] border border-white/15 bg-black/50 text-white hover:border-amber-400 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </header>

          {/* Main Grid */}
          <div className="relative z-10 flex flex-1 min-h-0 flex-col justify-between gap-3 overflow-y-auto p-3 sm:p-5">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              {/* Left: MAP SELECTION */}
              <section className="lg:col-span-6 rounded-[4px] border border-red-500/45 bg-[#0b101b]/92 p-3.5 shadow-xl">
                <div className="mb-3 flex items-center gap-2 border-b border-red-500/50 pb-1.5">
                  <MapPin className="h-4 w-4 text-amber-400" aria-hidden="true" />
                  <h3 className="font-['Chakra_Petch',sans-serif] text-sm sm:text-base font-black italic tracking-wider uppercase text-white">
                    SELECT MAP
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {RANK_MAPS.map((m) => {
                    const active = m.id === selectedMapId;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        data-testid={`rank-map-${m.id}`}
                        onClick={() => setSelectedMapId(m.id)}
                        className={`relative flex flex-col justify-between overflow-hidden rounded-[4px] border p-3 text-left transition-all ${
                          active
                            ? 'border-2 border-[#facc15] bg-gradient-to-br from-[#2a1d0b] to-[#111622] shadow-[0_0_20px_rgba(250,204,21,0.3)]'
                            : 'border-white/15 bg-[#121826]/90 hover:border-white/40'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-['Chakra_Petch',sans-serif] text-sm font-black uppercase text-white">
                            {m.name}
                          </span>
                          <span
                            className="h-2.5 w-2.5 rounded-full"
                            style={{ backgroundColor: m.accentColor }}
                            aria-hidden="true"
                          />
                        </div>
                        <span className="mt-1 text-[11px] text-slate-300">
                          {m.tagline}
                        </span>
                        {active && (
                          <span className="mt-2 inline-flex w-fit items-center gap-1 rounded-[2px] bg-[#facc15] px-1.5 py-0.5 text-[10px] font-black uppercase text-slate-950">
                            <Check className="h-3 w-3 stroke-[3]" /> Selected
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Right: MODE + RANK TIER */}
              <div className="lg:col-span-6 flex flex-col gap-3">
                {/* Mode Select */}
                <section className="rounded-[4px] border border-red-500/45 bg-[#0b101b]/92 p-3.5 shadow-xl">
                  <div className="mb-2.5 flex items-center gap-2 border-b border-red-500/50 pb-1.5">
                    <Swords className="h-4 w-4 text-red-400" aria-hidden="true" />
                    <h3 className="font-['Chakra_Petch',sans-serif] text-sm sm:text-base font-black italic tracking-wider uppercase text-white">
                      GAME MODE
                    </h3>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {GAME_MODES.map((mode) => {
                      const active = mode.id === selectedModeId;
                      return (
                        <button
                          key={mode.id}
                          type="button"
                          data-testid={`rank-mode-${mode.id}`}
                          onClick={() => setSelectedModeId(mode.id)}
                          className={`rounded-[3px] border px-3 py-2 text-left transition-colors ${
                            active
                              ? 'border-amber-300 bg-[#facc15] text-slate-950'
                              : 'border-white/15 bg-black/45 text-slate-200 hover:border-amber-400/50'
                          }`}
                        >
                          <div className="font-['Chakra_Petch',sans-serif] text-xs sm:text-sm font-black uppercase">
                            {mode.name}
                          </div>
                          <div
                            className={`text-[10px] ${
                              active ? 'text-slate-900 font-semibold' : 'text-slate-400'
                            }`}
                          >
                            {mode.players}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* Rank Tier Select */}
                <section className="flex-1 rounded-[4px] border border-red-500/45 bg-[#0b101b]/92 p-3.5 shadow-xl">
                  <div className="mb-2.5 flex items-center gap-2 border-b border-red-500/50 pb-1.5">
                    <Crown className="h-4 w-4 text-amber-400" aria-hidden="true" />
                    <h3 className="font-['Chakra_Petch',sans-serif] text-sm sm:text-base font-black italic tracking-wider uppercase text-white">
                      CHOOSE RANK TIER
                    </h3>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {RANK_TIERS.map((tier) => {
                      const active = tier.id === selectedRankId;
                      return (
                        <button
                          key={tier.id}
                          type="button"
                          data-testid={`rank-option-${tier.id}`}
                          onClick={() => setSelectedRankId(tier.id)}
                          className={`flex items-center justify-between gap-2 rounded-[3px] border px-3 py-2 text-left text-xs font-extrabold transition-colors ${
                            active
                              ? 'border-amber-300 bg-[#facc15] text-slate-950 shadow-[0_0_16px_rgba(250,204,21,0.3)]'
                              : 'border-white/15 bg-black/45 text-slate-200 hover:border-amber-400/50'
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <span
                              className="h-3 w-3 rounded-full shrink-0"
                              style={{
                                backgroundColor: active ? '#0f172a' : tier.badgeColor,
                              }}
                            />
                            <span>{tier.name}</span>
                          </span>
                          {active && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                        </button>
                      );
                    })}
                  </div>
                </section>
              </div>
            </div>

            {/* Bottom Summary & CONFIRM Button */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-[4px] border border-white/15 bg-[#0c111d]/95 px-4 py-2.5">
              <div className="text-xs sm:text-sm font-semibold text-slate-200">
                Active Loadout:{' '}
                <span className="font-bold text-amber-300">{selectedRank.name}</span> ·{' '}
                <span className="font-bold text-cyan-300">{selectedMap.name}</span> ·{' '}
                <span className="font-bold text-white">{selectedMode.name}</span>
              </div>
              <button
                type="button"
                data-testid="confirm-rank-btn"
                onClick={() => setActiveModal('none')}
                className="rounded-[3px] bg-[#facc15] px-8 py-2.5 font-['Chakra_Petch',sans-serif] text-sm sm:text-base font-black tracking-wider uppercase text-slate-950 shadow-[0_6px_18px_rgba(250,204,21,0.35)] hover:bg-yellow-300 transition-colors"
              >
                CONFIRM
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Interactive Modal for Mail */}
      {activeModal === 'mail' && (
        <div className="pointer-events-auto fixed inset-0 z-30 flex items-center justify-center bg-black/55 p-4">
          <div
            role="dialog"
            aria-modal="true"
            className="w-[min(420px,100%)] rounded-[4px] border border-white/20 bg-[#0e1522] p-5 text-slate-100 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/12 pb-3 mb-4">
              <h2 className="font-['Chakra_Petch',sans-serif] text-lg font-bold tracking-wider uppercase text-white">
                Lobby Inbox
              </h2>
              <button
                type="button"
                onClick={() => setActiveModal('none')}
                aria-label="Close dialog"
                className="rounded p-1 text-slate-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-2.5 text-sm">
              <div className="rounded-[3px] border border-white/10 bg-white/5 p-3">
                <div className="font-semibold text-white">Season Welcome Bonus</div>
                <p className="mt-1 text-xs text-slate-400">
                  Garage showroom access unlocked. Form a squad to start Ranked Match!
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Lobby;
