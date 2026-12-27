import createQpdf from '@neslinesli93/qpdf-wasm';
import wasmUrl from '@neslinesli93/qpdf-wasm/dist/qpdf.wasm?url';

// A fresh worker is created for each document and terminated by the caller.
self.onmessage = async (event: MessageEvent<{ bytes: ArrayBuffer; password: string }>) => {
  const { bytes, password } = event.data;
  const diagnostic: string[] = [];
  try {
    const options = {
      locateFile: () => wasmUrl,
      noInitialRun: true,
      print: () => {},
      printErr: (line: string) => diagnostic.push(line)
    };
    const qpdf = await createQpdf(options);
    const fs = qpdf.FS as typeof qpdf.FS & {
      writeFile: (path: string, data: Uint8Array) => void;
      unlink: (path: string) => void;
    };
    let status: number;
    try {
      fs.writeFile('/input.pdf', new Uint8Array(bytes));
      status = qpdf.callMain([`--password=${password}`, '--decrypt', '/input.pdf', '/output.pdf']);
      if (status !== 0) {
        const message = diagnostic.join(' ').toLowerCase();
        throw new Error(status === 3 ? 'The PDF has structural warnings. No output was provided to avoid silent damage.' :
          message.includes('password') ? 'Incorrect or missing PDF password. Enter the correct password and try again.' :
          'Could not unlock this PDF. Check the password and make sure the file is a valid, undamaged PDF.');
      }
      const output = fs.readFile('/output.pdf').slice();
      if (output.byteLength < 8 || new TextDecoder().decode(output.subarray(0, 5)) !== '%PDF-') {
        throw new Error('The PDF engine returned an invalid file.');
      }
      const buffer = output.buffer as ArrayBuffer;
      self.postMessage({ ok: true, bytes: buffer }, { transfer: [buffer] });
    } finally {
      try { fs.unlink('/input.pdf'); } catch {}
      try { fs.unlink('/output.pdf'); } catch {}
    }
  } catch (err) {
    self.postMessage({ ok: false, message: err instanceof Error ? err.message : 'The PDF could not be unlocked.' });
  }
};
