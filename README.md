# Sohelix – free online tools

**Live website:** [sohelix.com](https://sohelix.com/)

Sohelix provides browser-based utilities for image editing, PDF workflows, text, developer tasks, SEO and everyday calculations. Most file tools process selected files locally; features that fetch external data may make network requests. Core tools are free to use without creating an account.

## Popular tools

- [Exam photo resizer](https://sohelix.com/tools/exam-photo-resizer/) — custom pixels and JPEG size limits
- [Signature resizer](https://sohelix.com/tools/signature-resizer/) — signature image dimensions and file size
- [Image compressor](https://sohelix.com/tools/compress-image/) — compare original and output size
- [Merge PDF](https://sohelix.com/tools/merge-pdf/) — combine documents
- [PDF page counter](https://sohelix.com/tools/pdf-page-counter/) — check the number of pages
- [JSON formatter](https://sohelix.com/tools/json-formatter/) — format and validate JSON

## Development

React, TypeScript, Vite, Tailwind CSS and static HTML prerendering for the canonical pages, deployed via Cloudflare Pages.

```sh
npm install
npm run dev
npm run build
```

The build checks canonical URLs, tool coverage, metadata, redirects and internal links. See [tool guides](https://sohelix.com/blog/) for public instructions and [contact Sohelix](https://sohelix.com/contact/) to report issues. Avoid including confidential files or personal information in public issues.

Read the [privacy policy](https://sohelix.com/privacy-policy/) for details on file processing and optional analytics.
