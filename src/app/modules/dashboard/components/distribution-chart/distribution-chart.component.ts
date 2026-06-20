import { Component } from '@angular/core';

import {
  NgApexchartsModule,
  ApexChart,
  ApexNonAxisChartSeries,
  ApexResponsive,
  ApexLegend,
  ApexDataLabels,
  ApexPlotOptions
} from 'ng-apexcharts';

@Component({
  selector: 'app-distribution-chart',
  standalone: true,
  imports: [NgApexchartsModule],
  templateUrl: './distribution-chart.component.html',
  styleUrl: './distribution-chart.component.scss'
})
export class DistributionChartComponent {

  series: ApexNonAxisChartSeries = [
    40,
    30,
    20,
    10
  ];

  chart: ApexChart = {
    type: 'donut',
    height: 320,
    width: '100%',
    toolbar: {
      show: false
    },
    parentHeightOffset: 0
  };

  labels: string[] = [
    'Primaria',
    'Secundaria',
    'Inicial',
    'Otros'
  ];

  legend: ApexLegend = {
    position: 'bottom',
    horizontalAlign: 'center',
    fontSize: '13px'
  };

  dataLabels: ApexDataLabels = {
    enabled: true
  };

  plotOptions: ApexPlotOptions = {
    pie: {
      customScale: 0.9,
      donut: {
        size: '68%',
        labels: {
          show: true,
          total: {
            show: true,
            label: 'Total',
            formatter: () => '15,000'
          }
        }
      }
    }
  };

  responsive: ApexResponsive[] = [
    {
      breakpoint: 768,
      options: {
        chart: {
          height: 280,
          width: '100%'
        },
        plotOptions: {
          pie: {
            customScale: 0.78,
            donut: {
              size: '65%'
            }
          }
        },
        legend: {
          position: 'bottom',
          horizontalAlign: 'center'
        },
        dataLabels: {
          enabled: false
        }
      }
    },
    {
      breakpoint: 480,
      options: {
        chart: {
          height: 260,
          width: '100%'
        },
        plotOptions: {
          pie: {
            customScale: 0.72,
            donut: {
              size: '64%'
            }
          }
        },
        legend: {
          position: 'bottom',
          horizontalAlign: 'center'
        },
        dataLabels: {
          enabled: false
        }
      }
    }
  ];

}