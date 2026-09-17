/**
 * DOCX to PDF conversion utilities
 * Runs entirely in the browser using mammoth + html2pdf.js
 */

import mammoth from 'mammoth'
import html2pdf from 'html2pdf.js'

export interface ConversionProgress {
  stage: 'reading' | 'parsing' | 'rendering' | 'generating' | 'complete' | 'error'
  progress: number // 0-100
  message: string
}

export interface ConversionResult {
  success: boolean
  pdfBlob?: Blob
  error?: string
  pageCount?: number
}

/**
 * Convert DOCX file to PDF
 * All processing happens locally in the browser
 */
export async function convertDocxToPdf(
  file: File,
  onProgress?: (progress: ConversionProgress) => void
): Promise<ConversionResult> {
  try {
    // Stage 1: Read file as ArrayBuffer
    onProgress?.({ stage: 'reading', progress: 10, message: 'Reading document...' })
    const arrayBuffer = await file.arrayBuffer()

    // Stage 2: Parse DOCX to HTML using mammoth
    onProgress?.({ stage: 'parsing', progress: 30, message: 'Parsing document structure...' })
    const { value: html, messages } = await mammoth.convertToHtml({ arrayBuffer })

    // Log any conversion warnings
    if (messages.length > 0) {
      console.warn('DOCX conversion warnings:', messages)
    }

    // Stage 3: Prepare HTML for PDF generation
    onProgress?.({ stage: 'rendering', progress: 50, message: 'Preparing layout...' })
    const styledHtml = enhanceHtmlForPdf(html)

    // Stage 4: Generate PDF using html2pdf.js
    onProgress?.({ stage: 'generating', progress: 70, message: 'Generating PDF...' })
    const pdfBlob = await generatePdfFromHtml(styledHtml)

    onProgress?.({ stage: 'complete', progress: 100, message: 'Conversion complete!' })

    return {
      success: true,
      pdfBlob,
      pageCount: estimatePageCount(html),
    }
  } catch (error) {
    console.error('Conversion error:', error)
    onProgress?.({
      stage: 'error',
      progress: 0,
      message: error instanceof Error ? error.message : 'Conversion failed',
    })
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown conversion error',
    }
  }
}

/**
 * Enhance HTML with styles for better PDF output
 */
