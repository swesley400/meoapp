// ESM shim for pdfmake/build/vfs_fonts
// The original vfs_fonts.js sets this.pdfMake = { vfs: {...} }
// We need to load it and capture the result

// Create a context object to capture the assignment
const context = { pdfMake: undefined };

// Load the vfs_fonts file content and execute it
// The file does: this.pdfMake = this.pdfMake || {}; this.pdfMake.vfs = {...};
import vfsFontsModule from 'pdfmake/build/vfs_fonts.js';

// Initialize global pdfMake if needed
if (typeof window !== 'undefined') {
  window.pdfMake = window.pdfMake || {};
}
if (typeof globalThis !== 'undefined') {
  globalThis.pdfMake = globalThis.pdfMake || {};
}

// Import will execute the file which sets global pdfMake
// Now export it in the format expected by the library
const vfsFonts = vfsFontsModule || (typeof window !== 'undefined' && window.pdfMake ? { pdfMake: window.pdfMake } : { pdfMake: { vfs: {} } });

export default vfsFonts;
