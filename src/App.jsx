import { useState } from 'react';
import { generateKDPContent } from './generator';

function App() {
  const [inputs, setInputs] = useState({
    bookType: 'Coloring Book',
    audience: 'Adults',
    theme: 'Animals',
    size: '8.5 x 11 inches',
    pages: 30,
    style: 'Detailed',
    color: 'Black & White'
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInputs(prev => ({ ...prev, [name]: value }));
  };

  const handleGenerate = () => {
    const generated = generateKDPContent(inputs);
    setResult(generated);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8 font-sans text-gray-800">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-extrabold text-indigo-600 mb-2">Amazon KDP Publishing AI Tool</h1>
        <p className="text-gray-600">Generate titles, descriptions, and prompts for your low-content books.</p>
      </header>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Input Section */}
        <div className="bg-white p-6 rounded-xl shadow-md lg:col-span-1 h-fit">
          <h2 className="text-2xl font-bold mb-6 text-gray-700 border-b pb-2">Project Details</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Book Type</label>
              <select name="bookType" value={inputs.bookType} onChange={handleChange} className="w-full border-gray-300 rounded-md shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border">
                <option>Coloring Book</option>
                <option>Journal</option>
                <option>Planner</option>
                <option>Activity Book</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Target Audience</label>
              <select name="audience" value={inputs.audience} onChange={handleChange} className="w-full border-gray-300 rounded-md shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border">
                <option>Kids</option>
                <option>Teens</option>
                <option>Adults</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Theme</label>
              <select name="theme" value={inputs.theme} onChange={handleChange} className="w-full border-gray-300 rounded-md shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border">
                <option>Animals</option>
                <option>Mandala</option>
                <option>Nature</option>
                <option>Quotes</option>
                <option>Fantasy</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Interior Size</label>
              <select name="size" value={inputs.size} onChange={handleChange} className="w-full border-gray-300 rounded-md shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border">
                <option>8.5 x 11 inches</option>
                <option>6 x 9 inches</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Number of Pages</label>
              <input type="number" name="pages" value={inputs.pages} onChange={handleChange} className="w-full border-gray-300 rounded-md shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border" min="1" max="100" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Style</label>
              <select name="style" value={inputs.style} onChange={handleChange} className="w-full border-gray-300 rounded-md shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border">
                <option>Simple</option>
                <option>Cute</option>
                <option>Detailed</option>
                <option>Minimal</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Color Format</label>
              <select name="color" value={inputs.color} onChange={handleChange} className="w-full border-gray-300 rounded-md shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border">
                <option>Black & White</option>
                <option>Color</option>
              </select>
            </div>

            <button onClick={handleGenerate} className="w-full bg-indigo-600 text-white py-3 px-4 rounded-md hover:bg-indigo-700 transition duration-300 font-bold shadow-lg mt-4">
              Generate Content
            </button>
          </div>
        </div>

        {/* Output Section */}
        <div className="lg:col-span-2 space-y-6">
          {!result && (
            <div className="bg-white p-10 rounded-xl shadow-md text-center text-gray-400 flex flex-col items-center justify-center h-64 border-2 border-dashed border-gray-300">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
              <p>Configure your book details and click Generate to see results.</p>
            </div>
          )}

          {result && (
            <>
              {/* Book Metadata */}
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-bold mb-4 text-gray-800 border-b pb-2 flex justify-between items-center">
                  Book Metadata
                  <button onClick={() => copyToClipboard(`${result.title}
${result.subtitle}

${result.description}`)} className="text-xs bg-gray-200 hover:bg-gray-300 px-2 py-1 rounded text-gray-700">Copy All</button>
                </h3>
                <div className="space-y-4">
                  <div>
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Book Title</span>
                    <p className="text-lg font-medium text-gray-900 bg-gray-50 p-3 rounded border border-gray-100">{result.title}</p>
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Subtitle</span>
                    <p className="text-md text-gray-700 bg-gray-50 p-3 rounded border border-gray-100">{result.subtitle}</p>
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Description (HTML/Markdown)</span>
                    <pre className="text-sm text-gray-600 bg-gray-50 p-3 rounded border border-gray-100 whitespace-pre-wrap font-mono mt-1">{result.description}</pre>
                  </div>
                </div>
              </div>

              {/* Image Prompts */}
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-bold mb-4 text-gray-800 border-b pb-2 flex justify-between items-center">
                  AI Image Prompts ({result.prompts.length})
                  <button onClick={() => copyToClipboard(result.prompts.join('\n\n'))} className="text-xs bg-gray-200 hover:bg-gray-300 px-2 py-1 rounded text-gray-700">Copy All</button>
                </h3>
                <div className="h-96 overflow-y-auto pr-2 space-y-3 custom-scrollbar">
                  {result.prompts.map((prompt, index) => (
                    <div key={index} className="p-3 bg-gray-50 rounded border border-gray-200 text-sm text-gray-700 group hover:bg-gray-100 transition">
                      <div className="flex justify-between gap-2">
                        <span className="font-mono text-xs text-gray-400 select-none">{String(index + 1).padStart(2, '0')}</span>
                        <p className="flex-1">{prompt}</p>
                        <button onClick={() => copyToClipboard(prompt)} className="opacity-0 group-hover:opacity-100 text-indigo-600 hover:text-indigo-800 text-xs font-bold">Copy</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tips */}
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-bold mb-4 text-gray-800 border-b pb-2">Publishing Tips</h3>
                <div className="prose prose-indigo text-gray-600 text-sm">
                  <pre className="whitespace-pre-wrap font-sans">{result.tips}</pre>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
