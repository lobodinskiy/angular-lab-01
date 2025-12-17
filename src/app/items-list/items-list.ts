import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ItemCard } from '../item-card/item-card';
import { Item } from '../shared/models/item.model';


@Component({
  selector: 'app-items-list',
  standalone: true,
  imports: [ItemCard, NgFor, FormsModule],

  templateUrl: './items-list.html',
  styleUrl: './items-list.css',
})
export class ItemsList {

  searchText = '';

  items: Item[] = [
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

  get filteredItems(): Item[] {
    return this.items.filter(item =>
      item.title.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  onItemSelected(item: Item) {
    console.log('Selected item:', item);
  }
}
