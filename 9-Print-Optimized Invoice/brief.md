09 — Print-Optimized Invoice
#niche ~half-day

Concepts: HTML core · Essential tags · Meta tags · Forms

Brief: A web-rendered invoice that prints perfectly on A4 and US Letter without flexbox/grid layout breaking. Two pages of line items, totals on the final page, header repeating per page.

Constraints: @page rules, page-break-inside: avoid on rows, @media print overrides hiding interactive elements. Browser print dialog should produce identical output across Chrome, Firefox, Safari.

Deliverables: invoice.html + 3 print PDFs (one per browser).

Stretch: "Save as PDF" button that triggers print to PDF programmatically and downloads.

Interview gold: Print CSS comes up at any B2B SaaS interview (invoices, reports, contracts).
