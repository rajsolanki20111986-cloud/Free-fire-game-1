import { memo, useEffect, useRef, useState } from 'react';
import type { MutableRefObject, PointerEvent as ReactPointerEvent } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import {
  ArrowLeft,
  Award,
  Bell,
  Calendar,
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
  Gift,
  Globe,
  GripVertical,
  History,
  Info,
  Mail,
  MapPin,
  Megaphone,
  Monitor,
  Moon,
  Paperclip,
  Pencil,
  Play,
  Plus,
  RotateCw,
  Search,
  Settings,
  Shield,
  Shirt,
  ThumbsUp,
  Trash2,
  Trophy,
  User,
  UserCheck,
  UserPlus,
  UserSearch,
  Users,
  Volume2,
  X,
} from 'lucide-react';
import {
  createArmoryArenaEnvironment,
  createArmoryWeapon3DGroup,
} from './weapons3d';
import {
  createProfileArenaEnvironment,
  createProfileCyberDog3DGroup,
} from './profile3d';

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

export const MAIL_IMAGE_URL =
  '/assets/aistudio/file_0000000069cc82118da7fdbf098a80c6_92b47f34.png';

export const RANKED_IMAGE_URL =
  '/assets/aistudio/file_000000009550821188304f5494ff599d_7d276769.png';

export const KABIR_UID = '80650905';

export type BottomDockTab = 'LOBBY' | 'OUTFIT' | 'WEAPON' | 'VAULT' | 'CHARACTER' | 'SQUAD';
export type LobbyModalKind =
  | 'none'
  | 'profile'
  | 'search'
  | 'mail'
  | 'settings'
  | 'weapon'
  | 'vault'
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
  crop: { x: number; y: number; w: number; h: number };
}

export const RANK_MAPS: RankMapOption[] = [
  {
    id: 'bermuda',
    name: 'Bermuda',
    tagline: 'Coastal Drop · Tactical Zone',
    accentColor: '#facc15',
    crop: { x: 0.161, y: 0.415, w: 0.182, h: 0.138 },
  },
  {
    id: 'purgatory',
    name: 'Purgatory',
    tagline: 'Canyon Bridges · Ranked Arena',
    accentColor: '#ef4444',
    crop: { x: 0.349, y: 0.415, w: 0.182, h: 0.138 },
  },
  {
    id: 'kalahari',
    name: 'Kalahari',
    tagline: 'Desert Ruins · Sniper Ridge',
    accentColor: '#f97316',
    crop: { x: 0.537, y: 0.415, w: 0.182, h: 0.138 },
  },
  {
    id: 'alpine',
    name: 'Alpine',
    tagline: 'Snow Peaks · Precision Sightlines',
    accentColor: '#38bdf8',
    crop: { x: 0.161, y: 0.606, w: 0.182, h: 0.138 },
  },
  {
    id: 'nexterra',
    name: 'NexTerra',
    tagline: 'Neo Skyline · Anti-Gravity Zone',
    accentColor: '#a855f7',
    crop: { x: 0.349, y: 0.606, w: 0.182, h: 0.138 },
  },
  {
    id: 'solara',
    name: 'Solara',
    tagline: 'Cherry Blossom Sanctuary',
    accentColor: '#ec4899',
    crop: { x: 0.537, y: 0.606, w: 0.182, h: 0.138 },
  },
];

export type RankedSidebarTab = 'RANKED' | 'CLASSIC' | 'CUSTOM';

export const RANKED_SUB_MODES = [
  {
    id: 'br-ranked',
    name: 'BR-RANKED',
    players: '50 Players · BR',
    crop: { x: 0.194, y: 0.242, w: 0.059, h: 0.088 },
  },
  {
    id: 'cs-ranked',
    name: 'CS-RANKED',
    players: '4v4 Clash Squad',
    crop: { x: 0.348, y: 0.242, w: 0.059, h: 0.088 },
  },
  {
    id: 'duo-ranked',
    name: 'DUO-RANKED',
    players: '2v2 Duo Arena',
    crop: { x: 0.501, y: 0.242, w: 0.059, h: 0.088 },
  },
  {
    id: 'squad-ranked',
    name: 'SQUAD-RANKED',
    players: '4-Player Squad',
    crop: { x: 0.654, y: 0.242, w: 0.059, h: 0.088 },
  },
] as const;

export type MailFolderId = 'SYSTEM' | 'FRIEND' | 'GUILD' | 'NOTIFICATION';

export interface MailAttachment {
  id: string;
  label: string;
  qtyText: string;
  crop: { x: number; y: number; w: number; h: number };
  coinsDelta: number;
  diamondsDelta: number;
}

export interface MailEntry {
  id: string;
  folder: MailFolderId;
  title: string;
  from: string;
  timeAgo: string;
  read: boolean;
  claimed: boolean;
  iconCrop: { x: number; y: number; w: number; h: number };
  greeting: string;
  body: string;
  signature: string;
  attachments: MailAttachment[];
}

export const INITIAL_MAILS: MailEntry[] = [
  {
    id: 'booyah-rewards',
    folder: 'SYSTEM',
    title: 'Booyah! Rewards',
    from: 'Garena Free Fire',
    timeAgo: '2h ago',
    read: false,
    claimed: false,
    iconCrop: { x: 0.168, y: 0.145, w: 0.062, h: 0.105 },
    greeting: 'Dear Survivor,',
    body: 'Congratulations on your amazing performance!\nHere are your Booyah! Rewards for the latest match.\nKeep playing and show your skills!',
    signature: '— Team Free Fire',
    attachments: [
      {
        id: 'att-diamonds',
        label: 'Diamonds',
        qtyText: 'x100',
        crop: { x: 0.538, y: 0.648, w: 0.072, h: 0.135 },
        coinsDelta: 0,
        diamondsDelta: 100,
      },
      {
        id: 'att-exp',
        label: 'EXP Boost',
        qtyText: 'x500',
        crop: { x: 0.629, y: 0.648, w: 0.072, h: 0.135 },
        coinsDelta: 1500,
        diamondsDelta: 0,
      },
      {
        id: 'att-crate',
        label: 'Heroic Crate',
        qtyText: 'x1',
        crop: { x: 0.719, y: 0.648, w: 0.072, h: 0.135 },
        coinsDelta: 2500,
        diamondsDelta: 0,
      },
      {
        id: 'att-jacket',
        label: 'Red Phantom Jacket',
        qtyText: 'x1',
        crop: { x: 0.808, y: 0.648, w: 0.072, h: 0.135 },
        coinsDelta: 0,
        diamondsDelta: 0,
      },
    ],
  },
  {
    id: 'daily-login',
    folder: 'SYSTEM',
    title: 'Daily Login Reward',
    from: 'System',
    timeAgo: '5h ago',
    read: false,
    claimed: false,
    iconCrop: { x: 0.168, y: 0.295, w: 0.062, h: 0.100 },
    greeting: 'Dear Racer KABIR,',
    body: 'Thank you for checking into the garage today!\nClaim your daily gold ticket bonus and diamond drop before midnight.',
    signature: '— System Operations',
    attachments: [
      {
        id: 'att-daily-diamonds',
        label: 'Diamonds',
        qtyText: 'x50',
        crop: { x: 0.538, y: 0.648, w: 0.072, h: 0.135 },
        coinsDelta: 2000,
        diamondsDelta: 50,
      },
      {
        id: 'att-daily-crate',
        label: 'Supply Crate',
        qtyText: 'x1',
        crop: { x: 0.719, y: 0.648, w: 0.072, h: 0.135 },
        coinsDelta: 1000,
        diamondsDelta: 0,
      },
    ],
  },
  {
    id: 'rank-season',
    folder: 'SYSTEM',
    title: 'Rank Season Rewards',
    from: 'System',
    timeAgo: '1d ago',
    read: false,
    claimed: false,
    iconCrop: { x: 0.168, y: 0.438, w: 0.062, h: 0.102 },
    greeting: 'Season 1 Contender,',
    body: 'Your Heroic division milestone unlocked exclusive Rank Season chest rewards and extra rank protection tokens.',
    signature: '— Ranked Committee',
    attachments: [
      {
        id: 'att-season-crate',
        label: 'Season Chest',
        qtyText: 'x1',
        crop: { x: 0.719, y: 0.648, w: 0.072, h: 0.135 },
        coinsDelta: 5000,
        diamondsDelta: 120,
      },
    ],
  },
  {
    id: 'maintenance-comp',
    folder: 'SYSTEM',
    title: 'Maintenance Compensation',
    from: 'System',
    timeAgo: '1d ago',
    read: true,
    claimed: false,
    iconCrop: { x: 0.168, y: 0.145, w: 0.062, h: 0.105 },
    greeting: 'Dear Survivor,',
    body: 'Thank you for your patience during the server upgrade. Enjoy this bonus compensation package!',
    signature: '— Engineering Team',
    attachments: [
      {
        id: 'att-maint-exp',
        label: 'EXP Boost',
        qtyText: 'x500',
        crop: { x: 0.629, y: 0.648, w: 0.072, h: 0.135 },
        coinsDelta: 3000,
        diamondsDelta: 40,
      },
    ],
  },
  {
    id: 'event-reward',
    folder: 'SYSTEM',
    title: 'Event Reward',
    from: 'System',
    timeAgo: '2d ago',
    read: true,
    claimed: false,
    iconCrop: { x: 0.168, y: 0.722, w: 0.062, h: 0.105 },
    greeting: 'Event Winner,',
    body: 'You completed the Neon Drift weekend challenge! Collect your diamond voucher below.',
    signature: '— Events Team',
    attachments: [
      {
        id: 'att-event-dia',
        label: 'Diamonds',
        qtyText: 'x80',
        crop: { x: 0.538, y: 0.648, w: 0.072, h: 0.135 },
        coinsDelta: 0,
        diamondsDelta: 80,
      },
    ],
  },
  {
    id: 'friend-riya-gift',
    folder: 'FRIEND',
    title: 'Squad Gift from Riya',
    from: 'Riya_Racer',
    timeAgo: '45m ago',
    read: false,
    claimed: false,
    iconCrop: { x: 0.168, y: 0.145, w: 0.062, h: 0.105 },
    greeting: 'Hey KABIR!',
    body: 'Sent you a fuel crate before our Ranked BR squad drop tonight. Accept and join my lobby!',
    signature: '— Riya_Racer',
    attachments: [
      {
        id: 'att-friend-dia',
        label: 'Friend Diamonds',
        qtyText: 'x25',
        crop: { x: 0.538, y: 0.648, w: 0.072, h: 0.135 },
        coinsDelta: 1200,
        diamondsDelta: 25,
      },
    ],
  },
  {
    id: 'guild-war-bonus',
    folder: 'GUILD',
    title: 'Guild Tournament Bonus',
    from: 'Apex Racers Guild',
    timeAgo: '3h ago',
    read: false,
    claimed: false,
    iconCrop: { x: 0.168, y: 0.438, w: 0.062, h: 0.102 },
    greeting: 'Guild Captain,',
    body: 'Your guild ranked Top 3 in Weekly Clash Wars. Claim guild treasury coins and crate.',
    signature: '— Guild Officer Axel.Speed',
    attachments: [
      {
        id: 'att-guild-crate',
        label: 'Guild Crate',
        qtyText: 'x1',
        crop: { x: 0.719, y: 0.648, w: 0.072, h: 0.135 },
        coinsDelta: 4500,
        diamondsDelta: 60,
      },
    ],
  },
  {
    id: 'guild-weekly-checkin',
    folder: 'GUILD',
    title: 'Guild Dog Tags Cleared',
    from: 'Apex Racers Guild',
    timeAgo: '1d ago',
    read: false,
    claimed: false,
    iconCrop: { x: 0.168, y: 0.295, w: 0.062, h: 0.100 },
    greeting: 'Guild Member,',
    body: 'All 2,000 Guild Dog Tags reached! Collect your bonus EXP card.',
    signature: '— Guild System',
    attachments: [
      {
        id: 'att-guild-exp',
        label: 'EXP Card',
        qtyText: 'x500',
        crop: { x: 0.629, y: 0.648, w: 0.072, h: 0.135 },
        coinsDelta: 1500,
        diamondsDelta: 0,
      },
    ],
  },
  {
    id: 'notif-patch-notes',
    folder: 'NOTIFICATION',
    title: 'Ranked Season 1 Live!',
    from: 'Announcement',
    timeAgo: '6h ago',
    read: true,
    claimed: true,
    iconCrop: { x: 0.168, y: 0.295, w: 0.062, h: 0.100 },
    greeting: 'Attention Survivors,',
    body: 'Ranked Season 1 is now active with Bermuda, Purgatory, Kalahari, Alpine, NexTerra, and Solara maps unlocked.',
    signature: '— Operations Desk',
    attachments: [],
  },
];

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

export type ArmoryCategoryId =
  | 'M4A1'
  | 'AK-47'
  | 'MP5'
  | 'M10'
  | 'SNIPER'
  | 'DESERT EAGLE'
  | 'KATANA'
  | 'GRENADE';

export const ARMORY_CATEGORIES: Array<{ id: ArmoryCategoryId; label: string }> = [
  { id: 'M4A1', label: 'M4A1' },
  { id: 'AK-47', label: 'AK-47' },
  { id: 'MP5', label: 'MP5' },
  { id: 'M10', label: 'M10' },
  { id: 'SNIPER', label: 'SNIPER' },
  { id: 'DESERT EAGLE', label: 'DESERT EAGLE' },
  { id: 'KATANA', label: 'KATANA' },
  { id: 'GRENADE', label: 'GRENADE' },
];

export interface ArmorySkinVariant {
  id: string;
  label: string;
  accentColor: string;
  glowRgba: string;
  cssFilter: string;
  bottomCrop: { x: number; y: number; w: number; h: number };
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
    deltas: { damage: 2, fireRate: 1, range: -1, accuracy: 2 },
  },
  {
    id: 'frost',
    label: 'FROST WYRM',
    accentColor: '#38bdf8',
    glowRgba: 'rgba(56, 189, 248, 0.55)',
    cssFilter: 'hue-rotate(195deg) saturate(1.25) brightness(1.06)',
    bottomCrop: { x: 0.312, y: 0.822, w: 0.152, h: 0.11 },
    deltas: { damage: 1, fireRate: 2, range: 1, accuracy: 1 },
  },
  {
    id: 'gold',
    label: 'ROYAL GOLD',
    accentColor: '#facc15',
    glowRgba: 'rgba(250, 204, 21, 0.5)',
    cssFilter: 'hue-rotate(36deg) saturate(0.85) brightness(1.16)',
    bottomCrop: { x: 0.482, y: 0.822, w: 0.152, h: 0.11 },
    deltas: { damage: 2, fireRate: 0, range: 2, accuracy: 2 },
  },
  {
    id: 'plasma',
    label: 'SHADOW PLASMA',
    accentColor: '#a855f7',
    glowRgba: 'rgba(168, 85, 247, 0.55)',
    cssFilter: 'hue-rotate(265deg) saturate(1.3) brightness(0.98)',
    bottomCrop: { x: 0.652, y: 0.822, w: 0.152, h: 0.11 },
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
    category: 'M4A1',
    name: 'M4A1',
    baseLevel: 7,
    baseStats: { damage: 72, fireRate: 68, range: 64, accuracy: 74 },
  },
  {
    id: 'ak47',
    category: 'AK-47',
    name: 'AK-47',
    baseLevel: 7,
    baseStats: { damage: 86, fireRate: 64, range: 74, accuracy: 78 },
  },
  {
    id: 'mp5',
    category: 'MP5',
    name: 'MP5',
    baseLevel: 6,
    baseStats: { damage: 54, fireRate: 90, range: 44, accuracy: 72 },
  },
  {
    id: 'm10',
    category: 'M10',
    name: 'M10',
    baseLevel: 5,
    baseStats: { damage: 94, fireRate: 38, range: 28, accuracy: 58 },
  },
  {
    id: 'sniper',
    category: 'SNIPER',
    name: 'SNIPER',
    baseLevel: 7,
    baseStats: { damage: 96, fireRate: 26, range: 96, accuracy: 94 },
  },
  {
    id: 'deagle',
    category: 'DESERT EAGLE',
    name: 'DESERT EAGLE',
    baseLevel: 5,
    baseStats: { damage: 76, fireRate: 48, range: 52, accuracy: 70 },
  },
  {
    id: 'katana',
    category: 'KATANA',
    name: 'KATANA',
    baseLevel: 6,
    baseStats: { damage: 88, fireRate: 78, range: 18, accuracy: 92 },
  },
  {
    id: 'frag',
    category: 'GRENADE',
    name: 'GRENADE',
    baseLevel: 4,
    baseStats: { damage: 92, fireRate: 30, range: 55, accuracy: 76 },
  },
];

export type CharacterGenderFilter = 'ALL' | 'MALE' | 'FEMALE';

