
import { useEffect, useRef } from "react";

export default function ImageExtractor({ image, setImage, setColors }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!image) {
      setColors([]);
      return;
    }

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    if (!canvas || !ctx) return;

    const img = new Image();

    img.onload = () => {
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      const { data } = ctx.getImageData(
        0, 0, canvas.width, canvas.height
      );

     
      const couleurs = new Map();

      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const alpha = data[i + 3];

        if (alpha < 128) continue;

       
        const qr = Math.round(r / 16) * 16;
        const qg = Math.round(g / 16) * 16;
        const qb = Math.round(b / 16) * 16;

        const key = `${qr},${qg},${qb}`;

        couleurs.set(key, (couleurs.get(key) || 0) + 1);
      }

      
      const couleursTriees = [...couleurs.entries()]
        .sort((a, b) => b[1] - a[1]);

     
      const dominantes = couleursTriees
        .slice(0, 30)
        .map(([key, occurrences]) => {
          const [r, g, b] = key.split(",").map(Number);

          return {
            r: Math.min(255, r),
            g: Math.min(255, g),
            b: Math.min(255, b),
            hex: "#" + [r, g, b]
              .map(v => Math.min(255, v).toString(16).padStart(2, "0"))
              .join(""),
            occurrences
          };
        });

    
      function getHue(r, g, b) {
        r /= 255;
        g /= 255;
        b /= 255;

        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        const delta = max - min;

        if (delta === 0) return 0;

        let h;

        if (max === r) {
          h = 60 * (((g - b) / delta) % 6);
        } else if (max === g) {
          h = 60 * ((b - r) / delta + 2);
        } else {
          h = 60 * ((r - g) / delta + 4);
        }

        return (h + 360) % 360;
      }

     
      function getFamily(color) {
        const { r, g, b } = color;

        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        const saturation = max === 0 ? 0 : (max - min) / max;

        if (saturation < 0.12) {
          if (max < 55) return "Noirs";
          if (max > 210) return "Blancs";
          return "Gris";
        }

        const hue = getHue(r, g, b);

        if (hue < 15 || hue >= 345) return "Rouges";
        if (hue < 40) return "Oranges";
        if (hue < 65) return "Jaunes";
        if (hue < 150) return "Verts";
        if (hue < 190) return "Cyans";
        if (hue < 255) return "Bleus";
        if (hue < 290) return "Violets";
        if (hue < 345) return "Roses";

        return "Autres";
      }

      
      const familles = {};

      for (const color of dominantes) {
        const famille = getFamily(color);

        if (!familles[famille]) {
          familles[famille] = [];
        }

        familles[famille].push(color);
      }

   
      for (const famille in familles) {
        familles[famille].sort((a, b) => {
          return getHue(a.r, a.g, a.b) - getHue(b.r, b.g, b.b);
        });
      }

     
      setColors(familles);
    };

    img.onerror = () => {
      console.error("Erreur lors du chargement de l'image");
    };

    img.src = image;

  }, [image, setColors]);

  return (
    <div>
      <div
        className="w-90 h-90 border-3 border-neutral-600 rounded-md flex items-center justify-center mt-4"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();

          const file = e.dataTransfer.files[0];

          if (file && file.type.startsWith("image/")) {
            setImage(URL.createObjectURL(file));
          }
        }}
      >
        {image ? (
          <div className="relative w-full h-full">
            <canvas
              ref={canvasRef}
              className="w-full absolute opacity-0"
              width="400"
              height="300"
            />

            <img
              className="w-full h-full object-cover rounded-md"
              src={image}
              alt="Image importée"
            />
          </div>
        ) : (
          <p>Glisse une image ici</p>
        )}
      </div>
    </div>
  );
}
