import React from "react";

function ProductCard({ title, price }: { title: string, price: string }) {
    return (
        <div style={{ background: "rgba(255,255,255,0.06)", padding: 12, borderRadius: 12 }}>
            <div style={{ height: 120, background: "#fff", borderRadius: 8, marginBottom: 8 }} />
            <div style={{ fontWeight: 700 }}>{title}</div>
            <div style={{ color: "rgba(255,255,255,0.7)" }}>{price}</div>
            <button className="back-btn" style={{ marginTop: 8 }}>Buy</button>
        </div>
    );
}

export default function Marketplace({ onBack }: { onBack: () => void }) {
    const products = [
        { title: "Magic Lamp", price: "$12.00" },
        { title: "Wizard Hat", price: "$8.50" },
        { title: "Stardust Tray", price: "$20.00" }
    ];

    return (
        <div style={{ maxWidth: 900 }}>
            <button className="back-btn" onClick={onBack}>← Back</button>
            <h2>Marketplace</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 12 }}>
                {products.map((p, i) => <ProductCard key={i} {...p} />)}
            </div>
        </div>
    );
}