export interface CharacterEntry {
  id: string;
  name: string;
  genderSymbol: '♂' | '♀';
  role: 'FIGHTER' | 'DEFENDER' | 'SUPPORT';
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
  level = weapon.baseLevel,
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

export function filterCharactersByGender(
  gender: CharacterGenderFilter,
): CharacterEntry[] {
  if (gender === 'ALL') return CHARACTER_ROSTER;
  const symbol = gender === 'MALE' ? '♂' : '♀';
  return CHARACTER_ROSTER.filter((c) => c.genderSymbol === symbol);
}

export function cycleCharacterId(
  currentId: string,
  direction: -1 | 1,
  gender: CharacterGenderFilter = 'ALL',
): string {
  const list = filterCharactersByGender(gender);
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

export function countUnreadMailsByFolder(
  mails: MailEntry[],
  folder: MailFolderId,
): number {
  return mails.filter((m) => m.folder === folder && !m.read).length;
}

export function claimMailRewards(
  mails: MailEntry[],
  mailId: string,
): { nextMails: MailEntry[]; coinsAdded: number; diamondsAdded: number } {
  let coinsAdded = 0;
  let diamondsAdded = 0;
  const nextMails = mails.map((m) => {
    if (m.id !== mailId || m.claimed) return m;
    for (const att of m.attachments) {
      coinsAdded += att.coinsDelta;
      diamondsAdded += att.diamondsDelta;
    }
    return { ...m, read: true, claimed: true };
  });
  return { nextMails, coinsAdded, diamondsAdded };
}

export function claimAllMailRewards(mails: MailEntry[]): {
  nextMails: MailEntry[];
  coinsAdded: number;
  diamondsAdded: number;
  claimedCount: number;
} {
  let coinsAdded = 0;
  let diamondsAdded = 0;
  let claimedCount = 0;
  const nextMails = mails.map((m) => {
    if (m.claimed) return { ...m, read: true };
    claimedCount += 1;
    for (const att of m.attachments) {
      coinsAdded += att.coinsDelta;
      diamondsAdded += att.diamondsDelta;
    }
    return { ...m, read: true, claimed: true };
  });
  return { nextMails, coinsAdded, diamondsAdded, claimedCount };
}

export function deleteMailById(mails: MailEntry[], mailId: string): MailEntry[] {
  return mails.filter((m) => m.id !== mailId);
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

interface LobbyCharacterVisualSpec {
  jacket: number;
  accent: number;
  shirt: number;
  pants: number;
  shoes: number;
  skin: number;
  hair: number;
  hairStyle: 'spiky' | 'swept' | 'long' | 'ponytail' | 'bob';
  accessory: 'sunglasses' | 'glasses' | 'headband' | 'beard' | 'none';
  isFemale: boolean;
}

const LOBBY_CHARACTER_STYLES: Record<string, LobbyCharacterVisualSpec> = {
  kabir: {
    jacket: 0x161a23,
    accent: 0xdc2626,
    shirt: 0xf8fafc,
    pants: 0x11151d,
    shoes: 0xdc2626,
    skin: 0xe3b494,
    hair: 0x171412,
    hairStyle: 'spiky',
    accessory: 'sunglasses',
    isFemale: false,
  },
  riya: {
    jacket: 0xb91c1c,
    accent: 0xf43f5e,
    shirt: 0x18181b,
    pants: 0x1e293b,
    shoes: 0xf43f5e,
    skin: 0xedc0a4,
    hair: 0x3b1810,
    hairStyle: 'long',
    accessory: 'none',
    isFemale: true,
  },
  veer: {
    jacket: 0x1e293b,
    accent: 0xf97316,
    shirt: 0x111827,
    pants: 0x0f172a,
    shoes: 0xf97316,
    skin: 0xd8a380,
    hair: 0x1a1614,
    hairStyle: 'swept',
    accessory: 'beard',
    isFemale: false,
  },
  aarav: {
    jacket: 0x1e3a8a,
    accent: 0x38bdf8,
    shirt: 0xf1f5f9,
    pants: 0x0f172a,
    shoes: 0x38bdf8,
    skin: 0xe7baa0,
    hair: 0x18181b,
    hairStyle: 'spiky',
    accessory: 'none',
    isFemale: false,
  },
  zara: {
    jacket: 0x3b0764,
    accent: 0xa855f7,
    shirt: 0x1e1b4b,
    pants: 0x18181b,
    shoes: 0xa855f7,
    skin: 0xf0c9b4,
    hair: 0x9333ea,
    hairStyle: 'ponytail',
    accessory: 'none',
    isFemale: true,
  },
  dev: {
    jacket: 0x1f2937,
    accent: 0xeab308,
    shirt: 0x0f172a,
    pants: 0x111827,
    shoes: 0xeab308,
    skin: 0xdda985,
    hair: 0x171412,
    hairStyle: 'swept',
    accessory: 'sunglasses',
    isFemale: false,
  },
  sana: {
    jacket: 0xca8a04,
    accent: 0xfacc15,
    shirt: 0x18181b,
    pants: 0x1e293b,
    shoes: 0xfacc15,
    skin: 0xebc0a6,
    hair: 0x451f10,
    hairStyle: 'long',
    accessory: 'none',
    isFemale: true,
  },
  rohan: {
    jacket: 0xd97706,
    accent: 0xef4444,
    shirt: 0xf8fafc,
    pants: 0x1f2937,
    shoes: 0xef4444,
    skin: 0xd9a27c,
    hair: 0x18181b,
    hairStyle: 'spiky',
    accessory: 'headband',
    isFemale: false,
  },
  ishita: {
    jacket: 0x0f172a,
    accent: 0x06b6d4,
    shirt: 0xbe123c,
    pants: 0x111827,
    shoes: 0x06b6d4,
    skin: 0xf0c6ae,
    hair: 0x141418,
    hairStyle: 'bob',
    accessory: 'glasses',
    isFemale: true,
  },
};

function createLobbyCharacterGroup(
  characterId: string,
  heldWeapon?: { id: string; skin: ArmorySkinVariant } | null,
): {
  root: THREE.Group;
  bodyPivot: THREE.Group;
  podiumGroup: THREE.Group;
} {
  const spec = LOBBY_CHARACTER_STYLES[characterId] ?? LOBBY_CHARACTER_STYLES.kabir;
  const root = new THREE.Group();
  const bodyPivot = new THREE.Group();
  const podiumGroup = new THREE.Group();
  root.add(podiumGroup);
  root.add(bodyPivot);

  const jacketMat = new THREE.MeshStandardMaterial({
    color: spec.jacket,
    roughness: 0.42,
    metalness: 0.18,
    envMapIntensity: 1.1,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: spec.accent,
    roughness: 0.35,
    metalness: 0.22,
    emissive: spec.accent,
    emissiveIntensity: 0.16,
  });
  const shirtMat = new THREE.MeshStandardMaterial({
    color: spec.shirt,
    roughness: 0.72,
    metalness: 0.05,
  });
  const pantsMat = new THREE.MeshStandardMaterial({
    color: spec.pants,
    roughness: 0.65,
    metalness: 0.12,
  });
  const shoeMat = new THREE.MeshStandardMaterial({
    color: spec.shoes,
    roughness: 0.32,
    metalness: 0.18,
  });
  const soleMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.45,
  });
  const skinMat = new THREE.MeshStandardMaterial({
    color: spec.skin,
    roughness: 0.58,
    metalness: 0.04,
  });
  const hairMat = new THREE.MeshStandardMaterial({
    color: spec.hair,
    roughness: 0.55,
    metalness: 0.1,
  });
  const gloveMat = new THREE.MeshStandardMaterial({
    color: 0x111318,
    roughness: 0.45,
    metalness: 0.2,
  });
  const neonMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
  });

  // Glowing Blue Neon Floor Podium Ring
  const outerTorus = new THREE.Mesh(
    new THREE.TorusGeometry(0.68, 0.028, 12, 48),
    neonMat,
  );
  outerTorus.rotation.x = Math.PI / 2;
  outerTorus.position.y = 0.025;
  podiumGroup.add(outerTorus);

  const innerRing = new THREE.Mesh(
    new THREE.RingGeometry(0.46, 0.52, 48),
    new THREE.MeshBasicMaterial({
      color: 0x7dd3fc,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.78,
    }),
  );
  innerRing.rotation.x = -Math.PI / 2;
  innerRing.position.y = 0.015;
  podiumGroup.add(innerRing);

  const padDisc = new THREE.Mesh(
    new THREE.CircleGeometry(0.66, 40),
    new THREE.MeshBasicMaterial({
      color: 0x0ea5e9,
      transparent: true,
      opacity: 0.18,
      depthWrite: false,
    }),
  );
  padDisc.rotation.x = -Math.PI / 2;
  padDisc.position.y = 0.01;
  podiumGroup.add(padDisc);

  const shoulderW = spec.isFemale ? 0.35 : 0.42;
  const waistW = spec.isFemale ? 0.24 : 0.3;
  const hipW = spec.isFemale ? 0.31 : 0.31;

  // Boots / Sneakers + Articulated Legs
  for (const side of [-1, 1]) {
    const xPos = side * 0.115;
    const sole = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.056, 0.12, 6, 12),
      soleMat,
    );
    sole.rotation.x = Math.PI / 2;
    sole.scale.set(1.05, 1.0, 0.52);
    sole.position.set(xPos, 0.028, 0.032);
    sole.rotation.y = side * 0.08;
    sole.castShadow = true;
    bodyPivot.add(sole);

    const upper = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.05, 0.1, 6, 12),
      shoeMat,
    );
    upper.rotation.x = Math.PI / 2;
    upper.scale.set(1.0, 1.0, 0.85);
    upper.position.set(xPos, 0.072, 0.02);
    upper.rotation.y = side * 0.08;
    upper.castShadow = true;
    bodyPivot.add(upper);

    // Legs / Tactical Cargo Pants (thigh + knee + calf)
    const calf = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.054, 0.32, 8, 14),
      pantsMat,
    );
    calf.position.set(xPos, 0.28, -0.01);
    calf.castShadow = true;
    bodyPivot.add(calf);

    const thigh = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.066, 0.34, 8, 14),
      pantsMat,
    );
    thigh.position.set(xPos * 0.96, 0.67, 0.005);
    thigh.castShadow = true;
    bodyPivot.add(thigh);

    const kneePad = new THREE.Mesh(
      new THREE.SphereGeometry(0.044, 10, 10),
      accentMat,
    );
    kneePad.scale.set(0.95, 1.15, 0.55);
    kneePad.position.set(xPos, 0.48, 0.045);
    bodyPivot.add(kneePad);
  }

  // Pelvis / Belt
  const pelvis = new THREE.Mesh(
    new THREE.CylinderGeometry(waistW * 0.52, hipW * 0.52, 0.16, 16),
    pantsMat,
  );
  pelvis.scale.set(1.0, 1.0, 0.66);
  pelvis.position.set(0, 0.89, 0);
  pelvis.castShadow = true;
  bodyPivot.add(pelvis);

  const belt = new THREE.Mesh(
    new THREE.TorusGeometry(waistW * 0.46, 0.022, 8, 24),
    accentMat,
  );
  belt.rotation.x = Math.PI / 2;
  belt.scale.set(1.0, 0.72, 1.0);
  belt.position.set(0, 0.965, 0);
  bodyPivot.add(belt);

  // Torso / Tapered Racing Jacket + Inner Tee
  const torso = new THREE.Mesh(
    new THREE.CylinderGeometry(shoulderW * 0.52, waistW * 0.5, 0.48, 18),
    jacketMat,
  );
  torso.scale.set(1.0, 1.0, 0.64);
  torso.position.set(0, 1.21, 0);
  torso.castShadow = true;
  bodyPivot.add(torso);

  const innerShirt = new THREE.Mesh(
    new THREE.CylinderGeometry(waistW * 0.28, waistW * 0.25, 0.44, 12),
    shirtMat,
  );
  innerShirt.scale.set(1.0, 1.0, 0.42);
  innerShirt.position.set(0, 1.21, 0.078);
  bodyPivot.add(innerShirt);

  for (const side of [-1, 1]) {
    const lapel = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.024, 0.36, 6, 10),
      accentMat,
    );
    lapel.position.set(side * (waistW * 0.25), 1.21, 0.088);
    lapel.rotation.z = -side * 0.07;
    bodyPivot.add(lapel);
  }

  const collar = new THREE.Mesh(
    new THREE.TorusGeometry(0.095, 0.024, 10, 22),
    accentMat,
  );
  collar.rotation.x = Math.PI / 2;
  collar.position.set(0, 1.445, -0.005);
  bodyPivot.add(collar);

  // Sculpted Shoulders, Arms & Gloved Hands (idle stance OR tactical weapon-hold pose)
  const isTwoHandRifle =
    heldWeapon &&
    ['ak47', 'm4a1', 'mp5', 'm10', 'sniper'].includes(heldWeapon.id);
  const isOneHandSidearm = Boolean(heldWeapon && !isTwoHandRifle);

  for (const side of [-1, 1]) {
    const shoulderX = side * (shoulderW * 0.52 + 0.02);
    const shoulderCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.06, 12, 12),
      jacketMat,
    );
    shoulderCap.position.set(shoulderX, 1.39, 0);
    shoulderCap.castShadow = true;
    bodyPivot.add(shoulderCap);

    if (isTwoHandRifle) {
      const shoulderPos = new THREE.Vector3(shoulderX, 1.39, 0);
      const elbowPos =
        side < 0
          ? new THREE.Vector3(-0.255, 1.155, 0.08)
          : new THREE.Vector3(0.255, 1.145, 0.095);
      const handPos =
        side < 0
          ? new THREE.Vector3(-0.128, 1.105, 0.222)
          : new THREE.Vector3(0.082, 1.04, 0.236);
      const upVec = new THREE.Vector3(0, 1, 0);

      const upperDir = elbowPos.clone().sub(shoulderPos);
      const upperArm = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.048, Math.max(0.12, upperDir.length() - 0.04), 8, 12),
        jacketMat,
      );
      upperArm.position.copy(shoulderPos).lerp(elbowPos, 0.5);
      upperArm.quaternion.setFromUnitVectors(upVec, upperDir.clone().normalize());
      upperArm.castShadow = true;
      bodyPivot.add(upperArm);

      const stripeRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.05, 0.011, 8, 16),
        accentMat,
      );
      stripeRing.position.copy(shoulderPos).lerp(elbowPos, 0.72);
      stripeRing.quaternion.setFromUnitVectors(
        new THREE.Vector3(0, 0, 1),
        upperDir.clone().normalize(),
      );
      bodyPivot.add(stripeRing);

      const elbowJoint = new THREE.Mesh(
        new THREE.SphereGeometry(0.043, 10, 10),
        jacketMat,
      );
      elbowJoint.position.copy(elbowPos);
      elbowJoint.castShadow = true;
      bodyPivot.add(elbowJoint);

      const foreDir = handPos.clone().sub(elbowPos);
      const forearm = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.038, Math.max(0.12, foreDir.length() - 0.03), 8, 12),
        skinMat,
      );
      forearm.position.copy(elbowPos).lerp(handPos, 0.5);
      forearm.quaternion.setFromUnitVectors(upVec, foreDir.clone().normalize());
      forearm.castShadow = true;
      bodyPivot.add(forearm);

      const glove = new THREE.Mesh(
        new THREE.SphereGeometry(0.044, 12, 12),
        gloveMat,
      );
      glove.scale.set(0.88, 1.05, 0.96);
      glove.position.copy(handPos);
      glove.castShadow = true;
      bodyPivot.add(glove);
    } else if (isOneHandSidearm && side < 0) {
      const upperArm = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.048, 0.21, 8, 12),
        jacketMat,
      );
      upperArm.position.set(shoulderX - 0.02, 1.27, 0.045);
      upperArm.rotation.x = -0.32;
      upperArm.rotation.z = -0.18;
      upperArm.castShadow = true;
      bodyPivot.add(upperArm);

      const stripeRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.05, 0.011, 8, 16),
        accentMat,
      );
      stripeRing.rotation.x = Math.PI / 2 - 0.3;
      stripeRing.position.set(shoulderX - 0.035, 1.22, 0.072);
      bodyPivot.add(stripeRing);

      const forearm = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.038, 0.2, 8, 12),
        skinMat,
      );
      forearm.position.set(shoulderX - 0.045, 1.05, 0.14);
      forearm.rotation.x = -0.78;
      forearm.rotation.z = -0.08;
      forearm.castShadow = true;
      bodyPivot.add(forearm);

      const glove = new THREE.Mesh(
        new THREE.SphereGeometry(0.044, 12, 12),
        gloveMat,
      );
      glove.scale.set(0.88, 1.08, 0.95);
      glove.position.set(shoulderX - 0.04, 0.99, 0.205);
      glove.castShadow = true;
      bodyPivot.add(glove);
    } else {
      const elbowX = shoulderX + side * 0.05;
      const upperArm = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.048, 0.21, 8, 12),
        jacketMat,
      );
      upperArm.position.set((shoulderX + elbowX) * 0.5, 1.26, 0);
      upperArm.rotation.z = side * 0.2;
      upperArm.castShadow = true;
      bodyPivot.add(upperArm);

      const stripeRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.05, 0.011, 8, 16),
        accentMat,
      );
      stripeRing.rotation.x = Math.PI / 2;
      stripeRing.position.set(elbowX * 0.98, 1.22, 0);
      bodyPivot.add(stripeRing);

      const forearm = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.038, 0.2, 8, 12),
        skinMat,
      );
      forearm.position.set(elbowX + side * 0.012, 1.03, 0.036);
      forearm.rotation.z = side * 0.05;
      forearm.rotation.x = -0.22;
      forearm.castShadow = true;
      bodyPivot.add(forearm);

      const glove = new THREE.Mesh(
        new THREE.SphereGeometry(0.044, 12, 12),
        gloveMat,
      );
      glove.scale.set(0.85, 1.12, 0.92);
      glove.position.set(elbowX + side * 0.01, 0.9, 0.068);
      glove.castShadow = true;
      bodyPivot.add(glove);
    }
  }

  // Mount Equipped 3D Weapon right inside the character's hands when Show in Lobby is ON
  if (heldWeapon) {
    const heldGroup = createArmoryWeapon3DGroup(heldWeapon.id, heldWeapon.skin);
    const heldMount = new THREE.Group();
    heldMount.add(heldGroup);
    if (isTwoHandRifle) {
      heldMount.scale.setScalar(0.36);
      heldMount.position.set(-0.015, 1.08, 0.235);
      heldMount.rotation.set(0.12, 0.16, -0.32);
    } else if (heldWeapon.id === 'katana') {
      heldMount.scale.setScalar(0.38);
      heldMount.position.set(-(shoulderW * 0.52 + 0.06), 0.99, 0.22);
      heldMount.rotation.set(0.15, -0.45, -0.58);
    } else if (heldWeapon.id === 'frag') {
      heldMount.scale.setScalar(0.15);
      heldMount.position.set(-(shoulderW * 0.52 + 0.06), 1.0, 0.21);
    } else {
      // Desert Eagle pistol
      heldMount.scale.setScalar(0.24);
      heldMount.position.set(-(shoulderW * 0.52 + 0.06), 1.02, 0.27);
      heldMount.rotation.set(0.08, -Math.PI / 2 + 0.16, -0.22);
    }
    bodyPivot.add(heldMount);
  }

  // Neck + Sculpted Head
  const neck = new THREE.Mesh(
    new THREE.CylinderGeometry(0.045, 0.052, 0.1, 14),
    skinMat,
  );
  neck.position.set(0, 1.5, 0);
  bodyPivot.add(neck);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.118, 24, 20), skinMat);
  head.scale.set(0.92, 1.06, 0.95);
  head.position.set(0, 1.63, 0.01);
  head.castShadow = true;
  bodyPivot.add(head);

  // Subtle Mouth & Nose Bridge
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.014, 10, 10), skinMat);
  nose.scale.set(0.85, 1.1, 1.15);
  nose.position.set(0, 1.622, 0.123);
  bodyPivot.add(nose);

  const lipMat = new THREE.MeshStandardMaterial({
    color: spec.isFemale ? 0xc83e5b : 0xa36455,
    roughness: 0.48,
  });
  const mouth = new THREE.Mesh(new THREE.CapsuleGeometry(0.006, 0.028, 4, 8), lipMat);
  mouth.rotation.z = Math.PI / 2;
  mouth.position.set(0, 1.578, 0.116);
  bodyPivot.add(mouth);

  // Hair styles
  if (spec.hairStyle === 'long') {
    const crown = new THREE.Mesh(new THREE.SphereGeometry(0.128, 22, 16), hairMat);
    crown.scale.set(0.98, 0.98, 1.02);
    crown.position.set(0, 1.658, -0.012);
    bodyPivot.add(crown);

    const backHair = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.098, 0.2, 8, 14),
      hairMat,
    );
    backHair.scale.set(1.12, 1.0, 0.6);
    backHair.position.set(0, 1.51, -0.078);
    bodyPivot.add(backHair);

    for (const side of [-1, 1]) {
      const sideStrand = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.032, 0.18, 6, 10),
        hairMat,
      );
      sideStrand.position.set(side * 0.098, 1.56, 0.015);
      sideStrand.rotation.z = side * 0.08;
      bodyPivot.add(sideStrand);
    }
  } else if (spec.hairStyle === 'bob') {
    const crown = new THREE.Mesh(new THREE.SphereGeometry(0.128, 22, 16), hairMat);
    crown.scale.set(1.0, 0.96, 1.02);
    crown.position.set(0, 1.658, -0.012);
    bodyPivot.add(crown);

    const sideLocks = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.1, 0.08, 8, 14),
      hairMat,
    );
    sideLocks.scale.set(1.15, 1.0, 0.65);
    sideLocks.position.set(0, 1.57, -0.045);
    bodyPivot.add(sideLocks);
  } else if (spec.hairStyle === 'ponytail') {
    const crown = new THREE.Mesh(new THREE.SphereGeometry(0.126, 22, 16), hairMat);
    crown.position.set(0, 1.662, -0.012);
    bodyPivot.add(crown);

    const tail = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.042, 0.2, 8, 12),
      hairMat,
    );
    tail.position.set(0, 1.55, -0.14);
    tail.rotation.x = 0.45;
    bodyPivot.add(tail);
  } else if (spec.hairStyle === 'swept') {
    const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.124, 20, 14), hairMat);
    hairCap.scale.set(0.95, 0.85, 0.98);
    hairCap.position.set(0, 1.672, -0.012);
    bodyPivot.add(hairCap);
  } else {
    // Spiky hair
    const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.124, 20, 14), hairMat);
    hairCap.scale.set(0.96, 0.88, 0.98);
    hairCap.position.set(0, 1.672, -0.012);
    bodyPivot.add(hairCap);

    for (let i = -2; i <= 2; i++) {
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.085, 6), hairMat);
      spike.position.set(i * 0.035, 1.768, 0.028 - Math.abs(i) * 0.01);
      spike.rotation.x = 0.35;
      spike.rotation.z = -i * 0.14;
      bodyPivot.add(spike);
    }
  }

  // Eyes / Brows / Accessories (positioned in front of head surface z = 0.122)
  if (spec.accessory === 'sunglasses') {
    const shades = new THREE.Mesh(
      new THREE.BoxGeometry(0.175, 0.044, 0.032),
      new THREE.MeshStandardMaterial({ color: 0x05070c, metalness: 0.85, roughness: 0.08 }),
    );
    shades.position.set(0, 1.648, 0.118);
    bodyPivot.add(shades);
  } else {
    const scleraMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
    const pupilMat = new THREE.MeshBasicMaterial({ color: 0x0f172a });
    const browMat = new THREE.MeshBasicMaterial({ color: spec.hair });
    for (const side of [-1, 1]) {
      const ex = side * 0.04;
      const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.016, 10, 10), scleraMat);
      sclera.scale.set(1.2, 0.85, 0.65);
      sclera.position.set(ex, 1.644, 0.116);
      bodyPivot.add(sclera);

      const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.01, 10, 10), pupilMat);
      pupil.position.set(ex, 1.644, 0.123);
      bodyPivot.add(pupil);

      const brow = new THREE.Mesh(new THREE.CapsuleGeometry(0.005, 0.026, 4, 6), browMat);
      brow.rotation.z = Math.PI / 2 + side * 0.08;
      brow.position.set(ex, 1.672, 0.118);
      bodyPivot.add(brow);
    }

    if (spec.accessory === 'glasses') {
      const frame = new THREE.Mesh(
        new THREE.BoxGeometry(0.165, 0.04, 0.012),
        new THREE.MeshBasicMaterial({ color: 0x1e293b, wireframe: true }),
      );
      frame.position.set(0, 1.645, 0.129);
      bodyPivot.add(frame);
    } else if (spec.accessory === 'headband') {
      const band = new THREE.Mesh(
        new THREE.CylinderGeometry(0.122, 0.122, 0.042, 20),
        new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.45 }),
      );
      band.position.set(0, 1.705, 0.008);
      bodyPivot.add(band);
    } else if (spec.accessory === 'beard') {
      const beard = new THREE.Mesh(
        new THREE.SphereGeometry(0.072, 14, 12),
        new THREE.MeshStandardMaterial({ color: 0x26211e, roughness: 0.82 }),
      );
      beard.scale.set(1.05, 0.8, 0.72);
      beard.position.set(0, 1.568, 0.076);
      bodyPivot.add(beard);
    }
  }

  return { root, bodyPivot, podiumGroup };
}

