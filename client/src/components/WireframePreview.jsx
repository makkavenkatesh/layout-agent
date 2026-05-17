export default function WireframePreview({ layout }) {
  const artboard = layout.nodes["artboard"];

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        maxWidth: "500px",
        aspectRatio: `${artboard.width} / ${artboard.height}`,
        border: "2px solid black",
        background: "#f5f5f5",
        overflow: "hidden",
      }}
    >
      {artboard.children.map((id) => {
        const node = layout.nodes[id];

        return (
          <div
            key={id}
            style={{
              position: "absolute",
              left: `${node.nx * 100}%`,
              top: `${node.ny * 100}%`,
              width: `${node.nw * 100}%`,
              height: `${node.nh * 100}%`,
              background:
                node.type === "text"
                  ? "#ffe082"
                  : "#90caf9",
              border: "1px solid #333",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: node.style?.fontSize
                ? node.style.fontSize / 4
                : 12,
            }}
          >
            {node.data?.content || node.name}
          </div>
        );
      })}
    </div>
  );
}