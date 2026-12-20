import { useEffect, useState } from 'react';
import { Check, AlertTriangle, RotateCcw } from 'lucide-react';
import {
  AGENT_TRAINING_SCENARIOS,
  CALL_ASSESSMENT_AUDITS,
} from '../../data/solutionsData';

export type CallCenterMode = 'training' | 'assessment';

interface CallCenterPreviewProps {
  initialMode?: CallCenterMode;
}

export function CallCenterPreview({
  initialMode = 'training',
}: CallCenterPreviewProps) {
  const [mode, setMode] = useState<CallCenterMode>(initialMode);

  /* ---- Mode 1: Agent Training state ---- */
  const [scenarioId, setScenarioId] = useState(AGENT_TRAINING_SCENARIOS[0].id);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);

  /* ---- Mode 2: Voice & SOP Assessment state ---- */
  const [auditId, setAuditId] = useState(CALL_ASSESSMENT_AUDITS[0].id);
  const [ruleFilter, setRuleFilter] = useState<'all' | 'issues'>('all');
  const [activeTimestamp, setActiveTimestamp] = useState<string | null>('00:46');
  const [outputView, setOutputView] = useState<'checklist' | 'json'>('checklist');

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  const scenario =
    AGENT_TRAINING_SCENARIOS.find((s) => s.id === scenarioId) ??
    AGENT_TRAINING_SCENARIOS[0];
  const selectedOption = scenario.options.find(
    (opt) => opt.id === selectedOptionId
  );

  const audit =
    CALL_ASSESSMENT_AUDITS.find((a) => a.id === auditId) ??
    CALL_ASSESSMENT_AUDITS[0];

  const visibleRules =
    ruleFilter === 'all'
      ? audit.rules
      : audit.rules.filter((r) => r.status !== 'Passed');

  const handleScenarioChange = (id: string) => {
    setScenarioId(id);
    setSelectedOptionId(null);
  };

  const handleAuditChange = (id: string) => {
    setAuditId(id);
    const nextAudit =
      CALL_ASSESSMENT_AUDITS.find((a) => a.id === id) ??
      CALL_ASSESSMENT_AUDITS[0];
    const firstIssue = nextAudit.rules.find((r) => r.status !== 'Passed');
    setActiveTimestamp(firstIssue?.timestamp ?? nextAudit.rules[0]?.timestamp ?? null);
    setRuleFilter('all');
  };

  const auditJson = JSON.stringify(
    {
      call_title: audit.title,
      agent: audit.agent,
      queue: audit.queue,
      overall_status: audit.overallStatus,
      sop_passed: `${audit.passedCount}/${audit.totalCount}`,
      flagged_rules: audit.rules
        .filter((r) => r.status !== 'Passed')
        .map((r) => ({
          rule: r.rule,
          status: r.status,
          timestamp: r.timestamp,
          reason: r.note,
        })),
    },
    null,
    2
  );

  return (
    <div className="bg-white">
      {/* Top dual-module bar */}
      <div className="px-4 sm:px-6 lg:px-8 py-4 border-b border-[#E4E7EC] bg-[#FAFAFA] flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
        <div
          role="tablist"
          aria-label="Call center module switcher"
          className="flex flex-col sm:inline-flex sm:flex-row w-full sm:w-auto p-1 bg-[#E4E7EC]/70 rounded-lg gap-1 sm:gap-0"
        >
          <button
            id="cc-tab-training"
            type="button"
            role="tab"
            aria-selected={mode === 'training'}
            aria-controls="cc-tabpanel-training"
            tabIndex={mode === 'training' ? 0 : -1}
            onClick={() => setMode('training')}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                e.preventDefault();
                setMode('assessment');
                document.getElementById('cc-tab-assessment')?.focus();
              }
            }}
            className={`px-3.5 py-2 sm:py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors text-center cursor-pointer ${
              mode === 'training'
                ? 'bg-white text-[#0F1419] shadow-xs'
                : 'text-[#475467] hover:text-[#0F1419]'
            }`}
          >
            01. Agent Training
          </button>
          <button
            id="cc-tab-assessment"
            type="button"
            role="tab"
            aria-selected={mode === 'assessment'}
            aria-controls="cc-tabpanel-assessment"
            tabIndex={mode === 'assessment' ? 0 : -1}
            onClick={() => setMode('assessment')}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                e.preventDefault();
                setMode('training');
                document.getElementById('cc-tab-training')?.focus();
              }
            }}
            className={`px-3.5 py-2 sm:py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors text-center cursor-pointer ${
              mode === 'assessment'
                ? 'bg-white text-[#0F1419] shadow-xs'
                : 'text-[#475467] hover:text-[#0F1419]'
            }`}
          >
            02. Voice & SOP Assessment
          </button>
        </div>

        <p className="text-xs text-[#667085]">
          {mode === 'training'
            ? 'Practice high-friction calls with instant SOP feedback'
            : 'Audit recorded calls line-by-line against company rules'}
        </p>
      </div>

      {/* Mode 1: Agent Training Simulator */}
      {mode === 'training' && (
        <div
          id="cc-tabpanel-training"
          role="tabpanel"
          aria-labelledby="cc-tab-training"
          className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#E4E7EC]"
        >
          <div className="lg:col-span-7 p-4 sm:p-6 lg:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#E4E7EC]">
                <div className="flex flex-wrap gap-1.5">
                  {AGENT_TRAINING_SCENARIOS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleScenarioChange(item.id)}
                      className={`px-3 py-2 sm:py-1.5 text-xs font-medium rounded-md transition-colors text-left cursor-pointer ${
                        scenarioId === item.id
                          ? 'bg-[#1D4ED8] text-white'
                          : 'bg-[#F2F4F7] text-[#475467] hover:text-[#0F1419]'
                      }`}
                    >
                      {item.title}
                    </button>
                  ))}
                </div>
                <span className="text-xs text-[#667085]">
                  {scenario.difficulty} · {scenario.persona}
                </span>
              </div>

              <div className="mt-5 pb-5 border-b border-[#E4E7EC]">
                <p className="text-xs text-[#667085] mb-1.5">
                  Training objective
                </p>
                <p className="text-sm text-[#475467]">{scenario.goal}</p>
              </div>

              <div className="mt-5 p-4 bg-[#FAFAFA] border border-[#E4E7EC] rounded-lg">
                <p className="text-xs text-[#667085] mb-1.5">
                  Simulated caller prompt
                </p>
                <p className="text-[15px] leading-relaxed text-[#0F1419] font-medium">
                  {scenario.customerPrompt}
                </p>
              </div>

              <div className="mt-6 space-y-2.5">
                <p className="text-xs font-medium text-[#667085]">
                  Choose how the trainee responds:
                </p>
                {scenario.options.map((option) => {
                  const chosen = selectedOptionId === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSelectedOptionId(option.id)}
                      className={`w-full text-left p-4 rounded-lg border transition-colors cursor-pointer ${
                        chosen
                          ? 'border-[#1D4ED8] bg-[#1D4ED8]/[0.04]'
                          : 'border-[#E4E7EC] bg-white hover:border-[#D0D5DD]'
                      }`}
                    >
                      <p className="text-sm font-medium text-[#0F1419]">
                        {option.label}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#475467]">
                        “{option.reply}”
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {selectedOptionId && (
              <div className="pt-4 border-t border-[#E4E7EC] flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedOptionId(null)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#475467] hover:text-[#0F1419] hover:bg-[#F2F4F7] rounded-lg transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  Clear attempt
                </button>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 p-4 sm:p-6 lg:p-8 bg-[#FAFAFA] flex flex-col justify-between gap-6">
            {selectedOption ? (
              <div className="space-y-6">
                <div className="pb-4 border-b border-[#E4E7EC]">
                  <p className="text-xs text-[#667085] mb-1">
                    Coach assessment
                  </p>
                  <div className="flex items-center gap-2">
                    {selectedOption.result === 'Strong' ? (
                      <Check
                        className="w-5 h-5 text-[#1D4ED8] shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <AlertTriangle
                        className="w-5 h-5 text-amber-700 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <h3 className="font-display text-xl font-semibold text-[#0F1419]">
                      {selectedOption.result}
                    </h3>
                  </div>
                  <p className="mt-1.5 font-mono text-xs text-[#475467]">
                    {selectedOption.sopStatus}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-[#667085] mb-1.5">
                    Detailed feedback
                  </p>
                  <p className="text-sm leading-relaxed text-[#475467]">
                    {selectedOption.feedback}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E4E7EC]">
                  <p className="text-xs text-[#667085] mb-1.5">
                    Next step for trainee
                  </p>
                  <p className="text-sm leading-relaxed text-[#0F1419]">
                    {selectedOption.betterPhrase}
                  </p>
                </div>
              </div>
            ) : (
              <div className="py-10 text-sm text-[#475467] space-y-2">
                <p className="font-display text-lg font-semibold text-[#0F1419]">
                  Select a trainee response
                </p>
                <p className="leading-relaxed">
                  Choose any reply on the left to see how the training simulator
                  evaluates empathy, identity verification, and adherence to the
                  company SOP.
                </p>
              </div>
            )}

            <p className="text-xs text-[#667085] pt-4 border-t border-[#E4E7EC]">
              Cohort transcripts and drill results sync automatically to team
              enablement records.
            </p>
          </div>
        </div>
      )}

      {/* Mode 2: Voice & Call Assessment (SOP QA) */}
      {mode === 'assessment' && (
        <div
          id="cc-tabpanel-assessment"
          role="tabpanel"
          aria-labelledby="cc-tab-assessment"
          className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#E4E7EC]"
        >
          {/* Recorded call transcript */}
          <div className="lg:col-span-6 p-4 sm:p-6 lg:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#E4E7EC]">
                <div className="flex flex-wrap gap-1.5">
                  {CALL_ASSESSMENT_AUDITS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleAuditChange(item.id)}
                      className={`px-3 py-2 sm:py-1.5 text-xs font-medium rounded-md transition-colors text-left cursor-pointer ${
                        auditId === item.id
                          ? 'bg-[#1D4ED8] text-white'
                          : 'bg-[#F2F4F7] text-[#475467] hover:text-[#0F1419]'
                      }`}
                    >
                      {item.title}
                    </button>
                  ))}
                </div>
                <span className="font-mono text-xs text-[#667085] tabular-nums">
                  {audit.duration}
                </span>
              </div>

              <p className="mt-3 text-xs text-[#667085]">
                {audit.agent} · {audit.queue}
              </p>

              <div className="mt-5 divide-y divide-[#E4E7EC]">
                {audit.transcript.map((turn) => {
                  const isHighlighted = activeTimestamp === turn.time;
                  return (
                    <div
                      key={`${audit.id}-${turn.time}`}
                      className={`py-3.5 px-2.5 -mx-2.5 rounded-md transition-colors ${
                        isHighlighted ? 'bg-[#1D4ED8]/[0.06]' : ''
                      }`}
                    >
                      <div className="flex items-center gap-2 text-xs text-[#667085] mb-1">
                        <span
                          className={`font-medium ${
                            turn.speaker === 'Agent'
                              ? 'text-[#0F1419]'
                              : 'text-[#475467]'
                          }`}
                        >
                          {turn.speaker}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{turn.time}</span>
                      </div>
                      <p className="text-sm leading-relaxed text-[#0F1419]">
                        {turn.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <p className="text-xs text-[#667085] pt-4 border-t border-[#E4E7EC]">
              Click any SOP rule on the right to highlight its matching moment
              in the call transcript.
            </p>
          </div>

          {/* SOP Compliance Checklist / JSON */}
          <div className="lg:col-span-6 p-4 sm:p-6 lg:p-8 bg-[#FAFAFA] flex flex-col justify-between gap-6 min-w-0">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E4E7EC]">
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#0F1419]">
                    {audit.overallStatus}
                  </h3>
                  <p className="font-mono text-xs text-[#667085] tabular-nums mt-0.5">
                    {audit.passedCount} of {audit.totalCount} SOP rules passed
                  </p>
                </div>

                <div className="flex items-center p-0.5 bg-[#E4E7EC]/70 rounded-md">
                  <button
                    type="button"
                    onClick={() => setOutputView('checklist')}
                    className={`px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer ${
                      outputView === 'checklist'
                        ? 'bg-white text-[#0F1419]'
                        : 'text-[#475467] hover:text-[#0F1419]'
                    }`}
                  >
                    Checklist
                  </button>
                  <button
                    type="button"
                    onClick={() => setOutputView('json')}
                    className={`px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer ${
                      outputView === 'json'
                        ? 'bg-white text-[#0F1419]'
                        : 'text-[#475467] hover:text-[#0F1419]'
                    }`}
                  >
                    JSON
                  </button>
                </div>
              </div>

              {outputView === 'checklist' ? (
                <>
                  <div className="mt-4 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setRuleFilter('all')}
                      className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                        ruleFilter === 'all'
                          ? 'bg-[#0F1419] text-white'
                          : 'bg-white text-[#475467] border border-[#E4E7EC] hover:text-[#0F1419]'
                      }`}
                    >
                      All rules ({audit.rules.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setRuleFilter('issues')}
                      className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                        ruleFilter === 'issues'
                          ? 'bg-[#0F1419] text-white'
                          : 'bg-white text-[#475467] border border-[#E4E7EC] hover:text-[#0F1419]'
                      }`}
                    >
                      Issues only (
                      {audit.rules.filter((r) => r.status !== 'Passed').length})
                    </button>
                  </div>

                  {visibleRules.length === 0 ? (
                    <p className="mt-6 text-sm text-[#475467]">
                      No flagged or missed SOP rules on this call.
                    </p>
                  ) : (
                    <ul className="mt-4 divide-y divide-[#E4E7EC]">
                      {visibleRules.map((rule) => {
                        const isSelected = activeTimestamp === rule.timestamp;
                        const isPass = rule.status === 'Passed';
                        return (
                          <li key={rule.id}>
                            <button
                              type="button"
                              onClick={() => setActiveTimestamp(rule.timestamp)}
                              className={`w-full text-left py-3.5 px-2.5 -mx-2.5 rounded-md transition-colors cursor-pointer ${
                                isSelected
                                  ? 'bg-white border border-[#D0D5DD]'
                                  : 'hover:bg-white/70 border border-transparent'
                              }`}
                            >
                              <div className="flex items-start justify-between gap-3">
                                <div>
                                  <p className="text-sm font-medium text-[#0F1419]">
                                    {rule.rule}
                                  </p>
                                  <p className="text-xs text-[#667085] mt-0.5">
                                    {rule.category} ·{' '}
                                    <span className="font-mono tabular-nums">
                                      {rule.timestamp}
                                    </span>
                                  </p>
                                </div>
                                <span
                                  className={`inline-flex items-center gap-1 text-xs font-medium whitespace-nowrap shrink-0 ${
                                    isPass ? 'text-[#1D4ED8]' : 'text-red-700'
                                  }`}
                                >
                                  {isPass ? (
                                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                  ) : (
                                    <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                                  )}
                                  {rule.status}
                                </span>
                              </div>
                              <p className="mt-2 text-xs leading-relaxed text-[#475467]">
                                {rule.note}
                              </p>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}

                  <div className="mt-5 pt-4 border-t border-[#E4E7EC]">
                    <p className="text-xs text-[#667085] mb-1">
                      Supervisor summary note
                    </p>
                    <p className="text-sm leading-relaxed text-[#475467]">
                      {audit.coachingNote}
                    </p>
                  </div>
                </>
              ) : (
                <pre className="mt-4 p-3.5 sm:p-4 bg-white border border-[#E4E7EC] rounded-lg font-mono text-[11px] sm:text-xs leading-relaxed text-[#0F1419] max-w-full overflow-x-auto">
                  {auditJson}
                </pre>
              )}
            </div>

            <p className="text-xs text-[#667085] pt-4 border-t border-[#E4E7EC]">
              Runs automatically on 100% of ingested call recordings against
              your SOP rulebook.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
