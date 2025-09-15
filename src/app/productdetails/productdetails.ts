import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-productdetails',
  imports: [RouterModule,CommonModule],
  templateUrl: './productdetails.html',
  styleUrl: './productdetails.css'
})
export class Productdetails implements OnInit{
  productId: Number | null = null;
  product: any | null = null;


  products = [
      {id:1, name:"Dubai Chocolate", price:"P900", kCal:"100kg", expiration:"August 12, 2025"},
      {id:2, name:"Strawberry Chocolate", price:"P600", kCal:"90kg", expiration:"August 12, 2025"},
      {id:3, name:"Ube Chocolate", price:"P200", kCal:"80kg", expiration:"August 14, 2025"},
      {id:4, name:"White Chocolate", price:"P100", kCal:"20kg", expiration:"May 12, 2025"},
      {id:5, name:"Dark Chocolate", price:"P800", kCal:"50kg", expiration:"June 21, 2025"}
    ]

constructor ( private route: ActivatedRoute){}

ngOnInit(){
  this.productId = Number(this.route.snapshot.paramMap.get('id'));
  this.product = this.products.find(p => p.id === this.productId);
}

}
