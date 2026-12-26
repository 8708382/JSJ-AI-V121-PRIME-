export interface SkeletalAngles {
  neckPitch: number; // degrees
  neckRoll: number;  // degrees
  spineYaw: number;  // degrees
  blinkState: 'open' | 'closed';
  shoulderSway: number; // float
}

export class MotionController {
  calculateIdleFrame(timestampMs: number, breathingSpeedMultiplier: number = 1.0): SkeletalAngles {
    // Generate organic sin/cos waves for head tilt and joint sways
    const speed = timestampMs / 1000 * breathingSpeedMultiplier;
    const neckPitch = parseFloat((Math.sin(speed * 0.8) * 1.5).toFixed(2));
    const neckRoll = parseFloat((Math.cos(speed * 0.5) * 1.0).toFixed(2));
    const spineYaw = parseFloat((Math.sin(speed * 0.3) * 0.8).toFixed(2));
    
    // Simulate natural blinking pattern (active 5% of duration)
    const blinkCycle = timestampMs % 4000;
    const blinkState = blinkCycle < 180 ? 'closed' : 'open';

    const shoulderSway = parseFloat((Math.sin(speed * 0.9) * 0.12).toFixed(4));

    return {
      neckPitch,
      neckRoll,
      spineYaw,
      blinkState,
      shoulderSway
    };
  }
}
