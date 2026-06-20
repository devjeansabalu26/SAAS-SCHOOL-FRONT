import { Component } from '@angular/core';

import {
  NgApexchartsModule,
  ApexAxisChartSeries,
  ApexChart,
  ApexXAxis,
  ApexYAxis,
  ApexStroke,
  ApexDataLabels,
  ApexLegend,
  ApexResponsive,
  ApexPlotOptions,
  ApexGrid
} from 'ng-apexcharts';

@Component({
  selector: 'app-enrollment-chart',
  standalone: true,
  imports: [NgApexchartsModule],
  templateUrl: './enrollment-chart.component.html',
  styleUrl: './enrollment-chart.component.scss'
})
export class EnrollmentChartComponent {

  chartSeries: ApexAxisChartSeries = [
    {
      name: 'Este año',
      data: [
        3800,
        4000,
        4500,
        5400,
        7200,
        6100,
        5800,
        6000,
        6200,
        4000,
        5000,
        3500
      ]
    },
    {
      name: 'Año pasado',
      data: [
        5400,
        3200,
        5500,
        6400,
        5000,
        4300,
        5100,
        3300,
        4200,
        5200,
        3300,
        5000
      ]
    }
  ];

  chart: ApexChart = {
    type: 'bar',
    height: 360,
    width: '100%',
    toolbar: {
      show: false
    },
    parentHeightOffset: 0
  };

  plotOptions: ApexPlotOptions = {
    bar: {
      columnWidth: '45%',
      borderRadius: 4
    }
  };

  xaxis: ApexXAxis = {
    categories: [
      'Ene',
      'Feb',
      'Mar',
      'Abr',
      'May',
      'Jun',
      'Jul',
      'Ago',
      'Sep',
      'Oct',
      'Nov',
      'Dic'
    ],
    labels: {
      style: {
        fontSize: '12px'
      }
    }
  };

  yaxis: ApexYAxis = {
    labels: {
      style: {
        fontSize: '12px'
      }
    }
  };

  stroke: ApexStroke = {
    width: 2
  };

  dataLabels: ApexDataLabels = {
    enabled: false
  };

  legend: ApexLegend = {
    position: 'top',
    horizontalAlign: 'center',
    fontSize: '13px'
  };

  grid: ApexGrid = {
    borderColor: 'rgba(148, 163, 184, .25)',
    strokeDashArray: 0
  };

  responsive: ApexResponsive[] = [
    {
      breakpoint: 768,
      options: {
        chart: {
          height: 320
        },
        plotOptions: {
          bar: {
            columnWidth: '55%'
          }
        },
        legend: {
          position: 'top'
        }
      }
    },
    {
      breakpoint: 480,
      options: {
        chart: {
          height: 300
        },
        plotOptions: {
          bar: {
            columnWidth: '60%'
          }
        },
        xaxis: {
          labels: {
            rotate: -45
          }
        }
      }
    }
  ];


  
}