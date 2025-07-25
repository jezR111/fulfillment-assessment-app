import jsPDF from 'jspdf';
import { FULFILMENT_AREAS_DATA, REPORT_TIPS } from '../data/assessmentData';
// We have REMOVED the direct font import as it was causing the crash.

const generatePdf = (userInfo, perceivedScores, actualScores) => {
  const doc = new jsPDF();

  // We are now using the default 'Helvetica' font which is built-in.
  // This will not render emojis, but it will prevent the app from crashing.

  const drawScoreBar = (y, score, color) => {
    const barMaxWidth = 80;
    const barWidth = (score / 10) * barMaxWidth;
    doc.setFillColor(color);
    doc.rect(110, y - 4, barWidth, 5, 'F');
  };

  const generateSummary = () => {
    let lowest = { name: '', score: 11 };
    let highest = { name: '', score: -1 };
    FULFILMENT_AREAS_DATA.forEach(area => {
      const score = actualScores[area.name];
      if (score < lowest.score) lowest = { name: area.name, score };
      if (score > highest.score) highest = { name: area.name, score };
    });

    let summaryText = `You have an excellent ability to center yourself in areas like ${highest.name}. `;
    
    if (lowest.name === 'Wealth' && lowest.score < 5) {
      summaryText += `However, your relationship with Wealth appears to be a primary source of misalignment. When stability in this area is low, it can create a foundation of stress that impacts everything else. Let's look at how we can improve your fulfillment levels.`;
    } else {
      summaryText += `The area that currently offers the greatest opportunity for growth is ${lowest.name}. Focusing on the actionable tips for this area can begin to create powerful, positive shifts in your life.`;
    }
    return summaryText;
  };

  // --- PDF Header ---
  doc.setFontSize(22);
  doc.text("Your Fulfilment Report", 105, 20, { align: "center" });
  doc.setFontSize(16);
  doc.text(`Prepared for: ${userInfo.name}`, 105, 30, { align: "center" });

  let yPosition = 50;
  
  // --- Add the Summary ---
  doc.setFontSize(14);
  doc.setFont(undefined, 'bold'); // Use default font, but bold
  doc.text("Your Summary", 15, yPosition);
  yPosition += 8;
  doc.setFont(undefined, 'normal'); // Use default font
  doc.setFontSize(11);
  const summaryText = doc.splitTextToSize(generateSummary(), 180);
  doc.text(summaryText, 15, yPosition);
  yPosition += (summaryText.length * 5) + 10;
  doc.line(15, yPosition - 5, 195, yPosition - 5);

  // --- Loop through each area ---
  FULFILMENT_AREAS_DATA.forEach(area => {
    if (yPosition > 230) { doc.addPage(); yPosition = 20; }

    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    // We will render the name without the emoji to avoid broken characters
    doc.text(area.name, 15, yPosition);
    yPosition += 8;

    doc.setFontSize(11);
    doc.setFont(undefined, 'normal');
    const score = actualScores[area.name];
    doc.text(`Perceived Score: ${perceivedScores[area.name]}/10`, 20, yPosition);
    drawScoreBar(yPosition, perceivedScores[area.name], '#ff9f40');
    yPosition += 7;
    doc.text(`Actual Score:      ${score}/10`, 20, yPosition);
    drawScoreBar(yPosition, score, '#36a2eb');
    yPosition += 10;
    
    doc.setFont(undefined, 'bold');
    doc.text('Alignment Insight:', 20, yPosition);
    yPosition += 6;
    doc.setFont(undefined, 'normal');
    const alignmentText = doc.splitTextToSize(score > 6 ? area.alignmentText.high : area.alignmentText.low, 170);
    doc.text(alignmentText, 20, yPosition);
    yPosition += (alignmentText.length * 5) + 6;

    doc.setFont(undefined, 'bold');
    doc.text('Actionable Tip:', 20, yPosition);
    yPosition += 6;
    doc.setFont(undefined, 'italic');
    const tipsText = doc.splitTextToSize(REPORT_TIPS[area.name] || "...", 170);
    doc.text(tipsText, 20, yPosition);
    
    yPosition += (tipsText.length * 5) + 10;
    doc.line(15, yPosition - 5, 195, yPosition - 5);
  });

  doc.save(`${userInfo.name}_Fulfilment_Report.pdf`);
};

export default generatePdf;