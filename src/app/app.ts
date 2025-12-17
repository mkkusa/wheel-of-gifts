import { Component, ElementRef, OnInit, signal, ViewChild } from '@angular/core';
import { Wheel } from 'spin-wheel-ts';
import { RouterOutlet } from "@angular/router";
@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  @ViewChild('wheelContainer', { static: true }) wheelContainer!: ElementRef;

  protected readonly title = signal('Random Prize Wheel Spinner');
  protected winner = signal('');
  protected prizeWon = signal<string | undefined>('');

  props = {

    items: [
      {
        label: 'VIP Membership',
        labelColor: '#fff',
        backgroundColor: '#4e0ba7',
        image: 'vip.png',
        imageScale: 0.20,
        imageRadius: 0.5
      },
      {
        label: 'Fuel Discount 50%',
        labelColor: '#fff',
        backgroundColor: '#0b64a7',
        image: 'discount.png',
        imageScale: 0.15,
        imageRadius: 0.5
      },
      {
        label: 'Car Wash',
        labelColor: '#fff',
        backgroundColor: '#64a70b',
        image: 'carwash.png',
        imageScale: 0.4,
        imageRadius: 0.5
      },
      {
        label: 'Fuel Voucher 100 Gel',
        labelColor: '#fff',
        backgroundColor: '#a79c0b',
        image: 'fuelvoucher.png',
        imageScale: 0.17,
        imageRadius: 0.5
      },
      {
        label: 'Car Phone holder',
        labelColor: '#fff',
        backgroundColor: '#a70b64',
        image: 'phoneHolder.png',
        imageScale: 0.4,
        imageRadius: 0.5
      },

    ],
    borderWidth: 10,
    itemLabelColors: ['#ffffff'],
    itemLabelFontSizeMax: 36,
    itemLabelRotation: 90,
    itemLabelAlign: 'center',
    borderColor: 'darkred',
    labelColor: '#fff',
    textColor: '#000000',
    pointerAngle: 0,
    rotationResistance: -50,
    itemLabelBaselineOffset: -0.3,
    itemLabelStrokeWidth: 1,
    itemLabelStrokeColor: '#000000',
  }

  wheel: Wheel | null = null;

  ngOnInit(): void {
    this.initializeWheel();
  }

  initializeWheel() {
    if (this.wheel) {
      return;
    }

    const container = this.wheelContainer.nativeElement;
    this.wheel = new Wheel(container, this.props as any);
    this.wheel.init(this.props as any);

    this.wheel.onRest = (event: any) => {
      this.prizeWon.update(() => this.wheel?.items[event.currentIndex].label);
    };

  }

  spin() {
    this.wheel?.spin(Math.floor(Math.random() * 500));
  }
}