import { Species } from "../crate/pkg";

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function boot(width, height, cellScale = 1) {
  //   for (let r = 0; r <= width * 1.7; r += 28) {
  //     for (let s = 6; s >= 1; s -= 1) {
  //       let rr = r - s * 4;
  //       window.u.paint(width / 2, height / 2, rr + 5, Species.Sand);
  //       window.u.paint(width / 2, height / 2, rr, Species.Empty);
  //       await sleep(16);
  //     }
  //   }

  //   for (let x = 5; x <= width - 5; x += Math.random() * 9) {
  //     window.u.paint(
  //       x,
  //       Math.floor(height - 40 + 20 * Math.sin(x / 50)),
  //       3,
  //       Species.Stone
  //     );
  //     await sleep(2);
  //   }
  const stepX = Math.max(4, Math.round(10 * cellScale));
  const floorOffset = 40 * cellScale;
  const floorAmp = 5 * cellScale;
  const waveLength = 20 * cellScale;
  for (let x = 5 * cellScale; x <= width - 5 * cellScale; x += stepX) {
    window.u.paint(
      x,
      Math.floor(height - floorOffset + floorAmp * Math.sin(x / waveLength)),
      (Math.random() * 6 + 10) * cellScale,
      Species.Sand
    );
    if (window.stopboot) return;
    await sleep(16);
  }
  const seedStep = (50 + Math.random() * 10) * cellScale;
  const seedStart = 40 * cellScale;
  const seedWave = 20 * cellScale;
  for (let x = seedStart; x <= width - seedStart; x += seedStep) {
    window.u.paint(
      x,
      Math.floor(height / 2 + seedWave * Math.sin(x / waveLength)),
      6 * cellScale,
      Species.Seed
    );
    if (window.stopboot) return;

    await sleep(180);
  }

  //   for (let a = 0; a <= 180; a += 4) {
  //     let x = (width / 3 + 10) * Math.cos(a * (Math.PI / 180));
  //     let y = (height / 3 + 10) * Math.sin(a * (Math.PI / 180));
  //     window.u.paint(width / 2 + x, height / 2 + y, 21, Species.Sand);
  //     window.u.paint(width / 2 - x, height / 2 - y, 21, Species.Sand);
  //     await sleep(8);
  //   }
}
function drawBowl() {
  window.u.paint(h, h, d + 2, Species.Sand);
  window.u.paint(h, h, d - 2, Species.Empty);
}

export { sleep, boot };
