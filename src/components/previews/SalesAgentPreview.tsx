import { useState } from 'react';
import { CalendarCheck, Check } from 'lucide-react';
import { SALES_VERTICALS } from '../../data/solutionsData';

type OutreachChannel = 'phone' | 'email' | 'sms';

export function SalesAgentPreview() {
  const [verticalId, setVerticalId] = useState(SALES_VERTICALS[0].id);
  const [channel, setChannel] = useState<OutreachChannel>('phone');
  const [contactName, setContactName] = useState('Jordan');
  const [companyName, setCompanyName] = useState('Harborline Freight');
  const [slotConfirmed, setSlotConfirmed] = useState(false);

  const vertical =
    SALES_VERTICALS.find((v) => v.id === verticalId) ?? SALES_VERTICALS[0];

  const hydrate = (template: string) =>
    template
      .replaceAll('{contact}', contactName.trim() || 'there')
      .replaceAll('{company}', companyName.trim() || 'your team');

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#E4E7EC]">
      {/* Prospect configuration column */}
      <div className="lg:col-span-5 p-4 sm:p-6 lg:p-8 bg-[#FAFAFA] space-y-5 sm:space-y-6">
        <div>
          <p className="text-xs font-medium text-[#667085] mb-2">
            Industry playbook
          </p>
          <div className="flex flex-wrap gap-1.5">
            {SALES_VERTICALS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setVerticalId(item.id);
                  setSlotConfirmed(false);
                }}
                className={`px-3 py-2 sm:py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  verticalId === item.id
                    ? 'bg-[#1D4ED8] text-white'
                    : 'bg-white text-[#475467] border border-[#E4E7EC] hover:border-[#D0D5DD] hover:text-[#0F1419]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="sales-contact"
              className="block text-xs font-medium text-[#667085] mb-1.5"
            >
              Prospect first name
            </label>
            <input
              id="sales-contact"
              type="text"
              value={contactName}
              onChange={(e) => setContactName(e.target.value)}
              placeholder="Jordan"
              className="w-full px-3 py-2.5 sm:py-2 text-base sm:text-sm text-[#0F1419] bg-white border border-[#D0D5DD] rounded-lg"
            />
          </div>
          <div>
            <label
              htmlFor="sales-company"
              className="block text-xs font-medium text-[#667085] mb-1.5"
            >
              Company name
            </label>
            <input
              id="sales-company"
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="Harborline Freight"
              className="w-full px-3 py-2.5 sm:py-2 text-base sm:text-sm text-[#0F1419] bg-white border border-[#D0D5DD] rounded-lg"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-[#E4E7EC]">
          <p className="text-xs font-medium text-[#667085] mb-3">
            Captured qualification fields
          </p>
          <dl className="space-y-2.5 text-sm">
            {vertical.qualificationItems.map((field) => (
              <div
                key={field.label}
                className="flex items-baseline justify-between gap-4 border-b border-[#E4E7EC] pb-2 last:border-b-0 last:pb-0"
              >
                <dt className="text-[#667085] text-xs">{field.label}</dt>
                <dd className="text-[#0F1419] font-medium text-right">
                  {field.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Live outreach preview column */}
      <div className="lg:col-span-7 p-4 sm:p-6 lg:p-8 bg-white flex flex-col justify-between gap-6 sm:gap-8">
        <div>
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-4 pb-5 border-b border-[#E4E7EC]">
            <div>
              <h3 className="font-display text-base font-semibold text-[#0F1419]">
                Personalized outreach sequence
              </h3>
              <p className="text-xs text-[#667085] mt-0.5">{vertical.context}</p>
            </div>
            <div className="grid grid-cols-3 sm:flex items-center p-0.5 bg-[#F2F4F7] rounded-md w-full sm:w-auto">
              {(
                [
                  { id: 'phone', label: 'Phone Script' },
                  { id: 'email', label: 'Email' },
                  { id: 'sms', label: 'SMS' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setChannel(tab.id)}
                  className={`px-2.5 sm:px-3 py-2 sm:py-1 text-xs font-medium rounded transition-colors text-center whitespace-nowrap cursor-pointer ${
                    channel === tab.id
                      ? 'bg-white text-[#0F1419]'
                      : 'text-[#475467] hover:text-[#0F1419]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6">
            {channel === 'phone' && (
              <div>
                <p className="text-xs text-[#667085] mb-2">
                  Opening line · spoken under 18 seconds
                </p>
                <p className="text-[15px] leading-[1.7] text-[#0F1419]">
                  “{hydrate(vertical.phoneScript)}”
                </p>
              </div>
            )}

            {channel === 'email' && (
              <div className="space-y-4">
                <div className="pb-3 border-b border-[#E4E7EC]">
                  <p className="text-xs text-[#667085]">Subject</p>
                  <p className="text-sm font-medium text-[#0F1419] mt-0.5">
                    {hydrate(vertical.emailSubject)}
                  </p>
                </div>
                <p className="text-sm leading-[1.7] text-[#475467] whitespace-pre-line">
                  {hydrate(vertical.emailBody)}
                </p>
              </div>
            )}

            {channel === 'sms' && (
              <div className="max-w-md p-4 bg-[#FAFAFA] border border-[#E4E7EC] rounded-lg">
                <p className="text-xs text-[#667085] mb-1.5">
                  SMS follow-up · 2 min after voicemail
                </p>
                <p className="text-sm leading-relaxed text-[#0F1419]">
                  {hydrate(vertical.smsText)}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Meeting booking simulation row */}
        <div className="pt-5 border-t border-[#E4E7EC] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <CalendarCheck
              className="w-5 h-5 text-[#1D4ED8] shrink-0"
              aria-hidden="true"
            />
            <div>
              <p className="text-xs text-[#667085]">Proposed calendar hold</p>
              <p className="font-mono text-sm text-[#0F1419] tabular-nums">
                {vertical.bookedSlot}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSlotConfirmed((prev) => !prev)}
            className={`w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 sm:py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              slotConfirmed
                ? 'bg-[#0F1419] text-white'
                : 'bg-[#1D4ED8] text-white hover:bg-[#1E40AF]'
            }`}
          >
            {slotConfirmed ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                Hold confirmed
              </>
            ) : (
              'Simulate booking'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
