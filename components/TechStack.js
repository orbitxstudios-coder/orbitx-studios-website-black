"use client";

const tools = [
    { name: "ChatGPT", image: "/chatgpt-logo-transparent-background-free-png.webp?v=3", isIcon: true },
    { name: "Claude", image: "/claude-icon.webp?v=3", isIcon: true },
    { name: "Gemini", image: "/gemini logoonly.webp?v=3", isIcon: true },
    { name: "Antigravity", image: "/google-antigravity-logo-icon.webp?v=3", isIcon: true },
    { name: "Canva", image: "/canva.webp?v=3", isIcon: true },
    { name: "Perplexity", image: "/perplexity_icon-logo_brandlogos.net_a9d3e-300x346.webp?v=3", isIcon: true },
    { name: "n8n", image: "/n8nlogo only.webp?v=3", isIcon: true },
    { name: "Shopify", image: "/shopify.webp?v=3", isIcon: true },
    { name: "Supabase", image: "/supabase-logoonly.webp?v=3", isIcon: true },
    { name: "v0", image: "/v0 (1).webp?v=3", isIcon: true },
];

function MarqueeRow({ reverse }) {
    const items = [...tools, ...tools]; // Duplicate for seamless loop

    return (
        <div className={`marquee ${reverse ? "reverse" : ""}`}>
            {items.map((tool, i) => (
                <div
                    className={`marquee-item ${tool.isIcon ? "marquee-item--icon" : "marquee-item--wordmark"}`}
                    key={i}
                >
                    <img src={tool.image} alt={tool.name} />
                    {tool.isIcon && <span>{tool.name}</span>}
                </div>
            ))}
        </div>
    );
}

export default function TechStack() {
    return (
        <section className="tech-stack" id="tools">
            <div className="tech-stack-label">Tools That We Use</div>
            <div className="marquee-container">
                <MarqueeRow reverse={false} />
                <MarqueeRow reverse={true} />
            </div>
        </section>
    );
}
