import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';

import { Item } from '../shared/models/item.model';
import { DataService } from '../shared/services/data.service';

@Component({
  selector: 'app-item-details',
  standalone: true,
  imports: [NgIf, RouterLink],
  templateUrl: './item-details.html',
  styleUrl: './item-details.css',
})
export class ItemDetails implements OnInit {
  item?: Item;

  constructor(
    private route: ActivatedRoute,
    private dataService: DataService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.item = this.dataService.getItemById(id);
  }
}
