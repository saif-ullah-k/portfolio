"use client";

/* ================================================================
   Architecture flow diagrams — clean nodes connected by smooth
   bezier paths, no visible routes/endpoints
   ================================================================ */

/* ------------------------------------------------------------------ */
/*  Primitives                                                        */
/* ------------------------------------------------------------------ */

function Node({ x, y, w, h, title, sub, color, pulse }: {
  x: number; y: number; w: number; h: number;
  title: string; sub?: string; color: string; pulse?: boolean;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill="#0e0e18" stroke={color} strokeWidth={1} strokeOpacity={0.2} />
      {/* Glow behind */}
      <rect x={x + 2} y={y + 2} width={w - 4} height={h - 4} rx={8} fill={`${color}08`} />
      {/* Status dot */}
      {pulse && (
        <g>
          <circle cx={x + w - 10} cy={y + 10} r={3} fill={color} opacity={0.7}>
            <animate attributeName="opacity" values="0.7;0.2;0.7" dur="2s" repeatCount="indefinite" />
          </circle>
        </g>
      )}
      {/* Text */}
      <text x={x + w / 2} y={y + (sub ? h / 2 - 3 : h / 2 + 1)} textAnchor="middle" fill="#ededed" fontSize={8.5} fontWeight={600} fontFamily="system-ui" dominantBaseline="middle">{title}</text>
      {sub && <text x={x + w / 2} y={y + h / 2 + 8} textAnchor="middle" fill="#4a4a58" fontSize={6.5} fontFamily="system-ui" dominantBaseline="middle">{sub}</text>}
    </g>
  );
}