function createArmoryStageRig(
  weaponId: string,
  skin: ArmorySkinVariant,
): { root: THREE.Group; weaponPivot: THREE.Group } {
  const root = new THREE.Group();
  const accentHex = new THREE.Color(skin.accentColor).getHex();

  // Metallic dark titanium pedestal disc matching Armory showroom podium
  const pedestalBase = new THREE.Mesh(
    new THREE.CylinderGeometry(1.02, 1.16, 0.075, 48),
    new THREE.MeshStandardMaterial({
      color: 0x171824,
      metalness: 0.85,
      roughness: 0.28,
    }),
  );
  pedestalBase.position.y = 0.025;
  pedestalBase.receiveShadow = true;
  root.add(pedestalBase);

  // Glowing outer fiery / skin-tinted circular neon rim
  const outerTorus = new THREE.Mesh(
    new THREE.TorusGeometry(1.06, 0.04, 14, 56),
    new THREE.MeshStandardMaterial({
      color: accentHex,
      emissive: accentHex,
      emissiveIntensity: 2.5,
      roughness: 0.18,
      metalness: 0.35,
    }),
  );
  outerTorus.rotation.x = Math.PI / 2;
  outerTorus.position.y = 0.05;
  root.add(outerTorus);

  const innerRing = new THREE.Mesh(
    new THREE.RingGeometry(0.68, 0.77, 56),
    new THREE.MeshBasicMaterial({
      color: accentHex,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.9,
    }),
  );
  innerRing.rotation.x = -Math.PI / 2;
  innerRing.position.y = 0.068;
  root.add(innerRing);

  const padDisc = new THREE.Mesh(
    new THREE.CircleGeometry(1.22, 48),
    new THREE.MeshBasicMaterial({
      color: accentHex,
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
    }),
  );
  padDisc.rotation.x = -Math.PI / 2;
  padDisc.position.y = 0.015;
  root.add(padDisc);

  const weaponPivot = new THREE.Group();
  weaponPivot.position.set(0, 1.06, 0);
  weaponPivot.add(createArmoryWeapon3DGroup(weaponId, skin));
  root.add(weaponPivot);

  return { root, weaponPivot };
}

function disposeMaterialSafe(mat: THREE.Material) {
  const maybeTextured = mat as THREE.Material & { map?: THREE.Texture | null };
  maybeTextured.map?.dispose();
  mat.dispose();
}

function disposeThreeObject(obj: THREE.Object3D) {
  obj.traverse((child) => {
    if (child instanceof THREE.Mesh || child instanceof THREE.Points) {
      child.geometry.dispose();
      if (Array.isArray(child.material)) {
        child.material.forEach(disposeMaterialSafe);
      } else {
        disposeMaterialSafe(child.material);
      }
    }
  });
}

