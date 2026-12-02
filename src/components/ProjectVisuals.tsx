import React from 'react';
import { CloudSun } from 'lucide-react';
import type { ProjectVisualId } from '../config/portfolioConfig';

interface ProjectVisualProps {
  visualId: ProjectVisualId;
  featured?: boolean;
  previewBadge?: string;
}

const PreviewTag: React.FC<{ label?: string }> = ({ label }) => {
  if (!label) return null;
  return (
    <span className="text-[10.5px] font-mono-tech text-[#9A9AA0] whitespace-nowrap">
      {label}
    </span>
  );
};

export const ProjectVisual: React.FC<ProjectVisualProps> = ({
  visualId,
  featured = false,
  previewBadge,
}) => {
  const heightClass = featured
    ? 'min-h-[240px] lg:min-h-[268px]'
    : 'h-[204px]';

  switch (visualId) {
    case 'zoya-ai':
      return (
        <div
          aria-hidden="true"
          className={`relative w-full overflow-hidden rounded-xl border border-[rgba(242,138,42,0.28)] bg-[#060606] ${heightClass} flex flex-col justify-between p-4 sm:p-5`}
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 15%, rgba(242,138,42,0.22), transparent 58%)',
            }}
          />
          <div className="relative z-10 flex items-center justify-between pb-3 border-b border-white/8 text-[11px] font-mono-tech">
            <div className="flex items-center gap-2 text-white/90">
              <span className="w-2 h-2 rounded-full bg-[#F28A2A] shadow-[0_0_10px_rgba(242,138,42,0.9)]" />
              <span>Zoya AI Assistant</span>
            </div>
            <PreviewTag label={previewBadge ?? 'Live Web Interface'} />
          </div>

          {/* Conversational Workspace Preview */}
          <div className="relative z-10 my-3 space-y-2.5 text-[12px]">
            <div className="ml-auto max-w-[82%] rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-[#D4D4D6]">
              Summarize key steps for structuring a secure web workflow.
            </div>
            <div className="mr-auto max-w-[88%] rounded-xl border border-[rgba(242,138,42,0.24)] bg-[#140D08]/90 px-3.5 py-2.5 text-[#F7E5D4] leading-relaxed">
              <div className="text-[10.5px] font-mono-tech text-[#F28A2A] mb-1">
                Zoya
              </div>
              Start with strict input validation, least-privilege access boundaries, and clear error handling across client and API layers.
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between rounded-lg border border-white/10 bg-black/75 px-3 py-2 text-[11px] text-[#9A9AA0]">
            <span>Ask Zoya anything…</span>
            <span className="text-[#F7C69B] font-mono-tech">zoya-assistant ↗</span>
          </div>
        </div>
      );

    case 'forgecrack':
      return (
        <div
          aria-hidden="true"
          className={`relative w-full overflow-hidden rounded-xl border border-[rgba(255,190,140,0.16)] bg-[#060606] ${heightClass} flex flex-col justify-between p-4 sm:p-5`}
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 88% 12%, rgba(238,127,32,0.18), transparent 52%)',
            }}
          />
          <div className="relative z-10 flex items-center justify-between pb-3 border-b border-white/8 text-[11px] font-mono-tech text-[#9A9AA0]">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#EE7F20]/80" />
              <span className="ml-2 text-[#BCBCBE]">forgecrack — rich-cli</span>
            </div>
            <PreviewTag label={previewBadge ?? 'CLI Preview · Mockup'} />
          </div>

          <div className="relative z-10 my-3 space-y-2 font-mono-tech text-[11.5px] sm:text-[12.5px] leading-relaxed">
            <div className="text-[#BCBCBE]">
              <span className="text-[#EE7F20]">$</span> forgecrack audit --algo sha256 --wordlist lab_sample.txt
            </div>
            <div className="grid grid-cols-3 gap-2 pt-1 text-[11px] text-[#9A9AA0] tabular-nums">
              <div className="rounded-lg bg-white/[0.03] border border-white/[0.06] px-2.5 py-1.5">
                <div className="text-[10px] text-[#8E8E93]">Algorithm</div>
                <div className="text-white font-medium mt-0.5">SHA-256</div>
              </div>
              <div className="rounded-lg bg-white/[0.03] border border-white/[0.06] px-2.5 py-1.5">
                <div className="text-[10px] text-[#8E8E93]">Pipeline</div>
                <div className="text-[#F7C69B] font-medium mt-0.5">Dictionary</div>
              </div>
              <div className="rounded-lg bg-white/[0.03] border border-white/[0.06] px-2.5 py-1.5">
                <div className="text-[10px] text-[#8E8E93]">Tests</div>
                <div className="text-white font-medium mt-0.5">Pytest Suite</div>
              </div>
            </div>
            <div className="pt-1 text-[#9A9AA0] truncate">
              digest: <span className="text-white/80">9f86d081884c7d659a2feaa0c55ad015...</span>
            </div>
          </div>

          <div className="relative z-10 pt-2">
            <div className="flex items-center justify-between text-[11px] font-mono-tech text-[#9A9AA0] mb-1.5">
              <span>Candidate verification stream</span>
              <span className="text-[#F28A2A] tabular-nums">Benchmark Ready</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-white/8 overflow-hidden">
              <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-[#EC7A1C] via-[#F28A2A] to-[#F7C69B]" />
            </div>
          </div>
        </div>
      );

    case 'wormhole-suite':
      return (
        <div
          aria-hidden="true"
          className={`relative w-full overflow-hidden rounded-xl border border-[rgba(255,190,140,0.14)] bg-[#060606] ${heightClass} p-4 flex flex-col justify-between`}
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 15% 18%, rgba(238,127,32,0.16), transparent 56%)',
            }}
          />
          <div className="relative z-10 flex items-center justify-between border-b border-white/8 pb-2 text-[11px] font-mono-tech text-[#9A9AA0]">
            <span className="text-white/85">wormhole.py</span>
            <PreviewTag label={previewBadge ?? 'CLI Architecture · Mockup'} />
          </div>
          <div className="relative z-10 my-2 space-y-2 font-mono-tech text-[11px]">
            <div className="text-[#BCBCBE]">
              <span className="text-[#EE7F20]">$</span> python wormhole.py
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg border border-white/10 bg-black/75 p-2">
                <div className="text-[#F7C69B] text-[10.5px]">Module 01</div>
                <div className="text-[#9A9AA0] text-[10px] mt-0.5">HTTP Load Runner</div>
              </div>
              <div className="rounded-lg border border-white/10 bg-black/75 p-2">
                <div className="text-[#F7C69B] text-[10.5px]">Module 02</div>
                <div className="text-[#9A9AA0] text-[10px] mt-0.5">Scapy Packet Lab</div>
              </div>
            </div>
          </div>
          <div className="relative z-10 flex items-center justify-between border-t border-white/8 pt-2 text-[10.5px] font-mono-tech text-[#9A9AA0]">
            <span>Python · Requests · Scapy</span>
            <span className="text-[#F28A2A]">Public Repo</span>
          </div>
        </div>
      );

    case 'facelog':
      return (
        <div
          aria-hidden="true"
          className={`relative w-full overflow-hidden rounded-xl border border-[rgba(255,190,140,0.14)] bg-[#060606] ${heightClass} p-4 flex flex-col justify-between`}
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 82% 22%, rgba(238,127,32,0.16), transparent 56%)',
            }}
          />
          <div className="relative z-10 flex items-center justify-between border-b border-white/8 pb-2 text-[11px] font-mono-tech text-[#9A9AA0]">
            <span className="text-white/90">FACELOG Dashboard</span>
            <PreviewTag label={previewBadge ?? 'Synthetic Mockup'} />
          </div>
          <div className="relative z-10 grid grid-cols-12 gap-2.5 my-2 flex-1 items-center">
            {/* Abstract privacy-safe scan frame */}
            <div className="col-span-5 h-full rounded-lg border border-[rgba(242,138,42,0.26)] bg-black/80 p-2 flex flex-col items-center justify-center">
              <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none">
                <path d="M10 20V10H20M44 10H54V20M10 44V54H20M44 54H54V44" stroke="#F28A2A" strokeWidth="1.8" />
                <circle cx="32" cy="26" r="8" stroke="rgba(255,255,255,0.45)" strokeWidth="1.4" />
                <path d="M20 46C22 39 27 36 32 36C37 36 42 39 44 46" stroke="rgba(255,255,255,0.45)" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
              <span className="mt-1 text-[9.5px] font-mono-tech text-[#F7C69B]">
                Consent Check-In
              </span>
            </div>
            {/* Synthetic anonymized summary rows */}
            <div className="col-span-7 space-y-1.5 font-mono-tech text-[10px]">
              <div className="grid grid-cols-2 gap-1.5 tabular-nums">
                <div className="rounded border border-white/8 bg-white/[0.02] px-2 py-1">
                  <div className="text-[#8E8E93] text-[9px]">Attendance</div>
                  <div className="text-white font-semibold">Live Log</div>
                </div>
                <div className="rounded border border-white/8 bg-white/[0.02] px-2 py-1">
                  <div className="text-[#8E8E93] text-[9px]">Reports</div>
                  <div className="text-[#F7C69B] font-semibold">PDF · XLSX</div>
                </div>
              </div>
              <div className="rounded border border-white/8 bg-black/75 px-2.5 py-1.5 flex items-center justify-between text-[#BCBCBE]">
                <span>EMP-014</span>
                <span className="text-[#F28A2A]">Checked In</span>
              </div>
              <div className="rounded border border-white/8 bg-black/75 px-2.5 py-1.5 flex items-center justify-between text-[#9A9AA0]">
                <span>EMP-029</span>
                <span>Recorded</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'nexus-firewall':
      return (
        <div
          aria-hidden="true"
          className={`relative w-full overflow-hidden rounded-xl border border-[rgba(255,190,140,0.14)] bg-[#060606] ${heightClass} p-4 flex flex-col justify-between`}
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 22% 85%, rgba(238,127,32,0.17), transparent 56%)',
            }}
          />
          <div className="relative z-10 flex items-center justify-between border-b border-white/8 pb-2 text-[11px] font-mono-tech text-[#9A9AA0]">
            <span className="text-white/90">NEXUS Rule Engine</span>
            <PreviewTag label={previewBadge ?? 'UI Mockup'} />
          </div>
          <div className="relative z-10 space-y-2 my-2 font-mono-tech text-[10.5px]">
            <div className="rounded-lg border border-white/10 bg-black/80 px-3 py-1.5 flex items-center justify-between">
              <span className="text-[#D4D4D6]">TCP :443 Outbound</span>
              <span className="text-[#F7C69B]">ALLOW</span>
            </div>
            <div className="rounded-lg border border-[rgba(238,127,32,0.3)] bg-[#140B06]/90 px-3 py-1.5 flex items-center justify-between">
              <span className="text-[#D4D4D6]">UDP :5353 Unknown</span>
              <span className="text-[#EE7F20]">BLOCK</span>
            </div>
          </div>
          <div className="relative z-10 flex items-center justify-between border-t border-white/8 pt-2 text-[10.5px] font-mono-tech text-[#9A9AA0]">
            <span>Native OS Policy UI</span>
            <span className="text-white/75">Win · macOS · Linux</span>
          </div>
        </div>
      );

    case 'securenest':
      return (
        <div
          aria-hidden="true"
          className={`relative w-full overflow-hidden rounded-xl border border-[rgba(255,190,140,0.14)] bg-[#060606] ${heightClass} p-4 flex flex-col justify-between`}
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 80% 15%, rgba(242,138,42,0.16), transparent 55%)',
            }}
          />
          <div className="relative z-10 flex items-center justify-between border-b border-white/8 pb-2 text-[11px] font-mono-tech text-[#9A9AA0]">
            <span className="text-white/90">SecureNest Vault</span>
            <PreviewTag label={previewBadge ?? 'UI Mockup'} />
          </div>
          <div className="relative z-10 grid grid-cols-3 gap-2 my-2 font-mono-tech text-[10px]">
            {[
              { folder: 'Documents', count: 'Files' },
              { folder: 'Archives', count: 'Backups' },
              { folder: 'Workspace', count: 'Shared' },
            ].map((item, idx) => (
              <div
                key={item.folder}
                className={`rounded-lg border p-2 bg-black/80 ${
                  idx === 0 ? 'border-[#EE7F20]/40' : 'border-white/10'
                }`}
              >
                <div className="text-white font-medium truncate">{item.folder}</div>
                <div className="text-[#9A9AA0] mt-0.5">{item.count}</div>
              </div>
            ))}
          </div>
          <div className="relative z-10 pt-1">
            <div className="flex items-center justify-between text-[10px] font-mono-tech text-[#9A9AA0] mb-1">
              <span>Personal Cloud Workspace</span>
              <span className="text-[#F7C69B]">Authenticated</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-white/8 overflow-hidden">
              <div className="h-full w-[42%] rounded-full bg-gradient-to-r from-[#EC7A1C] to-[#F7C69B]" />
            </div>
          </div>
        </div>
      );

    case 'proxyguard':
      return (
        <div
          aria-hidden="true"
          className={`relative w-full overflow-hidden rounded-xl border border-[rgba(255,190,140,0.14)] bg-[#060606] ${heightClass} p-4 flex flex-col justify-between`}
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, rgba(238,127,32,0.15), transparent 64%)',
            }}
          />
          <div className="relative z-10 flex items-center justify-between text-[10.5px] font-mono-tech text-[#9A9AA0]">
            <span className="text-white/80">ProxyGuard Topology</span>
            <PreviewTag label={previewBadge ?? 'Concept Mockup'} />
          </div>
          <svg
            viewBox="0 0 360 150"
            fill="none"
            className="w-full flex-1 relative z-10"
          >
            <path
              d="M20 38H340M20 75H340M20 112H340"
              stroke="rgba(255,255,255,0.05)"
              strokeDasharray="3 5"
            />
            <path
              d="M66 40C118 40 128 75 180 75"
              stroke="#EE7F20"
              strokeOpacity="0.6"
              strokeWidth="1.5"
            />
            <path
              d="M66 110C118 110 128 75 180 75"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="1.25"
            />
            <path
              d="M180 75C232 75 242 40 294 40"
              stroke="#F28A2A"
              strokeOpacity="0.85"
              strokeWidth="1.6"
            />
            <path
              d="M180 75C232 75 242 110 294 110"
              stroke="rgba(247,198,155,0.45)"
              strokeWidth="1.25"
              strokeDasharray="4 4"
            />
            <rect x="26" y="26" width="44" height="28" rx="7" fill="#121212" stroke="rgba(255,190,140,0.24)" />
            <text x="48" y="44" textAnchor="middle" fill="#BCBCBE" fontSize="9.5" fontFamily="JetBrains Mono">CLI-1</text>
            <rect x="26" y="96" width="44" height="28" rx="7" fill="#121212" stroke="rgba(255,255,255,0.14)" />
            <text x="48" y="114" textAnchor="middle" fill="#9A9AA0" fontSize="9.5" fontFamily="JetBrains Mono">CLI-2</text>

            <circle cx="180" cy="75" r="26" fill="#0E0B09" stroke="#F28A2A" strokeWidth="1.5" />
            <circle cx="180" cy="75" r="34" stroke="rgba(238,127,32,0.24)" strokeDasharray="3 4" />
            <text x="180" y="72" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="600" fontFamily="Inter">PROXY</text>
            <text x="180" y="85" textAnchor="middle" fill="#F7C69B" fontSize="8" fontFamily="JetBrains Mono">POLICY</text>

            <rect x="290" y="26" width="46" height="28" rx="7" fill="#121212" stroke="rgba(242,138,42,0.45)" />
            <text x="313" y="44" textAnchor="middle" fill="#F7C69B" fontSize="9" fontFamily="JetBrains Mono">ALLOW</text>
            <rect x="290" y="96" width="46" height="28" rx="7" fill="#121212" stroke="rgba(255,255,255,0.14)" />
            <text x="313" y="114" textAnchor="middle" fill="#9A9AA0" fontSize="9" fontFamily="JetBrains Mono">AUDIT</text>
          </svg>
        </div>
      );

    case 'ai-company-os':
      return (
        <div
          aria-hidden="true"
          className={`relative w-full overflow-hidden rounded-xl border border-[rgba(255,190,140,0.14)] bg-[#060606] ${heightClass} p-4 flex flex-col justify-between`}
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 20% 85%, rgba(238,127,32,0.16), transparent 55%)',
            }}
          />
          <div className="relative z-10 flex items-center justify-between text-[11px] font-mono-tech text-[#9A9AA0]">
            <span>Orchestration Topology</span>
            <PreviewTag label={previewBadge ?? 'Concept Mockup'} />
          </div>
          <div className="relative z-10 grid grid-cols-3 gap-2.5 my-2">
            {[
              { name: 'Planner', role: 'Task Routing' },
              { name: 'Analyst', role: 'Vector Memory' },
              { name: 'Executor', role: 'Workflow Queue' },
            ].map((agent, idx) => (
              <div
                key={agent.name}
                className={`rounded-lg border p-2.5 bg-black/75 ${
                  idx === 0
                    ? 'border-[#EE7F20]/45 shadow-[0_0_20px_rgba(238,127,32,0.12)]'
                    : 'border-white/10'
                }`}
              >
                <div className="text-[11.5px] font-semibold text-white">
                  {agent.name}
                </div>
                <div className="text-[10px] text-[#9A9AA0] mt-0.5">
                  {agent.role}
                </div>
              </div>
            ))}
          </div>
          <div className="relative z-10 flex items-center gap-2 pt-2 border-t border-white/8 text-[10.5px] font-mono-tech text-[#BCBCBE]">
            <span className="text-[#EE7F20]">Redis</span>
            <span className="text-white/30">→</span>
            <span>Qdrant context</span>
            <span className="text-white/30">→</span>
            <span className="text-[#F7C69B]">delegate</span>
          </div>
        </div>
      );

    case 'password-suite':
      return (
        <div
          aria-hidden="true"
          className={`relative w-full overflow-hidden rounded-xl border border-[rgba(255,190,140,0.14)] bg-[#060606] ${heightClass} p-4 flex flex-col justify-between`}
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 80% 80%, rgba(238,127,32,0.15), transparent 55%)',
            }}
          />
          <div className="relative z-10 flex items-center justify-between text-[11px] font-mono-tech text-[#9A9AA0]">
            <span>Credential &amp; URL Inspector</span>
            <PreviewTag label={previewBadge ?? 'Concept Mockup'} />
          </div>
          <div className="relative z-10 space-y-3 my-1">
            <div className="rounded-lg border border-white/10 bg-black/80 px-3 py-2 flex items-center justify-between font-mono-tech text-[11.5px]">
              <span className="text-white/85 tracking-widest">••••••••••••••</span>
              <span className="text-[#F28A2A] text-[10.5px]">High Entropy</span>
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              <div className="h-1.5 rounded-full bg-[#EC7A1C]" />
              <div className="h-1.5 rounded-full bg-[#EE7F20]" />
              <div className="h-1.5 rounded-full bg-[#F28A2A]" />
              <div className="h-1.5 rounded-full bg-[#F7C69B]" />
            </div>
          </div>
          <div className="relative z-10 flex items-center justify-between text-[10.5px] font-mono-tech text-[#9A9AA0] border-t border-white/8 pt-2">
            <span>URL heuristics: punycode · redirect</span>
            <span className="text-white/75">Client-Side</span>
          </div>
        </div>
      );

    case 'gesture-vision':
      return (
        <div
          aria-hidden="true"
          className={`relative w-full overflow-hidden rounded-xl border border-[rgba(255,190,140,0.14)] bg-[#060606] ${heightClass} p-4 flex flex-col justify-between`}
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 60%, rgba(242,138,42,0.14), transparent 58%)',
            }}
          />
          <div className="relative z-10 flex items-center justify-between text-[10.5px] font-mono-tech text-[#9A9AA0]">
            <span>MediaPipe · 21 Landmarks</span>
            <PreviewTag label={previewBadge ?? 'Concept Mockup'} />
          </div>
          <svg
            viewBox="0 0 360 150"
            fill="none"
            className="w-full flex-1 relative z-10"
          >
            <path d="M18 24V12H34M326 12H342V24M18 124V136H34M326 136H342V124" stroke="rgba(255,190,140,0.32)" strokeWidth="1.2" />
            <path
              d="M180 124L154 94L144 62L140 38M180 124L170 86L168 48L168 26M180 124L188 86L192 46L194 28M180 124L204 92L214 62L220 44M154 94L130 84L116 70"
              stroke="#EE7F20"
              strokeOpacity="0.72"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            {[
              [180, 124],
              [154, 94],
              [144, 62],
              [140, 38],
              [170, 86],
              [168, 48],
              [168, 26],
              [188, 86],
              [192, 46],
              [194, 28],
              [204, 92],
              [214, 62],
              [220, 44],
              [130, 84],
              [116, 70],
            ].map(([cx, cy], i) => (
              <circle
                key={i}
                cx={cx}
                cy={cy}
                r={i === 0 ? 4 : 2.6}
                fill={i % 3 === 0 ? '#F7C69B' : '#F28A2A'}
              />
            ))}
          </svg>
        </div>
      );

    case 'cyberlab-os':
      return (
        <div
          aria-hidden="true"
          className={`relative w-full overflow-hidden rounded-xl border border-[rgba(255,190,140,0.14)] bg-[#060606] ${heightClass} p-4 flex flex-col justify-between`}
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 18% 20%, rgba(238,127,32,0.14), transparent 55%)',
            }}
          />
          <div className="relative z-10 flex items-center justify-between border-b border-white/8 pb-2 text-[11px] font-mono-tech text-[#9A9AA0]">
            <span>CyberLab OS Workspace</span>
            <PreviewTag label={previewBadge ?? 'Concept Mockup'} />
          </div>
          <div className="relative z-10 grid grid-cols-12 gap-2.5 my-2 flex-1">
            <div className="col-span-4 rounded-lg border border-white/10 bg-black/75 p-2 flex flex-col justify-between text-[10px] font-mono-tech">
              <div className="text-[#F28A2A]">Modules</div>
              <div className="space-y-1 text-[#9A9AA0]">
                <div className="text-white/90">01 Linux CLI</div>
                <div>02 Net Recon</div>
                <div>03 Web Labs</div>
              </div>
            </div>
            <div className="col-span-8 rounded-lg border border-[rgba(255,190,140,0.18)] bg-black/85 p-2.5 flex flex-col justify-between font-mono-tech text-[10.5px]">
              <div className="text-[#BCBCBE]">
                <span className="text-[#EE7F20]">lab@cyberos:~$</span> ip route show
              </div>
              <div className="text-[#8E8E93] text-[10px]">
                isolated subnet · guided training mode
              </div>
            </div>
          </div>
        </div>
      );

    case 'sky-whisper-ai':
      return (
        <div
          aria-hidden="true"
          className={`relative w-full overflow-hidden rounded-xl border border-[rgba(242,138,42,0.22)] bg-[#060606] ${heightClass} p-4 flex flex-col justify-between`}
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 82% 16%, rgba(242,138,42,0.2), transparent 55%), radial-gradient(circle at 14% 88%, rgba(52,211,153,0.12), transparent 50%)',
            }}
          />
          <div className="relative z-10 flex items-center justify-between border-b border-white/8 pb-2.5 text-[11px] font-mono-tech">
            <div className="flex items-center gap-2 text-white/90">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)]" />
              <CloudSun className="w-3.5 h-3.5 text-[#F28A2A]" />
              <span>Sky Whisper AI</span>
            </div>
            <PreviewTag label={previewBadge ?? 'Live Web App · Conceptual Preview'} />
          </div>

          <div className="relative z-10 my-2.5 space-y-2.5">
            <div className="flex items-center justify-between rounded-lg border border-white/10 bg-black/75 px-3 py-1.5 text-[11px] text-[#9A9AA0]">
              <span>Search any city…</span>
              <span className="rounded-md bg-[#EE7F20]/20 border border-[#F28A2A]/35 px-2 py-0.5 text-[10px] font-mono-tech text-[#F7C69B]">
                Explore
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-[10.5px]">
              <div className="rounded-lg border border-white/8 bg-white/[0.03] px-2.5 py-2">
                <div className="text-[#F7C69B] font-medium truncate">AI Assistant</div>
                <div className="text-[#8E8E93] text-[9.5px] mt-0.5 truncate">Weather Q&amp;A</div>
              </div>
              <div className="rounded-lg border border-white/8 bg-white/[0.03] px-2.5 py-2">
                <div className="text-white/90 font-medium truncate">Forecasts</div>
                <div className="text-[#8E8E93] text-[9.5px] mt-0.5 truncate">Hourly · 7-Day</div>
              </div>
              <div className="rounded-lg border border-white/8 bg-white/[0.03] px-2.5 py-2">
                <div className="text-white/90 font-medium truncate">Live Maps</div>
                <div className="text-[#8E8E93] text-[9.5px] mt-0.5 truncate">AQI · Alerts</div>
              </div>
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between border-t border-white/8 pt-2 text-[10.5px] font-mono-tech text-[#9A9AA0]">
            <span>Lovable AI · Vibe Coding</span>
            <span className="text-[#F7C69B]">clearskies-ai.lovable.app ↗</span>
          </div>
        </div>
      );

    case 'github-generic':
      return (
        <div
          aria-hidden="true"
          className={`relative w-full overflow-hidden rounded-xl border border-[rgba(255,190,140,0.14)] bg-[#060606] ${heightClass} p-4 flex flex-col justify-between`}
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 80% 20%, rgba(238,127,32,0.14), transparent 55%)',
            }}
          />
          <div className="relative z-10 flex items-center justify-between border-b border-white/8 pb-2 text-[11px] font-mono-tech text-[#9A9AA0]">
            <span className="text-white/90">github.com/akshitroot</span>
            <PreviewTag label={previewBadge ?? 'Public Repository'} />
          </div>
          <div className="relative z-10 my-2 font-mono-tech text-[11.5px] text-[#BCBCBE] space-y-1.5">
            <div>
              <span className="text-[#EE7F20]">repo</span> · synced live via GitHub REST API
            </div>
            <div className="text-[#8E8E93] text-[10.5px]">
              Public open-source repository
            </div>
          </div>
          <div className="relative z-10 border-t border-white/8 pt-2 text-[10.5px] font-mono-tech text-[#F7C69B]">
            Source available on GitHub ↗
          </div>
        </div>
      );
  }
};