function Curve({ x1, y1, x2, y2, color }: { x1: number; y1: number; x2: number; y2: number; color: string; id?: string }) {
  const dx = Math.abs(x2 - x1);
  const dy = Math.abs(y2 - y1);
  let d: string;

  if (dy > dx * 1.5) {
    const my = (y1 + y2) / 2;
    d = `M${x1},${y1} C${x1},${my} ${x2},${my} ${x2},${y2}`;
  } else {
    const mx = (x1 + x2) / 2;
    d = `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`;
  }

  return (
    <g>
      {/* Glow layer */}
      <path d={d} fill="none" stroke={color} strokeWidth={4} opacity={0.06} />
      {/* Main path */}
      <path d={d} fill="none" stroke={color} strokeWidth={1.5} opacity={0.35} />
      {/* Start dot */}
      <circle cx={x1} cy={y1} r={2.5} fill={color} opacity={0.4} />
      {/* End dot */}
      <circle cx={x2} cy={y2} r={3} fill={color} opacity={0.6} />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/*  GHL Marketplace                                                   */
/* ------------------------------------------------------------------ */

function GHLFlow() {
  const c = "#10b981";
  return (
    <svg viewBox="0 0 320 185" fill="none" className="w-full h-full">
      <Node x={15} y={10} w={120} h={36} title="Agency" sub="Install App" color={c} pulse />
      <Node x={185} y={10} w={120} h={36} title="GoHighLevel" sub="Marketplace" color={c} />
      <Node x={15} y={75} w={120} h={36} title="Product Sync" sub="Bulk Import" color={c} />
      <Node x={185} y={75} w={120} h={36} title="Auth Manager" sub="Multi-Location" color={c} pulse />
      <Node x={100} y={140} w={120} h={36} title="White-Label" sub="Custom Branding" color={c} />
      <Curve x1={135} y1={28} x2={185} y2={28} color={c} id="g1" />
      <Curve x1={75} y1={46} x2={75} y2={75} color={c} id="g2" />
      <Curve x1={245} y1={46} x2={245} y2={75} color={c} id="g3" />
      <Curve x1={135} y1={111} x2={160} y2={140} color={c} id="g4" />
      <Curve x1={245} y1={111} x2={220} y2={140} color={c} id="g5" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Data Driver                                                       */
/* ------------------------------------------------------------------ */

function DataDriverFlow() {
  const c = "#0ea5e9";
  return (
    <svg viewBox="0 0 320 185" fill="none" className="w-full h-full">
      <Node x={10} y={10} w={85} h={36} title="Upload" sub="Data Files" color={c} />
      <Node x={115} y={10} w={85} h={36} title="Parse" sub="Extract" color={c} pulse />
      <Node x={220} y={10} w={90} h={36} title="Transform" sub="Validate" color={c} />
      <Node x={115} y={72} w={130} h={38} title="Database" sub="Sync & Store" color={c} pulse />
      <Node x={15} y={140} w={85} h={36} title="Scheduler" sub="Auto Runs" color={c} />
      <Node x={120} y={140} w={85} h={36} title="Monitor" sub="Watch Sources" color={c} />
      <Node x={225} y={140} w={80} h={36} title="Status" sub="Logs" color={c} pulse />
      <Curve x1={95} y1={28} x2={115} y2={28} color={c} id="d1" />
      <Curve x1={200} y1={28} x2={220} y2={28} color={c} id="d2" />
      <Curve x1={265} y1={46} x2={245} y2={72} color={c} id="d3" />
      <Curve x1={180} y1={110} x2={57} y2={140} color={c} id="d4" />
      <Curve x1={180} y1={110} x2={162} y2={140} color={c} id="d5" />
      <Curve x1={180} y1={110} x2={265} y2={140} color={c} id="d6" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Video Creator                                                     */
/* ------------------------------------------------------------------ */

function VideoCreatorFlow() {
  const c = "#ef4444";
  return (
    <svg viewBox="0 0 320 185" fill="none" className="w-full h-full">
      <Node x={15} y={10} w={120} h={36} title="Content" sub="Source Data" color={c} pulse />
      <Node x={185} y={10} w={120} h={36} title="AI Script" sub="Generate Copy" color={c} />
      <Node x={15} y={75} w={120} h={36} title="Voiceover" sub="TTS Synthesis" color={c} />
      <Node x={185} y={75} w={120} h={36} title="Render" sub="Video Assembly" color={c} pulse />
      <Node x={100} y={140} w={120} h={36} title="YouTube Short" sub="Publish Ready" color={c} pulse />
      <Curve x1={135} y1={28} x2={185} y2={28} color={c} id="v1" />
      <Curve x1={305} y1={46} x2={305} y2={75} color={c} id="v2" />
      <Curve x1={75} y1={46} x2={75} y2={75} color={c} id="v3" />
      <Curve x1={135} y1={111} x2={160} y2={140} color={c} id="v4" />
      <Curve x1={245} y1={111} x2={220} y2={140} color={c} id="v5" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Tight Club                                                        */
/* ------------------------------------------------------------------ */

function TightClubFlow() {
  const c = "#71717a";
  return (
    <svg viewBox="0 0 320 185" fill="none" className="w-full h-full">
      <Node x={15} y={10} w={120} h={36} title="Booking" sub="Appointments" color={c} pulse />
      <Node x={185} y={10} w={120} h={36} title="Schedule" sub="Availability" color={c} />
      <Node x={15} y={75} w={120} h={36} title="Import" sub="Products" color={c} />
      <Node x={185} y={75} w={120} h={36} title="Catalog" sub="Inventory" color={c} pulse />
      <Node x={100} y={140} w={120} h={36} title="Admin" sub="Management" color={c} />
      <Curve x1={135} y1={28} x2={185} y2={28} color={c} id="t1" />
      <Curve x1={75} y1={46} x2={75} y2={75} color={c} id="t2" />
      <Curve x1={245} y1={46} x2={245} y2={75} color={c} id="t3" />
      <Curve x1={135} y1={111} x2={160} y2={140} color={c} id="t4" />
      <Curve x1={245} y1={111} x2={220} y2={140} color={c} id="t5" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  OpenClaw                                                          */
/* ------------------------------------------------------------------ */

function OpenClawFlow() {
  const c = "#3b82f6";
  return (
    <svg viewBox="0 0 320 185" fill="none" className="w-full h-full">
      <Node x={15} y={10} w={95} h={36} title="User" sub="Input" color={c} />
      <Node x={130} y={10} w={100} h={36} title="Context" sub="Memory" color={c} pulse />
      <Node x={15} y={75} w={95} h={36} title="AI Models" sub="Processing" color={c} pulse />
      <Node x={130} y={75} w={100} h={36} title="Actions" sub="Automation" color={c} />
      <Node x={250} y={42} w={60} h={36} title="Reply" color={c} pulse />
      <Node x={70} y={140} w={180} h={34} title="Multi-Provider AI Engine" color={c} />
      <Curve x1={110} y1={28} x2={130} y2={28} color={c} id="o1" />
      <Curve x1={180} y1={46} x2={62} y2={75} color={c} id="o2" />
      <Curve x1={180} y1={46} x2={180} y2={75} color={c} id="o3" />
      <Curve x1={110} y1={93} x2={250} y2={60} color={c} id="o4" />
      <Curve x1={230} y1={93} x2={250} y2={70} color={c} id="o5" />
      <Curve x1={160} y1={111} x2={160} y2={140} color={c} id="o6" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Chatbots                                                          */
/* ------------------------------------------------------------------ */

function ChatbotsFlow() {
  const c = "#d946ef";
  return (
    <svg viewBox="0 0 320 185" fill="none" className="w-full h-full">
      {/* Platforms */}
      <Node x={10} y={5} w={75} h={28} title="Website" color={c} />
      <Node x={10} y={38} w={75} h={28} title="WhatsApp" color={c} pulse />
      <Node x={10} y={71} w={75} h={28} title="Messenger" color={c} />
      <Node x={10} y={104} w={75} h={28} title="Phone" color={c} />
      <Node x={10} y={150} w={75} h={28} title="GHL" color={c} pulse />
      {/* Core */}
      <Node x={120} y={52} w={90} h={48} title="AI Engine" sub="NLP + Intent" color={c} pulse />
      {/* Actions */}
      <Node x={245} y={10} w={65} h={28} title="Qualify" color={c} />
      <Node x={245} y={46} w={65} h={28} title="Book" color={c} pulse />
      <Node x={245} y={82} w={65} h={28} title="Support" color={c} />
      <Node x={245} y={118} w={65} h={28} title="Transfer" color={c} />
      {/* Curves in */}
      {[19, 52, 85, 118, 164].map((y, i) => (
        <Curve key={`ci${i}`} x1={85} y1={y} x2={120} y2={76} color={c} id={`ci${i}`} />
      ))}
      {/* Curves out */}
      {[24, 60, 96, 132].map((y, i) => (
        <Curve key={`co${i}`} x1={210} y1={76} x2={245} y2={y} color={c} id={`co${i}`} />
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Solar Tax Pros                                                    */
/* ------------------------------------------------------------------ */

function SolarTaxFlow() {
  const c = "#eab308";
  return (
    <svg viewBox="0 0 320 185" fill="none" className="w-full h-full">
      <Node x={10} y={10} w={85} h={36} title="Client Data" sub="Input" color={c} />
      <Node x={115} y={10} w={85} h={36} title="Validate" sub="Tax Rules" color={c} pulse />
      <Node x={220} y={10} w={90} h={36} title="Calculate" sub="Credits" color={c} />
      <Node x={85} y={72} w={150} h={38} title="PDF Engine" sub="Generate Forms" color={c} pulse />
      <Node x={10} y={140} w={68} h={34} title="5695" sub="Solar" color={c} />
      <Node x={88} y={140} w={68} h={34} title="1040" sub="Return" color={c} pulse />
      <Node x={166} y={140} w={68} h={34} title="Sched." sub="Deduct." color={c} />
      <Node x={244} y={140} w={68} h={34} title="Bulk" sub="Export" color={c} />
      <Curve x1={95} y1={28} x2={115} y2={28} color={c} id="s1" />
      <Curve x1={200} y1={28} x2={220} y2={28} color={c} id="s2" />
      <Curve x1={265} y1={46} x2={235} y2={72} color={c} id="s3" />
      <Curve x1={130} y1={110} x2={44} y2={140} color={c} id="s4" />
      <Curve x1={150} y1={110} x2={122} y2={140} color={c} id="s5" />
      <Curve x1={185} y1={110} x2={200} y2={140} color={c} id="s6" />
      <Curve x1={210} y1={110} x2={278} y2={140} color={c} id="s7" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Safepay                                                           */
/* ------------------------------------------------------------------ */

function SafepayFlow() {
  const c = "#14b8a6";
  return (
    <svg viewBox="0 0 320 185" fill="none" className="w-full h-full">
      <Node x={15} y={15} w={120} h={36} title="Checkout" sub="Customer" color={c} />
      <Node x={185} y={15} w={120} h={36} title="Process" sub="Payment" color={c} pulse />
      <Node x={15} y={82} w={120} h={36} title="Gateway" sub="Safepay" color={c} pulse />
      <Node x={185} y={82} w={120} h={36} title="Verify" sub="Confirmation" color={c} />
      <Node x={100} y={142} w={120} h={34} title="Complete" sub="Receipt" color={c} pulse />
      <Curve x1={135} y1={33} x2={185} y2={33} color={c} id="sp1" />
      <Curve x1={245} y1={51} x2={245} y2={82} color={c} id="sp2" />
      <Curve x1={75} y1={51} x2={75} y2={82} color={c} id="sp3" />
      <Curve x1={135} y1={100} x2={185} y2={100} color={c} id="sp4" />
      <Curve x1={245} y1={118} x2={220} y2={142} color={c} id="sp5" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Export                                                            */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/*  iMessage API                                                      */
/* ------------------------------------------------------------------ */

function IMessageFlow() {
  const c = "#6366f1";
  return (
    <svg viewBox="0 0 320 185" fill="none" className="w-full h-full">
      <Node x={15} y={10} w={120} h={36} title="Client" sub="API Request" color={c} />
      <Node x={185} y={10} w={120} h={36} title="iMessage API" sub="Send / Receive" color={c} pulse />
      <Node x={15} y={75} w={120} h={36} title="Dashboard" sub="Config & Monitor" color={c} />
      <Node x={185} y={75} w={120} h={36} title="Message Queue" sub="Delivery Tracking" color={c} pulse />
      <Node x={15} y={140} w={120} h={36} title="Callback URL" sub="Status Updates" color={c} />
      <Node x={185} y={140} w={120} h={36} title="Webhook" sub="Incoming to Client" color={c} pulse />
      <Curve x1={135} y1={28} x2={185} y2={28} color={c} />
      <Curve x1={245} y1={46} x2={245} y2={75} color={c} />
      <Curve x1={75} y1={46} x2={75} y2={75} color={c} />
      <Curve x1={245} y1={111} x2={245} y2={140} color={c} />
      <Curve x1={75} y1={111} x2={75} y2={140} color={c} />
      <Curve x1={135} y1={158} x2={185} y2={158} color={c} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Call API                                                          */
/* ------------------------------------------------------------------ */

function CallApiFlow() {
  const c = "#10b981";
  return (
    <svg viewBox="0 0 320 185" fill="none" className="w-full h-full">
      <Node x={15} y={10} w={120} h={36} title="Browser" sub="Web Dialer" color={c} pulse />
      <Node x={185} y={10} w={120} h={36} title="Call API" sub="REST + Socket" color={c} />
      <Node x={15} y={75} w={120} h={36} title="Audio" sub="Two-Way Stream" color={c} />
      <Node x={185} y={75} w={120} h={36} title="FaceTime" sub="Active Call" color={c} pulse />
      <Node x={15} y={140} w={120} h={36} title="Video" sub="Live Capture" color={c} />
      <Node x={185} y={140} w={120} h={36} title="Status" sub="Call Tracking" color={c} pulse />
      <Curve x1={135} y1={28} x2={185} y2={28} color={c} />
      <Curve x1={75} y1={46} x2={75} y2={75} color={c} />
      <Curve x1={245} y1={46} x2={245} y2={75} color={c} />
      <Curve x1={135} y1={93} x2={185} y2={93} color={c} />
      <Curve x1={75} y1={111} x2={75} y2={140} color={c} />
      <Curve x1={245} y1={111} x2={245} y2={140} color={c} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  E-Commerce API                                                    */
/* ------------------------------------------------------------------ */

function EcommerceApiFlow() {
  const c = "#f59e0b";
  return (
    <svg viewBox="0 0 320 185" fill="none" className="w-full h-full">
      <Node x={15} y={10} w={100} h={36} title="Client" sub="Web / Mobile" color={c} />
      <Node x={135} y={10} w={110} h={36} title="REST API" sub="Express + JWT" color={c} pulse />
      <Node x={260} y={10} w={50} h={36} title="Auth" sub="JWT" color={c} />
      <Node x={15} y={75} w={90} h={36} title="Products" sub="Catalog" color={c} />
      <Node x={115} y={75} w={90} h={36} title="Orders" sub="Tracking" color={c} pulse />
      <Node x={215} y={75} w={95} h={36} title="Reviews" sub="Ratings" color={c} />
      <Node x={70} y={140} w={180} h={36} title="PostgreSQL + Prisma ORM" color={c} pulse />
      <Curve x1={115} y1={28} x2={135} y2={28} color={c} />
      <Curve x1={245} y1={28} x2={260} y2={28} color={c} />
      <Curve x1={160} y1={46} x2={60} y2={75} color={c} />
      <Curve x1={190} y1={46} x2={160} y2={75} color={c} />
      <Curve x1={220} y1={46} x2={260} y2={75} color={c} />
      <Curve x1={60} y1={111} x2={130} y2={140} color={c} />
      <Curve x1={160} y1={111} x2={160} y2={140} color={c} />
      <Curve x1={260} y1={111} x2={190} y2={140} color={c} />
    </svg>
  );
}

const flowMap: Record<string, () => React.ReactNode> = {
  "ghl-marketplace": GHLFlow,
  "data-driver": DataDriverFlow,
  "video-creator": VideoCreatorFlow,
  "tight-club": TightClubFlow,
  "openclaw": OpenClawFlow,
  "chatbots": ChatbotsFlow,
  "solar-tax-pros": SolarTaxFlow,
  "safepay": SafepayFlow,
  "imessage-api": IMessageFlow,
  "call-api": CallApiFlow,
  "ecommerce-api": EcommerceApiFlow,
};

export default function FlowDiagram({ projectId }: { projectId: string }) {
  const Flow = flowMap[projectId];
  if (!Flow) return null;
  return (
    <div className="w-full aspect-[16/10] rounded-lg bg-[#08080e] border border-white/[0.04] p-2 flex items-center justify-center overflow-hidden">
      <Flow />
    </div>
  );
}

export function hasFlowDiagram(projectId: string): boolean {
  return projectId in flowMap;
}
