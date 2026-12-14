// Craft: vanilla JS, no framework. Load craft.css + craft.js; everything is on window.Craft.
export type CraftStyle = 'outline' | 'bold' | 'duotone' | 'sketch';
export interface SvgOptions { size?: number; title?: string; ink?: string; knock?: string; duo?: string }
export interface ButtonOptions { style?: CraftStyle; size?: number; label?: string; className?: string; onClick?: (e: MouseEvent) => void }
export interface CraftApi {
  icons: string[];
  sets: Record<string, string[]>;
  styles: CraftStyle[];
  /** SVG markup, no sound. */
  svg(name: string, style?: CraftStyle, opt?: SvgOptions): string;
  /** Plays the icon's sound; animates `el` if given. Returns the sound's length in seconds. */
  play(name: string, el?: HTMLElement): number;
  /** A <button> that plays and moves on click. */
  button(name: string, opt?: ButtonOptions): HTMLButtonElement;
  /** Upgrades every [data-craft-icon] (with optional data-craft-style, data-craft-size). */
  mount(root?: ParentNode): void;
  meta(name: string): { name: string; motion: string; sound: string } | undefined;
  muted: boolean;
  /** 0–1, default 0.8 */
  volume: number;
}
declare global { interface Window { Craft: CraftApi } }
