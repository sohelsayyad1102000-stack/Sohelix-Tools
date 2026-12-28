// Cross-category groups by workflow/search intent, not by unrelated popularity.
// Membership is intentionally exclusive to keep the primary topic clear.
export const SEO_CLUSTERS = [
  {name:'Application photos and signatures', ids:['exam-photo-resizer','signature-resizer','compress-image','resize-image','crop-image']},
  {name:'Image format conversion', ids:['jpg-to-png','png-to-jpg','webp-converter','webp-to-jpg','image-to-base64','base64-to-image']},
  {name:'Photo editing and design', ids:['image-watermark','image-rotate','blur-image','image-color-picker','color-palette-generator','color-converter','favicon-generator']},
  {name:'PDF assembly and page management', ids:['image-to-pdf','merge-pdf','split-pdf','pdf-page-counter','pdf-page-rotator','pdf-reader','compress-pdf','unlock-pdf','pdf-metadata-viewer']},
  {name:'Document conversion and OCR', ids:['pdf-to-word','pdf-to-text','pdf-to-jpg','pdf-to-png','image-to-text','image-to-word']},
  {name:'Website SEO and sharing', ids:['meta-tag-generator','serp-preview','robots-txt-generator','sitemap-generator','slug-generator','qr-code-generator']},
  {name:'Writing and text cleanup', ids:['word-counter','case-converter','line-sorter','whitespace-remover','lorem-ipsum-generator']},
  {name:'Developer encoding and testing', ids:['base64-converter','text-to-hex','hex-to-text','url-encoder-decoder','regex-tester','uuid-generator','timestamp-converter','random-number-generator']},
  {name:'Code and data formatting', ids:['json-formatter','csv-to-json','json-to-csv','html-minifier','css-minifier','js-minifier']},
  {name:'Loans and interest', ids:['advanced-loan-calculator','emi-calculator','interest-calculator','sip-calculator','inflation-calculator','percentage-calculator']},
  {name:'Cash and currency', ids:['currency-converter','currency-denomination']},
  {name:'Adult health estimates and age', ids:['age-calculator','bmi-calculator','bmr-calculator','calorie-calculator','body-fat-calculator','ideal-weight-calculator']},
] as const;

export const KEYWORD_INTENTS: Record<string, string> = {
  'advanced-loan-calculator':'Loan amortization schedule and total repayment',
  'emi-calculator':'Monthly EMI and loan installment estimate',
  'pdf-page-counter':'Count PDF pages before document upload',
  'pdf-metadata-viewer':'Inspect PDF author, title and document properties',
  'webp-converter':'Convert JPG and PNG to WebP for websites',
  'webp-to-jpg':'Convert WebP to JPEG for forms and uploads',
  'base64-converter':'Encode and decode text in Base64',
  'image-to-base64':'Convert an image to a Base64 data URL',
  'exam-photo-resizer':'Resize photo to application dimensions and maximum KB',
  'signature-resizer':'Resize signature in pixels with a white background',
  'compress-image':'Compress image to a target KB',
  'resize-image':'Resize image in pixels, centimetres or millimetres',
  'pdf-to-word':'Extract editable DOCX from PDF',
  'pdf-to-jpg':'Export PDF pages as JPEG images',
  'bmi-calculator':'Calculate adult body mass index',
  'ideal-weight-calculator':'Compare historical body-weight formula estimates',
  'merge-pdf':'Combine PDFs in a chosen order',
  'split-pdf':'Extract selected PDF pages',
  'png-to-jpg':'Convert PNG to JPEG with no transparency',
  'jpg-to-png':'Convert JPEG to PNG without restoring lost detail',
};

