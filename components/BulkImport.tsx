
import React, { useState } from 'react';
import { 
  Upload, 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  Loader2,
  X,
  FileCode,
  ArrowRight
} from 'lucide-react';

const BulkImport: React.FC = () => {
  const [dragActive, setDragActive] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [status, setStatus] = useState<'idle' | 'uploading' | 'complete'>('idle');
  const [progress, setProgress] = useState(0);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFiles(prev => [...prev, ...Array.from(e.dataTransfer.files)]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFiles(prev => [...prev, ...Array.from(e.target.files as FileList)]);
    }
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const startIngestion = () => {
    if (files.length === 0) return;
    setStatus('uploading');
    let p = 0;
    const interval = setInterval(() => {
      p += 5;
      setProgress(p);
      if (p >= 100) {
        clearInterval(interval);
        setStatus('complete');
      }
    }, 100);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-3xl font-bold text-white tracking-tighter">Bulk Load Ingestion</h2>
        <p className="text-neutral-500 text-sm font-medium">Import carrier invoices and remittance data for variance detection.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div 
            className={`relative p-12 border-2 border-dashed rounded-2xl transition-all flex flex-col items-center justify-center text-center ${
              dragActive ? 'border-white bg-neutral-900' : 'border-neutral-800 bg-black'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input 
              type="file" 
              className="absolute inset-0 opacity-0 cursor-pointer" 
              multiple 
              onChange={handleFileChange}
              accept=".csv,.json,.xlsx"
            />
            <div className="p-4 bg-neutral-900 rounded-2xl mb-6 border border-neutral-800">
              <Upload className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Drop your files here</h3>
            <p className="text-neutral-500 text-xs font-medium uppercase tracking-widest mb-4">Supported: .CSV, .JSON, .XLSX</p>
            <button className="px-6 py-2 bg-white text-black text-[10px] font-black uppercase tracking-widest rounded-lg">
              Browse Files
            </button>
          </div>

          {files.length > 0 && status !== 'complete' && (
            <div className="bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden animate-in fade-in duration-300">
              <div className="p-4 border-b border-neutral-800 flex justify-between items-center bg-neutral-950">
                <h4 className="text-[10px] font-black uppercase tracking-widest text-neutral-500">Selected Payload</h4>
                <button onClick={() => setFiles([])} className="text-[10px] font-black uppercase tracking-widest text-red-500 hover:text-red-400">Clear All</button>
              </div>
              <div className="divide-y divide-neutral-800/50 max-h-64 overflow-y-auto">
                {files.map((file, i) => (
                  <div key={i} className="flex items-center justify-between p-4 hover:bg-neutral-800/30 transition-colors">
                    <div className="flex items-center gap-4">
                      {file.name.endsWith('.json') ? <FileCode className="w-5 h-5 text-neutral-500" /> : <FileText className="w-5 h-5 text-neutral-500" />}
                      <div>
                        <p className="text-xs font-bold text-white truncate max-w-[200px]">{file.name}</p>
                        <p className="text-[9px] font-bold text-neutral-700 uppercase">{(file.size / 1024).toFixed(1)} KB</p>
                      </div>
                    </div>
                    <button onClick={() => removeFile(i)} className="p-1 hover:text-red-500 text-neutral-700 transition-colors"><X className="w-4 h-4" /></button>
                  </div>
                ))}
              </div>
              <div className="p-6 bg-neutral-950 border-t border-neutral-800">
                <button 
                  onClick={startIngestion}
                  disabled={status === 'uploading'}
                  className="w-full py-4 bg-white text-black text-xs font-black uppercase tracking-widest rounded-lg flex items-center justify-center gap-3 hover:bg-neutral-200 disabled:opacity-50 transition-all"
                >
                  {status === 'uploading' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Processing Records {progress}%
                    </>
                  ) : (
                    <>
                      <ArrowRight className="w-4 h-4" />
                      Initiate Ingestion
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {status === 'complete' && (
            <div className="p-12 bg-neutral-900 border border-neutral-800 rounded-2xl text-center animate-in zoom-in-95 duration-500">
              <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-emerald-500/20">
                <CheckCircle2 className="w-8 h-8 text-emerald-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Ingestion Complete</h3>
              <p className="text-neutral-500 text-xs font-medium uppercase tracking-widest mb-8">
                {files.length} Files processed — 14 new variances detected
              </p>
              <button 
                onClick={() => setStatus('idle')}
                className="px-8 py-3 border border-neutral-700 text-white text-[10px] font-black uppercase tracking-widest rounded-lg hover:bg-neutral-800 transition-colors"
              >
                Start New Import
              </button>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-neutral-900 p-8 rounded-xl border border-neutral-800">
            <h3 className="text-[10px] font-black uppercase tracking-widest text-neutral-500 mb-6">Import Schema</h3>
            <div className="space-y-6">
              <SchemaItem label="Invoice Number" required={true} />
              <SchemaItem label="Gross Amount" required={true} />
              <SchemaItem label="Payer Name" required={true} />
              <SchemaItem label="Load Reference" required={false} />
              <SchemaItem label="Reason Code" required={false} />
            </div>
          </div>

          <div className="bg-neutral-900/30 p-8 rounded-xl border border-neutral-800">
            <div className="flex items-center gap-3 mb-4">
              <AlertCircle className="w-4 h-4 text-yellow-500" />
              <h4 className="text-[10px] font-black uppercase tracking-widest text-white">Validation Rules</h4>
            </div>
            <ul className="space-y-3">
              <li className="text-[10px] font-medium text-neutral-500 leading-relaxed">• Duplicate IDs will be automatically merged into existing cases.</li>
              <li className="text-[10px] font-medium text-neutral-500 leading-relaxed">• Large payloads (>10MB) should be chunked into separate files.</li>
              <li className="text-[10px] font-medium text-neutral-500 leading-relaxed">• Confidence recalculation will trigger immediately upon ingestion.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

const SchemaItem = ({ label, required }: { label: string; required: boolean }) => (
  <div className="flex items-center justify-between">
    <span className="text-xs font-bold text-neutral-300">{label}</span>
    <span className={`text-[8px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded ${required ? 'bg-white text-black' : 'bg-neutral-800 text-neutral-600'}`}>
      {required ? 'Required' : 'Optional'}
    </span>
  </div>
);

export default BulkImport;
