export default function ImageInfo({ image, colors }) {
  if (!image) {
    return null;
  }

  return (
    <div className="mt-4 p-4 border-2 border-neutral-600 rounded-md w-2/3 overflow-y-auto flex-wrap">
     {Object.entries(colors).map(([famille, palette]) => (
  <div key={famille}>
    <h3>{famille}</h3>

    <div className="flex gap-2">
      {palette.map((color, i) => (
        <div
          key={i}
          style={{ backgroundColor: color.hex }}
          className="w-fit p-1 h-12 rounded "
        >{color.hex}</div>
      ))}
    </div>
  </div>
))}
    </div>
  );
}