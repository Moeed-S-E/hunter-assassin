import { Audio } from 'expo-av';
import * as Haptics from 'expo-haptics';

export type SoundEffect = 'strike' | 'expose' | 'accuse' | 'win' | 'loss';

class SoundManager {
  private static instance: SoundManager;
  private sounds: Partial<Record<SoundEffect, Audio.Sound>> = {};
  private isEnabled: boolean = true;

  private constructor() {}

  static getInstance() {
    if (!SoundManager.instance) {
      SoundManager.instance = new SoundManager();
    }
    return SoundManager.instance;
  }

  async play(effect: SoundEffect) {
    if (!this.isEnabled) return;

    // Trigger Haptics
    if (effect === 'win' || effect === 'strike') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    } else {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }

    try {
      const source = this.getResource(effect);
      if (!source) return;

      const { sound } = await Audio.Sound.createAsync(source);
      if (sound) {
        await sound.playAsync();
        
        // Cleanup after play
        sound.setOnPlaybackStatusUpdate((status) => {
          if (status.isLoaded && status.didJustFinish) {
            sound.unloadAsync();
          }
        });
      }
    } catch (error) {
      console.warn(`[SoundManager] Warning: Effect "${effect}" failed to play. (Check if asset exists in assets/sounds/)`);
    }
  }

  setEnabled(enabled: boolean) {
    this.isEnabled = enabled;
  }

  private getResource(effect: SoundEffect) {
    switch (effect) {
      case 'strike': return require('../assets/sounds/blade_whoosh.mp3');
      case 'expose': return require('../assets/sounds/alarm_beep.mp3');
      case 'accuse': return require('../assets/sounds/vote_ding.mp3');
      case 'win': return require('../assets/sounds/victory_fanfare.mp3');
      case 'loss': return require('../assets/sounds/defeat_tone.mp3');
      default: return require('../assets/sounds/blade_whoosh.mp3');
    }
  }
}

export const soundManager = SoundManager.getInstance();
