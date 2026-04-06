const fs = require('fs');
const path = './components/DestinationModal.tsx';
let content = fs.readFileSync(path, 'utf8');

const tabRegex = /<div className="flex overflow-x-auto custom-scrollbar gap-3 mb-10 border-b border-stone-200 pb-4">/g;
const replacement = `<div className="relative mb-10 border-b border-stone-200 pb-4">
                        <div className="flex overflow-x-auto custom-scrollbar gap-3 pb-2 pr-8">`;

content = content.replace(tabRegex, replacement);

// Now we need to replace the closing </div> for each of these.
// We can use a regex that looks for the end of the buttons list.
// The pattern is:
//                          </button>
//                     </div>
//                 )}

const closeRegex = /<\/button>\n\s*?<\/div>\n\s*?\)}/g;
const closeReplacement = `</button>\n                        </div>\n                        <div className="absolute top-0 right-0 bottom-4 w-16 bg-gradient-to-l from-white to-transparent pointer-events-none"></div>\n                    </div>\n                )}`;

content = content.replace(closeRegex, closeReplacement);

fs.writeFileSync(path, content);
console.log('Tabs styled successfully');
