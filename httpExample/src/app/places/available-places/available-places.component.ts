import { Component, signal, inject, DestroyRef } from '@angular/core';

import { Place } from '../place.model';
import { PlacesComponent } from '../places.component';
import { PlacesContainerComponent } from '../places-container/places-container.component';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs';
import { PlacesService } from '../places.service';

@Component({
  selector: 'app-available-places',
  standalone: true,
  templateUrl: './available-places.component.html',
  styleUrl: './available-places.component.css',
  imports: [PlacesComponent, PlacesContainerComponent],
})
export class AvailablePlacesComponent {
  places = signal<Place[] | undefined>(undefined);
  private http = inject(HttpClient);
  private isFetching = signal(false);
  private destroyRef = inject(DestroyRef)
  error = signal('');
  private placesService = inject(PlacesService);


  ngOnInit() {
    this.isFetching.set(true);
    const subscription = this.http.get<{places: Place[]}>('http://localhost:3000/places')
    .pipe(
      map((response) => response.places)
    )
    .subscribe({
      next: (places) => {
        this.places.set(places);
        console.log(places);
        //console.log(response.body?.places);
      },
      error: (error) => {
        this.error.set('Failed to fetch places. Please try again later.');
        console.error('Error fetching places:', error);
      },
      complete: () => {
        this.isFetching.set(false);
      }
    });

    this.destroyRef.onDestroy(() => {
      // Clean up any subscriptions or resources here if needed
      subscription.unsubscribe();
    });
  }

  onSelectPlace(selectedPlace: Place) {
    const subscription = this.placesService.addPlaceToUserPlaces(selectedPlace.id).subscribe({
      next: (resData) => console.log(resData),
    });

    this.destroyRef.onDestroy(() => {
      subscription.unsubscribe();
    });
  }
}
