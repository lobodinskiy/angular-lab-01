import { NgFor } from '@angular/common';
import { ItemCard } from '../item-card/item-card';
import { Component } from '@angular/core';
import { Item } from '../shared/models/item.model';

@Component({
  selector: 'app-items-list',
  imports: [ItemCard, NgFor],
  templateUrl: './items-list.html',
  styleUrl: './items-list.css',
})
export class ItemsList {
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
}
