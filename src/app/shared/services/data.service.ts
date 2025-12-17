import { Injectable } from '@angular/core';
import { Item } from '../models/item.model';
import { BehaviorSubject, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataService {

  private items: Item[] = [
    {
      id: 1,
      title: 'Laptop',
      description: 'Powerful laptop for work',
      price: 1200,
    },
    {
      id: 2,
      title: 'Smartphone',
      description: 'Modern smartphone with large display',
      price: 800,
    },
    {
      id: 3,
      title: 'Headphones',
      description: 'Wireless noise-cancelling headphones',
      price: 250,
    },
  ];

  private itemsSubject = new BehaviorSubject<Item[]>(this.items);

  items$ = this.itemsSubject.asObservable();

  getItems(): Observable<Item[]> {
    return of(this.items);
  }

  filterItems(search: string) {
    const filtered = this.items.filter(item =>
      item.title.toLowerCase().includes(search.toLowerCase())
    );
    this.itemsSubject.next(filtered);
  }
}
