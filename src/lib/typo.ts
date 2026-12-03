/** Display typography: curly apostrophes for visible headings (page <title>/meta stay untouched). */
export const smart = (s: string) => s.replace(/(\w)'(\w)/g, '$1’$2');
