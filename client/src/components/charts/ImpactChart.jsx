import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { CHART_COLORS } from '../../utils/constants';

ChartJS.register(ArcElement, Tooltip, Legend);

const ImpactChart = ({ typeBreakdown = [] }) => {
  const labels = typeBreakdown.map(t => t._id);
  const values = typeBreakdown.map(t => t.totalWeight);

  const data = {
    labels,
    datasets: [{
      data: values,
      backgroundColor: CHART_COLORS.slice(0, labels.length),
      borderColor: 'rgba(15, 23, 42, 0.8)',
      borderWidth: 2,
      hoverOffset: 8
    }]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '65%',
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#94a3b8',
          usePointStyle: true,
          pointStyle: 'circle',
          padding: 16,
          font: { size: 11 }
        }
      },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.9)',
        borderColor: 'rgba(148, 163, 184, 0.2)',
        borderWidth: 1,
        titleColor: '#fff',
        bodyColor: '#cbd5e1',
        padding: 12,
        cornerRadius: 8,
        callbacks: {
          label: (ctx) => ` ${ctx.label}: ${ctx.parsed} kg`
        }
      }
    }
  };

  return (
    <div className="glass rounded-xl border border-white/10 p-5">
      <h3 className="text-lg font-semibold text-white mb-4">Plastic Type Breakdown</h3>
      <div className="h-64">
        {typeBreakdown.length > 0 ? (
          <Doughnut data={data} options={options} />
        ) : (
          <div className="h-full flex items-center justify-center text-slate-500">No data yet</div>
        )}
      </div>
    </div>
  );
};

export default ImpactChart;
