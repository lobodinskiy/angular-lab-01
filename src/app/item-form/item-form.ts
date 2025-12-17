import { Component } from '@angular/core';
import { NgIf } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { DataService } from '../shared/services/data.service';

@Component({
  selector: 'app-item-form',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './item-form.html',
  styleUrl: './item-form.css',
})
export class ItemForm {
  form = new FormGroup({
    title: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(2)] }),
    description: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(5)] }),
    price: new FormControl<number | null>(null, { validators: [Validators.required, Validators.min(1)] }),
  });

  constructor(private dataService: DataService, private router: Router) {}

  get title() { return this.form.controls.title; }
  get description() { return this.form.controls.description; }
  get price() { return this.form.controls.price; }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const v = this.form.getRawValue();

    this.dataService.addItem({
      title: v.title,
      description: v.description,
      price: Number(v.price),
    });

    this.router.navigate(['/items']);
  }
}
