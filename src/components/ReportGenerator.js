// src/components/ReportGenerator.js

import jsPDF from 'jspdf';
import { FULFILMENT_AREAS, REPORT_TIPS } from '../data/assessmentData';

// Generates a PDF report and prompts the user to download it.
const generatePdf = (userInfo, perceivedScores, actualScores) => {
  // Create a new jsPDF instance.
  const doc = new jsPDF();

  // --- PDF Styling and Content ---
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text("Jezza’s 8 Areas of Fulfilment Report", 105, 20, { align: "center" });

  doc.setFontSize(16);
  doc.text(`Prepared for: ${userInfo.name}`, 105, 30, { align: "center" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(12);
  doc.text("This report summarizes your self-assessment and provides tips for growth.", 105, 40, { align: "center" });

  let yPosition = 60; // Initial Y position for content

  // Loop through each area to add its data and tips to the PDF.
  FULFILMENT_AREAS.forEach(area => {
    // Check if we need to add a new page to prevent content from overflowing.
    if (yPosition > 250) {
      doc.addPage();
      yPosition = 20;
    }

    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text(area, 15, yPosition);
    yPosition += 8;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);
    doc.text(`- Your Perceived Score: ${perceivedScores[area]}/10`, 20, yPosition);
    yPosition += 7;
    doc.text(`- Your Actual Score: ${actualScores[area]}/10`, 20, yPosition);
    yPosition += 10;
    
    doc.setFont("helvetica", "italic");
    // Use splitTextToSize to handle text wrapping for longer tips.
    const tipsText = doc.splitTextToSize(`Tips for improvement: ${REPORT_TIPS[area] || "No tips available for this section."}`, 170);
    doc.text(tipsText, 20, yPosition);

    yPosition += (tipsText.length * 5) + 10; // Adjust Y position based on text length
    doc.line(15, yPosition - 5, 195, yPosition - 5); // Add a separator line
  });

  doc.setFont("helvetica", "bold");
  doc.text("Next Steps", 105, yPosition, { align: "center" });
  yPosition += 8;
  doc.setFont("helvetica", "normal");
  const nextSteps = doc.splitTextToSize(
    "To dive deeper into your results and create a personalized action plan, consider booking a coaching session. You can find more information at [Your Website Here].",
    170
  );
  doc.text(nextSteps, 105, yPosition, { align: "center" });

  // --- Save the PDF ---
  // This will prompt the user's browser to download the generated file.
  doc.save(`${userInfo.name}_Fulfilment_Report.pdf`);
};

export default generatePdf;