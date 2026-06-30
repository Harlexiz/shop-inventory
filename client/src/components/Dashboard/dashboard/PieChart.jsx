
import { useRef, useEffect } from "react";
import { Chart, ArcElement, Tooltip, Legend, DoughnutController } from "chart.js";
import { useStockMovementChart } from '../../../hooks/stockHooks';

Chart.register(ArcElement, Tooltip, Legend, DoughnutController);

const COLORS = {
    sale: "#dc2626",
    restock: "#16a34a",
    damage: "#d97706",
  
};

function normalise(raw) {
    return [
        { label: "Sales", value: raw.sale ?? 0, color: COLORS.sale },
        { label: "Restock", value: raw.restock ?? 0, color: COLORS.restock },
        { label: "Damage", value: raw.damage ?? 0, color: COLORS.damage },
        
    ];
}


export default function PieChart({shopID}) {
    const canvasRef = useRef(null);
    const chartRef = useRef(null);

    const { raw } = useStockMovementChart({currentShop: shopID})

    console.log("Raw s ", raw)

    // Fetch data from Backend

    const data = raw ? normalise(raw) : [];
    const total = data.reduce((s, d) => s + d.value, 0);

    useEffect(() => {
        if (!canvasRef.current) return;
        chartRef.current = new Chart(canvasRef.current, {
            type: "doughnut",
            data: {
                labels: [],
                datasets: [{
                    data: [],
                    backgroundColor: [],
                    borderColor: "#ffffff",
                    borderWidth: 3,
                    hoverOffset: 10,
                }],
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: "62%",
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        callbacks: {
                            label: (ctx) => {
                                const val = ctx.parsed;
                                const t = ctx.dataset.data.reduce((a, b) => a + b, 0);
                                const pct = t > 0 ? Math.round(val / t * 100) : 0;
                                return `  ${val.toLocaleString()} units (${pct}%)`;
                            },
                        },
                    },
                },
            },
        });
        return () => chartRef.current?.destroy();
    }, []);

    useEffect(() => {
        if (!chartRef.current || !data.length) return;
        chartRef.current.data.labels = data.map(d => d.label);
        chartRef.current.data.datasets[0].data = data.map(d => d.value);
        chartRef.current.data.datasets[0].backgroundColor = data.map(d => d.color);
        chartRef.current.update();
    }, [data]);




    // if (isError) return (
    //     <div style={{ textAlign: "center", padding: "2rem" }}>
    //         <p style={{ color: "#e34948", fontSize: 14, marginBottom: 10 }}>{error.message}</p>
    //         <button onClick={() => refetch()} style={{ padding: "6px 16px", borderRadius: 6, border: "0.5px solid #c3c2b7", cursor: "pointer", fontSize: 13 }}>
    //             Retry
    //         </button>
    //     </div>
    // );





    return (
        <div className="w-full max-w-sm mx-auto py-4">
            <h2 className="font-semibold text-center my-2">Stock Movements</h2>
            {/* Chart */}
            <div className="relative w-full h-50 ">
                <canvas
                    ref={canvasRef}
                    role="img"
                    aria-label="Doughnut chart showing inventory stock movement: Sales, Restock, Damage, Adjustment"
                />
            </div>

            {/* Legend */}
            <div className=" mt-4 ">
                {data.map(d => (
                    <div key={d.label} className="flex gap-2 w-40 mx-auto ">
                        <span className="flex items-center gap-1.5 text-sm text-gray-500 w-30">
                            <span
                                className="w-2.5 h-2.5 rounded-sm shrink-0"
                                style={{ backgroundColor: d.color }}
                            />
                            {d.label}
                        </span>
                        <strong className="font-medium text-gray-800">
                            {d.value}
                        </strong>
                    </div>
                ))}
            </div>

        </div>
    )
}
