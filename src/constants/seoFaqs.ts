// Editorial questions based on the tool's workflow and common failure cases.
// Keep visible content and structured data sourced from the same array.
const additions: Record<string, [string, string][]> = {
  'png-to-jpg': [
    ['Does converting PNG to JPG preserve transparency?', 'No. JPEG has no alpha channel. Inspect the resulting background, especially around logos and transparent graphics.'],
    ['Will a JPG be smaller than the original PNG?', 'Often for photographs, but size depends on image content and quality. Compare the downloaded file rather than assuming a reduction.'],
    ['Can I use JPG for a form that requires JPEG?', 'JPG and JPEG refer to the same format. Confirm the required extension, dimensions and maximum file size with the form provider.']
  ],
  'image-to-base64': [
    ['What is the difference between a Base64 string and a data URL?', 'A data URL includes a media type and a base64 prefix before the encoded string. Use the appropriate form for your application.'],
    ['Does Base64 make an image smaller?', 'No. Base64 generally increases the byte length by about one third before other compression. It is an encoding method, not image compression.'],
    ['How can I convert the Base64 string back into an image?', 'Use the Base64 to Image tool to decode the data and inspect the result. Do not paste confidential encoded data into unrelated services.']
  ],
  'image-watermark': [
    ['Can a watermark prevent someone from copying my photo?', 'It can identify or visibly label a copy, but it does not prevent copying, editing or removal. Keep your unmodified original.'],
    ['Where should I place a watermark?', 'Choose placement that remains visible without obscuring important details. Compare the preview before downloading.'],
    ['Does a watermark change my original image?', 'The downloaded result is a new image. Keep the original file separately if you may need to edit it again.']
  ],
  'image-rotate': [
    ['How do I turn a sideways picture upright?', 'Select the image and adjust its rotation until the preview is upright. Save the result and verify its orientation.'],
    ['Does a 90-degree rotation change the image dimensions?', 'The width and height are exchanged for a rectangular canvas when the image is rotated by a quarter turn. Check the output dimensions.'],
    ['Is rotating different from flipping a photo?', 'Yes. Rotation turns an image around a point, while a flip mirrors it horizontally or vertically.']
  ],
  'blur-image': [
    ['Can blur permanently anonymize sensitive information?', 'Not reliably. Weak blur may leave identifiable information. For confidential material, remove or fully cover sensitive regions in a separate copy and review the result.'],
    ['What happens when I increase the blur intensity?', 'Edges and fine details become softer. Compare the preview at normal viewing size before downloading.'],
    ['Does blurring reduce file size?', 'Sometimes, since an image with fewer sharp details may compress more easily. File format and encoding settings also affect size.']
  ],
  'favicon-generator': [
    ['Which favicon size should I use for a browser tab?', 'Small square icons such as 16 or 32 pixels are commonly used. Check that the design remains recognizable at those sizes.'],
    ['Can I use a rectangular logo?', 'Prepare a square version with suitable padding first. Small favicons work best when the important detail remains legible.']
  ],
  'age-calculator': [
    ['Can I calculate my age on an exam cutoff date?', 'Use the relevant date specified by the organizer. Check that your birth date and cutoff date are entered correctly.'],
    ['Why can two people born in the same year have different ages?', 'Their birthdays may fall on opposite sides of the chosen calculation date. Completed years depend on whether the birthday has occurred.']
  ],
  'image-to-pdf': [
    ['How can I put multiple photos into one PDF?', 'Select the images, arrange their order, choose the available page settings, then review the downloaded PDF.'],
    ['Why are margins or blank areas visible in my PDF?', 'A photograph and a PDF page may have different aspect ratios. The page layout can leave margins rather than stretch the picture.']
  ],
  'merge-pdf': [
    ['Can I choose which PDF appears first?', 'Arrange the selected documents in the desired order before merging. Inspect the first and last pages of the result.'],
    ['Will the merged file retain digital signatures?', 'Do not assume that document signatures or interactive features survive a merge. Keep signed originals and verify the combined document before use.']
  ],
  'split-pdf': [
    ['Can I extract just one page of a PDF?', 'Choose the desired page in the available selection controls. Verify that the downloaded document contains the intended page.'],
    ['Will splitting a PDF delete the original?', 'No. The result is a separate file. Keep the source document and verify the output page count.']
  ],
  'bmr-calculator': [
    ['Is BMR the same as daily energy expenditure?', 'No. BMR estimates energy use at rest; total daily expenditure also depends on activity and other factors.'],
    ['Can a BMR estimate determine my personal nutritional needs?', 'No. It is an equation-based estimate, not a clinical assessment or eating target. Discuss individual needs with a qualified healthcare professional.']
  ],
  'ideal-weight-calculator': [
    ['Why do different weight formulas return different results?', 'They use different equations and were developed for different purposes. None establishes a universal healthy weight for an individual.'],
    ['Is this weight estimate a medical diagnosis?', 'No. Body composition, age, medical history and other factors are not fully represented by these equations. Seek qualified clinical advice for individual health concerns.']
  ],
  'body-fat-calculator': [
    ['Why might my body fat estimate differ from another method?', 'Tape measurements and direct body composition measurements use different assumptions. Measurement technique and body proportions affect estimates.'],
    ['Can a body fat percentage diagnose a health condition?', 'No. It is an approximate measurement-based result and should not replace individualized professional assessment.']
  ],
  'interest-calculator': [
    ['How is simple interest different from compound interest?', 'Simple interest is calculated on the principal. Compound interest can also include interest accumulated in earlier periods.'],
    ['Are the results guaranteed by my bank?', 'No. Fees, taxes, compounding conventions and rate changes can affect real balances. Use the provider’s current terms for decisions.']
  ],
  'meta-tag-generator': [
    ['Where do I put generated meta tags?', 'Put the title and applicable metadata in the HTML head of the matching page. Check the published source afterward.'],
    ['Do meta keywords improve Google rankings?', 'No. Google does not use the meta keywords tag for web ranking. Write useful titles, descriptions and page content instead.']
  ],
  'robots-txt-generator': [
    ['Does Disallow remove a URL from Google Search?', 'Not necessarily. Robots.txt controls crawling rather than guaranteeing removal or preventing indexing of a known URL.'],
    ['Where should I publish robots.txt?', 'Publish it at the website root, such as https://example.com/robots.txt, and verify the response before changing crawler rules.']
  ],
  'sitemap-generator': [
    ['Should I include redirects or noindex pages in a sitemap?', 'Normally include canonical, indexable URLs you want search engines to discover, rather than duplicate variants or redirects.'],
    ['Does submitting XML guarantee indexing?', 'No. A sitemap helps discovery. Search engines independently assess and decide whether to index each URL.']
  ],
  'slug-generator': [
    ['Should I change an existing URL just to add a keyword?', 'Avoid unnecessary changes. If you must move a published URL, redirect the old URL and update internal links and the sitemap.'],
    ['Should a slug contain every search keyword?', 'No. A short readable description of the page is preferable to repeating similar keywords.']
  ],
  'serp-preview': [
    ['Will Google display the exact title I preview?', 'Not necessarily. Google can select or rewrite title links and snippets based on the page and query.'],
    ['Is there a strict maximum title or description length?', 'There is no universal character cutoff. Search displays vary by device and available space; prioritize accurate concise wording.']
  ],
  'case-converter': [
    ['What is sentence case?', 'Sentence case generally capitalizes the first word of a sentence. Check names and abbreviations manually after conversion.'],
    ['Can capitalization change the meaning of code?', 'Yes. Many programming languages and identifiers are case-sensitive. Avoid applying a text case conversion to code unless intentional.']
  ],
  'line-sorter': [
    ['Can sorting change the order of an existing list?', 'Yes. Choose the sorting rule you need and keep a copy of the original order if it matters.'],
    ['Why do numbers sometimes sort unexpectedly?', 'Text sorting may compare characters rather than numeric values. Inspect the order of mixed or numeric lines before using it.']
  ],
  'whitespace-remover': [
    ['Can I remove repeated spaces without deleting every word separator?', 'Use the available options for repeated spaces rather than the remove-all-spaces option. Preview the result.'],
    ['Is whitespace removal safe for source code?', 'Not always. Whitespace can be meaningful in code, markup and formatted data. Use a language-aware formatter for those cases.']
  ],
  'lorem-ipsum-generator': [
    ['Should I publish Lorem Ipsum on a live website?', 'No. It is useful for testing designs, not final content. Replace it with meaningful accessible text before publishing.'],
    ['When should I generate paragraphs instead of words?', 'Use paragraphs for article layouts and a short word or sentence sample for labels and compact interface previews.']
  ],
  'text-to-hex': [
    ['What does the hexadecimal value represent?', 'It represents bytes of the UTF-8 encoded text using digits 0–9 and letters A–F. Non-ASCII characters can take multiple bytes.'],
    ['Can I decode the output back into text?', 'Yes. Use Hex to Text with the encoded bytes and check the decoded result. Hex is not encryption.']
  ],
  'hex-to-text': [
    ['Why does a hexadecimal string sometimes fail to decode?', 'It may have incomplete byte pairs, invalid characters or byte sequences that are not valid UTF-8. Check the source encoding.'],
    ['Is hexadecimal the same as Base64?', 'No. Both encode data, but use different alphabets and lengths. Use the decoder that matches the original encoding.']
  ],
  'color-palette-generator': [
    ['Why can an extracted palette miss a small detail?', 'An image palette emphasizes representative or dominant colors. A small accent can be underrepresented; use Image Color Picker for an exact spot.'],
    ['Does a generated palette guarantee accessible text contrast?', 'No. Test the intended foreground and background combination for contrast before using it in a website.']
  ],
  'image-color-picker': [
    ['What is a HEX color code?', 'A six-digit HEX color normally represents red, green and blue channels. It is commonly used in CSS.'],
    ['Why can nearby pixels show different colors?', 'Compression, antialiasing, texture and lighting can change individual pixels. Inspect several samples before choosing a brand color.']
  ],
  'webp-to-jpg': [
    ['Does JPEG preserve a transparent WebP background?', 'No. JPEG cannot store transparency. Inspect the background in the resulting file.'],
    ['Can I use the converted JPG for an application form?', 'If the form accepts JPEG, check its dimensions, file size and extension after conversion. Use the image compressor or resizer if needed.']
  ],
  'timestamp-converter': [
    ['How can I distinguish Unix seconds from milliseconds?', 'Contemporary timestamps commonly use 10 digits for seconds or 13 for milliseconds, but confirm units from the system that produced them.'],
    ['Does a Unix timestamp change with time zone?', 'The represented instant does not change. Its formatted local date and time depend on the selected time zone.']
  ],
  'base64-converter': [
    ['Why does a Base64 string sometimes end with equals signs?', 'Padding characters can complete the last group in standard Base64. Some variants omit padding.'],
    ['Is Base64 safe for storing passwords?', 'No. Anyone with the encoded value may be able to decode it. Do not use encoding as a security control.']
  ],
  'currency-converter': [
    ['Why is my calculated amount different from a bank quote?', 'Banks and payment providers can apply different exchange rates, fees or spreads. Check an actual quote before a transaction.'],
    ['Does the converter transmit my entered amount?', 'The conversion amount is calculated in the browser. Rate providers receive requests for public rate data or selected currencies.']
  ],
  'currency-denomination': [
    ['How do I check that a cash total is correct?', 'Verify each denomination and its count, then compare the calculated sum with a separate count before recording the total.'],
    ['Does this tool convert one currency to another?', 'No. It counts cash in a selected currency. Use the Currency Converter for indicative exchange values.']
  ],
  'sip-calculator': [
    ['Are projected SIP returns guaranteed?', 'No. The result is a mathematical projection under your chosen assumptions; investment values can rise or fall.'],
    ['Why should I compare different assumed return rates?', 'Different assumptions can produce very different outcomes. Compare scenarios rather than treating one projected value as a promise.']
  ],
  'advanced-loan-calculator': [
    ['How is an amortization schedule different from an EMI estimate?', 'The schedule shows how each payment is allocated between principal and interest over time. An EMI is the periodic payment amount.'],
    ['What happens when the loan interest rate changes?', 'An estimate based on a fixed assumed rate may no longer apply. Compare the new lender terms and any fees before making decisions.']
  ],
  'percentage-calculator': [
    ['What is the difference between percent change and percentage points?', 'A rise from 10% to 15% is five percentage points, or a 50% relative increase from the original 10%.'],
    ['Can I calculate percentage change from a zero starting value?', 'The usual relative change formula divides by the starting value, so a percentage change from zero is undefined.']
  ],
  'inflation-calculator': [
    ['What is the difference between nominal and real value?', 'Nominal value is the amount of money stated at the time; real value adjusts for changes in purchasing power.'],
    ['Can an inflation estimate predict future prices?', 'No. Future inflation is uncertain. The result depends on the chosen inputs, rate assumptions and relevant country data.']
  ],
  'pdf-to-png': [
    ['Why convert PDF pages to PNG?', 'PNG can be useful when you need a page as a lossless raster image rather than an editable PDF document.'],
    ['Can I select text in the converted PNG?', 'No. A raster PNG contains pixels rather than an embedded text layer. OCR may be useful if you need text from the image.']
  ],
  'pdf-to-jpg': [
    ['When is JPG preferable to PNG for PDF pages?', 'JPEG is often useful for photographs or smaller previews, while PNG can better preserve sharp text and line art. Compare the output.'],
    ['Does the JPG retain links and selectable PDF text?', 'No. A JPG is a raster image of the page, not an interactive document. Keep the original PDF.']
  ],
  'pdf-reader': [
    ['Why can I not find text in a scanned PDF?', 'Some scanned PDFs contain only images. Text search requires a text layer; OCR may be needed to extract words.'],
    ['Can a browser PDF reader preserve the original document?', 'Viewing a PDF does not normally modify it. Keep the original file if you need to share or edit it later.']
  ],
  'pdf-page-counter': [
    ['Can I check a PDF against a maximum page limit?', 'Yes. Read the displayed number of pages and compare it with the submission limit before uploading.'],
    ['Does the page count tell me the file size?', 'Page count and bytes are different properties. A short image-heavy PDF can be larger than a long text document.']
  ],
  'pdf-page-rotator': [
    ['What is the difference between rotating a page and zooming it?', 'Rotation changes page orientation; zoom changes only the viewing scale. Check the saved page orientation.'],
    ['Can rotating pages affect document signatures?', 'Modifying a signed document may invalidate its signature. Retain the original and verify digital signatures when necessary.']
  ],
  'regex-tester': [
    ['What does the global flag do in JavaScript regex?', 'The global flag enables matching across multiple occurrences rather than stopping at the first match in many operations.'],
    ['Will my JavaScript pattern behave the same in every language?', 'Not necessarily. Regular expression engines differ in syntax and supported features; test in the target environment.']
  ],
  'url-encoder-decoder': [
    ['Why is a space sometimes represented as %20 or a plus sign?', 'Percent encoding and HTML form encoding differ. A plus sign can represent a space in form-encoded query data, but not every URL context.'],
    ['Should I encode an entire URL or just its parameter?', 'Usually encode the individual component when constructing a URL so structural separators are not unintentionally changed.']
  ],
  'csv-to-json': [
    ['Why do CSV headers matter when creating JSON?', 'Column headers commonly become object keys. Check for duplicate or empty headers and review the converted records.'],
    ['Can a comma appear inside a CSV field?', 'Yes, when quoted according to CSV rules. Check the parsed output if cells contain commas, quotes or line breaks.']
  ],
  'json-to-csv': [
    ['What happens to nested JSON objects in CSV?', 'CSV is tabular and cannot directly represent complex nesting. Inspect how converted fields are serialized or flattened before importing.'],
    ['Why do some spreadsheet values change after import?', 'Spreadsheet software may auto-detect dates or numbers and alter leading zeros. Select appropriate column types when importing.']
  ],
  'html-minifier': [
    ['Can removing whitespace change an HTML page?', 'Yes, whitespace can affect visible text, preformatted blocks or scripts. Test the minified result rather than assuming identical output.'],
    ['Should I replace my editable HTML with the minified version?', 'Keep readable source files and use a minified copy for deployment. Validate the output in a browser.']
  ],
  'css-minifier': [
    ['What is the purpose of CSS minification?', 'It removes or shortens unnecessary code where supported to reduce file size. Keep readable source styles for maintenance.'],
    ['Should I test styles after minifying CSS?', 'Yes. Check responsive layouts and newer syntax to ensure the output still behaves as expected.']
  ],
  'js-minifier': [
    ['Can minification make JavaScript unreadable?', 'It can shorten names and remove formatting, which makes debugging harder. Keep the source and test the production output.'],
    ['Is JavaScript minification a way to protect secrets?', 'No. Code delivered to browsers can still be inspected. Never include private keys or server credentials in client code.']
  ],
  'color-converter': [
    ['Do HEX, RGB and HSL represent different colors?', 'They are different ways of expressing a color. Equivalent values can represent the same appearance, subject to rounding.'],
    ['How do I use a converted color on a website?', 'Copy the format appropriate for CSS or your design software and check contrast against its background.']
  ],
  'unlock-pdf': [
    ['Can I unlock a PDF without permission?', 'No. Use this tool only on documents you own or are explicitly allowed to modify, with the necessary password.'],
    ['Should I keep my original protected PDF?', 'Yes. Store it securely if you still need the protection or original signatures and verify the saved copy.']
  ],
  'calorie-calculator': [
    ['Can an energy expenditure estimate be used as a dietary prescription?', 'No. Equations cannot account for every individual medical or nutritional need. Consult a qualified clinician for personalized guidance.'],
    ['What affects daily energy expenditure?', 'Many factors, including activity, body composition, age and individual physiology, influence it. Calculator results are approximate.']
  ],
  'uuid-generator': [['Is a UUID an authentication token?', 'Not by itself. Treat identifiers and security credentials differently; use a purpose-built cryptographically secure authentication system.']],
  'random-number-generator': [['Can I use this generator for a password or a security key?', 'Do not use a general-purpose number generator for credentials, tokens or other security-sensitive tasks. Use a dedicated cryptographic tool.']],
  'compress-pdf': [['Can compression make a PDF difficult to read?', 'Re-saving a document can affect forms, signatures or other features, even without intentional image downsampling. Open the output, check legibility and retain the original.']]
};

