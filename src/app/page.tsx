"use client";

import React, { useState } from 'react';
import {
  Terminal,
  Layers,
  ShieldCheck,
  ArrowRightLeft,
  GraduationCap,
  Settings,
  BookOpen,
  Code,
  Github,
  AlertTriangle,
  Lock,
  FileText,
  Rocket,
  ArrowRight,
  TrendingUp,
  Coins
} from 'lucide-react';

// --- Types ---
type Section = 'guidelines' | 'deployment' | 'scripts' | 'concepts' | 'architecture' | 'nextsteps';

export default function ProtocolDocs() {
  const [activeSection, setActiveSection] = useState<Section>('guidelines');

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex font-sans">
      {/* Sidebar Navigation */}
      <aside className="w-72 bg-slate-900 text-slate-300 flex flex-col fixed h-full border-r border-slate-800 shadow-xl z-10">
        <div className="p-6 border-b border-slate-800">
          <h1 className="text-xl font-bold text-white tracking-tight">IAO Protocol<span className="text-blue-500">Docs</span></h1>
          <p className="text-xs text-slate-500 mt-2">Sui Move Deployment Guide</p>
        </div>

        <nav className="flex-1 overflow-y-auto py-4">
          <div className="px-6 py-2 text-xs font-bold text-slate-500 uppercase tracking-wider">Start Here</div>
          <NavItem
            icon={<Github size={18} />}
            label="Repo & Guidelines"
            isActive={activeSection === 'guidelines'}
            onClick={() => setActiveSection('guidelines')}
          />

          <div className="px-6 py-2 text-xs font-bold text-slate-500 uppercase tracking-wider mt-4">Core Process</div>
          <NavItem
            icon={<Layers size={18} />}
            label="Deployment Flow"
            isActive={activeSection === 'deployment'}
            onClick={() => setActiveSection('deployment')}
          />
          <NavItem
            icon={<Code size={18} />}
            label="Script Reference"
            isActive={activeSection === 'scripts'}
            onClick={() => setActiveSection('scripts')}
          />

          <div className="px-6 py-2 text-xs font-bold text-slate-500 uppercase tracking-wider mt-4">Deep Dive</div>
          <NavItem
            icon={<BookOpen size={18} />}
            label="Key Concepts"
            isActive={activeSection === 'concepts'}
            onClick={() => setActiveSection('concepts')}
          />
          <NavItem
            icon={<Settings size={18} />}
            label="Architecture"
            isActive={activeSection === 'architecture'}
            onClick={() => setActiveSection('architecture')}
          />

          <div className="px-6 py-2 text-xs font-bold text-slate-500 uppercase tracking-wider mt-4">Roadmap</div>
          <NavItem
            icon={<Rocket size={18} />}
            label="Next Steps"
            isActive={activeSection === 'nextsteps'}
            onClick={() => setActiveSection('nextsteps')}
          />
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="ml-72 flex-1 p-12 overflow-y-auto">
        <div className="max-w-5xl mx-auto">

          {activeSection === 'guidelines' && <GuidelinesSection />}
          {activeSection === 'deployment' && <DeploymentSection />}
          {activeSection === 'scripts' && <ScriptsSection />}
          {activeSection === 'concepts' && <ConceptsSection />}
          {activeSection === 'architecture' && <ArchitectureSection />}
          {activeSection === 'nextsteps' && <NextStepsSection />}

        </div>
      </main>
    </div>
  );
}

// --- Components ---

