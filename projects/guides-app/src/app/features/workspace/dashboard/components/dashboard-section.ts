import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DashboardLoading } from './dashboard-loading';

@Component({ selector: 'gg-dashboard-section', imports: [RouterLink, DashboardLoading], templateUrl: './dashboard-section.html', styleUrl: './dashboard-section.css' })
export class DashboardSection {
    readonly title = input.required<string>(); readonly count = input<number | string>(); readonly description = input('');
    readonly link = input(''); readonly action = input('View all'); readonly loading = input(false);
    readonly query = input<Record<string, string> | null>(null);
    readonly icon = input('');
}
