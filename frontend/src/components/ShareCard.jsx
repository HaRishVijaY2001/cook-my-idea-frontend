import { Download } from "lucide-react";

function wrapText(context, text, x, y, maxWidth, lineHeight, maxLines = 3) {
  const words = text.split(/\s+/);
  let line = "";
  let lines = 0;

  for (const word of words) {
    const testLine = line ? `${line} ${word}` : word;

    if (context.measureText(testLine).width > maxWidth && line) {
      context.fillText(line, x, y);
      line = word;
      y += lineHeight;
      lines += 1;

      if (lines >= maxLines - 1) break;
    } else {
      line = testLine;
    }
  }

  if (line && lines < maxLines) {
    context.fillText(line, x, y);
  }
}

export default function ShareCard({ idea, review }) {
  function downloadCard() {
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 675;

    const context = canvas.getContext("2d");

    // Colorful background.
    const gradient = context.createLinearGradient(0, 0, 1200, 675);
    gradient.addColorStop(0, "#fff2da");
    gradient.addColorStop(0.55, "#fce8e3");
    gradient.addColorStop(1, "#e8edff");
    context.fillStyle = gradient;
    context.fillRect(0, 0, canvas.width, canvas.height);

    // Main card.
    context.fillStyle = "#ffffff";
    context.beginPath();
    context.roundRect(55, 45, 1090, 585, 32);
    context.fill();

    context.fillStyle = "#6d58d8";
    context.font = "bold 25px Arial";
    context.fillText("✦  cookmyidea", 95, 105);

    context.fillStyle = "#25233a";
    context.font = "bold 34px Arial";
    context.fillText("A fresh perspective.", 95, 165);

    context.fillStyle = "#77758a";
    context.font = "bold 17px Arial";
    context.fillText("THE IDEA", 95, 215);

    context.fillStyle = "#333149";
    context.font = "23px Arial";
    wrapText(context, idea, 95, 252, 980, 31, 2);

    const scores = [
      ["ORIGINALITY", review.originality, "#ff8064"],
      ["FEASIBILITY", review.feasibility, "#6677ee"],
      ["POTENTIAL", review.potential, "#37ad82"],
    ];

    scores.forEach(([label, score], index) => {
      const x = 95 + index * 330;
      context.fillStyle = "#77758a";
      context.font = "bold 15px Arial";
      context.fillText(label, x, 350);
      context.fillStyle = "#25233a";
      context.font = "bold 34px Arial";
      context.fillText(`${Number(score) || 0}/100`, x, 395);
    });

    context.fillStyle = "#6d58d8";
    context.font = "bold 17px Arial";
    context.fillText("THE SHORT VERSION", 95, 450);

    context.fillStyle = "#333149";
    context.font = "21px Arial";
    wrapText(context, review.verdict || "Keep exploring your idea.", 95, 487, 980, 29, 3);

    context.fillStyle = "#89879a";
    context.font = "15px Arial";
    context.fillText("Subjective feedback—not a prediction of success.", 95, 590);

    const link = document.createElement("a");
    link.download = "brightidea-review.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  return (
    <button className="button button-secondary" onClick={downloadCard}>
      <Download size={16} />
      Download share card
    </button>
  );
}