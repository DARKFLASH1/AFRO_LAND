import { Injectable } from '@angular/core';

export interface FavoriteCountry {
  id: string;
  name: string;
  capital: string;
  region: string;
  image: string;
}

@Injectable({ providedIn: 'root' })
export class FavoritesService {
  private readonly storageKey = 'favoris';

  getAll(): FavoriteCountry[] {
    try {
      const stored: unknown = JSON.parse(localStorage.getItem(this.storageKey) || '[]');
      if (!Array.isArray(stored)) return [];

      return stored
        .filter((item): item is Record<string, unknown> => !!item && typeof item === 'object')
        .filter(item => typeof item['id'] === 'string' && typeof item['name'] === 'string')
        .map(item => ({
          id: item['id'] as string,
          name: item['name'] as string,
          capital: typeof item['capital'] === 'string' ? item['capital'] : '',
          region: typeof item['region'] === 'string' ? item['region'] : '',
          image: typeof item['image'] === 'string'
            ? item['image']
            : typeof item['drapeaux'] === 'string'
              ? item['drapeaux']
              : Array.isArray(item['drapeaux']) && typeof item['drapeaux'][0] === 'string'
                ? item['drapeaux'][0]
                : 'assets/images/pays-placeholder.svg'
        }));
    } catch (error) {
      console.error('Impossible de lire les pays favoris.', error);
      return [];
    }
  }

  isFavorite(id: string): boolean {
    return this.getAll().some(country => country.id === id);
  }

  toggle(country: FavoriteCountry): boolean {
    const favorites = this.getAll();
    const index = favorites.findIndex(item => item.id === country.id);

    if (index >= 0) {
      favorites.splice(index, 1);
      this.save(favorites);
      return false;
    }

    this.save([...favorites, country]);
    return true;
  }

  remove(id: string): void {
    this.save(this.getAll().filter(country => country.id !== id));
  }

  private save(favorites: FavoriteCountry[]): void {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(favorites));
    } catch (error) {
      console.error('Impossible d’enregistrer les pays favoris.', error);
    }
  }
}