const LobbyCanvasViewport = memo(function LobbyCanvasViewport({
  resetSignal,
  displayCharacterId,
  heldWeapon,
  isCharacterSelectOpen,
  characterYawRef,
  syncCharacterYawRef,
  isWeaponStageOpen,
  displayWeaponId,
  displayWeaponSkin,
  weaponYawRef,
  syncWeaponYawRef,
  isProfileStageOpen,
  profileYawRef,
  profileDogYawRef,
  syncProfileYawRef,
  resolveProfileDragTargetRef,
}: {
  resetSignal: number;
  displayCharacterId: string;
  heldWeapon: { id: string; skin: ArmorySkinVariant } | null;
  isCharacterSelectOpen: boolean;
  characterYawRef: MutableRefObject<number>;
  syncCharacterYawRef: MutableRefObject<(() => void) | null>;
  isWeaponStageOpen: boolean;
  displayWeaponId: string;
  displayWeaponSkin: ArmorySkinVariant;
  weaponYawRef: MutableRefObject<number>;
  syncWeaponYawRef: MutableRefObject<(() => void) | null>;
  isProfileStageOpen: boolean;
  profileYawRef: MutableRefObject<number>;
  profileDogYawRef: MutableRefObject<number>;
  syncProfileYawRef: MutableRefObject<(() => void) | null>;
  resolveProfileDragTargetRef: MutableRefObject<
    ((clientX: number, clientY: number) => 'character' | 'dog') | null
  >;
}) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const resetCallbackRef = useRef<(() => void) | null>(null);
  const syncCharacterRef = useRef<
    ((characterId: string, weapon: { id: string; skin: ArmorySkinVariant } | null) => void) | null
  >(null);
  const syncWeaponRef = useRef<
    ((weaponId: string, skin: ArmorySkinVariant) => void) | null
  >(null);
  const isCharStageRef = useRef<boolean>(isCharacterSelectOpen);
  const isWeaponStageRef = useRef<boolean>(isWeaponStageOpen);
  const isProfileStageRef = useRef<boolean>(isProfileStageOpen);
  const heldWeaponRef = useRef<{ id: string; skin: ArmorySkinVariant } | null>(
    heldWeapon,
  );
  const transitionReturnRef = useRef<boolean>(false);
  const [contextLost, setContextLost] = useState(false);
  const [webglFallback, setWebglFallback] = useState(false);

  useEffect(() => {
    const prev = isCharStageRef.current;
    isCharStageRef.current = isCharacterSelectOpen;
    if (
      prev &&
      !isCharacterSelectOpen &&
      !isWeaponStageRef.current &&
      !isProfileStageRef.current
    ) {
      transitionReturnRef.current = true;
    }
    syncCharacterYawRef.current?.();
  }, [isCharacterSelectOpen, syncCharacterYawRef]);

  useEffect(() => {
    const prev = isWeaponStageRef.current;
    isWeaponStageRef.current = isWeaponStageOpen;
    if (
      prev &&
      !isWeaponStageOpen &&
      !isCharStageRef.current &&
      !isProfileStageRef.current
    ) {
      transitionReturnRef.current = true;
    }
    syncWeaponYawRef.current?.();
  }, [isWeaponStageOpen, syncWeaponYawRef]);

  useEffect(() => {
    const prev = isProfileStageRef.current;
    isProfileStageRef.current = isProfileStageOpen;
    if (
      prev &&
      !isProfileStageOpen &&
      !isCharStageRef.current &&
      !isWeaponStageRef.current
    ) {
      transitionReturnRef.current = true;
    }
    syncProfileYawRef.current?.();
  }, [isProfileStageOpen, syncProfileYawRef]);

  useEffect(() => {
    if (resetSignal > 0) {
      resetCallbackRef.current?.();
    }
  }, [resetSignal]);

  useEffect(() => {
    heldWeaponRef.current = heldWeapon;
    syncCharacterRef.current?.(displayCharacterId, heldWeapon);
  }, [displayCharacterId, heldWeapon]);

  useEffect(() => {
    syncWeaponRef.current?.(displayWeaponId, displayWeaponSkin);
  }, [displayWeaponId, displayWeaponSkin]);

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

    const lobbyBgColor = new THREE.Color(LOBBY_PALETTE.skyHorizon);
    const armoryBgColor = new THREE.Color(0x0b0512);
    const profileBgColor = new THREE.Color(0x0b030b);
    const lobbyFogColor = new THREE.Color(LOBBY_PALETTE.fogColor);
    const armoryFogColor = new THREE.Color(0x16091e);
    const profileFogColor = new THREE.Color(0x1b0410);

    const scene = new THREE.Scene();
    const fog = new THREE.FogExp2(LOBBY_PALETTE.fogColor, 0.008);
    scene.background = lobbyBgColor;
    scene.fog = fog;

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

    const lobbyLightsGroup = new THREE.Group();
    scene.add(lobbyLightsGroup);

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
    lobbyLightsGroup.add(windowSun);

    const hemiFill = new THREE.HemisphereLight(0xaad6ff, 0x1a212d, 0.95);
    lobbyLightsGroup.add(hemiFill);

    const frontBounce = new THREE.DirectionalLight(0xdceeff, 0.65);
    frontBounce.position.set(2, 3.2, 10);
    lobbyLightsGroup.add(frontBounce);

    const bayLedLight1 = new THREE.PointLight(0x9ee2ff, 18, 16, 1.5);
    bayLedLight1.position.set(4.0, 4.0, 0.5);
    lobbyLightsGroup.add(bayLedLight1);

    const bayLedLight2 = new THREE.PointLight(0x9ee2ff, 16, 15, 1.5);
    bayLedLight2.position.set(-4.0, 4.0, 0.5);
    lobbyLightsGroup.add(bayLedLight2);

    const baySpotLeft = new THREE.SpotLight(0xfff7e8, 22, 16, Math.PI * 0.34, 0.55, 1.4);
    baySpotLeft.position.set(-2.8, 4.35, 2.2);
    baySpotLeft.target.position.set(-2.8, 0, 0.5);
    lobbyLightsGroup.add(baySpotLeft);
    lobbyLightsGroup.add(baySpotLeft.target);

    const baySpotRight = new THREE.SpotLight(0xdbeafe, 24, 16, Math.PI * 0.34, 0.55, 1.4);
    baySpotRight.position.set(3.4, 4.35, 2.2);
    baySpotRight.target.position.set(3.4, 0, 0.5);
    lobbyLightsGroup.add(baySpotRight);
    lobbyLightsGroup.add(baySpotRight.target);

    if (!isSoftwareGl) {
      try {
        RectAreaLightUniformsLib.init();
        const ceilingSoftbox = new THREE.RectAreaLight(0xcbeeff, 3.4, 10.5, 2.4);
        ceilingSoftbox.position.set(0.0, 4.35, 0.4);
        ceilingSoftbox.lookAt(0.0, 0, 1.2);
        lobbyLightsGroup.add(ceilingSoftbox);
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

    const armoryArena = createArmoryArenaEnvironment(maxAnisotropy);
    armoryArena.group.position.set(0.15, 0, 3.15);
    armoryArena.group.visible = isWeaponStageRef.current;
    scene.add(armoryArena.group);

    armoryArena.lightsGroup.position.set(0.15, 0, 3.15);
    armoryArena.lightsGroup.visible = isWeaponStageRef.current;
    scene.add(armoryArena.lightsGroup);

    const profileArena = createProfileArenaEnvironment(maxAnisotropy);
    profileArena.group.position.set(0.15, 0, 3.15);
    profileArena.group.visible = isProfileStageRef.current;
    scene.add(profileArena.group);

    profileArena.lightsGroup.position.set(0.15, 0, 3.15);
    profileArena.lightsGroup.visible = isProfileStageRef.current;
    scene.add(profileArena.lightsGroup);

    const profileDogMount = new THREE.Group();
    profileDogMount.position.set(0.66, 0, 3.16);
    profileDogMount.rotation.y = profileDogYawRef.current;
    profileDogMount.scale.setScalar(1.12);
    profileDogMount.add(createProfileCyberDog3DGroup());
    const profileDogHitProxy = new THREE.Mesh(
      new THREE.BoxGeometry(0.56, 0.68, 0.68),
      new THREE.MeshBasicMaterial({
        transparent: true,
        opacity: 0,
        depthWrite: false,
      }),
    );
    profileDogHitProxy.position.set(0, 0.34, 0);
    profileDogMount.add(profileDogHitProxy);
    profileDogMount.visible = isProfileStageRef.current;
    scene.add(profileDogMount);

    const profileRaycaster = new THREE.Raycaster();
    resolveProfileDragTargetRef.current = (clientX: number, clientY: number) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return 'character';
      const ndc = new THREE.Vector2(
        ((clientX - rect.left) / rect.width) * 2 - 1,
        -((clientY - rect.top) / rect.height) * 2 + 1,
      );
      profileRaycaster.setFromCamera(ndc, camera);
      const charHits = profileRaycaster.intersectObject(characterMount, true);
      const dogHits = profileRaycaster.intersectObject(profileDogMount, true);
      if (charHits.length > 0 && dogHits.length === 0) return 'character';
      if (dogHits.length > 0 && charHits.length === 0) return 'dog';
      if (charHits.length > 0 && dogHits.length > 0) {
        const directDogHit = dogHits.find(
          (h) => h.object !== profileDogHitProxy,
        );
        if (directDogHit && directDogHit.distance < charHits[0].distance) {
          return 'dog';
        }
        return 'character';
      }
      const dogScreenPos = profileDogMount.position
        .clone()
        .add(new THREE.Vector3(0, 0.32, 0))
        .project(camera);
      const charScreenPos = characterMount.position
        .clone()
        .add(new THREE.Vector3(0, 0.9, 0))
        .project(camera);
      const dogDistSq =
        (ndc.x - dogScreenPos.x) ** 2 + (ndc.y - dogScreenPos.y) ** 2;
      const charDistSq =
        (ndc.x - charScreenPos.x) ** 2 + (ndc.y - charScreenPos.y) ** 2;
      if (dogDistSq < charDistSq && ndc.y < 0.08) return 'dog';
      return 'character';
    };

    // Equipped 3D Lobby Character standing on glowing cyan ring in center bay
    const characterMount = new THREE.Group();
    characterMount.position.set(0.15, 0, 3.15);
    characterMount.rotation.y = -0.06;
    characterMount.scale.setScalar(1.18);
    scene.add(characterMount);

    let activeCharRig = createLobbyCharacterGroup(
      displayCharacterId,
      heldWeaponRef.current,
    );
    characterMount.add(activeCharRig.root);

    const syncLobbyCharacter = (
      nextId: string,
      nextHeld: { id: string; skin: ArmorySkinVariant } | null,
    ) => {
      characterMount.remove(activeCharRig.root);
      disposeThreeObject(activeCharRig.root);
      activeCharRig = createLobbyCharacterGroup(nextId, nextHeld);
      activeCharRig.bodyPivot.rotation.y = isCharStageRef.current
        ? characterYawRef.current
        : isProfileStageRef.current
          ? profileYawRef.current
          : 0;
      activeCharRig.podiumGroup.visible = !isProfileStageRef.current;
      characterMount.add(activeCharRig.root);
      try {
        renderer?.render(scene, camera);
      } catch {
        // Ignore transient render error
      }
    };
    syncCharacterRef.current = syncLobbyCharacter;

    const charStagePos = { x: 0.15, y: 1.32, z: 6.75 };
    const charStageTarget = { x: -0.44, y: 1.08, z: 3.15 };

    const weaponStagePos = { x: 0.15, y: 1.18, z: 6.05 };
    const weaponStageTarget = { x: -0.5, y: 0.98, z: 3.15 };

    const profileStagePos = { x: 0.32, y: 1.3, z: 6.6 };
    const profileStageTarget = { x: 0.56, y: 1.04, z: 3.15 };

    const weaponMount = new THREE.Group();
    weaponMount.position.set(0.15, 0, 3.15);
    weaponMount.scale.setScalar(1.05);
    weaponMount.visible = isWeaponStageRef.current;
    scene.add(weaponMount);

    let activeWeaponRig = createArmoryStageRig(displayWeaponId, displayWeaponSkin);
    weaponMount.add(activeWeaponRig.root);

    const applyStageVisibility = (inWeapon: boolean, inProfile: boolean) => {
      const inCustomArena = inWeapon || inProfile;
      characterMount.visible = !inWeapon;
      characterMount.position.x = inProfile ? -0.06 : 0.15;
      activeCharRig.podiumGroup.visible = !inProfile;
      weaponMount.visible = inWeapon;
      garage.group.visible = !inCustomArena;
      lobbyLightsGroup.visible = !inCustomArena;
      armoryArena.group.visible = inWeapon;
      armoryArena.lightsGroup.visible = inWeapon;
      profileArena.group.visible = inProfile;
      profileArena.lightsGroup.visible = inProfile;
      profileDogMount.visible = inProfile;
      if (inWeapon) {
        scene.background = armoryBgColor;
        fog.color.copy(armoryFogColor);
        fog.density = 0.018;
      } else if (inProfile) {
        scene.background = profileBgColor;
        fog.color.copy(profileFogColor);
        fog.density = 0.015;
      } else {
        scene.background = lobbyBgColor;
        fog.color.copy(lobbyFogColor);
        fog.density = 0.008;
      }
    };

    const syncLobbyWeapon = (nextWeaponId: string, nextSkin: ArmorySkinVariant) => {
      weaponMount.remove(activeWeaponRig.root);
      disposeThreeObject(activeWeaponRig.root);
      activeWeaponRig = createArmoryStageRig(nextWeaponId, nextSkin);
      activeWeaponRig.weaponPivot.rotation.y = weaponYawRef.current;
      weaponMount.add(activeWeaponRig.root);
      try {
        renderer?.render(scene, camera);
      } catch {
        // Ignore transient render error
      }
    };
    syncWeaponRef.current = syncLobbyWeapon;

    syncCharacterYawRef.current = () => {
      applyStageVisibility(isWeaponStageRef.current, isProfileStageRef.current);
      if (isCharStageRef.current) {
        activeCharRig.bodyPivot.rotation.y = characterYawRef.current;
        if (isSoftwareGl) {
          camera.position.set(charStagePos.x, charStagePos.y, charStagePos.z);
          controls.target.set(charStageTarget.x, charStageTarget.y, charStageTarget.z);
          controls.update();
        }
      }
      try {
        renderer?.render(scene, camera);
      } catch {
        // Ignore transient render error
      }
    };

    syncWeaponYawRef.current = () => {
      applyStageVisibility(isWeaponStageRef.current, isProfileStageRef.current);
      if (isWeaponStageRef.current) {
        activeWeaponRig.weaponPivot.rotation.y = weaponYawRef.current;
        if (isSoftwareGl) {
          camera.position.set(weaponStagePos.x, weaponStagePos.y, weaponStagePos.z);
          controls.target.set(
            weaponStageTarget.x,
            weaponStageTarget.y,
            weaponStageTarget.z,
          );
          controls.update();
        }
      }
      try {
        renderer?.render(scene, camera);
      } catch {
        // Ignore transient render error
      }
    };

    syncProfileYawRef.current = () => {
      applyStageVisibility(isWeaponStageRef.current, isProfileStageRef.current);
      if (isProfileStageRef.current) {
        activeCharRig.bodyPivot.rotation.y = profileYawRef.current;
        profileDogMount.rotation.y = profileDogYawRef.current;
        if (isSoftwareGl) {
          camera.position.set(profileStagePos.x, profileStagePos.y, profileStagePos.z);
          controls.target.set(
            profileStageTarget.x,
            profileStageTarget.y,
            profileStageTarget.z,
          );
          controls.update();
        }
      }
      try {
        renderer?.render(scene, camera);
      } catch {
        // Ignore transient render error
      }
    };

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
      const inCharStage = isCharStageRef.current;
      const inWeaponStage = isWeaponStageRef.current;
      const inProfileStage = isProfileStageRef.current;
      controls.enabled = !inCharStage && !inWeaponStage && !inProfileStage;
      applyStageVisibility(inWeaponStage, inProfileStage);

      if (inWeaponStage) {
        camera.position.x = dampValue(camera.position.x, weaponStagePos.x, 9, dt);
        camera.position.y = dampValue(camera.position.y, weaponStagePos.y, 9, dt);
        camera.position.z = dampValue(camera.position.z, weaponStagePos.z, 9, dt);
        controls.target.x = dampValue(controls.target.x, weaponStageTarget.x, 9, dt);
        controls.target.y = dampValue(controls.target.y, weaponStageTarget.y, 9, dt);
        controls.target.z = dampValue(controls.target.z, weaponStageTarget.z, 9, dt);
      } else if (inProfileStage) {
        camera.position.x = dampValue(camera.position.x, profileStagePos.x, 8, dt);
        camera.position.y = dampValue(camera.position.y, profileStagePos.y, 8, dt);
        camera.position.z = dampValue(camera.position.z, profileStagePos.z, 8, dt);
        controls.target.x = dampValue(controls.target.x, profileStageTarget.x, 8, dt);
        controls.target.y = dampValue(controls.target.y, profileStageTarget.y, 8, dt);
        controls.target.z = dampValue(controls.target.z, profileStageTarget.z, 8, dt);
      } else if (inCharStage) {
        camera.position.x = dampValue(camera.position.x, charStagePos.x, 8, dt);
        camera.position.y = dampValue(camera.position.y, charStagePos.y, 8, dt);
        camera.position.z = dampValue(camera.position.z, charStagePos.z, 8, dt);
        controls.target.x = dampValue(controls.target.x, charStageTarget.x, 8, dt);
        controls.target.y = dampValue(controls.target.y, charStageTarget.y, 8, dt);
        controls.target.z = dampValue(controls.target.z, charStageTarget.z, 8, dt);
      } else if (resettingCamera || transitionReturnRef.current) {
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
          transitionReturnRef.current = false;
        }
      }

      controls.update();

      const clampedPos = clampCameraInsideLobby(camera.position);
      camera.position.set(clampedPos.x, clampedPos.y, clampedPos.z);

      activeCharRig.bodyPivot.position.y = Math.sin(elapsed * 2.1) * 0.014;
      if (inCharStage) {
        activeCharRig.bodyPivot.rotation.y = characterYawRef.current;
      } else if (inProfileStage) {
        activeCharRig.bodyPivot.rotation.y = profileYawRef.current;
      } else {
        activeCharRig.bodyPivot.rotation.y = dampValue(
          activeCharRig.bodyPivot.rotation.y,
          Math.sin(elapsed * 0.85) * 0.04,
          10,
          dt,
        );
      }

      if (inWeaponStage) {
        activeWeaponRig.weaponPivot.position.y = 1.06 + Math.sin(elapsed * 2.0) * 0.022;
        activeWeaponRig.weaponPivot.rotation.y = weaponYawRef.current;
        armoryArena.update(elapsed);
      } else if (inProfileStage) {
        profileDogMount.position.y = Math.sin(elapsed * 2.3 + 0.5) * 0.012;
        profileDogMount.rotation.y = profileDogYawRef.current;
        profileArena.update(elapsed);
      } else {
        const arr = dustAttr.array as Float32Array;
        for (let i = 0; i < dustAttr.count; i++) {
          const yIdx = i * 3 + 1;
          arr[yIdx] = dustBaseY[yIdx] + Math.sin(elapsed * 0.7 + i * 0.9) * 0.14;
        }
        dustAttr.needsUpdate = true;
      }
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
      syncCharacterRef.current = null;
      syncCharacterYawRef.current = null;
      syncWeaponRef.current = null;
      syncWeaponYawRef.current = null;
      syncProfileYawRef.current = null;
      resolveProfileDragTargetRef.current = null;

      envTexture?.dispose();
      garage.backdropTexture.dispose();
      disposeThreeObject(scene);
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
    case 'M4A1':
      return (
        <svg viewBox="0 0 64 28" className={className} fill="currentColor" aria-hidden="true">
          <path d="M4 11h12l4-3h18l2 2h18v3H42l-2 2h-7l3 10h-6l-4-10h-5l-4 7h-5l3-7H4z" />
          <rect x="24" y="4" width="12" height="3" rx="1" />
        </svg>
      );
    case 'AK-47':
      return (
        <svg viewBox="0 0 64 28" className={className} fill="currentColor" aria-hidden="true">
          <path d="M3 16l13-5h17l4-2h11v2h13v2.5H48l-4 1.5h-9l4 10-5 1.5-5-11.5h-5l-3 7.5h-4.5l2.5-7.5-16 4z" />
          <path d="M39 9l4 2v2h-5z" opacity="0.8" />
        </svg>
      );
    case 'MP5':
      return (
        <svg viewBox="0 0 64 28" className={className} fill="currentColor" aria-hidden="true">
          <path d="M10 9h14l3-2h16v3h11v3H43v3h-6l-1 9h-5l1-9h-7l-4 8h-5l3-8H10z" />
          <rect x="28" y="4" width="10" height="2.5" rx="1" />
        </svg>
      );
    case 'M10':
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
    case 'DESERT EAGLE':
      return (
        <svg viewBox="0 0 64 28" className={className} fill="currentColor" aria-hidden="true">
          <path d="M14 7h34v6H29l-3 11h-8l3-11h-7z" />
          <path d="M29 13h7v4h-7z" opacity="0.65" />
        </svg>
      );
    case 'KATANA':
      return (
        <svg viewBox="0 0 64 28" className={className} fill="currentColor" aria-hidden="true">
          {/* Curved sweeping Katana silhouette + octagonal Tsuba guard + Tsuka handle */}
          <path d="M21 15Q41 12 60 3L55 8Q40 16 22 18z" />
          <rect x="19" y="10" width="3" height="11" rx="1" transform="rotate(-14 20 15)" />
          <path d="M4 21l15-5 1.5 3.5-15 5z" />
        </svg>
      );
    case 'GRENADE':
    default:
      return (
        <svg viewBox="0 0 64 28" className={className} fill="currentColor" aria-hidden="true">
          <rect x="27" y="3" width="10" height="4" rx="1" />
          <path d="M37 4l6 3-2 4-4-2z" />
          <ellipse cx="32" cy="17" rx="9" ry="9.5" />
          <path d="M24 14h16M24 20h16M32 8v18" stroke="#0b0f19" strokeWidth="1.5" />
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
  const uid = `${weaponId}-${skin.id}-${compact ? 'sm' : 'lg'}`;

  return (
    <div
      className={`relative flex items-center justify-center ${
        compact ? 'h-full w-full p-1.5' : 'h-full w-full max-w-[660px] max-h-[360px] p-4 sm:p-6'
      }`}
    >
      <svg
        viewBox="0 0 460 190"
        className="relative z-10 h-full w-full"
        style={{
          filter: `drop-shadow(0 ${compact ? '3px 6px' : '10px 22px'} ${glow})`,
        }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`wp-body-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#475569" />
            <stop offset="40%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#090d16" />
          </linearGradient>
          <linearGradient id={`wp-steel-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e2e8f0" stopOpacity="0.85" />
            <stop offset="35%" stopColor="#64748b" />
            <stop offset="70%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <linearGradient id={`wp-skin-${uid}`} x1="0" y1="0" x2="1" y2="0.4">
            <stop offset="0%" stopColor={accent} />
            <stop offset="52%" stopColor="#fef08a" />
            <stop offset="100%" stopColor={accent} />
          </linearGradient>
          <linearGradient id={`wp-wood-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#b45309" />
            <stop offset="55%" stopColor="#7c2d12" />
            <stop offset="100%" stopColor="#451a03" />
          </linearGradient>
        </defs>

        {weaponId === 'ak47' && (
          <g>
            {/* Classic Sloped Walnut AK-47 Buttstock */}
            <path d="M22 126l74-26v-16l-70 12z" fill={`url(#wp-wood-${uid})`} stroke="#d97706" strokeWidth="1.8" />
            <rect x="20" y="96" width="7" height="32" rx="1.5" fill="#0f172a" />
            {/* Stamped Steel Receiver + Ribbed Dust Cover */}
            <path d="M96 76h142v32H96z" fill={`url(#wp-body-${uid})`} stroke={accent} strokeWidth="2" />
            <path d="M102 68h118l8 8H96z" fill={`url(#wp-steel-${uid})`} />
            <circle cx="192" cy="88" r="4" fill="#e2e8f0" />
            {/* Checkered Grip + Curved 30-rd Banana Magazine */}
            <path d="M108 108h24l-14 38h-22z" fill="#7c2d12" stroke="#1f2937" strokeWidth="1.6" />
            <path d="M174 108h26c4 22 14 44 26 56l-24 10c-14-16-24-40-28-66z" fill={`url(#wp-steel-${uid})`} stroke={accent} strokeWidth="1.8" />
            {/* Laminated Walnut Handguards */}
            <rect x="238" y="76" width="84" height="24" rx="4" fill={`url(#wp-wood-${uid})`} stroke="#b45309" strokeWidth="1.6" />
            {/* Gas Block + Barrel + Cleaning Rod + Slant Brake */}
            <rect x="322" y="74" width="44" height="10" rx="2" fill="#1e293b" />
            <rect x="322" y="86" width="106" height="9" rx="2" fill={`url(#wp-steel-${uid})`} />
            <rect x="322" y="97" width="82" height="4" rx="1" fill="#94a3b8" />
            <path d="M402 68h10v20h-10zM428 84l14 4-4 9-10-3z" fill="#0f172a" stroke={accent} strokeWidth="1.4" />
          </g>
        )}

        {weaponId === 'mp5' && (
          <g>
            {/* Collapsible Stock */}
            <path d="M36 88h56v12H36z" fill={`url(#wp-steel-${uid})`} stroke={accent} strokeWidth="1.6" />
            <rect x="30" y="78" width="12" height="36" rx="3" fill="#0f172a" stroke={accent} strokeWidth="2" />
            {/* Upper & Lower Receiver */}
            <path d="M90 72h168l10 10v28H90z" fill={`url(#wp-body-${uid})`} stroke={accent} strokeWidth="2.2" />
            <rect x="96" y="76" width="154" height="10" rx="2" fill={`url(#wp-skin-${uid})`} opacity="0.92" />
            {/* Holo Reflex Sight */}
            <rect x="136" y="50" width="64" height="20" rx="3" fill="#0f172a" stroke={accent} strokeWidth="2.2" />
            <rect x="148" y="54" width="38" height="10" rx="2" fill={accent} opacity="0.35" />
            <circle cx="167" cy="59" r="3" fill="#fef08a" />
            {/* Handguard + Tactical Grip */}
            <path d="M262 76h66l8 12-8 14h-66z" fill={`url(#wp-steel-${uid})`} stroke={accent} strokeWidth="1.8" />
            <rect x="272" y="82" width="46" height="5" rx="1.5" fill={accent} opacity="0.85" />
            {/* Suppressor Barrel */}
            <rect x="336" y="75" width="96" height="24" rx="5" fill="#0b1120" stroke={accent} strokeWidth="2.5" />
            <path d="M352 75v24M372 75v24M392 75v24M412 75v24" stroke={accent} strokeWidth="1.5" opacity="0.55" />
            {/* Curved MP5 Stick Mag + Grip */}
            <path d="M120 110h24l-14 44h-22z" fill="#111827" stroke={accent} strokeWidth="1.8" />
            <path d="M188 110h22l12 52-22 4z" fill={`url(#wp-steel-${uid})`} stroke={accent} strokeWidth="2" />
            <path d="M196 126h14M199 142h14" stroke={accent} strokeWidth="2" />
          </g>
        )}

        {weaponId === 'm10' && (
          <g>
            {/* Tactical Shotgun Stock */}
            <path d="M28 124l66-28 24-10 10 22-82 36z" fill={`url(#wp-body-${uid})`} stroke={accent} strokeWidth="2.2" />
            {/* Heavy M10 Receiver */}
            <path d="M116 80h98l12 10v26h-98l-12-8z" fill={`url(#wp-body-${uid})`} stroke={accent} strokeWidth="2.4" />
            <path d="M126 86h78v13h-78z" fill={`url(#wp-skin-${uid})`} opacity="0.92" />
            {/* Grip + Trigger */}
            <path d="M118 116h24l-12 36h-22z" fill="#111827" stroke={accent} strokeWidth="1.8" />
            {/* Long Barrel + Underbarrel Tube + Ribbed Pump */}
            <rect x="218" y="80" width="212" height="11" rx="2" fill={`url(#wp-steel-${uid})`} stroke={accent} strokeWidth="1.6" />
            <rect x="218" y="94" width="190" height="9" rx="2" fill={`url(#wp-body-${uid})`} stroke={accent} strokeWidth="1.4" />
            <path d="M230 98h94v18h-94z" fill={`url(#wp-skin-${uid})`} stroke={accent} strokeWidth="1.8" />
            <path d="M240 105h74" stroke="#fef08a" strokeWidth="2.4" />
            <rect x="414" y="75" width="14" height="6" rx="1" fill="#fef08a" />
          </g>
        )}

        {weaponId === 'sniper' && (
          <g>
            {/* Precision Sniper Stock & Adjustable Cheek Piece */}
            <path d="M18 96l80-18h26v34l-32 4-16 26H52l12-26-46 6z" fill={`url(#wp-body-${uid})`} stroke={accent} strokeWidth="2.2" />
            <path d="M48 76h46v12H48z" fill={`url(#wp-skin-${uid})`} />
            <rect x="18" y="96" width="12" height="28" rx="2" fill="#090d16" stroke={accent} strokeWidth="1.5" />
            {/* Fluted Receiver + Bolt */}
            <path d="M124 76h128v34H124z" fill={`url(#wp-body-${uid})`} stroke={accent} strokeWidth="2.2" />
            <rect x="134" y="82" width="108" height="8" rx="1.5" fill={`url(#wp-skin-${uid})`} />
            <circle cx="196" cy="96" r="5" fill="#fef08a" />
            <path d="M196 96l14 14" stroke="#e2e8f0" strokeWidth="3.5" strokeLinecap="round" />
            {/* High-Power Sniper Scope */}
            <rect x="136" y="42" width="102" height="22" rx="4" fill={`url(#wp-steel-${uid})`} stroke={accent} strokeWidth="2.2" />
            <rect x="118" y="38" width="24" height="30" rx="3" fill="#0f172a" stroke={accent} strokeWidth="2.2" />
            <rect x="234" y="36" width="28" height="34" rx="4" fill="#0f172a" stroke={accent} strokeWidth="2.4" />
            <ellipse cx="258" cy="53" rx="4" ry="13" fill={accent} opacity="0.85" />
            <rect x="156" y="64" width="10" height="12" fill={accent} />
            <rect x="208" y="64" width="10" height="12" fill={accent} />
            {/* Magazine & Grip */}
            <path d="M136 110h22l-12 40h-20z" fill="#111827" stroke={accent} strokeWidth="1.8" />
            <rect x="176" y="110" width="44" height="32" rx="3" fill={`url(#wp-steel-${uid})`} stroke={accent} strokeWidth="1.8" />
            {/* Free-float Barrel + Bipod + Muzzle Brake */}
            <rect x="252" y="84" width="164" height="9" rx="2" fill={`url(#wp-steel-${uid})`} stroke={accent} strokeWidth="1.4" />
            <rect x="252" y="95" width="76" height="11" rx="2" fill={`url(#wp-skin-${uid})`} opacity="0.85" />
            <path d="M306 106l28 46M306 106l-18 46" stroke={`url(#wp-steel-${uid})`} strokeWidth="5" strokeLinecap="round" />
            <circle cx="334" cy="152" r="5" fill={accent} />
            <circle cx="288" cy="152" r="5" fill={accent} />
            <rect x="416" y="79" width="26" height="19" rx="2" fill={`url(#wp-skin-${uid})`} stroke="#0f172a" strokeWidth="1.5" />
          </g>
        )}

        {weaponId === 'deagle' && (
          <g>
            {/* Heavy Slide */}
            <path d="M104 42h238l18 14v22H104z" fill={`url(#wp-steel-${uid})`} stroke={accent} strokeWidth="2.6" />
            <path d="M114 48h218v12H114z" fill={`url(#wp-skin-${uid})`} opacity="0.92" />
            <rect x="212" y="54" width="46" height="8" rx="1.5" fill="#090d16" />
            {/* Frame + Trigger Guard */}
            <path d="M118 78h218l-14 14H208l-28 74h-56l24-74H118z" fill={`url(#wp-body-${uid})`} stroke={accent} strokeWidth="2.4" />
            <rect x="196" y="92" width="48" height="24" rx="4" fill="none" stroke={accent} strokeWidth="2.5" />
            <path d="M216 94c4 8 2 14-2 18" stroke="#fef08a" strokeWidth="3" strokeLinecap="round" fill="none" />
            {/* Textured Grip */}
            <path d="M140 104h34l-16 46h-34z" fill="#0f172a" stroke={accent} strokeWidth="2" />
            <path d="M142 114h24M137 126h24M132 138h24" stroke={accent} strokeWidth="2" opacity="0.7" />
            {/* Underbarrel rail */}
            <rect x="254" y="82" width="66" height="7" rx="1.5" fill={accent} />
          </g>
        )}

        {weaponId === 'katana' && (
          <g>
            {/* Sweeping Curved Energy Katana Blade */}
            <path d="M110 118Q250 86 420 28L396 50Q254 106 122 134z" fill={`url(#wp-steel-${uid})`} stroke={accent} strokeWidth="2.5" />
            <path d="M118 124Q254 90 412 32" stroke={`url(#wp-skin-${uid})`} strokeWidth="5.5" strokeLinecap="round" fill="none" />
            {/* Tsuba Handguard */}
            <ellipse cx="114" cy="126" rx="9" ry="26" transform="rotate(-18 114 126)" fill={accent} stroke="#fef08a" strokeWidth="2" />
            {/* Wrapped Handle (Tsuka) */}
            <path d="M36 146l72-24 8 16-72 24z" fill={`url(#wp-body-${uid})`} stroke={accent} strokeWidth="2.2" />
            <path d="M48 142l10 15M66 136l10 15M84 130l10 15" stroke={accent} strokeWidth="2.5" />
          </g>
        )}

        {weaponId === 'frag' && (
          <g>
            {/* Pin & Spoon Lever */}
            <rect x="200" y="18" width="60" height="22" rx="5" fill={`url(#wp-steel-${uid})`} stroke={accent} strokeWidth="2" />
            <path d="M260 22l44 20-12 24-32-16z" fill={`url(#wp-skin-${uid})`} stroke="#0f172a" strokeWidth="1.8" />
            <circle cx="192" cy="30" r="14" fill="none" stroke="#fef08a" strokeWidth="3.5" />
            {/* Fragmentation Core Body */}
            <ellipse cx="230" cy="108" rx="64" ry="62" fill={`url(#wp-body-${uid})`} stroke={accent} strokeWidth="3.5" />
            <path d="M174 84h112M168 110h124M178 136h104M230 46v124M202 52v112M258 52v112" stroke={accent} strokeWidth="2.6" opacity="0.85" />
            <circle cx="230" cy="108" r="22" fill={`url(#wp-skin-${uid})`} opacity="0.92" />
            <circle cx="230" cy="108" r="10" fill="#090d16" />
          </g>
        )}
      </svg>
    </div>
  );
}

export function Lobby() {
  const [activeTab, setActiveTab] = useState<BottomDockTab>('LOBBY');
  const [activeModal, setActiveModal] = useState<LobbyModalKind>('none');
  const [mails, setMails] = useState<MailEntry[]>(INITIAL_MAILS);
  const [mailFolder, setMailFolder] = useState<MailFolderId>('SYSTEM');
  const [selectedMailId, setSelectedMailId] = useState<string>('booyah-rewards');
  const [mailPage, setMailPage] = useState<number>(1);
  const [mailToast, setMailToast] = useState<string>('');

  const [friends, setFriends] = useState<FriendEntry[]>(INITIAL_FRIENDS);
  const [squadCreated, setSquadCreated] = useState(false);
  const [squadMemberIds, setSquadMemberIds] = useState<string[]>([]);

  const [drawerCollapsed, setDrawerCollapsed] = useState(false);
  const [drawerOffsetX, setDrawerOffsetX] = useState(0);
  const [isDraggingDrawer, setIsDraggingDrawer] = useState(false);
  const dragStartRef = useRef<{ startX: number; initialOffset: number; moved: boolean } | null>(
    null,
  );

  const [selectedRankId, setSelectedRankId] = useState<string>('heroic');
  const [selectedMapId, setSelectedMapId] = useState<string>('bermuda');
  const [rankedSidebarTab, setRankedSidebarTab] = useState<RankedSidebarTab>('RANKED');
  const [rankMapQuery, setRankMapQuery] = useState<string>('');
  const rankSearchInputRef = useRef<HTMLInputElement | null>(null);
  const [rankToast, setRankToast] = useState<string>('');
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

  const [armoryCategory, setArmoryCategory] = useState<ArmoryCategoryId>('M4A1');
  const [selectedSkinId, setSelectedSkinId] = useState<string>('inferno');
  const [equippedWeaponId, setEquippedWeaponId] = useState<string>('m4a1');
  const [equippedSkinId, setEquippedSkinId] = useState<string>('inferno');
  const [showWeaponInHand, setShowWeaponInHand] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem('rocket_lobby_hold_weapon') === 'true';
    } catch {
      return false;
    }
  });
  const [armoryToast, setArmoryToast] = useState('');
  const [weaponSpinDeg, setWeaponSpinDeg] = useState(0);
  const weaponYawRef = useRef<number>(0);
  const syncWeaponYawRef = useRef<(() => void) | null>(null);
  const weaponDragRef = useRef<{ pointerId: number; lastX: number } | null>(null);

  const [equippedCharacterId, setEquippedCharacterId] = useState<string>('kabir');
  const [selectedCharacterId, setSelectedCharacterId] = useState<string>('kabir');
  const [characterGenderFilter, setCharacterGenderFilter] =
    useState<CharacterGenderFilter>('ALL');
  const [characterToast, setCharacterToast] = useState('');
  const [characterSpinDeg, setCharacterSpinDeg] = useState(0);
  const characterYawRef = useRef<number>(0);
  const syncCharacterYawRef = useRef<(() => void) | null>(null);
  const charDragRef = useRef<{ pointerId: number; lastX: number } | null>(null);
  const charGridScrollRef = useRef<HTMLDivElement | null>(null);

  const [profileBio, setProfileBio] = useState<string>(() => {
    try {
      return (
        window.localStorage.getItem('rocket_racing_kabir_bio') ||
        'Play Like a Legend !'
      );
    } catch {
      return 'Play Like a Legend !';
    }
  });
  const [isEditingBio, setIsEditingBio] = useState(false);
  const [bioDraft, setBioDraft] = useState('');
  const [uidCopied, setUidCopied] = useState(false);
  const [profileLikes, setProfileLikes] = useState<number>(12567);
  const [profileLiked, setProfileLiked] = useState<boolean>(false);
  const [profileLeftTab, setProfileLeftTab] = useState<
    'PROFILE' | 'ACHIEVEMENTS' | 'HISTORY' | 'REPLAY' | 'GUILD'
  >('PROFILE');
  const [profileRankTab, setProfileRankTab] = useState<'BR-RANKED' | 'CS-RANKED'>(
    'BR-RANKED',
  );
  const [profileCharSpinDeg, setProfileCharSpinDeg] = useState(10);
  const [profileDogSpinDeg, setProfileDogSpinDeg] = useState(30);
  const profileYawRef = useRef<number>(0.18);
  const profileDogYawRef = useRef<number>(0.52);
  const syncProfileYawRef = useRef<(() => void) | null>(null);
  const resolveProfileDragTargetRef = useRef<
    ((clientX: number, clientY: number) => 'character' | 'dog') | null
  >(null);
  const profileDragRef = useRef<{
    pointerId: number;
    lastX: number;
    target: 'character' | 'dog';
  } | null>(null);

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
  const currentArmoryWeapon = categoryWeapons[0] ?? ARMORY_WEAPONS[0];
  const currentSkin =
    ARMORY_SKIN_VARIANTS.find((s) => s.id === selectedSkinId) ??
    ARMORY_SKIN_VARIANTS[0];
  const equippedWeaponSkinObj =
    ARMORY_SKIN_VARIANTS.find((s) => s.id === equippedSkinId) ??
    ARMORY_SKIN_VARIANTS[0];
  const currentWeaponAttrs = computeWeaponAttributes(
    currentArmoryWeapon,
    currentSkin,
    currentArmoryWeapon.baseLevel,
  );
  const isCurrentWeaponEquipped =
    equippedWeaponId === currentArmoryWeapon.id &&
    equippedSkinId === currentSkin.id;

  const handleSelectCurrentWeapon = () => {
    setEquippedWeaponId(currentArmoryWeapon.id);
    setEquippedSkinId(currentSkin.id);
    setArmoryToast(
      `Selected ${currentArmoryWeapon.name} (${currentSkin.label})`,
    );
  };

  const handleToggleShowWeaponInHand = () => {
    const next = !showWeaponInHand;
    setShowWeaponInHand(next);
    try {
      window.localStorage.setItem(
        'rocket_lobby_hold_weapon',
        next ? 'true' : 'false',
      );
    } catch {
      // Ignore storage error
    }
    if (next) {
      setEquippedWeaponId(currentArmoryWeapon.id);
      setEquippedSkinId(currentSkin.id);
      setArmoryToast(
        `Holding ${currentArmoryWeapon.name} in Lobby & Profile`,
      );
    } else {
      setArmoryToast('Removed weapon from player hand');
    }
  };

  const filteredCharacters = filterCharactersByGender(characterGenderFilter);
  const selectedCharacter =
    CHARACTER_ROSTER.find((c) => c.id === selectedCharacterId) ??
    CHARACTER_ROSTER[0];
  const equippedCharacter =
    CHARACTER_ROSTER.find((c) => c.id === equippedCharacterId) ??
    CHARACTER_ROSTER[0];
  const isSelectedCharEquipped = equippedCharacterId === selectedCharacter.id;

  const handleEquipCharacter = () => {
    setEquippedCharacterId(selectedCharacter.id);
    setCharacterToast(`Equipped ${selectedCharacter.name} for Lobby!`);
  };

  const onlineFriends = friends.filter((f) => f.online);
  const offlineFriends = friends.filter((f) => !f.online);
  const squadMembers = friends.filter((f) => squadMemberIds.includes(f.id));
  const drawerSlidOut = drawerOffsetX > FRIEND_DRAWER_MAX_OFFSET_PX * 0.5;
  const unreadMail = mails.filter((m) => !m.read).length;
  const folderMails = mails.filter((m) => m.folder === mailFolder);
  const activeMail =
    folderMails.find((m) => m.id === selectedMailId) ?? folderMails[0] ?? null;

  const isFullScreenModal =
    activeModal === 'search' ||
    activeModal === 'profile' ||
    activeModal === 'mail' ||
    activeModal === 'weapon' ||
    activeModal === 'vault' ||
    activeModal === 'character' ||
    activeModal === 'settings' ||
    activeModal === 'rank';

  return (
    <div
      data-equipped-character={equippedCharacter.id}
      data-equipped-weapon={`${equippedWeaponId}:${equippedSkinId}`}
      data-holding-weapon={showWeaponInHand ? equippedWeaponId : 'none'}
      className="relative w-full h-full overflow-hidden select-none"
    >
      {/* Isolated 3D Showroom Canvas */}
      <LobbyCanvasViewport
        resetSignal={resetCameraSignal}
        displayCharacterId={
          activeModal === 'character' ? selectedCharacter.id : equippedCharacter.id
        }
        heldWeapon={
          showWeaponInHand
            ? { id: equippedWeaponId, skin: equippedWeaponSkinObj }
            : null
        }
        isCharacterSelectOpen={activeModal === 'character'}
        characterYawRef={characterYawRef}
        syncCharacterYawRef={syncCharacterYawRef}
        isWeaponStageOpen={activeModal === 'weapon'}
        displayWeaponId={currentArmoryWeapon.id}
        displayWeaponSkin={currentSkin}
        weaponYawRef={weaponYawRef}
        syncWeaponYawRef={syncWeaponYawRef}
        isProfileStageOpen={activeModal === 'profile'}
        profileYawRef={profileYawRef}
        profileDogYawRef={profileDogYawRef}
        syncProfileYawRef={syncProfileYawRef}
        resolveProfileDragTargetRef={resolveProfileDragTargetRef}
      />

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
              setProfileLeftTab('PROFILE');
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
                setMailToast('');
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
                setRankMapQuery('');
                setRankToast('');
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
                  { id: 'OUTFIT', label: 'OUTFIT', icon: Shirt },
                  { id: 'WEAPON', label: 'WEAPON', icon: Crosshair },
                  { id: 'CHARACTER', label: 'CHARACTER', icon: User },
                  { id: 'SQUAD', label: 'SQUAD', icon: Users },
                ] as const
              ).map(({ id, label, icon: Icon }) => {
                const isActive =
                  (id === 'OUTFIT' && (activeTab === 'OUTFIT' || activeTab === 'VAULT')) ||
                  activeTab === id;
                const onClick = () => {
                  setRankMenuOpen(false);
                  if (id === 'SQUAD') {
                    handleToggleSquadGroup();
                  } else if (id === 'WEAPON') {
                    weaponYawRef.current = 0;
                    setWeaponSpinDeg(0);
                    setActiveTab('WEAPON');
                    setArmoryToast('');
                    setActiveModal('weapon');
                  } else if (id === 'OUTFIT') {
                    setActiveTab('OUTFIT');
                    setActiveModal('vault');
                  } else if (id === 'CHARACTER') {
                    characterYawRef.current = 0;
                    setCharacterSpinDeg(0);
                    setSelectedCharacterId(equippedCharacterId);
                    setActiveTab('CHARACTER');
                    setCharacterToast('');
                    setActiveModal('character');
                  }
                };
                return (
                  <button
                    key={id}
                    type="button"
                    data-testid={`nav-${id.toLowerCase()}`}
                    onClick={onClick}
                    className={`flex items-center gap-1.5 sm:gap-2 rounded-[3px] px-2.5 sm:px-3.5 py-1.5 sm:py-2 font-['Chakra_Petch',sans-serif] text-[11px] sm:text-sm font-bold tracking-wider whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-amber-400 ${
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

      {/* Full-Screen Recreated ROCKET FIRE Profile Screen with Live 3D Character & Cyber Dog */}
      {activeModal === 'profile' && (
        <div
          data-testid="profile-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Player Profile"
          className="pointer-events-auto fixed inset-0 z-30 flex flex-col overflow-hidden bg-transparent text-slate-100"
        >
          {/* Fiery crimson edge atmosphere framing the live 3D Character + Cyber-Dog stage */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(220,38,38,0.28)_0%,rgba(190,18,60,0.1)_30%,transparent_58%),radial-gradient(ellipse_at_top_right,rgba(220,38,38,0.24)_0%,transparent_50%),linear-gradient(90deg,rgba(12,3,8,0.22)_0%,transparent_30%,transparent_55%,rgba(18,3,10,0.45)_100%)]"
          />

          {/* Top Bar matching Reference */}
          <header className="relative z-20 flex h-12 sm:h-14 [@media(max-height:500px)]:h-10 shrink-0 items-center justify-between gap-2 border-b border-red-500/60 bg-gradient-to-r from-[#3d0611]/95 via-[#170610]/95 to-[#12040a]/95 px-2.5 sm:px-5 shadow-[0_2px_20px_rgba(220,38,38,0.3)]">
            <div className="flex items-center gap-2 rounded-[3px] border border-red-500/50 bg-black/55 px-2 py-1 [@media(max-height:500px)]:py-0.5">
              {equippedCharacter.id === 'kabir' ? (
                <KabirPhotoAvatar size={32} />
              ) : (
                <div
                  aria-hidden="true"
                  style={{
                    width: 32,
                    height: 32,
                    ...computeCropBackgroundStyle(
                      CHARACTER_SELECT_IMAGE_URL,
                      getCharacterPortraitCrop(
                        equippedCharacter.gridCol,
                        equippedCharacter.gridRow,
                      ),
                    ),
                  }}
                  className="shrink-0 rounded-[2px] border border-white/50 bg-[#121622]"
                />
              )}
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

            <div className="flex items-center gap-3">
              <span className="font-['Chakra_Petch',sans-serif] text-sm sm:text-lg font-black italic tracking-widest uppercase text-slate-100">
                PROFILE
              </span>
              <button
                type="button"
                data-testid="close-profile"
                onClick={() => {
                  setIsEditingBio(false);
                  setActiveModal('none');
                }}
                aria-label="Close profile"
                className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-[3px] border border-amber-400/50 bg-black/60 text-amber-400 transition-colors hover:border-amber-300 hover:bg-amber-400 hover:text-slate-950"
              >
                <X className="h-5 w-5 stroke-[2.5]" />
              </button>
            </div>
          </header>

          {/* Main Profile Body */}
          <div className="relative z-10 flex flex-1 min-h-0 items-stretch justify-between gap-2 sm:gap-4 p-2 sm:p-4 [@media(max-height:500px)]:p-1.5 overflow-hidden">
            {/* Left 5-Tab Glowing Navigation Rail */}
            <aside
              aria-label="Profile sections"
              className="flex w-[142px] sm:w-[186px] [@media(max-height:500px)]:w-[144px] shrink-0 flex-col gap-1.5 sm:gap-2 [@media(max-height:500px)]:gap-1 overflow-y-auto overscroll-contain pr-0.5 self-start"
            >
              {(
                [
                  { id: 'PROFILE', label: 'PROFILE', icon: User, available: true },
                  { id: 'ACHIEVEMENTS', label: 'ACHIEVEMENTS', icon: Trophy, available: false },
                  { id: 'HISTORY', label: 'HISTORY', icon: History, available: false },
                  { id: 'REPLAY', label: 'REPLAY', icon: Play, available: false },
                  { id: 'GUILD', label: 'GUILD', icon: Shield, available: false },
                ] as const
              ).map(({ id, label, icon: Icon, available }) => {
                const active = profileLeftTab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    data-testid={`profile-tab-${id.toLowerCase()}`}
                    title={available ? label : 'Next update coming soon'}
                    onClick={() => {
                      setIsEditingBio(false);
                      setProfileLeftTab(id);
                    }}
                    className={`flex shrink-0 items-center gap-2 sm:gap-2.5 rounded-[3px] border px-2.5 sm:px-3.5 py-2 sm:py-3 [@media(max-height:500px)]:py-1.5 [@media(max-height:500px)]:px-2 text-left font-['Chakra_Petch',sans-serif] text-[11px] sm:text-sm [@media(max-height:500px)]:text-[10.5px] font-black italic tracking-wider uppercase whitespace-nowrap transition-all ${
                      active
                        ? 'border-amber-300 bg-gradient-to-r from-[#facc15] to-[#f59e0b] text-slate-950 shadow-[0_0_22px_rgba(250,204,21,0.5)]'
                        : 'border-red-500/60 bg-gradient-to-r from-[#230710]/92 to-[#10060c]/92 text-slate-100 shadow-[0_0_14px_rgba(220,38,38,0.28)] hover:border-amber-400/70 hover:text-white'
                    }`}
                  >
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5 [@media(max-height:500px)]:h-3.5 [@media(max-height:500px)]:w-3.5 shrink-0" aria-hidden="true" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </aside>

            {/* Center Interactive 3D Character + Cyber-Dog Stage (Independent Rotation!) */}
            <div
              data-testid="profile-3d-stage"
              data-equipped-character={equippedCharacter.id}
              data-holding-weapon={showWeaponInHand ? equippedWeaponId : 'none'}
              data-char-yaw={profileCharSpinDeg}
              data-dog-yaw={profileDogSpinDeg}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                const target =
                  resolveProfileDragTargetRef.current?.(e.clientX, e.clientY) ??
                  'character';
                profileDragRef.current = {
                  pointerId: e.pointerId,
                  lastX: e.clientX,
                  target,
                };
              }}
              onPointerMove={(e) => {
                if (
                  !profileDragRef.current ||
                  profileDragRef.current.pointerId !== e.pointerId
                ) {
                  return;
                }
                const dx = e.clientX - profileDragRef.current.lastX;
                profileDragRef.current.lastX = e.clientX;
                if (profileDragRef.current.target === 'dog') {
                  profileDogYawRef.current += dx * 0.015;
                } else {
                  profileYawRef.current += dx * 0.012;
                }
                syncProfileYawRef.current?.();
              }}
              onPointerUp={(e) => {
                if (profileDragRef.current?.pointerId === e.pointerId) {
                  if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                    e.currentTarget.releasePointerCapture(e.pointerId);
                  }
                  profileDragRef.current = null;
                  setProfileCharSpinDeg(
                    Math.round((profileYawRef.current * 180) / Math.PI),
                  );
                  setProfileDogSpinDeg(
                    Math.round((profileDogYawRef.current * 180) / Math.PI),
                  );
                  syncProfileYawRef.current?.();
                }
              }}
              onPointerCancel={() => {
                profileDragRef.current = null;
              }}
              style={{ touchAction: 'none' }}
              className="relative flex-1 min-w-0 cursor-grab active:cursor-grabbing"
            />

            {/* Right Interactive Rocket Fire Profile Card OR "Next update coming soon" Screen */}
            {profileLeftTab === 'PROFILE' ? (
              <div
                data-testid="profile-card"
                className="relative z-10 flex w-[264px] sm:w-[296px] lg:w-[316px] [@media(max-height:500px)]:w-[276px] shrink-0 flex-col justify-between rounded-[4px] border border-red-500/75 bg-gradient-to-b from-[#1a050d]/92 via-[#11040b]/94 to-[#0b0308]/96 p-2 sm:p-3 [@media(max-height:500px)]:p-1.5 shadow-[0_0_32px_rgba(220,38,38,0.28)] overflow-y-auto"
              >
                {/* Brand Name: Rocket fire (replaces FREE FIRE) */}
                <div className="mb-1.5 [@media(max-height:500px)]:mb-1 flex items-center justify-between">
                  <div className="inline-flex items-center gap-1.5">
                    <Flame className="h-4 w-4 text-amber-400" aria-hidden="true" />
                    <span
                      data-testid="profile-brand-title"
                      className="font-['Chakra_Petch',sans-serif] text-sm sm:text-base [@media(max-height:500px)]:text-xs font-black italic tracking-wider uppercase text-white drop-shadow-[0_2px_8px_rgba(239,68,68,0.65)]"
                    >
                      Rocket fire
                    </span>
                  </div>
                </div>

                {/* Upper Player Info Strip: Framed Avatar + Lv. 68 + Silver Banner + Likes + UID */}
                <div className="relative overflow-hidden rounded-[3px] border border-red-500/45 bg-[#12060c]/95">
                  <div className="flex items-stretch">
                    {/* Framed Portrait + Diagonal Lv. 68 Ribbon */}
                    <div className="relative shrink-0 bg-[#1a0912] p-1 [@media(max-height:500px)]:p-1">
                      {equippedCharacter.id === 'kabir' ? (
                        <KabirPhotoAvatar
                          size={58}
                          className="border-2 border-white/90 shadow-[0_0_14px_rgba(239,68,68,0.45)] [@media(max-height:500px)]:!h-10 [@media(max-height:500px)]:!w-10"
                        />
                      ) : (
                        <div
                          aria-hidden="true"
                          style={{
                            width: 58,
                            height: 58,
                            ...computeCropBackgroundStyle(
                              CHARACTER_SELECT_IMAGE_URL,
                              getCharacterPortraitCrop(
                                equippedCharacter.gridCol,
                                equippedCharacter.gridRow,
                              ),
                            ),
                          }}
                          className="shrink-0 rounded-[2px] border-2 border-white/90 bg-[#121622] [@media(max-height:500px)]:!h-10 [@media(max-height:500px)]:!w-10"
                        />
                      )}
                      <div
                        className="mt-1 bg-gradient-to-r from-[#facc15] to-[#eab308] px-1.5 py-0.5 pr-2.5 font-['Chakra_Petch',sans-serif] text-[10.5px] sm:text-xs [@media(max-height:500px)]:text-[9.5px] font-black text-slate-950"
                        style={{ clipPath: 'polygon(0 0, 100% 0, 88% 100%, 0 100%)' }}
                      >
                        Lv. 68
                      </div>
                    </div>

                    {/* Right Silver/Dark Split Info */}
                    <div className="flex flex-1 min-w-0 flex-col justify-between">
                      {/* Light-Silver Identity Row (matches reference banner) */}
                      <div className="flex flex-1 flex-col justify-between bg-gradient-to-r from-[#e2e8f0] via-[#cbd5e1] to-[#94a3b8] px-2 py-1 text-slate-950">
                        <div>
                          <div className="flex items-center gap-1">
                            <h2 className="font-['Chakra_Petch',sans-serif] text-sm sm:text-base [@media(max-height:500px)]:text-xs font-black italic tracking-wide uppercase leading-none text-slate-950">
                              KABIR
                            </h2>
                            <span className="text-sm font-bold text-sky-600 leading-none">
                              ♂
                            </span>
                          </div>
                          <div className="text-[10.5px] [@media(max-height:500px)]:text-[9.5px] font-bold text-slate-700">
                            {selectedLanguage}
                          </div>
                        </div>

                        <div className="mt-1 flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 text-slate-800" aria-hidden="true">
                            <Calendar className="h-3.5 w-3.5" />
                            <Moon className="h-3.5 w-3.5" />
                            <Globe className="h-3.5 w-3.5" />
                          </div>

                          {/* Interactive Profile Like Button */}
                          <button
                            type="button"
                            data-testid="profile-like-btn"
                            onClick={() => {
                              setProfileLiked((liked) => {
                                const next = !liked;
                                setProfileLikes((cnt) => (next ? cnt + 1 : cnt - 1));
                                return next;
                              });
                            }}
                            aria-label={profileLiked ? 'Unlike profile' : 'Like profile'}
                            className={`inline-flex items-center gap-1 rounded-[2px] px-2 py-0.5 font-['Chakra_Petch',sans-serif] text-xs sm:text-sm [@media(max-height:500px)]:text-[11px] font-black tabular-nums transition-colors ${
                              profileLiked
                                ? 'bg-red-600 text-white shadow'
                                : 'bg-slate-900/15 text-slate-950 hover:bg-slate-900/25'
                            }`}
                          >
                            <ThumbsUp className="h-3.5 w-3.5" aria-hidden="true" />
                            <span data-testid="profile-likes-count">{profileLikes}</span>
                          </button>
                        </div>
                      </div>

                      {/* Dark Bottom UID Copy Row */}
                      <div className="flex items-center justify-end gap-2 bg-[#16070f] px-3 py-1 [@media(max-height:500px)]:py-0.5">
                        <button
                          type="button"
                          data-testid="copy-uid-btn"
                          onClick={handleCopyUid}
                          title="Click to copy UID"
                          className="group inline-flex items-center gap-1.5 font-['Chakra_Petch',sans-serif] text-xs sm:text-sm [@media(max-height:500px)]:text-[11px] font-bold tracking-wider text-white tabular-nums hover:text-amber-300"
                        >
                          <span>UID: {KABIR_UID}</span>
                          {uidCopied ? (
                            <span
                              data-testid="uid-copied-badge"
                              className="inline-flex items-center gap-0.5 rounded-[2px] bg-emerald-500/25 px-1.5 py-0.5 text-[10px] font-bold text-emerald-300"
                            >
                              <Check className="h-3 w-3" aria-hidden="true" />
                              Copied
                            </span>
                          ) : (
                            <Copy
                              className="h-3.5 w-3.5 text-slate-300 group-hover:text-amber-300"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* BR-RANKED / CS-RANKED Tabs */}
                <div className="mt-2.5 [@media(max-height:500px)]:mt-1.5 grid grid-cols-2 gap-2">
                  {(['BR-RANKED', 'CS-RANKED'] as const).map((tab) => {
                    const active = profileRankTab === tab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        data-testid={`profile-rank-tab-${tab.toLowerCase()}`}
                        onClick={() => setProfileRankTab(tab)}
                        className={`py-1.5 [@media(max-height:500px)]:py-1 font-['Chakra_Petch',sans-serif] text-xs sm:text-sm [@media(max-height:500px)]:text-[11px] font-black italic tracking-wider uppercase transition-all ${
                          active
                            ? 'bg-gradient-to-r from-[#facc15] to-[#eab308] text-slate-950 shadow-[0_0_14px_rgba(250,204,21,0.4)]'
                            : 'border-b-2 border-white/25 bg-black/35 text-slate-200 hover:border-amber-400/60 hover:text-white'
                        }`}
                        style={
                          active
                            ? { clipPath: 'polygon(0 0, 100% 0, 95% 100%, 0 100%)' }
                            : undefined
                        }
                      >
                        {tab}
                      </button>
                    );
                  })}
                </div>

                {/* Rank Crest + Battle Style & Social Style */}
                <div className="my-2 [@media(max-height:500px)]:my-1 grid grid-cols-2 items-center gap-2 border-b border-white/10 pb-2 [@media(max-height:500px)]:pb-1">
                  {/* Left: Heroic Rank Crest & Stars */}
                  <div className="flex items-center gap-2.5 border-r border-white/15 pr-2">
                    <div className="flex h-12 w-12 sm:h-14 sm:w-14 [@media(max-height:500px)]:h-9 [@media(max-height:500px)]:w-9 shrink-0 items-center justify-center rounded-full border border-red-500/55 bg-gradient-to-b from-[#4c0713] to-[#1a050b] shadow-[0_0_18px_rgba(239,68,68,0.4)]">
                      <Trophy
                        className="h-7 w-7 sm:h-8 sm:w-8 [@media(max-height:500px)]:h-5 [@media(max-height:500px)]:w-5"
                        style={{ color: selectedRank.badgeColor }}
                        aria-hidden="true"
                      />
                    </div>
                    <div className="leading-tight">
                      <div
                        data-testid="profile-rank-name"
                        className="font-['Chakra_Petch',sans-serif] text-sm sm:text-base [@media(max-height:500px)]:text-xs font-bold text-white"
                      >
                        {profileRankTab === 'BR-RANKED' ? selectedRank.name : 'Heroic'}
                      </div>
                      <div className="mt-0.5 flex items-center gap-1 font-['Chakra_Petch',sans-serif] text-xs sm:text-sm [@media(max-height:500px)]:text-[11px] font-bold text-amber-400 tabular-nums">
                        <span>★</span>
                        <span>{profileRankTab === 'BR-RANKED' ? 45 : 32}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Battle Style & Social Style Ribbons */}
                  <div className="flex flex-col gap-1.5 [@media(max-height:500px)]:gap-1 pl-1">
                    <div>
                      <div className="text-[10px] sm:text-xs font-semibold text-slate-300">
                        Battle Style
                      </div>
                      <div
                        className="mt-0.5 bg-gradient-to-r from-[#facc15] via-[#fbbf24] to-[#d97706] px-3 py-0.5 text-center font-['Chakra_Petch',sans-serif] text-xs sm:text-sm [@media(max-height:500px)]:text-[10px] font-black italic text-slate-950"
                        style={{ clipPath: 'polygon(6% 0, 100% 0, 94% 100%, 0 100%)' }}
                      >
                        Rush-er
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] sm:text-xs font-semibold text-slate-300">
                        Social Style
                      </div>
                      <div
                        className="mt-0.5 bg-gradient-to-r from-[#c084fc] via-[#9333ea] to-[#7e22ce] px-3 py-0.5 text-center font-['Chakra_Petch',sans-serif] text-xs sm:text-sm [@media(max-height:500px)]:text-[10px] font-black italic text-white"
                        style={{ clipPath: 'polygon(6% 0, 100% 0, 94% 100%, 0 100%)' }}
                      >
                        Socialite
                      </div>
                    </div>
                  </div>
                </div>

                {/* 4 Golden Honor Badges Row */}
                <div
                  className="my-1 [@media(max-height:500px)]:my-0.5 flex items-center justify-around py-1 [@media(max-height:500px)]:py-0.5"
                  aria-label="Player honor emblems"
                >
                  {[Crown, Award, Flame, Shield].map((BadgeIcon, idx) => (
                    <div
                      key={idx}
                      className="flex h-10 w-10 sm:h-11 sm:w-11 [@media(max-height:500px)]:h-7 [@media(max-height:500px)]:w-7 items-center justify-center rounded-full border border-amber-400/45 bg-gradient-to-b from-amber-500/20 to-amber-900/20 text-amber-300 shadow-[0_0_14px_rgba(250,204,21,0.3)]"
                    >
                      <BadgeIcon className="h-5 w-5 sm:h-6 sm:w-6 [@media(max-height:500px)]:h-3.5 [@media(max-height:500px)]:w-3.5" aria-hidden="true" />
                    </div>
                  ))}
                </div>

                {/* Bottom Inline Bio Display & Editor ("Play Like a Legend !") */}
                <div className="mt-1.5 [@media(max-height:500px)]:mt-1 rounded-[3px] border border-red-500/45 bg-black/45 p-2 sm:p-2.5 [@media(max-height:500px)]:p-1.5">
                  {isEditingBio ? (
                    <div className="space-y-1.5">
                      <textarea
                        data-testid="bio-textarea"
                        value={bioDraft}
                        onChange={(e) => setBioDraft(e.target.value.slice(0, 140))}
                        rows={2}
                        maxLength={140}
                        placeholder="Write your bio here..."
                        className="w-full resize-none rounded-[3px] border border-amber-400/60 bg-[#0b070e] p-2 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
                      />
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] text-slate-400 tabular-nums">
                          {bioDraft.length}/140
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setIsEditingBio(false)}
                            className="rounded-[2px] border border-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-slate-300 hover:bg-white/10"
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            data-testid="save-bio-btn"
                            onClick={handleSaveBio}
                            className="rounded-[2px] bg-[#facc15] px-3 py-0.5 text-[11px] font-black uppercase tracking-wider text-slate-950 hover:bg-yellow-300"
                          >
                            Save
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        data-testid="bio-display-btn"
                        onClick={handleStartEditBio}
                        className="flex-1 min-w-0 text-left text-xs sm:text-sm [@media(max-height:500px)]:text-[11px] font-medium text-slate-100 hover:text-amber-300 transition-colors"
                      >
                        <span className="truncate block">
                          {profileBio || 'Play Like a Legend !'}
                        </span>
                      </button>
                      <button
                        type="button"
                        data-testid="edit-bio-btn"
                        onClick={handleStartEditBio}
                        aria-label="Edit player bio"
                        title="Edit Bio"
                        className="shrink-0 rounded-[2px] p-1 text-slate-400 hover:bg-white/10 hover:text-amber-300 transition-colors"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              /* Coming Soon panel for ACHIEVEMENTS / HISTORY / REPLAY / GUILD */
              <div
                data-testid="profile-unavailable-panel"
                className="relative z-10 flex w-[264px] sm:w-[296px] lg:w-[316px] [@media(max-height:500px)]:w-[276px] shrink-0 flex-col items-center justify-center gap-3 rounded-[4px] border border-red-500/70 bg-gradient-to-b from-[#1a050d]/92 to-[#0b0308]/96 p-4 text-center shadow-[0_0_32px_rgba(220,38,38,0.28)]"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-[4px] border border-red-500/45 bg-[#230811] text-amber-400">
                  <Shield className="h-7 w-7" aria-hidden="true" />
                </div>
                <div className="font-['Chakra_Petch',sans-serif] text-xs font-black tracking-widest uppercase text-red-400">
                  {profileLeftTab}
                </div>
                <h2
                  data-testid="profile-unavailable-title"
                  className="font-['Chakra_Petch',sans-serif] text-2xl sm:text-3xl font-black tracking-wide text-white"
                >
                  Next update coming soon
                </h2>
                <p className="text-sm font-medium text-slate-400">
                  No Available UI
                </p>
                <button
                  type="button"
                  data-testid="profile-back-btn"
                  onClick={() => setProfileLeftTab('PROFILE')}
                  className="mt-2 rounded-[3px] bg-gradient-to-r from-[#facc15] to-[#f59e0b] px-6 py-2 font-['Chakra_Petch',sans-serif] text-sm font-black tracking-wider uppercase text-slate-950 hover:from-yellow-300 hover:to-amber-400 transition-colors"
                >
                  Back to Profile
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Full-Screen Recreated ARMORY Screen with Live 3D Weapons */}
      {activeModal === 'weapon' && (
        <div
          data-testid="armory-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Weapon Armory"
          className="pointer-events-auto fixed inset-0 z-30 flex flex-col overflow-hidden bg-transparent text-slate-100"
        >
          {/* Fiery crimson-amber edge atmosphere framing the open 3D Armory stage */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(220,38,38,0.28)_0%,rgba(234,88,12,0.1)_28%,transparent_58%),radial-gradient(ellipse_at_top_right,rgba(220,38,38,0.22)_0%,transparent_48%),linear-gradient(135deg,rgba(153,27,27,0.2)_0%,transparent_28%,transparent_75%,rgba(185,28,28,0.22)_100%)]"
          />

          {/* Top Bar */}
          <header className="relative z-20 flex h-12 sm:h-14 [@media(max-height:500px)]:h-10 shrink-0 items-center justify-between gap-2 border-b border-red-500/60 bg-gradient-to-r from-[#3a070f]/95 via-[#0e1528]/95 to-[#1b0a18]/95 px-2.5 sm:px-5 shadow-[0_2px_18px_rgba(220,38,38,0.28)]">
            <div className="flex items-center gap-2 sm:gap-5 min-w-0">
              {/* Player Pill */}
              <div className="flex items-center gap-2 rounded-[3px] border border-red-500/45 bg-black/55 px-2 py-1 [@media(max-height:500px)]:py-0.5">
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
                <div className="flex items-center gap-1.5 rounded-[3px] border border-white/15 bg-black/50 px-2.5 py-1">
                  <Coins className="h-4 w-4 text-amber-400" aria-hidden="true" />
                  <span data-testid="armory-coins">{coins.toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-1.5 rounded-[3px] border border-white/15 bg-black/50 px-2 py-1">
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
              <div className="inline-flex items-center gap-2 border border-amber-400/60 bg-gradient-to-r from-[#361b0c] to-[#1d0f16] px-3 sm:px-5 py-1 text-xs sm:text-sm font-['Chakra_Petch',sans-serif] font-black tracking-widest text-amber-300 shadow-[0_0_12px_rgba(245,158,11,0.2)]">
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
                className="flex h-9 w-9 [@media(max-height:500px)]:h-8 [@media(max-height:500px)]:w-8 items-center justify-center rounded-[3px] border border-red-500/35 bg-black/55 text-white hover:border-amber-400 hover:bg-black/80 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </header>

          {/* Main Armory Body */}
          <div className="relative z-10 flex flex-1 min-h-0 flex-col overflow-hidden p-2 sm:p-4 [@media(max-height:500px)]:p-1.5 gap-2 sm:gap-3 [@media(max-height:500px)]:gap-1.5">
            {armoryToast && (
              <div
                data-testid="armory-toast"
                className="pointer-events-none absolute right-2 top-8 sm:right-5 sm:top-11 [@media(max-height:500px)]:right-2 [@media(max-height:500px)]:top-7 z-30 rounded-[3px] border border-amber-400/60 bg-[#0d1421]/95 px-2.5 py-1 text-[10px] sm:text-xs [@media(max-height:500px)]:text-[10px] font-bold text-amber-300 shadow-lg"
              >
                {armoryToast}
              </div>
            )}

            <div className="flex flex-1 min-h-0 gap-2 sm:gap-4 [@media(max-height:500px)]:gap-2 overflow-hidden">
              {/* Left 7-Weapon Rail: Rank-sized buttons (wider + scrollable for smaller screens) */}
              <aside
                aria-label="Weapons"
                className="flex w-[158px] sm:w-[186px] lg:w-[202px] [@media(max-height:500px)]:w-[162px] shrink-0 flex-col gap-1.5 sm:gap-2 [@media(max-height:500px)]:gap-1.5 overflow-y-auto overscroll-contain pr-1"
              >
                {ARMORY_CATEGORIES.map((cat) => {
                  const active = armoryCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      data-testid={`armory-cat-${cat.id.toLowerCase().replace(/\s+/g, '-')}`}
                      onClick={() => {
                        weaponYawRef.current = 0;
                        setWeaponSpinDeg(0);
                        setArmoryCategory(cat.id);
                        setArmoryToast('');
                      }}
                      className={`flex shrink-0 items-center gap-2 sm:gap-2.5 rounded-[3px] border px-2.5 sm:px-3.5 py-2 sm:py-3 [@media(max-height:500px)]:px-2.5 [@media(max-height:500px)]:py-2 text-left font-['Chakra_Petch',sans-serif] text-xs sm:text-sm [@media(max-height:500px)]:text-xs font-black italic tracking-wider uppercase whitespace-nowrap transition-all ${
                        active
                          ? 'border-amber-300 bg-gradient-to-r from-[#facc15] to-[#f59e0b] text-slate-950 shadow-[0_0_20px_rgba(250,204,21,0.48)]'
                          : 'border-red-500/45 bg-gradient-to-r from-[#1a0a13]/92 to-[#0e0a16]/90 text-slate-100 hover:border-amber-400/60 hover:text-white'
                      }`}
                    >
                      <ArmoryCategoryIcon
                        category={cat.id}
                        className="h-4 w-6 sm:h-5 sm:w-8 [@media(max-height:500px)]:h-4 [@media(max-height:500px)]:w-6 shrink-0"
                      />
                      <span className="leading-tight whitespace-nowrap">{cat.label}</span>
                    </button>
                  );
                })}
              </aside>

              {/* Left-Center Column: Flush-left Title at Top + Compact ATTRIBUTES anchored at Bottom-Left */}
              <div className="flex w-[156px] sm:w-[202px] [@media(max-height:500px)]:w-[152px] h-full shrink-0 flex-col justify-between min-h-0">
                {/* Flush-left weapon title only (no crest badge, no Lv. 7, no description) */}
                <h2
                  data-testid="armory-weapon-title"
                  className="font-['Chakra_Petch',sans-serif] text-base sm:text-2xl [@media(max-height:500px)]:text-sm font-black italic tracking-wide uppercase text-white leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]"
                >
                  {currentArmoryWeapon.name}
                </h2>

                {/* Compact ATTRIBUTES Box anchored at Bottom-Left */}
                <div
                  data-testid="armory-attributes"
                  className="mt-auto rounded-[4px] border border-red-500/55 bg-gradient-to-b from-[#170914]/92 to-[#090d19]/95 p-2 sm:p-2.5 [@media(max-height:500px)]:p-1.5 shadow-[0_0_22px_rgba(220,38,38,0.22)]"
                >
                  <div className="mb-1.5 [@media(max-height:500px)]:mb-1 flex items-center gap-1.5 border-b border-red-500/70 pb-0.5 font-['Chakra_Petch',sans-serif] text-[10px] sm:text-xs [@media(max-height:500px)]:text-[10px] font-black italic tracking-wider uppercase text-white">
                    <span className="h-2.5 w-1 bg-red-500" aria-hidden="true" />
                    <span>ATTRIBUTES</span>
                  </div>
                  <div className="space-y-1 sm:space-y-1.5 [@media(max-height:500px)]:space-y-1 text-[9.5px] sm:text-[11px] [@media(max-height:500px)]:text-[9px]">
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
                          <div className="mb-0.5 [@media(max-height:500px)]:mb-0 flex items-center justify-between">
                            <span className="font-semibold text-slate-200">
                              {stat.label}
                            </span>
                            <span
                              className={`text-[9px] sm:text-[10px] font-black ${
                                positive ? 'text-emerald-400' : 'text-rose-500'
                              }`}
                            >
                              {positive ? '▲' : '▼'}
                            </span>
                          </div>
                          <div className="h-1 sm:h-1.5 [@media(max-height:500px)]:h-1 w-full overflow-hidden rounded-full bg-white/12">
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

              {/* Center Interactive 3D Weapon Stage + Bottom-Right SELECT CTA */}
              <div className="relative flex flex-1 min-w-0 items-end justify-end">
                <div
                  data-testid="armory-3d-stage"
                  data-weapon-id={currentArmoryWeapon.id}
                  data-skin-id={currentSkin.id}
                  data-spin-deg={weaponSpinDeg}
                  onPointerDown={(e) => {
                    e.currentTarget.setPointerCapture(e.pointerId);
                    weaponDragRef.current = { pointerId: e.pointerId, lastX: e.clientX };
                  }}
                  onPointerMove={(e) => {
                    if (
                      !weaponDragRef.current ||
                      weaponDragRef.current.pointerId !== e.pointerId
                    ) {
                      return;
                    }
                    const dx = e.clientX - weaponDragRef.current.lastX;
                    weaponDragRef.current.lastX = e.clientX;
                    weaponYawRef.current += dx * 0.012;
                    syncWeaponYawRef.current?.();
                  }}
                  onPointerUp={(e) => {
                    if (weaponDragRef.current?.pointerId === e.pointerId) {
                      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                        e.currentTarget.releasePointerCapture(e.pointerId);
                      }
                      weaponDragRef.current = null;
                      setWeaponSpinDeg(
                        Math.round((weaponYawRef.current * 180) / Math.PI),
                      );
                      syncWeaponYawRef.current?.();
                    }
                  }}
                  onPointerCancel={() => {
                    weaponDragRef.current = null;
                  }}
                  style={{ touchAction: 'none' }}
                  className="absolute inset-0 cursor-grab active:cursor-grabbing"
                >
                  <div className="pointer-events-none absolute top-0.5 right-0.5 sm:top-1 sm:right-1 rounded-[3px] border border-red-500/35 bg-[#0f0816]/85 px-2 py-0.5 text-[9.5px] sm:text-xs [@media(max-height:500px)]:text-[9.5px] font-semibold tracking-wider text-slate-200 whitespace-nowrap shadow">
                    Drag left or right to rotate 360°
                  </div>
                </div>

                {/* Bottom-Right SHOW IN LOBBY Checkbox Button + SELECT CTA */}
                <div className="relative z-20 flex flex-col items-end gap-1.5">
                  <button
                    type="button"
                    data-testid="show-in-lobby-btn"
                    aria-pressed={showWeaponInHand}
                    onClick={handleToggleShowWeaponInHand}
                    className={`flex h-7 sm:h-9 [@media(max-height:500px)]:h-7 min-w-[110px] sm:min-w-[172px] [@media(max-height:500px)]:min-w-[108px] items-center justify-between gap-2 rounded-[3px] border px-2.5 sm:px-3.5 font-['Chakra_Petch',sans-serif] text-[10px] sm:text-xs [@media(max-height:500px)]:text-[9.5px] font-black tracking-wider uppercase ${
                      showWeaponInHand
                        ? 'border-[#4ade80] bg-[#14532d]/95 text-[#dcfce7] shadow-[0_0_18px_rgba(34,197,94,0.55)]'
                        : 'border-white/30 bg-[#0d1422]/90 text-slate-200 hover:border-emerald-400/70 hover:text-white'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`flex h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 items-center justify-center rounded-[2px] border ${
                        showWeaponInHand
                          ? 'border-[#bbf7d0] bg-[#22c55e] text-slate-950 shadow-[0_0_10px_rgba(34,197,94,0.95)]'
                          : 'border-slate-400 bg-black/50 text-transparent'
                      }`}
                    >
                      <Check className="h-3 w-3 stroke-[3]" />
                    </span>
                    <span className="truncate">SHOW IN LOBBY</span>
                  </button>

                  <button
                    type="button"
                    data-testid="armory-select-btn"
                    onClick={handleSelectCurrentWeapon}
                    className={`flex h-9 sm:h-11 [@media(max-height:500px)]:h-8 min-w-[110px] sm:min-w-[172px] [@media(max-height:500px)]:min-w-[108px] items-center justify-center rounded-[3px] px-4 sm:px-5 [@media(max-height:500px)]:px-4 font-['Chakra_Petch',sans-serif] text-xs sm:text-lg [@media(max-height:500px)]:text-xs font-black tracking-wider uppercase shadow-[0_6px_18px_rgba(250,204,21,0.35)] ${
                      isCurrentWeaponEquipped
                        ? 'bg-[#22c55e] text-slate-950 hover:bg-[#4ade80]'
                        : 'bg-gradient-to-r from-[#facc15] to-[#f59e0b] text-slate-950 hover:from-yellow-300 hover:to-amber-400'
                    }`}
                  >
                    {isCurrentWeaponEquipped ? 'SELECTED' : 'SELECT'}
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom 5-Skin Strip (dynamically matches selected weapon: M4A1 or M10/MP5/Sniper/etc.) */}
            <div
              data-testid="armory-bottom-skins"
              aria-label="Weapon Skins"
              className="grid h-[54px] sm:h-[82px] [@media(max-height:500px)]:h-[52px] shrink-0 grid-cols-5 gap-1.5 sm:gap-2"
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
                      setArmoryToast(
                        `Previewing ${currentArmoryWeapon.name} · ${skin.label}`,
                      );
                    }}
                    className={`relative h-full w-full overflow-hidden rounded-[3px] border bg-[#0c121e]/95 transition-all ${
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
                    <span className="absolute left-1.5 top-1 rounded-[2px] bg-black/80 px-1.5 py-0.5 text-[9px] sm:text-[10px] font-bold tracking-wide text-slate-100">
                      {currentArmoryWeapon.name}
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

      {/* Full-Screen CHARACTER SELECTION Screen with Live Rotatable 3D Stage */}
      {activeModal === 'character' && (
        <div
          data-testid="character-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Character Selection"
          className="pointer-events-auto fixed inset-0 z-30 flex flex-col overflow-hidden bg-transparent text-slate-100"
        >
          {/* Top Bar */}
          <header className="relative z-20 flex h-11 sm:h-14 shrink-0 items-center justify-between gap-2 border-b border-white/15 bg-[#0a0f1c]/92 px-2.5 sm:px-5">
            <div className="flex items-center gap-2 sm:gap-5 min-w-0">
              <div className="flex items-center gap-2 rounded-[3px] border border-white/15 bg-black/45 px-2 py-0.5 sm:py-1">
                <KabirPhotoAvatar size={30} />
                <div className="leading-tight">
                  <div className="flex items-center gap-1 font-['Chakra_Petch',sans-serif] text-xs sm:text-sm font-bold text-white">
                    <span>KABIR</span>
                    <span className="text-sky-400">♂</span>
                  </div>
                  <div className="text-[9px] sm:text-[10px] text-slate-300 tabular-nums">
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

            {/* Top-Right Utility Icons */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() =>
                  setCharacterToast(`Current Rank: ${selectedRank.name}`)
                }
                aria-label="Rank info"
                title={`Rank: ${selectedRank.name}`}
                className="flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-[3px] border border-amber-400/35 bg-black/45 text-amber-400 hover:bg-amber-400/15 transition-colors"
              >
                <Crown className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setActiveModal('search')}
                aria-label="Open player search"
                title="Friends & Player Search"
                className="flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-[3px] border border-white/15 bg-black/45 text-white hover:border-amber-400 hover:text-amber-300 transition-colors"
              >
                <Users className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setActiveModal('settings')}
                aria-label="Open settings"
                title="Settings"
                className="flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-[3px] border border-white/15 bg-black/45 text-white hover:border-amber-400 hover:text-amber-300 transition-colors"
              >
                <Settings className="h-4 w-4" />
              </button>
              <button
                type="button"
                data-testid="close-character"
                onClick={() => {
                  characterYawRef.current = 0;
                  setCharacterSpinDeg(0);
                  setActiveModal('none');
                  setActiveTab('LOBBY');
                }}
                aria-label="Back to Lobby"
                title="Back to Lobby"
                className="flex h-7 w-7 sm:h-9 sm:w-10 items-center justify-center rounded-[3px] border border-white/20 bg-black/60 text-white hover:border-amber-400 hover:text-amber-300 transition-colors"
              >
                <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>
            </div>
          </header>

          {/* Main Layout: Left 6-Visible Grid | Open Center 3D Drag Stage | Far Top-Right Slim Corner Tag + Bottom-Right EQUIP */}
          <div className="relative z-10 flex flex-1 min-h-0 gap-2 sm:gap-4 p-2 sm:p-4">
            {characterToast && (
              <div
                data-testid="character-toast"
                className="pointer-events-none absolute left-1/2 top-2 -translate-x-1/2 z-30 rounded-[3px] border border-cyan-400/60 bg-[#0d1421]/95 px-3 py-1 text-xs font-bold text-cyan-200 shadow-lg"
              >
                {characterToast}
              </div>
            )}

            {/* Left Panel: CHARACTER SELECTION + ALL / FEMALE / MALE Filter Tabs + 6-Visible Grid */}
            <div className="flex w-[198px] sm:w-[268px] lg:w-[292px] shrink-0 self-start max-h-full flex-col overflow-hidden rounded-[4px] border border-white/15 bg-[#0b0f19]/92 shadow-2xl">
              <div className="border-b border-red-500/60 bg-gradient-to-r from-[#68111c] via-[#340d17] to-[#111521] px-2.5 sm:px-3 py-1.5 sm:py-2">
                <h2 className="font-['Chakra_Petch',sans-serif] text-xs sm:text-base font-black italic tracking-wider uppercase text-white whitespace-nowrap">
                  CHARACTER SELECTION
                </h2>
              </div>

              {/* Filter Tabs: ALL / FEMALE / MALE */}
              <div className="grid grid-cols-3 border-b border-white/15 bg-[#101624] shrink-0">
                {(['ALL', 'FEMALE', 'MALE'] as const).map((genderTab) => {
                  const active = characterGenderFilter === genderTab;
                  return (
                    <button
                      key={genderTab}
                      type="button"
                      data-testid={`char-filter-${genderTab.toLowerCase()}`}
                      onClick={() => setCharacterGenderFilter(genderTab)}
                      className={`py-1.5 text-[10px] sm:text-xs font-extrabold tracking-wide uppercase whitespace-nowrap transition-colors ${
                        active
                          ? 'bg-[#facc15] text-slate-950'
                          : 'text-slate-300 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {genderTab}
                    </button>
                  );
                })}
              </div>

              {/* Character Portrait Grid (2 rows = 6 cards visible at once, scroll for remaining) */}
              <div
                ref={charGridScrollRef}
                className="overflow-y-auto p-1.5 sm:p-2 max-h-[172px] sm:max-h-[228px] lg:max-h-[246px]"
              >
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
                          characterYawRef.current = 0;
                          setCharacterSpinDeg(0);
                          setSelectedCharacterId(char.id);
                          setCharacterToast('');
                        }}
                        className={`group relative flex flex-col overflow-hidden rounded-[3px] border bg-[#141a29] text-left transition-all ${
                          selected
                            ? 'border-2 border-[#facc15] shadow-[0_0_12px_rgba(250,204,21,0.45)]'
                            : 'border-white/15 hover:border-white/50'
                        }`}
                      >
                        <div
                          className="aspect-[1/1.02] w-full"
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
              </div>

              {/* Scroll Down Indicator Bar (matching reference chevron under 6-card viewport) */}
              {filteredCharacters.length > 6 && (
                <button
                  type="button"
                  aria-label="Scroll more characters"
                  onClick={() => {
                    const el = charGridScrollRef.current;
                    if (!el) return;
                    const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 4;
                    el.scrollTo({ top: atBottom ? 0 : el.scrollHeight, behavior: 'smooth' });
                  }}
                  className="flex h-6 shrink-0 items-center justify-center border-t border-white/10 bg-[#0d121d] text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
                >
                  <ChevronDown className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Center Open Interactive 3D Character Stage (drag left/right to rotate 360°) */}
            <div
              data-testid="character-3d-stage"
              data-preview-character={selectedCharacter.id}
              data-spin-deg={characterSpinDeg}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                charDragRef.current = { pointerId: e.pointerId, lastX: e.clientX };
              }}
              onPointerMove={(e) => {
                if (!charDragRef.current || charDragRef.current.pointerId !== e.pointerId) return;
                const dx = e.clientX - charDragRef.current.lastX;
                charDragRef.current.lastX = e.clientX;
                characterYawRef.current += dx * 0.012;
                syncCharacterYawRef.current?.();
              }}
              onPointerUp={(e) => {
                if (charDragRef.current?.pointerId === e.pointerId) {
                  if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                    e.currentTarget.releasePointerCapture(e.pointerId);
                  }
                  charDragRef.current = null;
                  setCharacterSpinDeg(Math.round((characterYawRef.current * 180) / Math.PI));
                  syncCharacterYawRef.current?.();
                }
              }}
              onPointerCancel={() => {
                charDragRef.current = null;
              }}
              style={{ touchAction: 'none' }}
              className="relative flex flex-1 min-w-0 items-center justify-center cursor-grab active:cursor-grabbing"
            >
              <button
                type="button"
                data-testid="char-prev-btn"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => {
                  characterYawRef.current = 0;
                  setCharacterSpinDeg(0);
                  setSelectedCharacterId((id) =>
                    cycleCharacterId(id, -1, characterGenderFilter),
                  );
                }}
                aria-label="Previous character"
                className="absolute left-0 sm:left-2 z-20 flex h-10 w-8 sm:h-12 sm:w-10 items-center justify-center rounded-[3px] text-[#facc15] hover:bg-black/45 transition-colors"
              >
                <ChevronLeft className="h-7 w-7 sm:h-8 sm:w-8 stroke-[3]" />
              </button>

              <button
                type="button"
                data-testid="char-next-btn"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => {
                  characterYawRef.current = 0;
                  setCharacterSpinDeg(0);
                  setSelectedCharacterId((id) =>
                    cycleCharacterId(id, 1, characterGenderFilter),
                  );
                }}
                aria-label="Next character"
                className="absolute right-0 sm:right-2 z-20 flex h-10 w-8 sm:h-12 sm:w-10 items-center justify-center rounded-[3px] text-[#facc15] hover:bg-black/45 transition-colors"
              >
                <ChevronRight className="h-7 w-7 sm:h-8 sm:w-8 stroke-[3]" />
              </button>

              <div className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 rounded-[3px] border border-white/15 bg-[#0a0f1c]/80 px-2.5 py-0.5 text-[10px] sm:text-xs font-semibold tracking-wider text-slate-200 whitespace-nowrap shadow">
                Drag left or right to rotate 360°
              </div>
            </div>

            {/* Right Column: Slim Top-Right Corner Name+Gender Tag (under Players & Settings) + Bottom-Right EQUIP */}
            <aside className="flex shrink-0 flex-col items-end justify-between gap-2">
              <div className="rounded-[3px] border border-white/15 bg-[#0e1422]/90 px-3 py-1.5 shadow-lg">
                <div className="flex items-center gap-2 whitespace-nowrap">
                  <h3
                    data-testid="char-detail-name"
                    className="font-['Chakra_Petch',sans-serif] text-sm sm:text-lg font-black italic tracking-wide text-white leading-none"
                  >
                    {selectedCharacter.name}
                  </h3>
                  <span
                    data-testid="char-detail-gender"
                    className={`inline-flex items-center gap-1 font-['Chakra_Petch',sans-serif] text-[11px] sm:text-xs font-extrabold uppercase tracking-wider ${
                      selectedCharacter.genderSymbol === '♀'
                        ? 'text-rose-400'
                        : 'text-sky-400'
                    }`}
                  >
                    <span>{selectedCharacter.genderSymbol}</span>
                    <span>
                      {selectedCharacter.genderSymbol === '♀' ? 'Female' : 'Male'}
                    </span>
                  </span>
                </div>
              </div>

              <button
                type="button"
                data-testid="equip-character-btn"
                onClick={handleEquipCharacter}
                className={`flex h-9 sm:h-11 min-w-[124px] sm:min-w-[180px] items-center justify-center rounded-[3px] px-5 font-['Chakra_Petch',sans-serif] text-sm sm:text-lg font-black tracking-wider uppercase shadow-lg transition-colors ${
                  isSelectedCharEquipped
                    ? 'bg-emerald-400 text-slate-950 hover:bg-emerald-300'
                    : 'bg-[#facc15] text-slate-950 hover:bg-yellow-300'
                }`}
              >
                {isSelectedCharEquipped ? 'EQUIPPED' : 'EQUIP'}
              </button>
            </aside>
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

      {/* Full-Screen RANKED & MAP SELECTION Screen (opened via RANK button) */}
      {activeModal === 'rank' && (() => {
        const normalizedMapQuery = rankMapQuery.trim().toLowerCase();
        const filteredRankMaps = normalizedMapQuery
          ? RANK_MAPS.filter(
              (m) =>
                m.name.toLowerCase().includes(normalizedMapQuery) ||
                m.tagline.toLowerCase().includes(normalizedMapQuery),
            )
          : RANK_MAPS;
        const compactSectionLabel =
          rankedSidebarTab === 'RANKED' ? 'RANK' : rankedSidebarTab;

        return (
          <div
            data-testid="rank-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Ranked Mode and Map Selection"
            className="pointer-events-auto fixed inset-0 z-30 flex flex-col overflow-hidden bg-[#070a12] text-slate-100"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-45"
              style={{
                background:
                  'repeating-linear-gradient(125deg, rgba(220,38,38,0.16) 0px, rgba(220,38,38,0.16) 2px, transparent 2px, transparent 36px), radial-gradient(circle at 22% 55%, rgba(220, 38, 38, 0.34) 0%, rgba(13, 18, 32, 0.94) 52%, #060810 100%)',
              }}
            />

            {/* Top Bar */}
            <header className="relative z-20 flex h-10 sm:h-12 shrink-0 items-center justify-between gap-2 border-b border-red-500/45 bg-gradient-to-r from-[#2c0912]/95 via-[#0e1422]/95 to-[#121622]/95 px-2.5 sm:px-5">
              <div className="flex items-center gap-2 sm:gap-5 min-w-0">
                <div className="flex items-center gap-2 rounded-[3px] border border-red-500/40 bg-black/50 px-2 py-0.5 sm:py-1">
                  <KabirPhotoAvatar size={28} />
                  <div className="leading-tight">
                    <div className="flex items-center gap-1 font-['Chakra_Petch',sans-serif] text-xs sm:text-sm font-bold text-white">
                      <span>KABIR</span>
                      <span className="text-sky-400">♂</span>
                    </div>
                    <div className="text-[9px] sm:text-[10px] text-slate-300 tabular-nums">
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
                        setRankToast('Added +500 Diamonds & +5,000 Coins');
                      }}
                      aria-label="Top up diamonds"
                      className="ml-1 flex h-5 w-5 items-center justify-center rounded-[2px] bg-white/15 text-white hover:bg-amber-400 hover:text-slate-950 transition-colors"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 sm:gap-3">
                <div className="flex items-center gap-1.5 sm:gap-2 rounded-[3px] border border-amber-400/50 bg-[#1a1118]/90 px-2.5 sm:px-4 py-0.5 sm:py-1">
                  <Crown className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-amber-400" aria-hidden="true" />
                  <span className="font-['Chakra_Petch',sans-serif] text-xs sm:text-base font-black italic tracking-wider uppercase text-white">
                    RANKED
                  </span>
                </div>
                <button
                  type="button"
                  data-testid="close-rank"
                  onClick={() => setActiveModal('none')}
                  aria-label="Close Ranked Selection"
                  className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-[3px] border border-white/15 bg-black/50 text-white hover:border-amber-400 transition-colors"
                >
                  <X className="h-4 w-4 sm:h-5 sm:w-5" />
                </button>
              </div>
            </header>

            {/* Main Ranked Body */}
            <div className="relative z-10 flex flex-1 min-h-0 flex-col gap-2 p-2 sm:p-3 overflow-hidden">
              {rankToast && (
                <div className="pointer-events-none absolute left-1/2 top-2 -translate-x-1/2 z-30 rounded-[3px] border border-amber-400/60 bg-[#0d1421]/95 px-3 py-1 text-xs font-bold text-amber-200 shadow-lg">
                  {rankToast}
                </div>
              )}

              <div className="flex flex-1 min-h-0 flex-col min-[520px]:flex-row gap-2 sm:gap-3">
                {/* Left Sidebar Tabs: RANKED / CLASSIC / CUSTOM */}
                <aside className="flex min-[520px]:w-[140px] md:w-[168px] lg:w-[186px] shrink-0 flex-row min-[520px]:flex-col gap-1.5 overflow-x-auto min-[520px]:overflow-visible">
                  {(
                    [
                      { id: 'RANKED', icon: Trophy },
                      { id: 'CLASSIC', icon: MapPin },
                      { id: 'CUSTOM', icon: Gamepad2 },
                    ] as const
                  ).map(({ id, icon: Icon }) => {
                    const active = rankedSidebarTab === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        data-testid={`ranked-tab-${id.toLowerCase().replace(/\s+/g, '-')}`}
                        onClick={() => {
                          setRankedSidebarTab(id);
                          setRankToast(`Mode Category: ${id}`);
                        }}
                        className={`flex items-center gap-2 rounded-[3px] border px-2.5 sm:px-3 py-1.5 sm:py-2.5 font-['Chakra_Petch',sans-serif] text-[11px] sm:text-sm font-black italic tracking-wider uppercase whitespace-nowrap transition-all ${
                          active
                            ? 'border-amber-300 bg-gradient-to-r from-[#facc15] to-[#f59e0b] text-slate-950 shadow-[0_0_20px_rgba(250,204,21,0.45)]'
                            : 'border-red-500/35 bg-[#120b12]/90 text-slate-200 hover:border-amber-400/60 hover:text-white'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" aria-hidden="true" />
                        <span>{id}</span>
                      </button>
                    );
                  })}
                </aside>

                {/* Center Panel: Compact RANK Label + ~2cm Top-Right Search + Cleanly Scrollable 3x2 Map Grid */}
                <section className="flex flex-1 min-w-0 min-h-0 flex-col rounded-[4px] border border-red-500/45 bg-[#0a0e18]/92 p-2 sm:p-3 shadow-2xl">
                  {/* Compact Top Strip (no full-line gap pushing maps down) */}
                  <div className="mb-1.5 sm:mb-2 flex shrink-0 items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="h-3.5 w-1 bg-red-500" aria-hidden="true" />
                      <h2 className="font-['Chakra_Petch',sans-serif] text-xs sm:text-base font-black italic tracking-wider uppercase text-white leading-none">
                        {compactSectionLabel}
                      </h2>
                    </div>

                    {/* Compact ~2cm (88-100px) Search Box on Top-Right */}
                    <div className="flex h-7 w-[92px] sm:w-[104px] shrink-0 items-center gap-1 rounded-[3px] border border-white/25 bg-black/65 px-1.5 focus-within:border-amber-400 transition-colors">
                      <input
                        ref={rankSearchInputRef}
                        type="text"
                        data-testid="rank-map-search-input"
                        value={rankMapQuery}
                        onChange={(e) => setRankMapQuery(e.target.value)}
                        placeholder="Search"
                        aria-label="Search map"
                        className="w-full min-w-0 bg-transparent text-[11px] text-white placeholder-slate-400 focus:outline-none"
                      />
                      {rankMapQuery ? (
                        <button
                          type="button"
                          aria-label="Clear map search"
                          onClick={() => {
                            setRankMapQuery('');
                            rankSearchInputRef.current?.focus();
                          }}
                          className="shrink-0 text-slate-400 hover:text-white"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      ) : null}
                      <button
                        type="button"
                        data-testid="rank-search-btn"
                        aria-label="Search maps"
                        onClick={() => rankSearchInputRef.current?.focus()}
                        className="shrink-0 text-amber-300 hover:text-amber-200"
                      >
                        <Search className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {/* Scrollable Map Thumbnails Grid */}
                  <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain pr-0.5">
                    {filteredRankMaps.length === 0 ? (
                      <div className="flex h-36 items-center justify-center rounded-[3px] border border-white/10 bg-black/40 text-xs sm:text-sm font-semibold text-slate-300">
                        No maps found for &ldquo;{rankMapQuery}&rdquo;.
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-2.5 pb-1">
                        {filteredRankMaps.map((m) => {
                          const active = m.id === selectedMapId;
                          return (
                            <button
                              key={m.id}
                              type="button"
                              data-testid={`rank-map-${m.id}`}
                              onClick={() => setSelectedMapId(m.id)}
                              className={`group relative overflow-hidden rounded-[3px] border text-left transition-all ${
                                active
                                  ? 'border-2 border-[#facc15] shadow-[0_0_16px_rgba(250,204,21,0.4)]'
                                  : 'border-white/20 hover:border-white/55'
                              }`}
                            >
                              <div
                                className="h-[clamp(66px,calc(31vh-52px),188px)] w-full transition-transform duration-300 group-hover:scale-105"
                                style={computeCropBackgroundStyle(RANKED_IMAGE_URL, m.crop)}
                              />
                              <div className="flex items-center justify-between bg-gradient-to-t from-black via-black/95 to-black/75 px-2.5 py-1">
                                <span className="font-['Chakra_Petch',sans-serif] text-[11px] sm:text-xs font-bold text-white">
                                  {m.name}
                                </span>
                                {active && (
                                  <span className="flex h-4 w-4 sm:h-5 sm:w-5 items-center justify-center rounded-[2px] bg-[#facc15] text-slate-950">
                                    <Check className="h-3 w-3 sm:h-3.5 sm:w-3.5 stroke-[3]" />
                                  </span>
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </section>
              </div>

              {/* Bottom-Right Footer: ONLY CONFIRM button */}
              <div className="flex shrink-0 items-center justify-end">
                <button
                  type="button"
                  data-testid="confirm-rank-btn"
                  onClick={() => setActiveModal('none')}
                  className="w-full sm:w-[220px] rounded-[3px] bg-gradient-to-r from-[#fde047] to-[#facc15] py-2 sm:py-2.5 font-['Chakra_Petch',sans-serif] text-sm sm:text-base font-black italic tracking-widest uppercase text-slate-950 shadow-[0_8px_24px_rgba(250,204,21,0.4)] hover:brightness-105 transition-all"
                >
                  CONFIRM
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* OUTFIT Empty Placeholder Screen ("Next update coming soon" / "No Available UI") */}
      {activeModal === 'vault' && (
        <div
          data-testid="vault-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Outfit Unavailable"
          className="pointer-events-auto fixed inset-0 z-30 flex flex-col bg-[#070a12]/95 text-slate-100"
        >
          <header className="flex h-12 sm:h-14 shrink-0 items-center justify-between border-b border-white/15 bg-[#0e1422] px-3 sm:px-5">
            <div className="flex items-center gap-2 font-['Chakra_Petch',sans-serif] text-sm sm:text-base font-bold tracking-wider uppercase text-white">
              <Shirt className="h-4 w-4 text-amber-400" aria-hidden="true" />
              <span>OUTFIT</span>
            </div>
            <button
              type="button"
              data-testid="close-vault"
              onClick={() => {
                setActiveModal('none');
                setActiveTab('LOBBY');
              }}
              aria-label="Close Outfit"
              className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-[3px] border border-white/15 bg-black/50 text-white hover:border-amber-400 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </header>

          <div className="flex flex-1 flex-col items-center justify-center gap-3 p-6 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-[4px] border border-white/15 bg-[#0e1522] text-amber-400">
              <Shirt className="h-7 w-7" aria-hidden="true" />
            </div>
            <h2
              data-testid="outfit-unavailable-title"
              className="font-['Chakra_Petch',sans-serif] text-2xl sm:text-3xl font-black tracking-wide text-white"
            >
              Next update coming soon
            </h2>
            <p className="text-sm font-medium text-slate-400">
              No Available UI
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveModal('none');
                setActiveTab('LOBBY');
              }}
              className="mt-2 rounded-[3px] bg-[#facc15] px-6 py-2 font-['Chakra_Petch',sans-serif] text-sm font-black tracking-wider uppercase text-slate-950 hover:bg-yellow-300 transition-colors"
            >
              Back to Lobby
            </button>
          </div>
        </div>
      )}

      {/* Full-Screen Photo-Matched MAIL Box Screen */}
      {activeModal === 'mail' && (
        <div
          data-testid="mail-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Player Mailbox"
          className="pointer-events-auto fixed inset-0 z-30 flex flex-col overflow-hidden bg-[#070a12] text-slate-100"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'repeating-linear-gradient(128deg, rgba(220,38,38,0.12) 0px, rgba(220,38,38,0.12) 2px, transparent 2px, transparent 42px), radial-gradient(circle at 25% 50%, rgba(220, 38, 38, 0.28) 0%, rgba(16, 22, 42, 0.94) 55%, #05070d 100%)',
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
                  <span data-testid="mail-coins">{coins.toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-1.5 rounded-[3px] border border-white/15 bg-black/45 px-2 py-1">
                  <Gem className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  <span data-testid="mail-diamonds">{diamonds.toLocaleString()}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setDiamonds((d) => d + 500);
                      setCoins((c) => c + 5000);
                      setMailToast('Added +500 Diamonds & +5,000 Coins');
                    }}
                    aria-label="Top up diamonds"
                    className="ml-1 flex h-5 w-5 items-center justify-center rounded-[2px] bg-white/15 text-white hover:bg-amber-400 hover:text-slate-950 transition-colors"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <div className="flex items-center gap-2 rounded-[3px] border border-amber-400/50 bg-[#1a1118]/90 px-3 sm:px-5 py-1">
                <Mail className="h-4 w-4 text-amber-400" aria-hidden="true" />
                <span className="font-['Chakra_Petch',sans-serif] text-sm sm:text-lg font-black italic tracking-wider uppercase text-white">
                  MAIL
                </span>
              </div>
              <button
                type="button"
                data-testid="close-mail"
                onClick={() => setActiveModal('none')}
                aria-label="Close Mail"
                className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-[3px] border border-white/15 bg-black/50 text-white hover:border-amber-400 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </header>

          {/* Main 3-Column Mail Body */}
          <div className="relative z-10 flex flex-1 min-h-0 flex-col justify-between gap-2.5 p-2.5 sm:p-4 overflow-y-auto lg:overflow-hidden">
            {mailToast && (
              <div
                data-testid="mail-toast"
                className="pointer-events-none absolute left-1/2 top-2 -translate-x-1/2 z-30 rounded-[3px] border border-amber-400/60 bg-[#0d1421]/95 px-3 py-1 text-xs font-bold text-amber-200 shadow-lg"
              >
                {mailToast}
              </div>
            )}

            <div className="flex flex-1 min-h-0 flex-col lg:flex-row gap-3">
              {/* Left Sidebar Folders */}
              <aside className="flex lg:w-[190px] shrink-0 flex-row lg:flex-col gap-1.5 overflow-x-auto lg:overflow-visible">
                {(
                  [
                    { id: 'SYSTEM', label: 'System Mail', icon: Mail },
                    { id: 'FRIEND', label: 'Friend Mail', icon: Gift },
                    { id: 'GUILD', label: 'Guild Mail', icon: Megaphone },
                    { id: 'NOTIFICATION', label: 'Notification', icon: Bell },
                  ] as const
                ).map(({ id, label, icon: Icon }) => {
                  const active = mailFolder === id;
                  const unreadCount = countUnreadMailsByFolder(mails, id);
                  return (
                    <button
                      key={id}
                      type="button"
                      data-testid={`mail-folder-${id.toLowerCase()}`}
                      onClick={() => {
                        setMailFolder(id);
                        const firstInFolder = mails.find((m) => m.folder === id);
                        if (firstInFolder) setSelectedMailId(firstInFolder.id);
                        setMailPage(1);
                      }}
                      className={`relative flex items-center justify-between gap-2 rounded-[3px] border px-3 py-2.5 font-['Chakra_Petch',sans-serif] text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
                        active
                          ? 'border-amber-300 bg-gradient-to-r from-[#facc15] to-[#f59e0b] text-slate-950 shadow-[0_0_18px_rgba(250,204,21,0.4)]'
                          : 'border-red-500/35 bg-[#120b12]/90 text-slate-200 hover:border-amber-400/60'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{label}</span>
                      </span>
                      {unreadCount > 0 && (
                        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-black text-white tabular-nums">
                          {unreadCount}
                        </span>
                      )}
                    </button>
                  );
                })}

                <button
                  type="button"
                  data-testid="mail-delete-all-btn"
                  onClick={() => {
                    const before = mails.length;
                    const remaining = mails.filter(
                      (m) => m.folder !== mailFolder || !m.claimed,
                    );
                    if (remaining.length === before) {
                      setMails((prev) => prev.filter((m) => m.folder !== mailFolder));
                      setMailToast(`Cleared all ${mailFolder.toLowerCase()} mails.`);
                    } else {
                      setMails(remaining);
                      setMailToast('Deleted claimed mails in folder.');
                    }
                  }}
                  className="flex items-center gap-2 rounded-[3px] border border-red-500/35 bg-[#120b12]/90 px-3 py-2.5 font-['Chakra_Petch',sans-serif] text-xs sm:text-sm font-bold text-slate-200 hover:border-red-400 hover:text-red-300 whitespace-nowrap transition-colors"
                >
                  <Trash2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Delete All</span>
                </button>
              </aside>

              {/* Middle Mail List */}
              <section className="flex w-full lg:w-[390px] shrink-0 flex-col justify-between overflow-hidden rounded-[4px] border border-red-500/45 bg-[#0b101b]/94 p-2.5 shadow-xl">
                <div className="flex-1 overflow-y-auto space-y-2 pr-0.5">
                  {folderMails.length === 0 ? (
                    <div className="flex h-40 items-center justify-center text-xs text-slate-400">
                      No messages in {mailFolder.toLowerCase()} mail.
                    </div>
                  ) : (
                    folderMails.map((mail) => {
                      const selected = activeMail?.id === mail.id;
                      return (
                        <button
                          key={mail.id}
                          type="button"
                          data-testid={`mail-row-${mail.id}`}
                          onClick={() => {
                            setSelectedMailId(mail.id);
                            setMails((prev) =>
                              prev.map((m) =>
                                m.id === mail.id ? { ...m, read: true } : m,
                              ),
                            );
                          }}
                          className={`relative flex w-full items-center justify-between gap-2.5 rounded-[3px] border px-2.5 py-2 text-left transition-all ${
                            selected
                              ? 'border-2 border-[#facc15] bg-gradient-to-r from-[#2c1a0a] to-[#131826] shadow-[0_0_16px_rgba(250,204,21,0.35)]'
                              : 'border-white/15 bg-[#111624]/90 hover:border-white/40'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div
                              className="h-11 w-11 shrink-0 rounded-[3px] border border-white/15 bg-black/50"
                              style={computeCropBackgroundStyle(
                                MAIL_IMAGE_URL,
                                mail.iconCrop,
                              )}
                            />
                            <div className="min-w-0">
                              <div className="truncate font-['Chakra_Petch',sans-serif] text-sm font-bold text-white">
                                {mail.title}
                              </div>
                              <div className="truncate text-[11px] text-slate-300">
                                From: {mail.from}
                              </div>
                            </div>
                          </div>

                          <div className="flex shrink-0 flex-col items-end gap-1">
                            {!mail.read && (
                              <span
                                aria-label="Unread"
                                className="h-2.5 w-2.5 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]"
                              />
                            )}
                            <span className="text-[11px] text-slate-300">
                              {mail.timeAgo}
                            </span>
                            {mail.claimed && mail.attachments.length > 0 && (
                              <span className="text-[9px] font-bold uppercase text-emerald-400">
                                Claimed
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>

                {/* Pagination Bar < 1/50 > */}
                <div className="mt-2 flex items-center justify-center gap-4 border-t border-white/10 pt-2 text-xs font-bold text-slate-200 tabular-nums">
                  <button
                    type="button"
                    onClick={() => setMailPage((p) => Math.max(1, p - 1))}
                    aria-label="Previous mail page"
                    className="p-1 text-slate-300 hover:text-amber-300"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <span>{mailPage}/50</span>
                  <button
                    type="button"
                    onClick={() => setMailPage((p) => Math.min(50, p + 1))}
                    aria-label="Next mail page"
                    className="p-1 text-amber-400 hover:text-amber-300"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </section>

              {/* Right Paper Letter Detail Panel */}
              <section className="relative flex flex-1 min-w-0 flex-col justify-between overflow-hidden rounded-[4px] border border-white/25 bg-gradient-to-br from-[#f2f4f9] via-[#e9ecf4] to-[#dfe4f0] p-4 sm:p-6 text-slate-900 shadow-2xl">
                {/* Metallic Paperclip Top-Right */}
                <Paperclip
                  className="pointer-events-none absolute right-4 top-2 h-8 w-8 rotate-[22deg] text-slate-500 drop-shadow-sm"
                  aria-hidden="true"
                />
                {/* Faint Diagonal FREE FIRE Watermark */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-5 top-20 -rotate-[16deg] font-['Chakra_Petch',sans-serif] text-2xl sm:text-4xl font-black italic tracking-widest text-slate-400/35 select-none"
                >
                  FREE FIRE
                </div>

                {activeMail ? (
                  <>
                    <div className="relative z-10">
                      <div className="flex items-center gap-3 border-b border-slate-300/90 pb-3">
                        <div
                          className="h-12 w-12 shrink-0 rounded-[4px] bg-slate-900/10"
                          style={computeCropBackgroundStyle(
                            MAIL_IMAGE_URL,
                            activeMail.iconCrop,
                          )}
                        />
                        <div>
                          <h2
                            data-testid="mail-detail-title"
                            className="font-['Chakra_Petch',sans-serif] text-xl sm:text-2xl font-black text-slate-900"
                          >
                            {activeMail.title}
                          </h2>
                          <div className="text-xs sm:text-sm font-bold text-amber-700">
                            <span className="text-slate-600">From: </span>
                            {activeMail.from}
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 space-y-2.5 text-sm sm:text-base font-medium leading-relaxed text-slate-800">
                        <p>{activeMail.greeting}</p>
                        <p className="whitespace-pre-line">{activeMail.body}</p>
                        <p className="pt-1 font-semibold">{activeMail.signature}</p>
                      </div>
                    </div>

                    {activeMail.attachments.length > 0 && (
                      <div className="relative z-10 mt-4 border-t border-slate-300/80 pt-3">
                        <div
                          className="mb-2.5 inline-flex items-center gap-1.5 bg-[#facc15] pl-3 pr-6 py-0.5 font-['Chakra_Petch',sans-serif] text-xs font-black uppercase text-slate-950 shadow-sm"
                          style={{
                            clipPath: 'polygon(0 0, 100% 0, 92% 100%, 0 100%)',
                          }}
                        >
                          <Gift className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Attachment:</span>
                        </div>

                        <div className="flex flex-wrap gap-2.5">
                          {activeMail.attachments.map((att) => (
                            <div
                              key={att.id}
                              title={att.label}
                              className={`relative h-16 w-16 sm:h-20 sm:w-20 overflow-hidden rounded-[4px] border-2 bg-[#0d1629] shadow-md ${
                                activeMail.claimed
                                  ? 'border-emerald-500 opacity-60'
                                  : 'border-sky-400'
                              }`}
                              style={computeCropBackgroundStyle(
                                MAIL_IMAGE_URL,
                                att.crop,
                              )}
                            >
                              <span className="absolute bottom-0.5 right-1 rounded bg-black/75 px-1 font-['Chakra_Petch',sans-serif] text-[10px] sm:text-[11px] font-black text-white tabular-nums">
                                {att.qtyText}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="flex flex-1 items-center justify-center text-sm font-semibold text-slate-500">
                    Select a mail on the left to read its contents.
                  </div>
                )}
              </section>
            </div>

            {/* Bottom Action Bar: CLAIM ALL (left) · DELETE & CLAIM (right) */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <button
                type="button"
                data-testid="mail-claim-all-btn"
                onClick={() => {
                  const res = claimAllMailRewards(mails);
                  setMails(res.nextMails);
                  if (res.claimedCount === 0) {
                    setMailToast('All mail rewards already claimed.');
                  } else {
                    setCoins((c) => c + res.coinsAdded);
                    setDiamonds((d) => d + res.diamondsAdded);
                    setMailToast(
                      `Claimed all rewards! (+${res.diamondsAdded} Diamonds, +${res.coinsAdded.toLocaleString()} Coins)`,
                    );
                  }
                }}
                className="flex items-center gap-2 rounded-[3px] bg-gradient-to-r from-[#fde047] to-[#facc15] px-5 py-2.5 font-['Chakra_Petch',sans-serif] text-sm font-black italic tracking-wider uppercase text-slate-950 shadow-[0_6px_18px_rgba(250,204,21,0.35)] hover:brightness-105 transition-all"
              >
                <Gift className="h-4 w-4" aria-hidden="true" />
                <span>CLAIM ALL</span>
              </button>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  data-testid="mail-delete-btn"
                  onClick={() => {
                    if (!activeMail) return;
                    const nextList = deleteMailById(mails, activeMail.id);
                    setMails(nextList);
                    const nextInFolder = nextList.find((m) => m.folder === mailFolder);
                    setSelectedMailId(nextInFolder?.id ?? '');
                    setMailToast(`Deleted "${activeMail.title}"`);
                  }}
                  disabled={!activeMail}
                  className="flex items-center gap-2 rounded-[3px] border border-white/25 bg-slate-100 px-5 py-2.5 font-['Chakra_Petch',sans-serif] text-sm font-black italic tracking-wider uppercase text-slate-950 hover:bg-white disabled:opacity-40 transition-colors"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                  <span>DELETE</span>
                </button>

                <button
                  type="button"
                  data-testid="mail-claim-btn"
                  onClick={() => {
                    if (!activeMail) return;
                    if (activeMail.claimed) {
                      setMailToast('Rewards already claimed.');
                      return;
                    }
                    const res = claimMailRewards(mails, activeMail.id);
                    setMails(res.nextMails);
                    setCoins((c) => c + res.coinsAdded);
                    setDiamonds((d) => d + res.diamondsAdded);
                    setMailToast(
                      `Claimed ${activeMail.title}! (+${res.diamondsAdded} Diamonds, +${res.coinsAdded.toLocaleString()} Coins)`,
                    );
                  }}
                  disabled={!activeMail || activeMail.claimed}
                  className={`rounded-[3px] px-7 py-2.5 font-['Chakra_Petch',sans-serif] text-sm font-black italic tracking-wider uppercase transition-all ${
                    activeMail?.claimed
                      ? 'bg-emerald-500 text-slate-950 cursor-default'
                      : 'bg-gradient-to-r from-[#fde047] to-[#facc15] text-slate-950 shadow-[0_6px_18px_rgba(250,204,21,0.35)] hover:brightness-105'
                  }`}
                >
                  {activeMail?.claimed ? 'CLAIMED' : 'CLAIM'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Lobby;
