
import { GoogleGenAI } from "@google/genai";
import { Variance } from "../types";

export const generateDisputeEmail = async (variance: Variance): Promise<{ subject: string; body: string }> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const proofSummary = variance.proofs
    .filter(p => p.present)
    .map(p => p.type)
    .join(", ");

  const prompt = `
    Generate a professional, fact-based freight dispute email for the following variance:
    
    Invoice Number: ${variance.invoiceNumber}
    Shipper: ${variance.shipperName}
    Total Invoice: $${variance.invoiceAmount.toFixed(2)}
    Amount Paid: $${variance.paidAmount.toFixed(2)}
    Variance (Shortage): $${variance.varianceAmount.toFixed(2)}
    Reason for Dispute: ${variance.disputeReason}
    Evidence Provided: ${proofSummary}
    
    Follow these Tone Rules:
    - Professional and non-accusatory.
    - Strictly fact-based.
    - No claims beyond proof provided.
    
    Structure:
    1. Clear Subject Line including Invoice # and Reason
    2. Formal Greeting
    3. Statement of Discrepancy
    4. Contractual Basis (Generic placeholder for contract terms)
    5. Evidence Summary (Mention the specific proofs available: ${proofSummary})
    6. Requested Action (Repayment of the variance amount)
    7. Professional Sign-off
    
    Return the response as a simple text block with "Subject: [subject]" on the first line and then the body.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: "You are a professional freight brokerage collections expert specializing in high-recovery disputes.",
        temperature: 0.2,
      },
    });

    const text = response.text || "";
    const lines = text.split('\n');
    let subject = `Dispute: Invoice ${variance.invoiceNumber} - ${variance.disputeReason}`;
    let body = text;

    if (lines[0].toLowerCase().startsWith("subject:")) {
      subject = lines[0].replace(/subject:/i, "").trim();
      body = lines.slice(1).join('\n').trim();
    }

    return { subject, body };
  } catch (error) {
    console.error("Error generating email:", error);
    return {
      subject: `Dispute: Invoice ${variance.invoiceNumber}`,
      body: "Unable to auto-generate draft at this time. Please draft manually using the evidence provided."
    };
  }
};
