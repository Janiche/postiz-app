'use client';

import { FC, useEffect, useMemo, useRef } from 'react';
import DrawChart from 'chart.js/auto';
import useCookie from 'react-use-cookie';
import { useT } from '@gitroom/react/translation/get.transation.service.client';
import {
  AnalyticsMetric,
  formatMetric,
} from '@gitroom/frontend/components/platform-analytics/analytics.metric';

// The part of the audience still watching along the video, styled like the
// day by day chart: the video's length on one axis, the audience on the other
export const AnalyticsRetention: FC<{
  metric: AnalyticsMetric;
  className?: string;
}> = ({ metric, className }) => {
  const t = useT();
  const [mode] = useCookie('mode', 'dark');
  const ref = useRef<HTMLCanvasElement>(null);

  const points = useMemo(
    () =>
      (metric.curve || []).map((point) => ({
        position: `${Math.round(point.position * 100)}%`,
        value: Number(point.total) || 0,
      })),
    [metric]
  );

  useEffect(() => {
    if (!ref.current) {
      return;
    }

    const dark = mode === 'dark';
    const text = dark ? '#999999' : '#777b7f';
    const grid = dark ? '#2b2b2b' : '#e7e9eb';
    // the values are 0-1 parts of the audience
    const format = (value: number, compact = true) =>
      formatMetric(value, { ratio: true }, compact);

    const chart = new DrawChart(ref.current, {
      type: 'line',
      data: {
        labels: points.map((point) => point.position),
        datasets: [
          {
            label: t('analytics_audience_retention', 'Audience retention'),
            data: points.map((point) => point.value),
            borderColor: '#ff2a1f',
            borderWidth: 2,
            // the fill fades over the chart area, known once the chart is laid out
            backgroundColor(context) {
              const { ctx, chartArea } = context.chart;
              if (!chartArea) {
                return 'transparent';
              }
              const gradient = ctx.createLinearGradient(
                0,
                chartArea.top,
                0,
                chartArea.bottom
              );
              gradient.addColorStop(0, 'rgba(255, 42, 31, 0.15)');
              gradient.addColorStop(1, 'rgba(255, 42, 31, 0)');
              return gradient;
            },
            fill: true,
            tension: 0.3,
            pointRadius: 0,
            pointHoverRadius: 4,
            pointHoverBackgroundColor: '#ff2a1f',
            pointHoverBorderColor: dark ? '#1e1d1d' : '#ffffff',
            pointHoverBorderWidth: 2,
          },
        ],
      },
      options: {
        maintainAspectRatio: false,
        responsive: true,
        animation: false,
        interaction: {
          mode: 'index',
          intersect: false,
        },
        scales: {
          x: {
            grid: { display: false },
            border: { display: false },
            ticks: {
              color: text,
              maxTicksLimit: 6,
              maxRotation: 0,
            },
          },
          y: {
            beginAtZero: true,
            grid: { color: grid },
            border: { display: false },
            ticks: {
              color: text,
              maxTicksLimit: 5,
              callback(value) {
                return format(Number(value));
              },
            },
          },
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: dark ? '#1e1d1d' : '#ffffff',
            titleColor: dark ? '#ffffff' : '#000000',
            bodyColor: dark ? '#9c9c9c' : '#777b7f',
            borderColor: grid,
            borderWidth: 1,
            padding: 10,
            cornerRadius: 8,
            displayColors: false,
            callbacks: {
              label(item) {
                return `${item.dataset.label}: ${format(
                  Number(item.raw),
                  false
                )}`;
              },
            },
          },
        },
      },
    });

    return () => chart.destroy();
  }, [points, mode, t]);

  return (
    <div className="flex flex-col gap-[12px]">
      <div className="font-[600] text-[15px]">
        {t('analytics_audience_retention', 'Audience retention')}
      </div>
      <div className={className || 'h-[220px]'}>
        <canvas ref={ref} />
      </div>
    </div>
  );
};
