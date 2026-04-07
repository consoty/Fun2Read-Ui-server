import fs from 'fs';
import pdfjsLib from 'pdfjs-dist/legacy/build/pdf.js';

async function readPDFRange(path, start, end) {
    const data = new Uint8Array(fs.readFileSync(path));

    const pdf = await pdfjsLib.getDocument({ data }).promise;

    const totalpages=pdf.numPages
    //fix the range errors 
    let finalText = "";

    for (let i = start; i <= end; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();

        const pageText = content.items.map(item => item.str).join(" ");
        finalText += pageText + "\n";
    }
    return finalText;
}

// ✅ correct usage
// const test = await readPDFRange("/home/deepak/Desktop/BackendProjectCamp/Uploads/VSCode-shortcuts.pdf", 1,4);

// console.log(test)

export default readPDFRange


