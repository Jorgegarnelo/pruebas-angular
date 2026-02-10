import { Component, Input, OnInit } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
@Component({
  selector: 'app-total',
  imports: [CurrencyPipe],
  templateUrl: './total.html',
  styleUrl: './total.css',
})
export class Total implements OnInit {

  @Input() total: number = 0;
  @Input() mensaje: string = '';

  ngOnInit(): void {

  }
}
