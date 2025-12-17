import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Item } from '../models/item.model';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  private items: Item[] = [
    { id: 1, title: 'Laptop', description: 'Powerful laptop for work', price: 1200 },
    { id: 2, title: 'Smartphone', description: 'Modern smartphone with large display', price: 800 },
    { id: 3, title: 'Headphones', description: 'Wireless noise-cancelling headphones', price: 250 },
  ];

  getItems(): Observable<Item[]> {
    return of(this.items);
  }

  getItemById(id: number): Item | undefined {
    return this.items.find(item => item.id === id);
  }

  addItem(item: { title: string; description: string; price: number }) {
    const newId = this.items.length
      ? Math.max(...this.items.map(i => i.id)) + 1
      : 1;

    this.items = [
      ...this.items,
      {
        id: newId,
        title: item.title,
        description: item.description,
        price: item.price,
      },
    ];
  }
}
