declare module '@studio-freight/lenis' {
    interface LenisOptions {
      smooth?: boolean;    // Add the 'smooth' property
      lerp?: number;       // Add the 'lerp' property
      direction?: 'vertical' | 'horizontal';  // Add the 'direction' property with valid values
    }
  
    export default class Lenis {
      constructor(options: LenisOptions);
      raf(time: number): void;
      destroy(): void;
    }
  }
  