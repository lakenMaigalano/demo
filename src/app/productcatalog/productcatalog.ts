import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-productcatalog',
  imports: [CommonModule, RouterModule],
  templateUrl: './productcatalog.html',
  styleUrl: './productcatalog.css'
})
export class Productcatalog {
    products = [
      {id:1, name:"Dubai Chocolate", price:"P900", kCal:"100kg", expiration:"August 12, 2025"},
      {id:2, name:"Strawberry Chocolate", price:"P600", kCal:"90kg", expiration:"August 12, 2025"},
      {id:3, name:"Ube Chocolate", price:"P200", kCal:"80kg", expiration:"August 14, 2025"},
      {id:4, name:"White Chocolate", price:"P100", kCal:"20kg", expiration:"May 12, 2025"},
      {id:5, name:"Dark Chocolate", price:"P800", kCal:"50kg", expiration:"June 21, 2025"}




    ]
}
