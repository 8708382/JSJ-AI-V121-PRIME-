export interface VisemeFrame {
  timeOffsetMs: number;
  phoneme: string;
  visemeSymbol: 'A' | 'O' | 'E' | 'I' | 'U' | 'M' | 'F' | 'neutral';
  mouthOpenFactor: number;
}

export class LipSync {
  mapTextToVisemes(text: string): VisemeFrame[] {
    const rawWords = text.toLowerCase().split(/\s+/);
    const visemes: VisemeFrame[] = [];
    let currentTime = 0;

    rawWords.forEach((word) => {
      // Create phonetic frames for each word for simulation
      const letters = word.split('');
      letters.forEach((char) => {
        let visemeSymbol: VisemeFrame['visemeSymbol'] = 'neutral';
        let mouthOpenFactor = 0.1;

        if (['a', 'h', 'y'].includes(char)) {
          visemeSymbol = 'A';
          mouthOpenFactor = 0.85;
        } else if (['o', 'u', 'w'].includes(char)) {
          visemeSymbol = 'O';
          mouthOpenFactor = 0.75;
        } else if (['e', 'i', 'c', 's', 'z'].includes(char)) {
          visemeSymbol = 'E';
          mouthOpenFactor = 0.55;
        } else if (['m', 'p', 'b'].includes(char)) {
          visemeSymbol = 'M';
          mouthOpenFactor = 0.02;
        } else if (['f', 'v'].includes(char)) {
          visemeSymbol = 'F';
          mouthOpenFactor = 0.25;
        }

        visemes.push({
          timeOffsetMs: currentTime,
          phoneme: char.toUpperCase(),
          visemeSymbol,
          mouthOpenFactor
        });

        currentTime += 45 + Math.floor(Math.random() * 20); // 45-65ms per symbol
      });

      // Add a neutral space between words
      visemes.push({
        timeOffsetMs: currentTime,
        phoneme: '_',
        visemeSymbol: 'neutral',
        mouthOpenFactor: 0.1
      });
      currentTime += 120; // 120ms word break
    });

    return visemes;
  }
}
