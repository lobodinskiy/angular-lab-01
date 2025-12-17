import { Component } from '@angular/core';
import { ItemsList } from './items-list/items-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ItemsList],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
