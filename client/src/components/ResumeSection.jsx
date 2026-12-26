import React, { useEffect, useState } from 'react';
import { AlertCircle, Download, ExternalLink, FileText } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioConfig';
import Reveal from './Reveal';

export default function ResumeSection({ standalone = false }) {
  const { resume } = portfolioConfig;
  const [pdfAvailable, setPdfAvailable] = useState(null);

  useEffect(() => {
    let active = true;
    fetch(resume.filePath, { method: 'HEAD' })
      .then((res) => {
        const contentType = res.headers.get('content-type') || '';
        const isPdf = res.ok && contentType.includes('application/pdf');
        if (active) setPdfAvailable(isPdf);
      })
      .catch(() => {
        if (active) setPdfAvailable(false);
      });

    return () => {
      active = false;
    };
  }, [resume.filePath]);

  return (
    <section
      id="resume"
      className={`relative z-10 border-b border-[#F5F2EB]/10 bg-[#0A0A0C]/70 ${
        standalone ? 'py-14 sm:py-20' : 'py-16 sm:py-20'
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="border border-[#F5F2EB]/15 bg-[#101012] p-6 transition-colors duration-300 hover:border-[#C8B89A]/40 sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              {/* Left: Icon + Heading + Description */}
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#C8B89A]/40 bg-[#080809]">
                  <FileText className="h-5 w-5 text-[#C8B89A]" />
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <p className="font-mono-tech text-[11px] tracking-[0.22em] text-[#C8B89A] uppercase">
                      06 // Curriculum Vitae
                    </p>
                    <span className="font-mono-tech border border-[#F5F2EB]/12 bg-[#080809] px-2 py-0.5 text-[10px] tracking-[0.12em] text-[#9A9892] uppercase">
                      {pdfAvailable === null
                        ? 'Checking PDF'
                        : pdfAvailable
                          ? 'PDF Verified'
                          : 'Not Uploaded'}
                    </span>
                  </div>

                  <h2 className="font-display mt-2 text-2xl font-medium tracking-[0.12em] text-[#FFFFFF] uppercase sm:text-3xl">
                    Resume
                  </h2>

                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#9A9892]">
                    Open or download my verified resume PDF covering education, full-stack
                    projects, internships, and technical skills.
                  </p>
                </div>
              </div>

              {/* Right: Action Buttons or Honest Fallback */}
              <div className="flex flex-wrap items-center gap-3 lg:shrink-0">
                {pdfAvailable ? (
                  <>
                    <a
                      href={resume.filePath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-[#F5F2EB] bg-[#F5F2EB] px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-[#080809] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C8B89A] hover:bg-[#C8B89A]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>View Resume</span>
                    </a>

                    <a
                      href={resume.filePath}
                      download={resume.fileName}
                      className="inline-flex items-center gap-1.5 border border-[#F5F2EB]/20 bg-[#080809] px-3.5 py-2 text-[11px] font-medium tracking-[0.12em] text-[#F5F2EB] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C8B89A] hover:text-[#C8B89A]"
                    >
                      <Download className="h-3.5 w-3.5 text-[#C8B89A]" />
                      <span>Download PDF</span>
                    </a>
                  </>
                ) : pdfAvailable === false ? (
                  <div className="flex items-start gap-2.5 border border-[#F5F2EB]/12 bg-[#080809] px-4 py-3 text-xs text-[#9A9892]">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C8B89A]" />
                    <span className="break-all">
                      Resume PDF not found at{' '}
                      <code className="font-mono-tech text-[#C8B89A]">
                        client/public{resume.filePath}
                      </code>
                    </span>
                  </div>
                ) : (
                  <span className="font-mono-tech border border-[#F5F2EB]/15 bg-[#080809] px-3.5 py-2 text-[11px] text-[#9A9892]">
                    Checking PDF...
                  </span>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
