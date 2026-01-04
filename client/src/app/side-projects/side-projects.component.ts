import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { SideProject } from './side-project.model';

@Component({
  selector: 'app-side-projects',
  imports: [MatCardModule, MatButtonModule],
  templateUrl: './side-projects.component.html',
})
export class SideProjectsComponent implements OnInit {
  private readonly http = inject(HttpClient);
  private readonly dataUrl = 'assets/side-projects.json';

  readonly sideProjects: SideProject[] = [];

  ngOnInit(): void {
    this.http.get<SideProject[]>(this.dataUrl).subscribe((projects) => {
      this.sideProjects.push(...projects);
    });
  }
}