const corrected: Record<string, {question: string; answer: string}[]> = {
  'calorie-calculator': [{question:'What is TDEE?', answer:'Total daily energy expenditure is the estimated energy used over a day, including activity. It is not a personalized nutrition prescription.'}],
  'pdf-page-counter': [{question:'How fast is the page counter?',answer:'It depends on PDF size, structure and your device. Wait until the count is displayed; damaged or protected files may not open.'}],
  'html-minifier': [{question:'Does minification always preserve HTML behavior?',answer:'No. Whitespace and certain markup can be meaningful. Test the output in a browser and keep the original.'}],
  'css-minifier': [{question:'Is it safe to minify CSS?',answer:'Minification is common, but check the result with your actual styles and browsers. Keep an unminified source.'}],
  'merge-pdf': [{question:'Is there a file size limit?',answer:'The practical limit depends on available memory, file structure and browser. Large or damaged documents may fail; try smaller batches.'}],
  'body-fat-calculator': [{question:'How accurate is the US Navy Method?',answer:'It is an estimate based on measurements, not a direct body composition test. Results can differ with measurement technique and individual proportions.'}],
  'ideal-weight-calculator': [{question:'What is the Devine Formula?',answer:'It is one historical estimate based on height and sex. It was not designed to define a universal healthy body weight.'}],
  'random-number-generator': [{question:'Is this generator suitable for security-sensitive randomness?',answer:'No. It is intended for general-purpose selections and examples, not cryptographic keys.'},{question:'Can I generate decimal numbers?',answer:'This tool generates integers in the chosen range.'}],
  'serp-preview': [{question:'What is the ideal length for a meta description?',answer:'There is no fixed ideal length. Write an accurate summary; Google can truncate or replace the snippet according to context.'}],
  'webp-to-jpg': [{question:'Will I lose quality?',answer:'JPEG is typically lossy and does not preserve transparency. Compare the converted file with the original.'}]
};

export function getEditorialFaqs(id: string, original: {question: string; answer: string}[]) {
  return [...(corrected[id] ?? original), ...(additions[id] ?? []).map(([question,answer])=>({question,answer}))];
}
