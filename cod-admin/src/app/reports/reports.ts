import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

interface Report {
  id: number;
  name: string;
  type: string;
  created_at: string;
  status: string;
}

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule],
  templateUrl: './reports.html',
  styleUrls: ['./reports.css']
})
export class Reports implements OnInit {
  dataSource = {
    data: [
      { id: 1, name: 'Monthly Summary', type: 'Finance', created_at: '2025-10-20', status: 'Completed' },
      { id: 2, name: 'Sales Overview', type: 'Sales', created_at: '2025-10-19', status: 'Pending' },
      { id: 3, name: 'User Engagement', type: 'Marketing', created_at: '2025-10-18', status: 'Completed' },
      { id: 4, name: 'Inventory Report', type: 'Operations', created_at: '2025-10-17', status: 'Pending' },
      { id: 5, name: 'Performance Metrics', type: 'HR', created_at: '2025-10-16', status: 'Completed' }
    ]
  };

  ngOnInit(): void {}
}
