const fs = require('fs');
const path = './components/DestinationModal.tsx';
let content = fs.readFileSync(path, 'utf8');

content = content.replace(/className="flex flex-wrap items-center justify-center sm:justify-start gap-3 mb-10 border-b border-stone-200 pb-6"/g, 'className="flex overflow-x-auto custom-scrollbar gap-3 mb-10 border-b border-stone-200 pb-4"');

content = content.replace(/className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 \${/g, 'className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex-shrink-0 ${');

fs.writeFileSync(path, content);
console.log('Done');
