import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Download, RefreshCw } from 'lucide-react';
import { DOCUMENT_SAMPLES } from '../../data/solutionsData';

type OutputFormat = 'table' | 'json' | 'csv';

export function DocumentPreview() {
  const [sampleId, setSampleId] = useState(DOCUMENT_SAMPLES[0].id);
  const [format, setFormat] = useState<OutputFormat>('table');
  const [isScanning, setIsScanning] = useState(false);
  const [copied, setCopied] = useState(false);
  const scanTimerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (scanTimerRef.current !== null) window.clearTimeout(scanTimerRef.current);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const sample =
    DOCUMENT_SAMPLES.find((s) => s.id === sampleId) ?? DOCUMENT_SAMPLES[0];

  const jsonString = JSON.stringify(
    Object.fromEntries(sample.fields.map((f) => [f.key, f.value])),
    null,
    2
  );

  const csvString = [
    'field,value,confidence',
    ...sample.fields.map(
      (f) => `"${f.key}","${f.value.replaceAll('"', '""')}","${f.confidence}"`
    ),
  ].join('\n');

  const handleRunScan = () => {
    if (scanTimerRef.current !== null) window.clearTimeout(scanTimerRef.current);
    setIsScanning(true);
    scanTimerRef.current = window.setTimeout(() => {
      setIsScanning(false);
      scanTimerRef.current = null;
    }, 650);
  };

  const handleCopy = async () => {
    const payload = format === 'csv' ? csvString : jsonString;
    try {
      await navigator.clipboard.writeText(payload);
      setCopied(true);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        copyTimerRef.current = null;
      }, 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleDownload = () => {
    const isCsv = format === 'csv';
    const content = isCsv ? csvString : jsonString;
    const blob = new Blob([content], {
      type: isCsv ? 'text/csv;charset=utf-8' : 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${sample.id}-extracted.${isCsv ? 'csv' : 'json'}`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#E4E7EC]">
      {/* Visual source document column */}
      <div className="lg:col-span-5 p-4 sm:p-6 lg:p-8 bg-[#FAFAFA] flex flex-col justify-between gap-6">
        <div>
          <div className="flex flex-wrap gap-1.5 mb-5">
            {DOCUMENT_SAMPLES.map((doc) => (
              <button
                key={doc.id}
                type="button"
                onClick={() => {
                  setSampleId(doc.id);
                  setCopied(false);
                }}
                className={`px-3 py-2 sm:py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  sampleId === doc.id
                    ? 'bg-[#1D4ED8] text-white'
                    : 'bg-white text-[#475467] border border-[#E4E7EC] hover:border-[#D0D5DD] hover:text-[#0F1419]'
                }`}
              >
                {doc.title}
              </button>
            ))}
          </div>

          {/* Crisp simulated paper sheet */}
          <div
            className={`bg-white border border-[#E4E7EC] rounded-lg p-5 sm:p-6 transition-opacity duration-200 ${
              isScanning ? 'opacity-60' : 'opacity-100'
            }`}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E4E7EC]">
              <div>
                <p className="font-mono text-xs font-medium tracking-tight text-[#0F1419]">
                  {sample.sourceHeader}
                </p>
                <p className="text-xs text-[#667085] mt-1">{sample.sourceParty}</p>
              </div>
              <div className="text-right font-mono text-[11px] text-[#667085] tabular-nums">
                <p className="text-[#0F1419] font-medium">{sample.sourceRef}</p>
                <p>{sample.sourceDate}</p>
              </div>
            </div>

            <div className="py-4 space-y-3 border-b border-[#E4E7EC]">
              {sample.sourceLines.map((line) => (
                <div
                  key={line.desc}
                  className="flex items-baseline justify-between gap-4 text-xs"
                >
                  <div>
                    <p className="text-[#0F1419] font-medium">{line.desc}</p>
                    <p className="text-[#667085] font-mono text-[11px] mt-0.5">
                      {line.meta}
                    </p>
                  </div>
                  <span className="font-mono text-[#0F1419] tabular-nums shrink-0">
                    {line.amount}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-3 flex items-center justify-between text-xs font-medium text-[#0F1419]">
              <span className="text-[#667085]">Summary line</span>
              <span className="font-mono tabular-nums">{sample.sourceTotal}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <span className="text-xs text-[#667085]">
            {sample.pages} · Parsed in {sample.processingTime}
          </span>
          <button
            type="button"
            onClick={handleRunScan}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#0F1419] bg-white border border-[#D0D5DD] hover:bg-[#F2F4F7] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${isScanning ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            {isScanning ? 'Extracting…' : 'Re-run extraction'}
          </button>
        </div>
      </div>

      {/* Extracted structured data column */}
      <div className="lg:col-span-7 p-4 sm:p-6 lg:p-8 bg-white flex flex-col justify-between gap-6 min-w-0">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E4E7EC]">
            <div>
              <h3 className="font-display text-base font-semibold text-[#0F1419]">
                Extracted output
              </h3>
              <p className="text-xs text-[#667085] mt-0.5">
                {sample.fields.length} validated fields · {sample.type}
              </p>
            </div>
            <div className="flex items-center p-0.5 bg-[#F2F4F7] rounded-md">
              {(['table', 'json', 'csv'] as const).map((fmt) => (
                <button
                  key={fmt}
                  type="button"
                  onClick={() => setFormat(fmt)}
                  className={`px-3 py-1 text-xs font-medium rounded transition-colors cursor-pointer ${
                    format === fmt
                      ? 'bg-white text-[#0F1419]'
                      : 'text-[#475467] hover:text-[#0F1419]'
                  }`}
                >
                  {fmt === 'table' ? 'Table' : fmt.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          {format === 'table' && (
            <div className="overflow-x-auto mt-2">
              <table className="w-full min-w-[340px] text-sm border-collapse">
                <thead>
                  <tr className="border-b border-[#E4E7EC] text-left text-xs text-[#667085]">
                    <th className="py-2.5 pr-4 font-medium">Field</th>
                    <th className="py-2.5 pr-4 font-medium">Extracted value</th>
                    <th className="py-2.5 font-medium text-right">Confidence</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4E7EC]">
                  {sample.fields.map((field) => (
                    <tr key={field.key}>
                      <td className="py-2.5 pr-4 text-xs text-[#667085]">
                        {field.label}
                      </td>
                      <td className="py-2.5 pr-4 font-mono text-xs text-[#0F1419]">
                        {field.value}
                      </td>
                      <td className="py-2.5 font-mono text-xs text-[#475467] text-right tabular-nums">
                        {field.confidence}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {format === 'json' && (
            <pre className="mt-4 p-3.5 sm:p-4 bg-[#FAFAFA] border border-[#E4E7EC] rounded-lg font-mono text-[11px] sm:text-xs leading-relaxed text-[#0F1419] max-w-full overflow-x-auto">
              {jsonString}
            </pre>
          )}

          {format === 'csv' && (
            <pre className="mt-4 p-3.5 sm:p-4 bg-[#FAFAFA] border border-[#E4E7EC] rounded-lg font-mono text-[11px] sm:text-xs leading-relaxed text-[#0F1419] max-w-full overflow-x-auto">
              {csvString}
            </pre>
          )}
        </div>

        <div className="pt-4 border-t border-[#E4E7EC] flex flex-wrap items-center justify-end gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 sm:py-2 text-xs font-medium text-[#0F1419] bg-[#F2F4F7] hover:bg-[#E4E7EC] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                Copied
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                Copy {format === 'csv' ? 'CSV' : 'JSON'}
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 sm:py-2 text-xs font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            Download {format === 'csv' ? 'CSV' : 'JSON'}
          </button>
        </div>
      </div>
    </div>
  );
}
