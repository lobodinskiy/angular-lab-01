import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ItemsList } from '../items-list/items-list';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, ItemsList],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {
  title = 'Angular Lab 01';
}
