import { Link } from 'react-router-dom';
import clsx from 'clsx';
import PageMeta from '../../components/ui/PageMeta';
import { useState } from 'react';
import { useChatDemo } from '../../hooks/useChatDemo';

export default function Automation() {
  const [demoTab, setDemoTab] = useState('chatbot');
  const [channel, setChannel] = useState<'whatsapp' | 'instagram'>('whatsapp');
  const { messages, send, reset: resetChat, chatRef } = useChatDemo();
  const [draft, setDraft] = useState('');
  const [keyword, setKeyword] = useState('');
  const [booking, setBooking] = useState({ party: '4 Guests', time: '8:30 PM', seat: 'Rooftop Lounge' });
  const [confirmation, setConfirmation] = useState('');
  return (
    <>
      <PageMeta
        title="WhatsApp & Instagram Automation | Grow With US."
        description="Automated DMs, bookings and menu sharing for restaurants on WhatsApp and Instagram."
      />
      <div className="flex w-full flex-col">
        <YourBusinessDoesntStopNeitherSection />
        <section className="w-full bg-surface-container-low py-space-xl" id="automation-demo">
          <div className="mx-auto max-w-7xl space-y-space-lg px-margin">
            <div className="flex flex-col justify-between gap-space-md md:flex-row md:items-end">
              <div className="space-y-space-xs">
                <div className="inline-flex items-center gap-space-xs rounded-full bg-surface-container-high px-space-sm py-1 font-label-sm text-label-sm uppercase tracking-wider text-secondary">
                  <span className="material-symbols-outlined text-sm">science</span>
                  <span>Frontend Demonstration • No Real Messages Sent • No Data Collected</span>
                </div>
                <h2 className="font-headline-lg text-headline-lg text-on-surface">
                  {'Test the Automation '}
                  <span className="text-secondary">Live.</span>
                </h2>
              </div>
              <div className="flex flex-wrap gap-space-xs rounded-full bg-surface-container p-1.5">
                <button
                  data-demo-tab="chatbot"
                  type="button"
                  className={clsx(
                    'demo-tab-btn rounded-full px-space-md py-space-xs font-label-lg text-label-lg transition-all',
                    demoTab === 'chatbot'
                      ? 'bg-secondary text-on-secondary'
                      : 'bg-transparent text-on-surface-variant',
                  )}
                  onClick={() => setDemoTab('chatbot')}
                >
                  Chatbot Simulation
                </button>
                <button
                  data-demo-tab="comment"
                  type="button"
                  className={clsx(
                    'demo-tab-btn rounded-full px-space-md py-space-xs font-label-lg text-label-lg transition-all hover:text-on-surface',
                    demoTab === 'comment'
                      ? 'bg-secondary text-on-secondary'
                      : 'bg-transparent text-on-surface-variant',
                  )}
                  onClick={() => setDemoTab('comment')}
                >
                  Comment-to-DM Flow
                </button>
                <button
                  data-demo-tab="booking"
                  type="button"
                  className={clsx(
                    'demo-tab-btn rounded-full px-space-md py-space-xs font-label-lg text-label-lg transition-all hover:text-on-surface',
                    demoTab === 'booking'
                      ? 'bg-secondary text-on-secondary'
                      : 'bg-transparent text-on-surface-variant',
                  )}
                  onClick={() => setDemoTab('booking')}
                >
                  Booking Enquiry Flow
                </button>
              </div>
            </div>
            <div
              id="demo-panel-chatbot"
              className={clsx(
                'demo-panel grid grid-cols-1 items-stretch gap-space-lg lg:grid-cols-12',
                demoTab === 'chatbot' ? '' : 'hidden',
              )}
            >
              <div className="flex flex-col justify-between space-y-space-md rounded-2xl bg-surface-container p-space-lg lg:col-span-5">
                <div className="space-y-space-md">
                  <div className="flex items-center justify-between">
                    <span className="font-label-sm text-label-sm uppercase text-secondary">
                      01 / Interactive Chatbot
                    </span>
                    <div className="flex gap-space-xs rounded-full bg-surface-container-low p-1">
                      <button
                        id="channel-whatsapp"
                        type="button"
                        className={clsx(
                          'rounded-full px-space-sm py-1 font-label-sm text-label-sm transition-all',
                          channel === 'whatsapp'
                            ? 'bg-secondary text-on-secondary'
                            : 'text-on-surface-variant',
                        )}
                        onClick={() => setChannel('whatsapp')}
                      >
                        WhatsApp
                      </button>
                      <button
                        id="channel-instagram"
                        type="button"
                        className={clsx(
                          'rounded-full px-space-sm py-1 font-label-sm text-label-sm transition-all',
                          channel === 'instagram'
                            ? 'bg-secondary text-on-secondary'
                            : 'text-on-surface-variant',
                        )}
                        onClick={() => setChannel('instagram')}
                      >
                        Instagram DM
                      </button>
                    </div>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">
                    Click a quick prompt or type a question
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    Experience how our automated assistant handles menus, table enquiries, timings, and
                    weekend offers in under 2 seconds.
                  </p>
                  <div className="flex flex-wrap gap-space-xs pt-space-xs">
                    <button
                      className="quick-prompt-btn rounded-full bg-surface-container-high px-space-md py-space-xs font-label-sm text-label-sm text-on-surface transition-all hover:bg-secondary hover:text-on-secondary"
                      data-prompt="Show me the menu"
                      type="button"
                      onClick={() => send('Show me the menu')}
                    >
                      Show me the menu
                    </button>
                    <button
                      className="quick-prompt-btn rounded-full bg-surface-container-high px-space-md py-space-xs font-label-sm text-label-sm text-on-surface transition-all hover:bg-secondary hover:text-on-secondary"
                      data-prompt="Book a table for 4"
                      type="button"
                      onClick={() => send('Book a table for 4')}
                    >
                      Book a table for 4
                    </button>
                    <button
                      className="quick-prompt-btn rounded-full bg-surface-container-high px-space-md py-space-xs font-label-sm text-label-sm text-on-surface transition-all hover:bg-secondary hover:text-on-secondary"
                      data-prompt="Any weekend offers?"
                      type="button"
                      onClick={() => send('Any weekend offers?')}
                    >
                      Any weekend offers?
                    </button>
                    <button
                      className="quick-prompt-btn rounded-full bg-surface-container-high px-space-md py-space-xs font-label-sm text-label-sm text-on-surface transition-all hover:bg-secondary hover:text-on-secondary"
                      data-prompt={'Location & timings?'}
                      type="button"
                      onClick={() => send('Location & timings?')}
                    >
                      {'Location & timings?'}
                    </button>
                  </div>
                </div>
                <div className="flex items-start gap-space-sm rounded-xl bg-surface-container-low p-space-md">
                  <span className="material-symbols-outlined text-secondary">info</span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    This is a simulated frontend demonstration. No real WhatsApp or Instagram messages are
                    transmitted.
                  </p>
                </div>
              </div>
              <div className="flex min-h-[420px] flex-col justify-between rounded-2xl bg-surface-container-lowest p-space-md shadow-xl lg:col-span-7">
                <div className="flex items-center justify-between rounded-xl bg-surface-container-high/40 px-space-md py-space-sm pb-space-sm">
                  <div className="flex items-center gap-space-sm">
                    <span className="material-symbols-outlined text-secondary" id="chat-channel-icon">
                      {channel === 'whatsapp' ? 'chat' : 'photo_camera'}
                    </span>
                    <div>
                      <div className="font-label-lg text-label-lg text-on-surface" id="chat-channel-title">
                        {channel === 'whatsapp' ? 'WhatsApp Business Demo' : 'Instagram DM Demo'}
                      </div>
                      <div className="font-label-sm text-label-sm text-secondary">
                        Instant Automated Replies
                      </div>
                    </div>
                  </div>
                  <button
                    className="rounded-full bg-surface-container-high px-space-sm py-1 font-label-sm text-label-sm text-on-surface-variant transition-colors hover:text-on-surface"
                    id="reset-chat-btn"
                    type="button"
                    onClick={resetChat}
                  >
                    Reset
                  </button>
                </div>
                <div
                  className="max-h-72 flex-1 space-y-space-sm overflow-y-auto px-space-xs py-space-md"
                  id="chat-messages"
                  ref={chatRef}
                >
                  <div className="flex justify-start">
                    <div className="max-w-[80%] rounded-2xl rounded-bl-sm bg-surface-container-high px-space-md py-space-sm text-on-surface">
                      <p className="font-body-sm text-body-sm">
                        {'Welcome to '}
                        <span className="font-semibold text-secondary">Grow With US. Demo Café</span>! Ask me
                        about our menu, table bookings, or weekend offers.
                      </p>
                    </div>
                  </div>
                  {messages.map((message, i) => (
                    <div key={i} className={message.fromUser ? 'flex justify-end' : 'flex justify-start'}>
                      <div
                        className={
                          message.fromUser
                            ? 'max-w-[80%] rounded-2xl rounded-br-sm bg-secondary px-space-md py-space-sm text-on-secondary'
                            : 'max-w-[80%] rounded-2xl rounded-bl-sm bg-surface-container-high px-space-md py-space-sm text-on-surface'
                        }
                      >
                        <p className="font-body-sm text-body-sm">{message.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <form
                  className="flex items-center gap-space-xs rounded-full bg-surface-container-high p-1.5"
                  id="chat-demo-form"
                  onSubmit={(e: React.FormEvent) => {
                    e.preventDefault();
                    send(draft);
                    setDraft('');
                  }}
                >
                  <input
                    className="flex-1 bg-transparent px-space-md py-space-xs font-body-sm text-body-sm text-on-surface placeholder-on-surface-variant focus:outline-none"
                    id="chat-demo-input"
                    placeholder="Type a message (frontend demo only)..."
                    type="text"
                    value={draft}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDraft(e.target.value)}
                  />
                  <button
                    className="flex items-center gap-1 rounded-full bg-secondary px-space-md py-space-xs font-label-lg text-label-lg text-on-secondary transition-colors hover:bg-primary-container"
                    type="submit"
                  >
                    <span>Send</span>
                    <span className="material-symbols-outlined text-base">send</span>
                  </button>
                </form>
              </div>
            </div>
            <div
              id="demo-panel-comment"
              className={clsx(
                'demo-panel grid grid-cols-1 items-center gap-space-lg lg:grid-cols-12',
                demoTab === 'comment' ? '' : 'hidden',
              )}
            >
              <div className="space-y-space-md rounded-2xl bg-surface-container p-space-lg lg:col-span-5">
                <span className="font-label-sm text-label-sm uppercase text-secondary">
                  02 / Comment-to-DM Workflow
                </span>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  Turn Reel comments into instant DMs
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  {'When a guest comments a keyword like '}
                  <span className="font-semibold text-secondary">"MENU"</span>
                  {' or '}
                  <span className="font-semibold text-secondary">"ROOFTOP"</span>
                  {' on your Reel, automation replies publicly and sends a personalized DM within seconds.'}
                </p>
                <div className="space-y-space-xs pt-space-xs">
                  <div className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                    Trigger a simulated comment:
                  </div>
                  <div className="flex flex-wrap gap-space-xs">
                    <button
                      className="trigger-comment-btn rounded-full bg-secondary px-space-md py-space-xs font-label-lg text-label-lg text-on-secondary transition-all hover:bg-primary-container"
                      data-keyword="MENU"
                      type="button"
                      onClick={() => setKeyword('MENU')}
                    >
                      Comment "MENU"
                    </button>
                    <button
                      className="trigger-comment-btn rounded-full bg-surface-container-high px-space-md py-space-xs font-label-lg text-label-lg text-on-surface transition-all hover:bg-secondary hover:text-on-secondary"
                      data-keyword="ROOFTOP"
                      type="button"
                      onClick={() => setKeyword('ROOFTOP')}
                    >
                      Comment "ROOFTOP"
                    </button>
                  </div>
                </div>
              </div>
              <div className="space-y-space-md rounded-2xl bg-surface-container-lowest p-space-lg shadow-xl lg:col-span-7">
                <div className="grid grid-cols-1 gap-space-md md:grid-cols-3">
                  <div className="space-y-space-xs rounded-xl bg-surface-container p-space-md">
                    <div className="flex items-center justify-between">
                      <span className="font-label-sm text-label-sm text-secondary">STEP 1</span>
                      <span className="material-symbols-outlined text-lg text-secondary">comment</span>
                    </div>
                    <div className="font-title-lg text-title-lg text-on-surface">Comment Detected</div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant" id="comment-step-1">
                      {keyword
                        ? `@guest_chandigarh commented: "${keyword}" on your Reel.`
                        : 'Click a trigger button to simulate a guest commenting on your Reel.'}
                    </p>
                  </div>
                  <div className="space-y-space-xs rounded-xl bg-surface-container p-space-md">
                    <div className="flex items-center justify-between">
                      <span className="font-label-sm text-label-sm text-secondary">STEP 2</span>
                      <span className="material-symbols-outlined text-lg text-secondary">reply</span>
                    </div>
                    <div className="font-title-lg text-title-lg text-on-surface">Public Auto-Reply</div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant" id="comment-step-2">
                      {keyword
                        ? `Auto-replied: "Just sent the ${keyword.toLowerCase()} details to your DMs! Check your inbox."`
                        : 'Waiting for keyword trigger...'}
                    </p>
                  </div>
                  <div className="space-y-space-xs rounded-xl bg-surface-container p-space-md">
                    <div className="flex items-center justify-between">
                      <span className="font-label-sm text-label-sm text-secondary">STEP 3</span>
                      <span className="material-symbols-outlined text-lg text-secondary">mark_chat_read</span>
                    </div>
                    <div className="font-title-lg text-title-lg text-on-surface">Instant DM Sent</div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant" id="comment-step-3">
                      {keyword
                        ? `DM delivered with interactive ${keyword} card & 1-tap table reservation link (Demo).`
                        : 'Waiting for keyword trigger...'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div
              id="demo-panel-booking"
              className={clsx(
                'demo-panel grid grid-cols-1 items-center gap-space-lg lg:grid-cols-12',
                demoTab === 'booking' ? '' : 'hidden',
              )}
            >
              <div className="space-y-space-md rounded-2xl bg-surface-container p-space-lg lg:col-span-5">
                <span className="font-label-sm text-label-sm uppercase text-secondary">
                  03 / Booking Enquiry Flow
                </span>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  Zero-friction table reservations
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Guests select party size, timing, and seating preference right inside WhatsApp or
                  Instagram—no external forms or dropped calls.
                </p>
                <div className="flex items-start gap-space-sm rounded-xl bg-surface-container-low p-space-md">
                  <span className="material-symbols-outlined text-secondary">verified_user</span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Frontend simulation only. No personal data is stored or transmitted.
                  </p>
                </div>
              </div>
              <div className="space-y-space-md rounded-2xl bg-surface-container-lowest p-space-lg shadow-xl lg:col-span-7">
                <div className="grid grid-cols-1 gap-space-md sm:grid-cols-3">
                  <div className="space-y-space-xs">
                    <label className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                      Party Size
                    </label>
                    <select
                      className="w-full rounded-xl bg-surface-container-high px-space-md py-space-sm font-body-sm text-body-sm text-on-surface focus:outline-none"
                      id="demo-party-size"
                      value={booking.party}
                      onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                        setBooking({ ...booking, party: e.target.value })
                      }
                    >
                      <option value="2 Guests">2 Guests</option>
                      <option value="4 Guests">4 Guests</option>
                      <option value="6+ Guests (Group)">6+ Guests (Group)</option>
                    </select>
                  </div>
                  <div className="space-y-space-xs">
                    <label className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                      Preferred Time
                    </label>
                    <select
                      className="w-full rounded-xl bg-surface-container-high px-space-md py-space-sm font-body-sm text-body-sm text-on-surface focus:outline-none"
                      id="demo-time-slot"
                      value={booking.time}
                      onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                        setBooking({ ...booking, time: e.target.value })
                      }
                    >
                      <option value="7:30 PM">7:30 PM</option>
                      <option value="8:30 PM">8:30 PM</option>
                      <option value="9:30 PM">9:30 PM</option>
                    </select>
                  </div>
                  <div className="space-y-space-xs">
                    <label className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                      Seating
                    </label>
                    <select
                      className="w-full rounded-xl bg-surface-container-high px-space-md py-space-sm font-body-sm text-body-sm text-on-surface focus:outline-none"
                      id="demo-seating"
                      value={booking.seat}
                      onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                        setBooking({ ...booking, seat: e.target.value })
                      }
                    >
                      <option value="Rooftop Lounge">Rooftop Lounge</option>
                      <option value="Indoor Café">Indoor Café</option>
                      <option value="Private Dining">Private Dining</option>
                    </select>
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-space-md pt-space-xs">
                  <button
                    className="rounded-full bg-secondary px-space-lg py-space-sm font-label-lg text-label-lg text-on-secondary transition-all hover:bg-primary-container"
                    id="simulate-booking-btn"
                    type="button"
                    onClick={() =>
                      setConfirmation(
                        `Simulated Confirmation: ${booking.party} • ${booking.time} • ${booking.seat} (No real booking created)`,
                      )
                    }
                  >
                    Simulate Booking Confirmation
                  </button>
                  <div
                    id="booking-demo-result"
                    className={clsx(
                      'flex items-center gap-space-xs font-body-sm text-body-sm text-secondary',
                      confirmation ? '' : 'hidden',
                    )}
                  >
                    <span
                      className="material-symbols-outlined text-lg"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      check_circle
                    </span>
                    <span id="booking-demo-text">{confirmation}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <S9AutomatedWorkflowsBuiltForSection />
        <BeforeVsAfterAutomationSection />
        <PutYourGuestCommunicationOnSection />
      </div>
      <script>
        {
          " (function () { // Tab Switching const tabBtns = document.querySelectorAll('.demo-tab-btn'); const panels = document.querySelectorAll('.demo-panel'); tabBtns.forEach((btn) => { btn.addEventListener('click', () => { const target = btn.getAttribute('data-demo-tab'); tabBtns.forEach((b) => { b.classList.remove('bg-secondary', 'text-on-secondary'); b.classList.add('bg-transparent', 'text-on-surface-variant'); }); btn.classList.add('bg-secondary', 'text-on-secondary'); btn.classList.remove('bg-transparent', 'text-on-surface-variant'); panels.forEach((p) => p.classList.add('hidden')); const activePanel = document.getElementById('demo-panel-' + target); if (activePanel) activePanel.classList.remove('hidden'); }); }); // Channel Switcher (WhatsApp vs Instagram) const waBtn = document.getElementById('channel-whatsapp'); const igBtn = document.getElementById('channel-instagram'); const channelTitle = document.getElementById('chat-channel-title'); const channelIcon = document.getElementById('chat-channel-icon'); if (waBtn && igBtn) { waBtn.addEventListener('click', () => { waBtn.classList.add('bg-secondary', 'text-on-secondary'); waBtn.classList.remove('text-on-surface-variant'); igBtn.classList.remove('bg-secondary', 'text-on-secondary'); igBtn.classList.add('text-on-surface-variant'); if (channelTitle) channelTitle.textContent = 'WhatsApp Business Demo'; if (channelIcon) channelIcon.textContent = 'chat'; }); igBtn.addEventListener('click', () => { igBtn.classList.add('bg-secondary', 'text-on-secondary'); igBtn.classList.remove('text-on-surface-variant'); waBtn.classList.remove('bg-secondary', 'text-on-secondary'); waBtn.classList.add('text-on-surface-variant'); if (channelTitle) channelTitle.textContent = 'Instagram DM Demo'; if (channelIcon) channelIcon.textContent = 'photo_camera'; }); } // Chatbot Simulation const chatMessages = document.getElementById('chat-messages'); const chatForm = document.getElementById('chat-demo-form'); const chatInput = document.getElementById('chat-demo-input'); const resetBtn = document.getElementById('reset-chat-btn'); const quickBtns = document.querySelectorAll('.quick-prompt-btn'); function appendMessage(text, isUser) { if (!chatMessages) return; const wrapper = document.createElement('div'); wrapper.className = isUser ? 'flex justify-end' : 'flex justify-start'; const bubble = document.createElement('div'); bubble.className = isUser ? 'bg-secondary text-on-secondary rounded-2xl rounded-br-sm px-space-md py-space-sm max-w-[80%]' : 'bg-surface-container-high text-on-surface rounded-2xl rounded-bl-sm px-space-md py-space-sm max-w-[80%]'; const p = document.createElement('p'); p.className = 'font-body-sm text-body-sm'; p.textContent = text; bubble.appendChild(p); wrapper.appendChild(bubble); chatMessages.appendChild(wrapper); chatMessages.scrollTop = chatMessages.scrollHeight; } function getBotReply(input) { const q = input.toLowerCase(); if (q.includes('menu')) { return 'Here is our digital menu (Demo): Wood-fired Neapolitan Pizzas, Specialty Pour-Overs & Chef Tasting Plates. Would you like to book a table?'; } if (q.includes('book') || q.includes('table')) { return 'We have availability tonight at 7:30 PM and 8:30 PM for 4 guests! Switch to the \"Booking Enquiry Flow\" tab above to test instant confirmation.'; } if (q.includes('offer') || q.includes('weekend')) { return 'Weekend Perk (Demo): Complimentary artisanal dessert for groups of 4+ who pre-book via WhatsApp before 6 PM.'; } if (q.includes('location') || q.includes('timing')) { return 'We are located in Sector 7, Chandigarh. Open daily from 11:00 AM to 11:30 PM with valet parking.'; } return 'Thanks for testing our frontend demo! In a live setup, our AI + rule-based flow would instantly share your menu, booking link, or connect a manager.'; } function handleUserPrompt(text) { if (!text.trim()) return; appendMessage(text, true); setTimeout(() => { appendMessage(getBotReply(text), false); }, 350); } quickBtns.forEach((btn) => { btn.addEventListener('click', () => { handleUserPrompt(btn.getAttribute('data-prompt') || ''); }); }); if (chatForm && chatInput) { chatForm.addEventListener('submit', (e) => { e.preventDefault(); handleUserPrompt(chatInput.value); chatInput.value = ''; }); } if (resetBtn && chatMessages) { resetBtn.addEventListener('click', () => { chatMessages.innerHTML = '<div class=\"flex justify-start\"><div class=\"bg-surface-container-high text-on-surface rounded-2xl rounded-bl-sm px-space-md py-space-sm max-w-[80%]\"><p class=\"font-body-sm text-body-sm\">Welcome to <span class=\"text-secondary font-semibold\">Grow With US. Demo Café</span>! Ask me about our menu, table bookings, or weekend offers.</p></div></div>'; }); } // Comment-to-DM Simulation const commentBtns = document.querySelectorAll('.trigger-comment-btn'); const step1 = document.getElementById('comment-step-1'); const step2 = document.getElementById('comment-step-2'); const step3 = document.getElementById('comment-step-3'); commentBtns.forEach((btn) => { btn.addEventListener('click', () => { const kw = btn.getAttribute('data-keyword'); if (step1) step1.textContent = '@guest_chandigarh commented: \"' + kw + '\" on your Reel.'; if (step2) step2.textContent = 'Auto-replied: \"Just sent the ' + kw.toLowerCase() + ' details to your DMs! Check your inbox.\"'; if (step3) step3.textContent = 'DM delivered with interactive ' + kw + ' card & 1-tap table reservation link (Demo).'; }); }); // Booking Enquiry Simulation const bookBtn = document.getElementById('simulate-booking-btn'); const bookResult = document.getElementById('booking-demo-result'); const bookText = document.getElementById('booking-demo-text'); if (bookBtn && bookResult && bookText) { bookBtn.addEventListener('click', () => { const party = document.getElementById('demo-party-size')?.value || '4 Guests'; const time = document.getElementById('demo-time-slot')?.value || '8:30 PM'; const seat = document.getElementById('demo-seating')?.value || 'Rooftop Lounge'; bookText.textContent = 'Simulated Confirmation: ' + party + ' • ' + time + ' • ' + seat + ' (No real booking created)'; bookResult.classList.remove('hidden'); }); } })(); "
        }
      </script>
    </>
  );
}

function YourBusinessDoesntStopNeitherSection() {
  return (
    <section className="relative w-full overflow-hidden py-space-xl lg:py-24">
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-secondary/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-primary-container/5 blur-3xl" />
      <div className="relative z-10 mx-auto max-w-7xl px-margin">
        <div className="grid grid-cols-1 items-center gap-space-xl lg:grid-cols-12">
          <div className="space-y-space-lg lg:col-span-7">
            <div className="inline-flex items-center gap-space-xs rounded-full bg-surface-container-high px-space-md py-space-xs font-label-sm text-label-sm uppercase tracking-wider text-secondary">
              <span
                className="material-symbols-outlined text-base"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                bolt
              </span>
              <span>{'WhatsApp & Instagram Automation • Chandigarh & Mohali'}</span>
            </div>
            <h1 className="font-display-xl text-display-xl tracking-tight text-on-surface">
              {"Your Business Doesn't Stop. Neither Should Your "}
              <span className="text-secondary">Customer Experience.</span>
            </h1>
            <p className="max-w-2xl font-body-lg text-body-lg text-on-surface-variant">
              Turn every late-night Instagram DM, story mention, and WhatsApp enquiry into a confirmed table
              reservation or digital menu order—automatically, 24/7.
            </p>
            <div className="flex flex-wrap items-center gap-space-md pt-space-xs">
              <a
                className="inline-flex items-center gap-space-xs rounded-full bg-secondary px-space-lg py-space-md font-label-lg text-label-lg text-on-secondary shadow-lg transition-all hover:bg-primary-container hover:text-on-primary-container"
                href="#automation-demo"
              >
                <span>Experience Automation</span>
                <span className="material-symbols-outlined text-lg">arrow_downward</span>
              </a>
              <a
                className="inline-flex items-center gap-space-xs rounded-full bg-surface-container-high px-space-lg py-space-md font-label-lg text-label-lg text-on-surface transition-all hover:bg-surface-container-highest"
                href="#capabilities"
              >
                <span>Explore 9 Workflows</span>
                <span className="material-symbols-outlined text-lg">east</span>
              </a>
            </div>
            <div className="grid max-w-lg grid-cols-3 gap-space-md pt-space-md">
              <div className="rounded-xl bg-surface-container-low p-space-md">
                <div className="font-headline-md text-headline-md text-secondary">{'< 2s'}</div>
                <div className="font-body-sm text-body-sm text-on-surface-variant">Avg. Reply Time</div>
              </div>
              <div className="rounded-xl bg-surface-container-low p-space-md">
                <div className="font-headline-md text-headline-md text-on-surface">24/7</div>
                <div className="font-body-sm text-body-sm text-on-surface-variant">
                  {'Table & Menu Capture'}
                </div>
              </div>
              <div className="rounded-xl bg-surface-container-low p-space-md">
                <div className="font-headline-md text-headline-md text-on-surface">3.4x</div>
                <div className="font-body-sm text-body-sm text-on-surface-variant">DM-to-Booking Rate</div>
              </div>
            </div>
          </div>
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="relative w-full max-w-sm rounded-3xl bg-surface-container-lowest p-space-sm shadow-2xl">
              <div className="flex flex-col overflow-hidden rounded-2xl bg-surface-container">
                <div className="flex items-center justify-between bg-surface-container-high px-space-md py-space-sm">
                  <div className="flex items-center gap-space-sm">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary font-label-lg text-label-lg text-on-secondary">
                      KG
                    </div>
                    <div>
                      <div className="font-label-lg text-label-lg text-on-surface">Kala Ghoda Café</div>
                      <div className="flex items-center gap-1 font-label-sm text-label-sm text-secondary">
                        <span className="inline-block h-1.5 w-1.5 rounded-full bg-secondary" />
                        <span>Automated Assistant • Sector 7</span>
                      </div>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-on-surface-variant">more_vert</span>
                </div>
                <div className="space-y-space-sm bg-surface-container-lowest/60 p-space-md">
                  <div className="text-center">
                    <span className="rounded-full bg-surface-container-high px-space-sm py-1 font-label-sm text-label-sm text-on-surface-variant">
                      Today, 11:42 PM
                    </span>
                  </div>
                  <div className="flex justify-end">
                    <div className="max-w-[82%] rounded-2xl rounded-br-sm bg-secondary px-space-md py-space-sm text-on-secondary shadow-sm">
                      <p className="font-body-sm text-body-sm font-medium">
                        Hey! Do you have rooftop seating available tomorrow at 8 PM for 4 people?
                      </p>
                    </div>
                  </div>
                  <div className="flex justify-start">
                    <div className="max-w-[85%] space-y-space-xs rounded-2xl rounded-bl-sm bg-surface-container-high px-space-md py-space-sm text-on-surface shadow-sm">
                      <p className="font-body-sm text-body-sm">
                        {'Hi there! Yes, our Sector 7 rooftop has availability tomorrow at '}
                        <span className="font-semibold text-secondary">8:00 PM</span>
                        {' for 4 guests.'}
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Would you like me to lock this in or share tonight's chef specials?
                      </p>
                      <div className="flex flex-wrap gap-space-xs pt-1">
                        <span className="rounded-full bg-surface-container px-space-sm py-1 font-label-sm text-label-sm text-secondary">
                          Confirm 8:00 PM
                        </span>
                        <span className="rounded-full bg-surface-container px-space-sm py-1 font-label-sm text-label-sm text-on-surface">
                          View Menu
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <div className="max-w-[75%] rounded-2xl rounded-br-sm bg-secondary px-space-md py-space-sm text-on-secondary shadow-sm">
                      <p className="font-body-sm text-body-sm font-medium">Confirm 8:00 PM please!</p>
                    </div>
                  </div>
                  <div className="flex justify-start">
                    <div className="max-w-[85%] space-y-1 rounded-2xl rounded-bl-sm bg-surface-container-high px-space-md py-space-sm text-on-surface shadow-sm">
                      <div className="flex items-center gap-1 font-label-sm text-label-sm text-secondary">
                        <span
                          className="material-symbols-outlined text-base"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                          check_circle
                        </span>
                        <span>Table Reserved (Demo)</span>
                      </div>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        4 Guests • Rooftop • Tomorrow 8:00 PM. See you in Sector 7!
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between bg-surface-container-high px-space-md py-space-sm">
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    Frontend preview mockup
                  </span>
                  <span className="material-symbols-outlined text-secondary">send</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function S9AutomatedWorkflowsBuiltForSection() {
  return (
    <section className="w-full py-space-xl lg:py-24" id="capabilities">
      <div className="mx-auto max-w-7xl space-y-space-xl px-margin">
        <div className="max-w-3xl space-y-space-sm">
          <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary">
            Complete Hospitality Suite
          </span>
          <h2 className="font-headline-lg text-headline-lg text-on-surface">
            {'9 Automated Workflows Built for '}
            <span className="text-secondary">{'Restaurants & Cafés.'}</span>
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Every touchpoint engineered to save staff hours while giving your guests instant, warm, on-brand
            responses.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-space-md md:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-space-sm rounded-2xl bg-surface-container p-space-lg transition-colors hover:bg-surface-container-high">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-container-high text-secondary">
              <span className="material-symbols-outlined">forum</span>
            </div>
            <h3 className="font-title-lg text-title-lg text-on-surface">Automated Instagram DM Replies</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Instant, natural responses to story mentions, reel shares, and direct enquiries—even at 2 AM.
            </p>
          </div>
          <div className="space-y-space-sm rounded-2xl bg-surface-container p-space-lg transition-colors hover:bg-surface-container-high">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-container-high text-secondary">
              <span className="material-symbols-outlined">auto_awesome</span>
            </div>
            <h3 className="font-title-lg text-title-lg text-on-surface">Comment-to-DM Workflows</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Trigger automatic DMs with menus, promo codes, or booking links whenever someone comments a
              keyword.
            </p>
          </div>
          <div className="space-y-space-sm rounded-2xl bg-surface-container p-space-lg transition-colors hover:bg-surface-container-high">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-container-high text-secondary">
              <span className="material-symbols-outlined">restaurant_menu</span>
            </div>
            <h3 className="font-title-lg text-title-lg text-on-surface">Automated Menu Sharing</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Deliver your interactive digital menu, chef specials, or allergen guide in one tap.
            </p>
          </div>
          <div className="space-y-space-sm rounded-2xl bg-surface-container p-space-lg transition-colors hover:bg-surface-container-high">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-container-high text-secondary">
              <span className="material-symbols-outlined">event_available</span>
            </div>
            <h3 className="font-title-lg text-title-lg text-on-surface">Booking Enquiries</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Collect party size, preferred time, and seating zone automatically before routing to your host
              desk.
            </p>
          </div>
          <div className="space-y-space-sm rounded-2xl bg-surface-container p-space-lg transition-colors hover:bg-surface-container-high">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-container-high text-secondary">
              <span className="material-symbols-outlined">help</span>
            </div>
            <h3 className="font-title-lg text-title-lg text-on-surface">Frequently Asked Questions</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Answer parking, pet-friendly, vegan/Jain options, and live music schedules without staff
              intervention.
            </p>
          </div>
          <div className="space-y-space-sm rounded-2xl bg-surface-container p-space-lg transition-colors hover:bg-surface-container-high">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-container-high text-secondary">
              <span className="material-symbols-outlined">waving_hand</span>
            </div>
            <h3 className="font-title-lg text-title-lg text-on-surface">WhatsApp Greeting Messages</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Welcome first-time guests with branded greeting menus and quick-action buttons.
            </p>
          </div>
          <div className="space-y-space-sm rounded-2xl bg-surface-container p-space-lg transition-colors hover:bg-surface-container-high">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-container-high text-secondary">
              <span className="material-symbols-outlined">support_agent</span>
            </div>
            <h3 className="font-title-lg text-title-lg text-on-surface">Customer Support Workflows</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Handle order status, feedback collection, and seamless handoff to a human manager when needed.
            </p>
          </div>
          <div className="space-y-space-sm rounded-2xl bg-surface-container p-space-lg transition-colors hover:bg-surface-container-high">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-container-high text-secondary">
              <span className="material-symbols-outlined">celebration</span>
            </div>
            <h3 className="font-title-lg text-title-lg text-on-surface">Event Enquiries</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              {'Qualify birthday, corporate mixer, and private dining leads with budget & headcount prompts.'}
            </p>
          </div>
          <div className="space-y-space-sm rounded-2xl bg-surface-container p-space-lg transition-colors hover:bg-surface-container-high">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-container-high text-secondary">
              <span className="material-symbols-outlined">campaign</span>
            </div>
            <h3 className="font-title-lg text-title-lg text-on-surface">
              {'Customer Updates & Opt-In Offers'}
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Send compliant WhatsApp broadcasts for new seasonal menus, live DJ nights, and VIP perks.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function BeforeVsAfterAutomationSection() {
  return (
    <section className="w-full bg-surface-container-low py-space-xl">
      <div className="mx-auto max-w-7xl space-y-space-xl px-margin">
        <div className="grid grid-cols-1 items-center gap-space-lg lg:grid-cols-12">
          <div className="space-y-space-md lg:col-span-5">
            <span className="font-label-sm text-label-sm uppercase text-secondary">The Transformation</span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">
              {'Before vs. After '}
              <span className="text-secondary">Automation.</span>
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Stop losing weekend covers to slow replies. See how an automated hospitality pipeline transforms
              guest experience and staff focus.
            </p>
            <div className="space-y-space-xs rounded-2xl bg-surface-container p-space-md">
              <div className="flex items-center justify-between">
                <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                  Enquiry-to-Booking Conversion
                </span>
                <span className="font-label-lg text-label-lg text-secondary">+240% Lift</span>
              </div>
              <svg
                className="h-16 w-full text-secondary"
                fill="none"
                viewBox="0 0 320 64"
                xmlns="http://www.w3.org/2000/svg"
              >
                {' '}
                <path
                  d="M8 52 C 50 50, 75 48, 110 42 C 145 36, 175 24, 215 18 C 255 12, 285 8, 312 6"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeWidth="3"
                />{' '}
                <circle cx="312" cy="6" fill="currentColor" r="4" />{' '}
              </svg>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-space-md md:grid-cols-2 lg:col-span-7">
            <div className="space-y-space-md rounded-2xl bg-surface-container p-space-lg">
              <div className="inline-flex items-center gap-space-xs rounded-full bg-surface-container-high px-space-sm py-1 font-label-sm text-label-sm uppercase text-on-surface-variant">
                <span className="material-symbols-outlined text-sm">close</span>
                <span>Before: Manual Chaos</span>
              </div>
              <ul className="space-y-space-sm font-body-sm text-body-sm text-on-surface-variant">
                <li className="flex items-start gap-space-xs">
                  <span className="material-symbols-outlined text-base text-error">schedule</span>
                  <span>DMs sit unanswered for 4–8 hours during rush service.</span>
                </li>
                <li className="flex items-start gap-space-xs">
                  <span className="material-symbols-outlined text-base text-error">phone_missed</span>
                  <span>Guests book elsewhere when they don't get instant menu or table info.</span>
                </li>
                <li className="flex items-start gap-space-xs">
                  <span className="material-symbols-outlined text-base text-error">repeat</span>
                  <span>Staff waste hours typing the same address, timings, and menu links.</span>
                </li>
              </ul>
            </div>
            <div className="space-y-space-md rounded-2xl bg-surface-container-high p-space-lg shadow-lg">
              <div className="inline-flex items-center gap-space-xs rounded-full bg-secondary px-space-sm py-1 font-label-sm text-label-sm uppercase text-on-secondary">
                <span
                  className="material-symbols-outlined text-sm"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  bolt
                </span>
                <span>After: Automated Precision</span>
              </div>
              <ul className="space-y-space-sm font-body-sm text-body-sm text-on-surface">
                <li className="flex items-start gap-space-xs">
                  <span
                    className="material-symbols-outlined text-base text-secondary"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    check_circle
                  </span>
                  <span>Every DM, comment, and WhatsApp ping answered in under 2 seconds.</span>
                </li>
                <li className="flex items-start gap-space-xs">
                  <span
                    className="material-symbols-outlined text-base text-secondary"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    check_circle
                  </span>
                  <span>Menus, locations, and booking slots delivered automatically 24/7.</span>
                </li>
                <li className="flex items-start gap-space-xs">
                  <span
                    className="material-symbols-outlined text-base text-secondary"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    check_circle
                  </span>
                  <span>Your team focuses on hospitality while automation fills the tables.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PutYourGuestCommunicationOnSection() {
  return (
    <section className="w-full py-space-xl lg:py-24">
      <div className="mx-auto max-w-5xl px-margin">
        <div className="relative space-y-space-md overflow-hidden rounded-3xl bg-surface-container p-space-xl text-center shadow-2xl">
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-secondary/10 blur-2xl" />
          <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary">
            Ready for 24/7 Growth?
          </span>
          <h2 className="font-headline-lg text-headline-lg text-on-surface">
            {'Put Your Guest Communication on '}
            <span className="text-secondary">Autopilot.</span>
          </h2>
          <p className="mx-auto max-w-2xl font-body-lg text-body-lg text-on-surface-variant">
            {'Built specifically for ambitious restaurants, cafés, and lounges in Chandigarh & Mohali.'}
          </p>
          <div className="flex flex-wrap justify-center gap-space-md pt-space-sm">
            <a
              className="inline-flex items-center gap-space-xs rounded-full bg-secondary px-space-lg py-space-md font-label-lg text-label-lg text-on-secondary transition-all hover:bg-primary-container"
              href="#automation-demo"
            >
              <span>Experience Automation</span>
              <span className="material-symbols-outlined text-lg">arrow_upward</span>
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-space-xs rounded-full bg-surface-container-high px-space-lg py-space-md font-label-lg text-label-lg text-on-surface transition-all hover:bg-surface-container-highest"
            >
              <span>Book a Strategy Call</span>
              <span className="material-symbols-outlined text-lg">east</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
