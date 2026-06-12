import { MapCacheService } from '../../services/map-cache-service.service';
import { Component, OnInit } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-maps',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './maps.component.html',
    styleUrls: ['./maps.component.css']
})
export class MapsComponent implements OnInit {
  mapUrl: SafeResourceUrl | null = null;
  constructor(private mapCacheService: MapCacheService, private sanitizer: DomSanitizer) { }
  ngOnInit(): void { setTimeout(() => { this.loadMapUrl(); }); }
  loadMapUrl(): void {
    const url = 'https://maps.google.com/maps?q=PUCIT%20Old%20Campus%20Lahore%20Pakistan&t=&z=14&ie=UTF8&iwloc=&output=embed';
    this.mapCacheService.setMapDetails(url);
    this.mapUrl = this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }
}