function NavItem({ icon, label, isActive, onClick }: { icon: React.ReactNode, label: string, isActive: boolean, onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-6 py-3 text-sm font-medium transition-all duration-200 ${isActive
          ? 'bg-blue-600/10 text-blue-400 border-r-4 border-blue-500'
          : 'hover:bg-slate-800 hover:text-white border-r-4 border-transparent'
        }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

function SectionHeader({ title, description }: { title: string, description: string }) {
  return (
    <div className="mb-10 pb-6 border-b border-slate-200">
      <h2 className="text-4xl font-extrabold text-slate-900 mb-4">{title}</h2>
      <p className="text-lg text-slate-600 leading-relaxed max-w-3xl">{description}</p>
    </div>
  );
}

function CodeBlock({ children, label, language = "bash" }: { children: React.ReactNode, label?: string, language?: string }) {
  return (
    <div className="my-4 rounded-lg overflow-hidden border border-slate-200 bg-slate-900 text-slate-200 shadow-md">
      {label && <div className="bg-slate-800 px-4 py-2 text-xs text-slate-400 font-mono border-b border-slate-700 uppercase tracking-wide">{label}</div>}
      <pre className="p-4 overflow-x-auto text-sm font-mono leading-relaxed">
        {children}
      </pre>
    </div>
  );
}

function Alert({ title, children, type = 'info' }: { title: string, children: React.ReactNode, type?: 'info' | 'warning' | 'danger' }) {
  const styles = {
    info: 'bg-blue-50 border-blue-200 text-blue-900',
    warning: 'bg-amber-50 border-amber-200 text-amber-900',
    danger: 'bg-red-50 border-red-200 text-red-900',
  };

  const icons = {
    info: <FileText size={20} className="text-blue-500" />,
    warning: <AlertTriangle size={20} className="text-amber-500" />,
    danger: <Lock size={20} className="text-red-500" />,
  };

  return (
    <div className={`p-4 rounded-lg border flex gap-4 my-6 ${styles[type]}`}>
      <div className="flex-shrink-0 mt-1">{icons[type]}</div>
      <div>
        <h4 className="font-bold mb-1">{title}</h4>
        <div className="text-sm opacity-90">{children}</div>
      </div>
    </div>
  );
}

// --- Sections ---

function GuidelinesSection() {
  return (
    <div>
      <SectionHeader
        title="Repository & Developer Guidelines"
        description="Access control, permissions, and rules for modifying the protocol code."
      />

      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 mb-8">
        <h3 className="flex items-center gap-2 text-xl font-bold mb-4">
          <Github className="text-slate-800" />
          Repository Access
        </h3>
        <p className="text-slate-600 mb-4">
          The master branch containing the deployed code is located here:
        </p>
        <a
          href="https://github.com/megalinker/iao-cetus-token-deploy"
          target="_blank"
          className="text-blue-600 font-mono bg-blue-50 px-3 py-1 rounded hover:underline block w-fit mb-6"
        >
          github.com/megalinker/iao-cetus-token-deploy
        </a>
        <div className="text-sm text-slate-500 bg-slate-50 p-4 rounded border border-slate-100">
          <p className="mb-2"><strong>Authorized User:</strong> The account <code>sagar-ztudio</code> has full access.</p>
          <p>If you need additional permissions, please request them via the team Slack channel.</p>
        </div>
      </div>

      <h3 className="text-xl font-bold mb-4 mt-8">Modification Rules</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-5 rounded-lg border border-red-200 bg-red-50">
          <h4 className="font-bold text-red-700 flex items-center gap-2 mb-2"><Lock size={16} /> STRICTLY PROHIBITED</h4>
          <p className="text-sm text-red-800 mb-4">
            The <strong>IAO</strong> and <strong>Pools</strong> packages (Core Logic) are considered immutable for safety.
          </p>
          <ul className="list-disc ml-5 text-sm text-red-700 space-y-2">
            <li><strong>DO NOT</strong> edit the Bonding Curve math libraries.</li>
            <li><strong>DO NOT</strong> change the Registry logic.</li>
            <li><strong>DO NOT</strong> modify the Fee collection logic inside Pools.</li>
            <li><em>Exception:</em> Bug fixes approved by senior engineering.</li>
          </ul>
        </div>

        <div className="p-5 rounded-lg border border-green-200 bg-green-50">
          <h4 className="font-bold text-green-700 flex items-center gap-2 mb-2"><FileText size={16} /> SAFE TO EDIT</h4>
          <p className="text-sm text-green-800 mb-4">
            Components interfacing with external systems or testing infrastructure may be modified.
          </p>
          <ul className="list-disc ml-5 text-sm text-green-700 space-y-2">
            <li><strong>Graduation Helper:</strong> Needs updates if the target DEX (Cetus/Momentum) changes.</li>
            <li><strong>Test Tokens:</strong> Names, symbols, decimals.</li>
            <li><strong>Cetus Integration:</strong> Tick spacing settings (verify with DEX factory first!).</li>
            <li><strong>Redeployment:</strong> You are encouraged to redeploy the entire stack to test changes.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function DeploymentSection() {
  return (
    <div>
      <SectionHeader
        title="Deployment Sequence"
        description="The protocol must be deployed in a specific order to satisfy object dependencies."
      />

      <Alert title="Automatic State Management" type="info">
        <p>
          You do <strong>not</strong> need to manually create <code>deployment.env</code>.
          The scripts automatically generate and update this file with Package IDs and Shared Object IDs.
          This file acts as the persistent state for the deployment process.
        </p>
      </Alert>

      <div className="space-y-12">
        {/* Step 1 */}
        <div className="relative border-l-4 border-blue-500 pl-8 ml-4">
          <span className="absolute -left-[2.25rem] -top-2 w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold shadow-lg">1</span>
          <h3 className="text-2xl font-bold text-slate-800">Core Infrastructure</h3>
          <p className="text-slate-500 font-mono text-sm mb-4">Run: ./deploy_and_launch.sh</p>

          <p className="mb-4 text-slate-600">
            Publishes the core packages (<code>token_inator</code>, <code>pools</code>, <code>iao</code>) and initializes the global configurations.
          </p>

          <div className="bg-slate-100 rounded p-4 text-sm">
            <h4 className="font-bold text-slate-700 mb-2">Key Function Arguments Explained:</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-300">
                    <th className="py-2 text-xs uppercase text-slate-500">Function</th>
                    <th className="py-2 text-xs uppercase text-slate-500">Argument</th>
                    <th className="py-2 text-xs uppercase text-slate-500">Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-slate-200">
                    <td className="py-2 font-mono text-blue-600">pools::init_config</td>
                    <td className="py-2 font-mono">1000u64</td>
                    <td className="py-2"><strong>Protocol Fee:</strong> Numerator (out of 1M). E.g., 0.1%.</td>
                  </tr>
                  <tr className="border-b border-slate-200">
                    <td className="py-2"></td>
                    <td className="py-2 font-mono">200u32</td>
                    <td className="py-2"><strong>Tick Spacing:</strong> <span className="text-red-600 font-bold">CRITICAL.</span> Must be supported by the DEX Factory.</td>
                  </tr>
                  <tr className="border-b border-slate-200">
                    <td className="py-2 font-mono text-purple-600">iao::init_config</td>
                    <td className="py-2 font-mono">1u64</td>
                    <td className="py-2"><strong>Deployment Fee:</strong> SUI cost to create a new curve.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Step 2 */}
        <div className="relative border-l-4 border-blue-500 pl-8 ml-4">
          <span className="absolute -left-[2.25rem] -top-2 w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold shadow-lg">2</span>
          <h3 className="text-2xl font-bold text-slate-800">Factory Deployment</h3>
          <p className="text-slate-500 font-mono text-sm mb-4">Run: ./deploy_factory.sh</p>
          <p className="text-slate-600">
            Deploys <code>idol_factory</code>. It modifies `Move.toml` to link against the <code>IAO_PKG_ID</code> generated in Step 1.
          </p>
        </div>

        {/* Step 3 */}
        <div className="relative border-l-4 border-blue-500 pl-8 ml-4">
          <span className="absolute -left-[2.25rem] -top-2 w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold shadow-lg">3</span>
          <h3 className="text-2xl font-bold text-slate-800">Whitelist Permissioning</h3>
          <p className="text-slate-500 font-mono text-sm mb-4">Run: ./whitelist_factory.sh</p>
          <p className="text-slate-600 mb-4">
            Connects Step 2 to Step 1. The Factory has a specialized Witness type. This script tells the IAO Core: <em>"Allow this Witness to create assets."</em> Without this, the factory reverts.
          </p>
        </div>

        {/* Step 4 */}
        <div className="relative border-l-4 border-blue-500 pl-8 ml-4">
          <span className="absolute -left-[2.25rem] -top-2 w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold shadow-lg">4</span>
          <h3 className="text-2xl font-bold text-slate-800">Graduation Helper</h3>
          <p className="text-slate-500 font-mono text-sm mb-4">Run: ./deploy_graduator.sh</p>
          <p className="text-slate-600">
            Deploys <code>graduate_helper</code>. This contract handles the atomic transaction of closing the curve and migrating liquidity to the DEX.
          </p>
        </div>
      </div>
    </div>
  );
}

function ScriptsSection() {
  return (
    <div>
      <SectionHeader
        title="Utility Scripts"
        description="Scripts used for simulation, trading, and system interaction."
      />

      <div className="grid gap-8">
        {/* PreSwap */}
        <div className="border border-slate-200 rounded-xl p-6 bg-white shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <ArrowRightLeft className="text-blue-500" /> preswap.sh
            </h3>
            <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded font-bold">SIMULATION</span>
          </div>
          <p className="text-slate-600 mb-4 text-sm">
            Performs a <strong>Dry Run</strong> (dev-inspect) of a swap on Cetus. It helps calculate the expected output amount without spending gas.
          </p>
          <div className="bg-slate-50 p-3 rounded border text-sm">
            <strong>Key Flag:</strong> uses <code>atob</code> boolean.
            <ul className="list-disc ml-5 mt-2">
              <li><code>atob = true</code>: Swapping Coin A to Coin B.</li>
              <li><code>atob = false</code>: Swapping Coin B to Coin A.</li>
            </ul>
            <p className="mt-2 text-xs text-slate-500"><em>Note: Cetus sorts coins lexicographically to determine which is A and which is B.</em></p>
          </div>
        </div>

        {/* Swap */}
        <div className="border border-slate-200 rounded-xl p-6 bg-white shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <Terminal className="text-green-500" /> swap.sh
            </h3>
            <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded font-bold">EXECUTION</span>
          </div>
          <p className="text-slate-600 mb-4 text-sm">
            Executes a real <strong>Buy (SUI &rarr; Token)</strong> transaction using Programmable Transaction Blocks (PTB).
          </p>
        </div>

        {/* Swap Back */}
        <div className="border border-slate-200 rounded-xl p-6 bg-white shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <Terminal className="text-red-500" /> swap_back.sh
            </h3>
            <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded font-bold">EXECUTION</span>
          </div>
          <p className="text-slate-600 mb-4 text-sm">
            Executes a real <strong>Sell (Token &rarr; SUI)</strong> transaction.
          </p>
          <Alert title="Dynamic Object Discovery" type="info">
            <p className="text-xs">
              This script runs <code>sui client objects</code> to find a Coin object of the specific Token type owned by your address.
              It automatically calculates inputs for the transaction.
            </p>
          </Alert>
        </div>
      </div>
    </div>
  );
}

function ConceptsSection() {
  return (
    <div>
      <SectionHeader
        title="Key Concepts"
        description="Deep dive into Admin privileges, Curve mechanics, and Graduation logic."
      />

      <div className="space-y-12">

        {/* Admin Caps */}
        <div>
          <h3 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <ShieldCheck className="text-blue-600" /> Two Admin Capabilities
          </h3>
          <p className="mb-6 text-slate-600">The protocol separates concerns. One cap controls *entry* (IAO), the other controls *mechanics* (Pools).</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-blue-200 bg-blue-50 p-5 rounded-xl">
              <h4 className="font-bold text-blue-900 mb-2">IAO AdminCap</h4>
              <p className="text-sm text-blue-800 mb-4">The Gatekeeper.</p>
              <ul className="list-disc ml-4 text-sm text-blue-800 space-y-2">
                <li>Manages the <strong>Allowlist</strong> (who can mint).</li>
                <li>Controls <strong>Registration Config</strong> (deployment fees).</li>
              </ul>
            </div>

            <div className="border border-purple-200 bg-purple-50 p-5 rounded-xl">
              <h4 className="font-bold text-purple-900 mb-2">Pools AdminCap</h4>
              <p className="text-sm text-purple-800 mb-4">The Executor.</p>
              <ul className="list-disc ml-4 text-sm text-purple-800 space-y-2">
                <li>Manages <strong>Protocol Fees</strong> on trades.</li>
                <li>Can <strong>Pause/Unpause</strong> curves globally.</li>
                <li>Updates math/logic configs (min liquidity, min supply).</li>
              </ul>
            </div>
          </div>
        </div>

        <hr className="border-slate-200" />

        {/* Level Curves */}
        <div>
          <h3 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Layers className="text-green-600" /> Level Curves & The "Freeze"
          </h3>
          <div className="bg-slate-100 p-5 rounded-xl border border-slate-200">
            <h4 className="font-bold text-slate-800 mb-2">State: Active vs Completed</h4>
            <p className="text-sm text-slate-700 mb-4">
              When the final level is reached (e.g., 80% supply sold), the <code>LevelManager</code> marks the curve as <strong>Completed</strong>.
            </p>
            <div className="bg-red-50 border border-red-200 p-3 rounded text-red-900 text-sm font-mono mb-4">
              // Inside swap function:<br />
              assert!(curve.state == Active, EInvalidState);
            </div>
            <p className="text-sm text-slate-700">
              <strong>Crucial:</strong> Once completed, <strong>all swaps revert</strong>. Users cannot buy or sell.
              The liquidity is effectively frozen inside the Bonding Curve object until the <code>graduate_idol</code> transaction moves it to the DEX.
            </p>
          </div>
        </div>

        <hr className="border-slate-200" />

        {/* Graduator */}
        <div>
          <h3 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <GraduationCap className="text-purple-600" /> The Graduator Necessity
          </h3>
          <p className="text-slate-600 text-sm mb-4">
            Graduation is a multi-step atomic operation:
            <br /><code>1. Finalize State -{'>'} 2. Withdraw Assets -{'>'} 3. Init DEX Pool -{'>'} 4. Add Liquidity -{'>'} 5. Burn LP</code>
          </p>
          <p className="text-slate-600 text-sm">
            This requires mutable access to huge shared objects (Registry, Cetus Pools). Doing this via client-side PTB is error-prone.
            The <code>graduate_helper</code> contract bundles these steps into a single Move entry function, ensuring atomicity and safety.
          </p>
        </div>

      </div>
    </div>
  );
}

function ArchitectureSection() {
  return (
    <div>
      <SectionHeader
        title="Architecture & Implementation"
        description="Technical specifics regarding DEX integration and system data flow."
      />

      <div className="space-y-8">

        {/* Cetus Integration */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-lg mb-4 text-slate-800">Cetus CLMM / DEX Constraints</h3>

          <Alert title="Critical Warning: Tick Spacing" type="danger">
            <p className="mb-2">
              The scripts use a tick spacing of <strong>200</strong>. This works for standard Cetus Testnet pools.
            </p>
            <p>
              <strong>Do not change this arbitrarily.</strong> If you change the tick spacing to something unsupported by the DEX Factory (e.g., 10 or 50) without verifying first,
              <strong>graduation will revert</strong> and funds will be stuck in the "Completed" state.
            </p>
          </Alert>

          <p className="text-slate-600 text-sm mt-4">
            <strong>Lexicographical Sorting:</strong> Cetus/Momentum sorts token types alphabetically to determine Coin A vs Coin B.
            The Bonding Curve math in <code>pools::bonding_curve</code> dynamically calculates the correct <code>initialize_price</code> to ensure the pool opens at the correct valuation regardless of sort order.
          </p>
        </div>

        {/* Global Flow */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-lg mb-4 text-slate-800">Data Flow</h3>
          <ol className="relative border-l border-slate-200 ml-3 space-y-8">
            <li className="ml-6">
              <span className="absolute -left-3 flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full ring-8 ring-white">
                <span className="w-3 h-3 bg-blue-600 rounded-full"></span>
              </span>
              <h4 className="font-bold text-slate-900">1. Launch</h4>
              <p className="text-sm text-slate-500">Factory uses Witness to bypass Allowlist. IAO Registers Asset.</p>
            </li>
            <li className="ml-6">
              <span className="absolute -left-3 flex items-center justify-center w-6 h-6 bg-purple-100 rounded-full ring-8 ring-white">
                <span className="w-3 h-3 bg-purple-600 rounded-full"></span>
              </span>
              <h4 className="font-bold text-slate-900">2. Active Trading</h4>
              <p className="text-sm text-slate-500">Users trade against Bonding Curve object. <code>LevelManager</code> monitors thresholds.</p>
            </li>
            <li className="ml-6">
              <span className="absolute -left-3 flex items-center justify-center w-6 h-6 bg-red-100 rounded-full ring-8 ring-white">
                <span className="w-3 h-3 bg-red-600 rounded-full"></span>
              </span>
              <h4 className="font-bold text-slate-900">3. Freeze</h4>
              <p className="text-sm text-slate-500">Threshold met. State = Completed. Trading Stops.</p>
            </li>
            <li className="ml-6">
              <span className="absolute -left-3 flex items-center justify-center w-6 h-6 bg-green-100 rounded-full ring-8 ring-white">
                <span className="w-3 h-3 bg-green-600 rounded-full"></span>
              </span>
              <h4 className="font-bold text-slate-900">4. Graduation</h4>
              <p className="text-sm text-slate-500">Graduator migrates liquidity to DEX. LP burnt. Public trading begins.</p>
            </li>
          </ol>
        </div>

      </div>
    </div>
  );
}

function NextStepsSection() {
  return (
    <div>
      <SectionHeader
        title="Roadmap & Next Steps"
        description="Detailed instructions for migrating the DEX backend and implementing Staking."
      />

      <div className="space-y-12">
        {/* Step 1: Momentum */}
        <div>
          <h3 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            1. Migrate to Momentum CLMM
          </h3>
          <p className="text-slate-600 mb-4">
            The protocol is moving from Cetus to Momentum. Work is currently on the <code>momentum</code> branch.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div className="bg-red-50 p-4 rounded-lg border border-red-100">
              <h4 className="text-red-800 font-bold mb-2">Remove Dependencies</h4>
              <pre className="text-xs font-mono text-red-700 whitespace-pre-wrap">
                {`CetusClmm = { ... }
IntegerMate = { ... }
LpBurn = { ... }

// Remove addresses:
integer_mate = "..."
cetusclmm = "..."
lp_burn = "..."
...`}
              </pre>
            </div>
            <div className="bg-green-50 p-4 rounded-lg border border-green-100">
              <h4 className="text-green-800 font-bold mb-2">Add Momentum</h4>
              <pre className="text-xs font-mono text-green-700 whitespace-pre-wrap">
                {`mmt_v3 = { 
  git = "https://github.com/mmt-finance/v3-core.git", 
  subdir = "mmt_v3", 
  rev = "testnet-v1.0.1" 
}

// Add address:
mmt_v3 = "0xd7c99e1546b1fc87a6489afdc08bcece4ae1340cbd8efd2ab152ad71dea0f0f2"`}
              </pre>
            </div>
          </div>
          <Alert title="Repo Details" type="warning">
            <p className="text-sm">
              The dependency URL <code>mmt-contract-interface</code> in the current code is outdated.
              Please replace it with <code>mmt-finance/v3-core.git</code> as per support recommendations.
              Contact <strong>@Ricardo Capuz</strong> on Slack for specific commit hashes or address details.
            </p>
          </Alert>
        </div>

        <hr className="border-slate-200" />

        {/* Step 2: Staking */}
        <div>
          <h3 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            2. Integrate Token Staking
          </h3>
          <p className="text-slate-600 mb-4">
            A "Loyalty Reward Program" tab must be added to the IDOL frontend. The core logic exists in the <code>Talus-Network/talus-token</code> repo.
          </p>

          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="p-4 bg-slate-50 border-b border-slate-200 font-bold text-slate-700">Implementation Logic</div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-bold text-slate-800 mb-2 flex items-center gap-2"><Coins size={16} /> The Mechanic</h4>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li><strong>Pool:</strong> 7-Day Fixed Term.</li>
                  <li><strong>Assets:</strong> Stake IDOL (Principal) &rarr; Earn USDC (Reward).</li>
                  <li><strong>Loyalty Token:</strong> A hidden, non-transferable token minted internally upon withdrawal.</li>
                  <li><strong>Rate:</strong> 1 Loyalty Token = 1 IDOL staked for 1 Day.</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-slate-800 mb-2 flex items-center gap-2"><TrendingUp size={16} /> The Math</h4>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li><strong>APY:</strong> Calculated using SMA (Simple Moving Average) of reward pool income over 7 days (window 21 days).</li>
                  <li><strong>Exchange Rate:</strong> Reward Pool Size / Total Virtual Loyalty Supply.</li>
                  <li><strong>Virtual Supply:</strong> Eligible to mint (Matured) + Accruing (Active Stakes).</li>
                </ul>
              </div>
            </div>
            <div className="p-4 bg-blue-50 border-t border-blue-100 text-sm text-blue-900">
              <strong>Frontend Requirement:</strong> Abstract away the "Loyalty Token". The user should only see "Stake IDOL" and "Claim USDC" with a calculated APY. Implement an "Auto-Harvest" toggle to restake rewards.
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}