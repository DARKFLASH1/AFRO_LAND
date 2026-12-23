import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Share } from '@capacitor/share';
import { Subscription } from 'rxjs';
import { FavoritesService } from '../services/favorites.service';
import { INFOS_PAYS, PaysInfo } from '../data/pays.data';

@Component({
  selector: 'app-pays',
  templateUrl: './pays.page.html',
  styleUrls: ['./pays.page.scss'],
  standalone: false,
})
export class PaysPage implements OnInit, OnDestroy {
  paysId: string = '';
  pays: PaysInfo | undefined;
  chargement: boolean = true;
  isFavoris: boolean = false;
  selectedImage: string | null = null;
  isImageModalOpen: boolean = false;
  private routeSubscription?: Subscription;

  private readonly infosPays = INFOS_PAYS;

  activeSegment: string = 'general';

  constructor(
    private route: ActivatedRoute,
    private favoritesService: FavoritesService
  ) { }

  ngOnInit() {
    this.routeSubscription = this.route.paramMap.subscribe(params => {
      this.paysId = params.get('id') ?? '';
      this.activeSegment = 'general';
      this.selectedImage = null;
      this.isImageModalOpen = false;
      this.chargerInfosPays();
    });
  }

  ngOnDestroy() {
    this.routeSubscription?.unsubscribe();
  }
  defilerVersSection(s: string) { const e = document.getElementById(s); if (e) e.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  getImagePrincipale() { return this.pays?.drapeaux?.[0] || 'assets/images/pays-placeholder.svg'; }
  formaterLangues() { if (!this.pays?.culture?.languages) return 'Non spécifié'; return Array.isArray(this.pays.culture.languages) ? this.pays.culture.languages.join(', ') : this.pays.culture.languages; }
  chargerInfosPays() {
    this.chargement = true;
    this.pays = this.infosPays[this.paysId];
    this.isFavoris = !!this.pays && this.favoritesService.isFavorite(this.paysId);
    this.chargement = false;
  }
  async partager() {
    if (!this.pays) return;
    const m = `🌍 Découvrez ${this.pays.name} !\n\n📌 Capitale : ${this.pays.capital}\n👥 Population : ${this.pays.population}\n📍 Région : ${this.pays.region}`;
    try {
      await Share.share({ title: `${this.pays.name} - Infos`, text: m });
    } catch {
      try {
        await navigator.clipboard.writeText(m);
      } catch {
        console.error('Le partage et la copie des informations ont échoué.');
      }
    }
  }
  ajouterFavoris() {
    if (!this.pays || !this.paysId) return;
    this.isFavoris = this.favoritesService.toggle({
      id: this.paysId,
      name: this.pays.name,
      capital: this.pays.capital || '',
      region: this.pays.region || '',
      image: this.getImagePrincipale()
    });
  }
  getTitreSite(s: string) { return s.split(' - ')[0]; }
  getDescriptionSite(s: string) { const p = s.split(' - '); return p.length > 1 ? p[1] : ''; }
  getImageSite(i: number) { return this.pays?.images?.[i] || 'assets/images/pays-placeholder.svg'; }
  imageErreur(event: Event) {
    const image = event.target as HTMLImageElement;
    if (image.dataset['fallbackApplied'] === 'true') return;
    image.dataset['fallbackApplied'] = 'true';
    image.src = 'assets/images/pays-placeholder.svg';
  }
  onSegmentChange(e: any) { this.activeSegment = e.detail.value; }
  openImage(url: string) { this.selectedImage = url; this.isImageModalOpen = true; }
  closeImage() { this.isImageModalOpen = false; setTimeout(() => this.selectedImage = null, 300); }
  ouvrirModalImage(i: number) { const url = this.getImageSite(i); this.openImage(url); }
}

