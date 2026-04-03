import { Injectable, signal, computed, effect } from '@angular/core';
import { LEVELS } from '../data/levels';

export interface UserState {
  xp: number;
  bits: number;
  solvedLevels: number[];
  unlockedSkins: string[];
  currentSkin: string;
}

@Injectable({
  providedIn: 'root'
})
export class GameService {
  private readonly STORAGE_KEY = 'sentinel_user_state';

  // Signals for reactive state
  state = signal<UserState>(this.loadState());

  // Computed values
  xp = computed(() => this.state().xp);
  bits = computed(() => this.state().bits);
  solvedLevels = computed(() => this.state().solvedLevels);
  currentLevelId = computed(() => {
    const solved = this.state().solvedLevels;
    return solved.length > 0 ? Math.max(...solved) + 1 : 1;
  });
  currentLevel = computed(() => LEVELS.find(l => l.id === this.currentLevelId()) || LEVELS[0]);
  unlockedSkins = computed(() => this.state().unlockedSkins);
  currentSkin = computed(() => this.state().currentSkin);

  constructor() {
    // Persist state whenever it changes
    effect(() => {
      if (typeof window !== 'undefined') {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.state()));
      }
    });
  }

  private loadState(): UserState {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          console.error('Failed to parse saved state', e);
        }
      }
    }
    return {
      xp: 0,
      bits: 0,
      solvedLevels: [],
      unlockedSkins: ['default'],
      currentSkin: 'default'
    };
  }

  processLevelComplete(levelId: number) {
    const level = LEVELS.find(l => l.id === levelId);
    if (!level) return;

    this.state.update(s => {
      if (s.solvedLevels.includes(levelId)) return s;

      return {
        ...s,
        xp: s.xp + level.xp_reward,
        bits: s.bits + level.bits_reward,
        solvedLevels: [...s.solvedLevels, levelId]
      };
    });
  }

  buyUpgrade(skinId: string, cost: number) {
    this.state.update(s => {
      if (s.bits < cost || s.unlockedSkins.includes(skinId)) return s;

      return {
        ...s,
        bits: s.bits - cost,
        unlockedSkins: [...s.unlockedSkins, skinId],
        currentSkin: skinId // Automatically equip new skin
      };
    });
  }

  setSkin(skinId: string) {
    this.state.update(s => {
      if (!s.unlockedSkins.includes(skinId)) return s;
      return { ...s, currentSkin: skinId };
    });
  }

  resetProgress() {
    this.state.set({
      xp: 0,
      bits: 0,
      solvedLevels: [],
      unlockedSkins: ['default'],
      currentSkin: 'default'
    });
  }
}
