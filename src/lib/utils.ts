/**
 * Utilitário de junção de classes CSS (Tailwind).
 * Concatena condicionalmente nomes de classes com o clsx.
 */
import { clsx, type ClassValue } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}