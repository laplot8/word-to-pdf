/**
 * Type declarations for html2pdf.js
 */

declare module 'html2pdf.js' {
  interface Html2PdfOptions {
    margin?: number | number[]
    filename?: string
    image?: { type: string; quality: number }
    html2canvas?: {
      scale?: number
      useCORS?: boolean
      letterRendering?: boolean
      logging?: boolean
      allowTaint?: boolean
      backgroundColor?: string
    }
    jsPDF?: {
      unit?: string
      format?: string
      orientation?: string
      compress?: boolean
    }
    pagebreak?: {
      mode?: string[]
      avoid?: string[]
    }
  }

  interface Html2PdfInstance {
    set: (options: Html2PdfOptions) => Html2PdfInstance
    from: (element: HTMLElement) => Html2PdfInstance
    save: () => Promise<Html2PdfInstance>
    output: (type: 'blob' | 'datauristring' | 'dataurlnewwindow') => Promise<Blob | string>
  }

  function html2pdf(): Html2PdfInstance
  export default html2pdf
}