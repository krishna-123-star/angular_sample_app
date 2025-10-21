import { Component, OnInit, ViewChild } from '@angular/core';
import { AuthService } from '../../services/auth';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { OfferService } from '../../offer';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { TableComponent } from '../../shared/components/tables/table';
import { MatSidenavModule } from '@angular/material/sidenav'; // 👈 VERY IMPORTANT

interface Offer {
  id: string;
  offer_name: string;
  offer_number: number;
  coupon_code: string;
  offer_type: string;
  offer_on: string;
  offer_details: string;
  created_date: string;
  user_name: string;
  status: number;
}

@Component({
  selector: 'app-dashboar',
  imports: [CommonModule, MatToolbarModule,
    MatButtonModule,
    MatTableModule,
    MatToolbarModule,
    MatSidenavModule,
    MatButtonModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatListModule,
  MatIconModule,MatCardModule, TableComponent],
  templateUrl: './dashboar.html',
  styleUrl: './dashboar.css'
})
export class Dashboar implements OnInit {
displayedColumns: string[] = ['offer_name', 'coupon_code', 'offer_type', 'offer_details', 'created_date', 'user_name'];
  dataSource = new MatTableDataSource<Offer>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private offerService: OfferService, private authService: AuthService) {}

  ngOnInit(): void {
    this.fetchOffers();
  }

  fetchOffers() {
    this.offerService.getOffers().subscribe(
      data => {
        console.log('API Response:', data);
        this.dataSource.data = data;
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
      },
      error => {
        console.error('API Error:', error);
        alert('Error fetching offers. Check console.');
      }
    );
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  logout() {
    this.authService.logout();
    alert('Logged out!');
  }

  noop(){
    
  }
}