function enhanceHtmlForPdf(html: string): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        ${getPdfStyles()}
      </style>
    </head>
    <body>
      <div class="document">${html}</div>
    </body>
    </html>
  `
}

/**
 * CSS styles optimized for PDF generation
 */
function getPdfStyles(): string {
  return `
    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }

    @page {
      margin: 2.54cm; /* 1 inch margins */
      size: A4;
    }

    body {
      font-family: 'Calibri', 'Arial', 'Helvetica', sans-serif;
      font-size: 11pt;
      line-height: 1.5;
      color: #000;
      background: #fff;
      margin: 0;
      padding: 0;
    }

    .document {
      max-width: 100%;
      margin: 0 auto;
      padding: 0;
    }

    /* Headings */
    h1 { font-size: 24pt; font-weight: 700; margin: 24pt 0 12pt; page-break-after: avoid; }
    h2 { font-size: 20pt; font-weight: 700; margin: 20pt 0 10pt; page-break-after: avoid; }
    h3 { font-size: 16pt; font-weight: 600; margin: 16pt 0 8pt; page-break-after: avoid; }
    h4 { font-size: 14pt; font-weight: 600; margin: 14pt 0 7pt; page-break-after: avoid; }
    h5 { font-size: 12pt; font-weight: 600; margin: 12pt 0 6pt; page-break-after: avoid; }
    h6 { font-size: 11pt; font-weight: 600; margin: 11pt 0 5pt; page-break-after: avoid; }

    /* Paragraphs */
    p { margin: 0 0 8pt; line-height: 1.5; }
    p:last-child { margin-bottom: 0; }

    /* Text formatting */
    strong, b { font-weight: 700; }
    em, i { font-style: italic; }
    u { text-decoration: underline; }
    strike, del { text-decoration: line-through; }
    sub { vertical-align: sub; font-size: 0.8em; }
    sup { vertical-align: super; font-size: 0.8em; }

    /* Alignment */
    .align-left { text-align: left; }
    .align-center { text-align: center; }
    .align-right { text-align: right; }
    .align-justify { text-align: justify; }

    /* Lists */
    ul, ol { margin: 8pt 0 8pt 24pt; padding: 0; }
    li { margin: 4pt 0; line-height: 1.5; }
    ul { list-style-type: disc; }
    ol { list-style-type: decimal; }
    ul ul { list-style-type: circle; }
    ul ul ul { list-style-type: square; }
    ol ol { list-style-type: lower-alpha; }
    ol ol ol { list-style-type: lower-roman; }

    /* Tables */
    table { border-collapse: collapse; width: 100%; margin: 12pt 0; page-break-inside: avoid; }
    th, td { border: 1pt solid #ccc; padding: 4pt 6pt; vertical-align: top; }
    th { background: #f5f5f5; font-weight: 700; }
    tr { page-break-inside: avoid; }

    /* Images */
    img { max-width: 100%; height: auto; display: block; margin: 12pt auto; page-break-inside: avoid; }

    /* Links */
    a { color: #0000ee; text-decoration: underline; }

    /* Page breaks */
    .page-break { page-break-before: always; }
    .page-break-after { page-break-after: always; }
    .page-break-inside-avoid { page-break-inside: avoid; }

    /* Blockquotes */
    blockquote { margin: 12pt 24pt; padding: 8pt 12pt; border-left: 3pt solid #ccc; font-style: italic; color: #555; }

    /* Code */
    code { font-family: 'Consolas', 'Monospace'; font-size: 0.9em; background: #f5f5f5; padding: 1pt 4pt; border-radius: 2pt; }
    pre { font-family: 'Consolas', 'Monospace'; font-size: 9pt; background: #f5f5f5; padding: 8pt; border-radius: 4pt; overflow-x: auto; page-break-inside: avoid; }
    pre code { background: none; padding: 0; }

    /* Horizontal rule */
    hr { border: none; border-top: 1pt solid #ccc; margin: 16pt 0; }

    /* Headers/Footers (approximated) */
    .header, .footer { font-size: 9pt; color: #666; text-align: center; margin: 12pt 0; }

    /* Preserve whitespace */
    .preserve-whitespace { white-space: pre-wrap; }
  `
}

/**
 * Generate PDF from HTML using html2pdf.js
 */
async function generatePdfFromHtml(html: string): Promise<Blob> {
  // Create a temporary container
  const container = document.createElement('div')
  container.innerHTML = html
  container.style.position = 'absolute'
  container.style.left = '-9999px'
  container.style.top = '0'
  container.style.width = '210mm' // A4 width
  document.body.appendChild(container)

  const documentElement = container.querySelector('.document') as HTMLElement

  try {
    // Configure html2pdf
    const opt = {
      margin: [25.4, 25.4, 25.4, 25.4], // 1 inch margins in mm
      filename: 'document.pdf',
      image: { type: 'jpeg', quality: 0.95 },
      html2canvas: {
        scale: 2,
        useCORS: true,
        letterRendering: true,
        logging: false,
        allowTaint: false,
        backgroundColor: '#ffffff',
      },
      jsPDF: {
        unit: 'mm',
        format: 'a4',
        orientation: 'portrait',
        compress: true,
      },
      pagebreak: {
        mode: ['avoid-all', 'css', 'legacy'],
        avoid: ['tr', 'img', 'table', '.page-break-inside-avoid'],
      },
    }

    // Generate PDF
    const pdf = await html2pdf().set(opt).from(documentElement).save()

    // Get the blob from the generated PDF
    const blob = await pdf.output('blob') as Blob

    return blob
  } finally {
    // Clean up
    document.body.removeChild(container)
  }
}

/**
 * Estimate page count from HTML content
 */
function estimatePageCount(html: string): number {
  // Rough estimation: count characters and estimate
  const textContent = html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
  const charsPerPage = 3000 // Rough estimate for A4 with 11pt font
  return Math.max(1, Math.ceil(textContent.length / charsPerPage))
}

/**
 * Alternative: Convert using print dialog (for higher fidelity)
 * This opens the browser print dialog with the rendered document
 */
export function printDocxAsPdf(html: string): void {
  const styledHtml = enhanceHtmlForPdf(html)
  const printWindow = window.open('', '_blank')
  if (printWindow) {
    printWindow.document.write(styledHtml)
    printWindow.document.close()
    printWindow.focus()
    printWindow.print()
  }
}