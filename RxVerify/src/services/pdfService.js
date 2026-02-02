 import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import * as FileSystem from 'expo-file-system';

export const generatePDF = async (drugData) => {
  try {
    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <style>
            body {
              font-family: Arial, sans-serif;
              padding: 20px;
              background: #f5f5f5;
            }
            .header {
              background: linear-gradient(135deg, #4F46E5, #7C3AED);
              color: white;
              padding: 30px;
              border-radius: 10px;
              text-align: center;
              margin-bottom: 30px;
            }
            .header h1 {
              margin: 0;
              font-size: 32px;
            }
            .header p {
              margin: 10px 0 0 0;
              opacity: 0.9;
            }
            .status {
              background: ${drugData.registered ? '#ECFDF5' : '#FEF2F2'};
              border-left: 4px solid ${drugData.registered ? '#10B981' : '#EF4444'};
              padding: 20px;
              margin-bottom: 20px;
              border-radius: 5px;
            }
            .status h2 {
              color: ${drugData.registered ? '#10B981' : '#EF4444'};
              margin: 0 0 10px 0;
            }
            .section {
              background: white;
              padding: 20px;
              margin-bottom: 15px;
              border-radius: 8px;
              box-shadow: 0 2px 4px rgba(0,0,0,0.1);
            }
            .section h3 {
              color: #1F2937;
              margin-top: 0;
              border-bottom: 2px solid #4F46E5;
              padding-bottom: 10px;
            }
            .section p {
              line-height: 1.6;
              color: #4B5563;
            }
            .tags {
              display: flex;
              flex-wrap: wrap;
              gap: 8px;
              margin-top: 10px;
            }
            .tag {
              background: #FEF3C7;
              color: #92400E;
              padding: 6px 12px;
              border-radius: 15px;
              font-size: 14px;
              display: inline-block;
            }
            .warning {
              background: #FEF2F2;
              border: 2px solid #DC2626;
              padding: 15px;
              border-radius: 8px;
              margin-top: 20px;
            }
            .warning h3 {
              color: #DC2626;
              margin-top: 0;
            }
            .footer {
              text-align: center;
              margin-top: 30px;
              padding-top: 20px;
              border-top: 2px solid #E5E7EB;
              color: #6B7280;
              font-size: 12px;
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>💊 RxVerify Report</h1>
            <p>AI-Powered Drug Authentication</p>
            <p>Generated: ${new Date().toLocaleString()}</p>
          </div>

          <div class="status">
            <h2>${drugData.registered ? '✓ REGISTERED DRUG' : '✗ NOT REGISTERED'}</h2>
            <h1 style="margin: 10px 0;">${drugData.name}</h1>
            ${drugData.genericName ? `<p><strong>Generic Name:</strong> ${drugData.genericName}</p>` : ''}
          </div>

          ${!drugData.registered ? `
            <div class="warning">
              <h3>⚠️ WARNING</h3>
              <p>${drugData.warning || 'This drug is not registered in our database.'}</p>
            </div>
          ` : ''}

          ${drugData.uses ? `
            <div class="section">
              <h3>📋 Medical Uses</h3>
              <p>${drugData.uses}</p>
            </div>
          ` : ''}

          ${drugData.dosage ? `
            <div class="section">
              <h3>💉 Recommended Dosage</h3>
              <p>${drugData.dosage}</p>
            </div>
          ` : ''}

          ${drugData.sideEffects ? `
            <div class="section">
              <h3>⚡ Side Effects</h3>
              <div class="tags">
                ${drugData.sideEffects.map(effect => `<span class="tag">${effect}</span>`).join('')}
              </div>
            </div>
          ` : ''}

          ${drugData.interactions ? `
            <div class="section">
              <h3>🔄 Drug Interactions</h3>
              <p><strong>May interact with:</strong></p>
              <div class="tags">
                ${drugData.interactions.map(int => `<span class="tag" style="background: #FED7AA; color: #9A3412;">${int}</span>`).join('')}
              </div>
            </div>
          ` : ''}

          ${drugData.warnings ? `
            <div class="warning">
              <h3>⚠️ Important Warnings</h3>
              <p>${drugData.warnings}</p>
            </div>
          ` : ''}

          <div class="footer">
            <p><strong>Disclaimer:</strong> This report is for informational purposes only. Always consult with a qualified healthcare professional before taking any medication.</p>
            <p>Generated by RxVerify - AI-Powered Drug Authentication System</p>
          </div>
        </body>
      </html>
    `;

    const { uri } = await Print.printToFileAsync({ html });
    
    const canShare = await Sharing.isAvailableAsync();
    if (canShare) {
      await Sharing.shareAsync(uri, {
        mimeType: 'application/pdf',
        dialogTitle: 'Share Drug Report',
        UTI: 'com.adobe.pdf'
      });
    }
    
    return uri;
  } catch (error) {
    console.error('PDF generation error:', error);
    throw error;
  }
};