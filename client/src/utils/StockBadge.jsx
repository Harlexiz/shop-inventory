

export default function StockBadge({ quantity, threshold }) {
    if (quantity === 0) return (
        <span style={{ padding: "2px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600, background: "#fef2f2", color: "#dc2626", border: "1px solid #fecaca" }}>Out of stock</span>
    );
    if (quantity <= threshold) return (
        <span style={{ padding: "2px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600, background: "#fffbeb", color: "#d97706", border: "1px solid #fde68a" }}>Low stock</span>
    );
    return (
        <span style={{ padding: "2px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600, background: "#f0fdf4", color: "#16a34a", border: "1px solid #bbf7d0" }}>In stock</span>
    );

}