export const CATEGORY_WORKFLOWS: Record<string, {heading:string; description:string; ids:string[]; article?:string}[]> = {
  'image-tools': [
    {heading:'Prepare photos for online applications',description:'Set pixel dimensions and maximum KB separately. A photo can meet a byte limit but fail a dimension requirement. Check the application instructions, then preview and verify the JPEG.',ids:['exam-photo-resizer','signature-resizer','compress-image','resize-image'],article:'image-compressor-guide'},
    {heading:'Choose an image format for your task',description:'Use PNG for transparency or sharp graphics, JPEG for forms and photographs, and WebP where your destination supports it. Conversion does not restore information already lost.',ids:['jpg-to-png','png-to-jpg','webp-converter','webp-to-jpg'],article:'jpg-to-png-guide'},
    {heading:'Edit a photo before sharing',description:'Crop or rotate to improve framing, add a visible label, and review exported copies. Blur is not a reliable way to redact confidential details.',ids:['crop-image','image-rotate','image-watermark','blur-image'],article:'image-watermark-guide'}
  ],
  'pdf-tools': [
    {heading:'Organize PDF pages and application documents',description:'Count pages before uploading, arrange documents in the requested order, and extract or rotate the pages you need. Keep original documents, particularly signed files.',ids:['pdf-page-counter','merge-pdf','split-pdf','pdf-page-rotator'],article:'merge-pdf-guide'},
    {heading:'Convert PDF content to other formats',description:'Use page images for visual previews, plain text for selectable text, or DOCX when you need editable content. Scanned PDFs may require OCR and proofreading.',ids:['pdf-to-jpg','pdf-to-png','pdf-to-text','pdf-to-word'],article:'how-to-split-pdf'},
    {heading:'Prepare an accessible copy for sharing',description:'Create PDFs from images, test readability after compression, and inspect file properties when useful. Check the required format and size before sending.',ids:['image-to-pdf','compress-pdf','pdf-metadata-viewer','pdf-reader','unlock-pdf'],article:'image-to-pdf-guide'}
  ],
  'calculator-tools': [
    {heading:'Calculate dates and ages',description:'Use an exact date rather than an approximate year count for applications and records. Follow the cutoff date stated by the relevant organization.',ids:['age-calculator'],article:'age-calculator-guide'},
    {heading:'Understand adult health estimates',description:'BMI, BMR and other equation-based estimates describe different measures. They do not diagnose conditions or define personal nutrition or weight targets.',ids:['bmi-calculator','bmr-calculator','calorie-calculator','body-fat-calculator','ideal-weight-calculator'],article:'bmi-calculator-guide'},
    {heading:'Estimate payments and interest',description:'Compare loan assumptions and distinguish monthly payments from compound or simple interest. Actual lender terms and fees may differ.',ids:['emi-calculator','interest-calculator','advanced-loan-calculator'],article:'loan-calculator-guide'}
  ],
  'finance-tools': [
    {heading:'Compare borrowing and saving scenarios',description:'Explore estimated payments, principal and interest over time. Use several assumptions and confirm the actual terms with the provider before committing.',ids:['advanced-loan-calculator','emi-calculator','interest-calculator','sip-calculator'],article:'loan-calculator-guide'},
    {heading:'Check purchasing power and exchange amounts',description:'Compare nominal values with inflation-adjusted estimates, or use dated exchange reference rates. Reference rates are not guaranteed transaction quotes.',ids:['inflation-calculator','currency-converter','percentage-calculator'],article:'inflation-calculator-guide'},
    {heading:'Count cash by denomination',description:'Enter the count of notes and coins separately and double-check the total. This counts an amount in one currency, rather than converting it.',ids:['currency-denomination','currency-converter'],article:'currency-denomination-guide'}
  ],
  'seo-tools': [
    {heading:'Prepare page titles and social sharing metadata',description:'Write a distinct title and summary for the actual page, add sharing metadata, and inspect the possible appearance. A preview does not guarantee Google or social platforms will use it.',ids:['meta-tag-generator','serp-preview','slug-generator']},
    {heading:'Help search engines discover canonical pages',description:'Generate a sitemap containing indexable destinations and configure crawling rules carefully. Robots.txt does not guarantee removal and a sitemap is not a guarantee of indexing.',ids:['sitemap-generator','robots-txt-generator','meta-tag-generator']}
  ],
  'text-tools': [
    {heading:'Check and clean a draft',description:'Check word and character limits, convert capitalization as needed, and remove unwanted whitespace without deleting meaningful formatting.',ids:['word-counter','case-converter','whitespace-remover'],article:'word-counter-guide'},
    {heading:'Organize lines and test layouts',description:'Sort a list, remove duplicates when appropriate, or generate placeholder text for design mockups. Replace placeholder content before publishing.',ids:['line-sorter','lorem-ipsum-generator','word-counter'],article:'lorem-ipsum-generator-guide'},
    {heading:'Inspect encoded text',description:'Convert UTF-8 bytes to and from hexadecimal when debugging data. Encoding does not protect information from access.',ids:['text-to-hex','hex-to-text','base64-converter']}
  ],
  'utilities': [
    {heading:'Prepare structured data and source code',description:'Format JSON, convert records to tables and minify code for distribution. Preserve source files and check converted fields and production behavior.',ids:['json-formatter','csv-to-json','json-to-csv','html-minifier','css-minifier','js-minifier']},
    {heading:'Debug URLs, timestamps and identifiers',description:'Encode URL components, interpret timestamp units and test JavaScript regular expressions. Identifiers and encodings are not a substitute for authentication.',ids:['url-encoder-decoder','timestamp-converter','regex-tester','uuid-generator','base64-converter','random-number-generator']},
    {heading:'Create and check small visual assets',description:'Generate a QR code and scan the result before sharing, or inspect image colors and choose accessible contrast.',ids:['qr-code-generator','color-converter','base64-to-image','image-color-picker']}
  ],
};
