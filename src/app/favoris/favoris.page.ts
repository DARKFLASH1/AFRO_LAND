import { Component, OnInit } from '@angular/core';
import { FavoriteCountry, FavoritesService } from '../services/favorites.service';

@Component({
  selector: 'app-favoris',
  templateUrl: './favoris.page.html',
  styleUrls: ['./favoris.page.scss'],
  standalone: false,
})
export class FavorisPage implements OnInit {
  paysFavoris: FavoriteCountry[] = [];

  constructor(private favoritesService: FavoritesService) { }

  ngOnInit() {
    this.chargerFavoris();
  }

  ionViewWillEnter() {
    this.chargerFavoris();
  }

  chargerFavoris() {
    this.paysFavoris = this.favoritesService.getAll();
  }

  supprimerFavori(paysId: string) {
    this.favoritesService.remove(paysId);
    this.chargerFavoris();
  }

  imageErreur(event: Event) {
    const image = event.target as HTMLImageElement;
    if (image.dataset['fallbackApplied'] === 'true') return;
    image.dataset['fallbackApplied'] = 'true';
    image.src = 'assets/images/pays-placeholder.svg';
  }
}
