import { AfterViewInit, Component, ElementRef, ViewChild, signal } from '@angular/core';
import { travelPlaces, type TravelPlace } from './travel-data';

const VISITED_PLACES_STORAGE_KEY = 'travel-map-visited-places';

declare global {
  interface Window {
    L?: {
      map: (element: HTMLElement, options?: Record<string, unknown>) => TravelLeafletMap;
      tileLayer: (
        urlTemplate: string,
        options?: Record<string, unknown>,
      ) => { addTo(map: TravelLeafletMap): void };
      marker: (coords: [number, number]) => TravelLeafletMarker;
    };
  }
}

interface TravelLeafletMap {
  setView(coords: [number, number], zoom: number): TravelLeafletMap;
}

interface TravelLeafletMarker {
  addTo(map: TravelLeafletMap): TravelLeafletMarker;
  bindTooltip(content: string): TravelLeafletMarker;
  on(eventName: string, handler: () => void): TravelLeafletMarker;
}

@Component({
  selector: 'app-root',
  imports: [],
  template: `
    <main class="page">
      <section class="hero">
        <p class="eyebrow">Travel</p>
        <h1>Places to visit.</h1>
      </section>

      <section class="map-layout">
        <div class="map-card">
          <div class="map-frame" #mapContainer></div>
        </div>

        <aside class="details-card">
          <p class="details-eyebrow">Selected place</p>
          <div class="details-heading">
            <h2>
              {{ selectedPlace().name }}
              @if (isVisited(selectedPlace().id)) {
                <span class="visited-check" aria-label="Visited">✓</span>
              }
            </h2>
            <button class="visited-toggle" type="button" (click)="toggleVisited(selectedPlace().id)">
              {{ isVisited(selectedPlace().id) ? 'Visited' : 'Mark visited' }}
            </button>
          </div>
          <p class="details-country">{{ selectedPlace().country }}</p>

          @if (selectedPlace().itinerary) {
            <div class="details-block">
              <p class="details-label">Itinerary</p>
              <ul class="details-list">
                @for (item of selectedPlace().itinerary!; track item.label) {
                  <li>
                    @if (item.url) {
                      <a class="details-link" [href]="item.url" target="_blank" rel="noreferrer">
                        {{ item.label }}
                      </a>
                    } @else {
                      {{ item.label }}
                    }
                  </li>
                }
              </ul>
            </div>
          }

          @if (selectedPlace().date) {
            <div class="details-block">
              <p class="details-label">Date</p>
              <p>{{ formatPlannedVisit(selectedPlace().date!) }}</p>
            </div>
          }

          @if (selectedPlace().placeToStay) {
            <div class="details-block">
              <p class="details-label">Place to stay</p>
              @if (isUrl(selectedPlace().placeToStay!)) {
                <p>
                  <a
                    class="details-link"
                    [href]="selectedPlace().placeToStay!"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {{ selectedPlace().placeToStay }}
                  </a>
                </p>
              } @else {
                <p>{{ selectedPlace().placeToStay }}</p>
              }
            </div>
          }

          @if (selectedPlace().vibe) {
            <div class="details-block">
              <p class="details-label">Vibe</p>
              <p>{{ selectedPlace().vibe }}</p>
            </div>
          }

          <div class="place-list">
            <p class="details-label">Pinned places</p>
            @for (place of places; track place.id) {
              <button
                class="place-chip"
                type="button"
                [class.active]="selectedPlace().id === place.id"
                [class.visited]="isVisited(place.id)"
                (click)="focusPlace(place)"
              >
                @if (isVisited(place.id)) {
                  <span class="chip-check" aria-hidden="true">✓</span>
                }
                {{ place.name }}
              </button>
            }
          </div>
        </aside>
      </section>
    </main>
  `,
  styles: [],
})
export class App implements AfterViewInit {
  @ViewChild('mapContainer', { static: true }) private readonly mapContainer?: ElementRef<HTMLElement>;

  private map?: TravelLeafletMap;
  protected readonly places = travelPlaces;
  protected readonly selectedPlace = signal<TravelPlace>(travelPlaces[0]);
  protected readonly visitedPlaceIds = signal<string[]>(this.loadVisitedPlaceIds());

  ngAfterViewInit() {
    const mapElement = this.mapContainer?.nativeElement;
    const leaflet = window.L;

    if (!mapElement || !leaflet) {
      return;
    }

    this.map = leaflet.map(mapElement, {
      zoomControl: true,
    }).setView([50.8, 9.8], 5);

    leaflet
      .tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 18,
        attribution: '&copy; OpenStreetMap contributors',
      })
      .addTo(this.map);

    for (const place of this.places) {
      leaflet
        .marker([place.lat, place.lng])
        .addTo(this.map)
        .bindTooltip(place.name)
        .on('click', () => this.focusPlace(place));
    }
  }

  protected focusPlace(place: TravelPlace) {
    this.selectedPlace.set(place);
    this.map?.setView([place.lat, place.lng], 6);
  }

  protected isVisited(placeId: string) {
    return this.visitedPlaceIds().includes(placeId);
  }

  protected toggleVisited(placeId: string) {
    const visitedPlaceIds = this.visitedPlaceIds();
    const nextVisitedPlaceIds = visitedPlaceIds.includes(placeId)
      ? visitedPlaceIds.filter((id) => id !== placeId)
      : [...visitedPlaceIds, placeId];

    this.visitedPlaceIds.set(nextVisitedPlaceIds);
    this.saveVisitedPlaceIds(nextVisitedPlaceIds);
  }

  protected formatPlannedVisit(value: string) {
    const rangeMatch = value.match(/^(\d{4}-\d{2}-\d{2})\s+to\s+(\d{4}-\d{2}-\d{2})$/);
    if (rangeMatch) {
      return `${this.formatSingleDate(rangeMatch[1])} to ${this.formatSingleDate(rangeMatch[2])}`;
    }

    return this.formatSingleDate(value);
  }

  protected isUrl(value: string) {
    return /^https?:\/\//i.test(value);
  }

  private loadVisitedPlaceIds() {
    if (typeof localStorage === 'undefined') {
      return [];
    }

    const storedValue = localStorage.getItem(VISITED_PLACES_STORAGE_KEY);
    if (!storedValue) {
      return [];
    }

    try {
      const parsedValue = JSON.parse(storedValue);
      return Array.isArray(parsedValue)
        ? parsedValue.filter((value): value is string => typeof value === 'string')
        : [];
    } catch {
      return [];
    }
  }

  private saveVisitedPlaceIds(placeIds: string[]) {
    if (typeof localStorage === 'undefined') {
      return;
    }

    localStorage.setItem(VISITED_PLACES_STORAGE_KEY, JSON.stringify(placeIds));
  }

  private formatSingleDate(value: string) {
    if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      const date = new Date(`${value}T00:00:00`);
      return date.toLocaleDateString('en-GB', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
    }

    if (/^\d{4}-\d{2}$/.test(value)) {
      const [year, month] = value.split('-').map(Number);
      const date = new Date(year, month - 1, 1);
      return date.toLocaleDateString('en-GB', {
        year: 'numeric',
        month: 'long',
      });
    }

    return value;
  }
}
