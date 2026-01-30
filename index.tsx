import React, { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { GoogleGenAI } from "@google/genai";
import { 
  ChevronRight, 
  Play, 
  RotateCcw, 
  ArrowRight,
  Target,
  Car,
  Rocket,
  BrainCircuit,
  Zap,
  Triangle,
  LayoutGrid,
  BookOpen,
  Users,
  CheckCircle2,
  MessageSquareQuote,
  Mic2,
  Video,
  FileText,
  Microscope,
  LifeBuoy,
  FlaskConical,
  Atom,
  MoveUpRight,
  TrendingUp,
  MousePointer2
} from 'lucide-react';

// --- Configuration ---
const API_KEY = process.env.API_KEY;

// --- Physics Constants ---
const TABLE_WIDTH = 800;
const TABLE_HEIGHT = 400;
const BALL_RADIUS = 18;
const POCKET_RADIUS = 32;
const FRICTION = 0.985; 
const RESTITUTION = 0.92;

// --- UI Components (Bauhaus Style) ---

const Section = ({ children, className = "", id = "" }: { children?: React.ReactNode, className?: string, id?: string }) => (
  <section id={id} className={`max-w-6xl mx-auto px-6 py-24 relative z-10 ${className}`}>
    {children}
  </section>
);

const Card = ({ children, className = "", interactive = false, variant = "white" }: { children?: React.ReactNode, className?: string, interactive?: boolean, variant?: "white" | "red" | "blue" | "yellow" | "black" }) => {
    
    const variants = {
        white: "bg-bauhaus-bg text-bauhaus-black border-bauhaus-black",
        red: "bg-bauhaus-red text-white border-bauhaus-black",
        blue: "bg-bauhaus-blue text-white border-bauhaus-black",
        yellow: "bg-bauhaus-yellow text-black border-bauhaus-black",
        black: "bg-bauhaus-black text-white border-bauhaus-black",
    };

    return (
        <div 
            className={`
                ${variants[variant]}
                p-8
                border-[3px]
                shadow-hard
                transition-transform duration-200
                relative
                ${interactive ? 'hover:-translate-y-1 hover:shadow-hard-red cursor-pointer' : ''}
                ${className}
            `}
        >
            {/* Bauhaus Corner Accent */}
            {variant === 'white' && (
                <div className="absolute top-0 right-0 w-0 h-0 border-l-[40px] border-l-transparent border-t-[40px] border-t-bauhaus-red"></div>
            )}
            {children}
        </div>
    );
};

const Button = ({ children, onClick, variant = 'primary', className = "" }: { children?: React.ReactNode, onClick?: () => void, variant?: 'primary' | 'secondary' | 'outline' | 'black', className?: string }) => {
    
    const variants = {
        primary: "bg-bauhaus-blue text-white border-bauhaus-black hover:bg-bauhaus-black hover:text-white",
        secondary: "bg-bauhaus-yellow text-black border-bauhaus-black hover:bg-bauhaus-red hover:text-white",
        black: "bg-bauhaus-black text-white border-bauhaus-black hover:bg-bauhaus-red",
        outline: "bg-transparent text-bauhaus-black border-bauhaus-black hover:bg-bauhaus-black hover:text-white"
    };

    return (
        <button 
            onClick={onClick} 
            className={`
                px-8 py-4 
                font-display uppercase tracking-widest text-sm
                border-[3px]
                shadow-hard-sm
                active:shadow-none active:translate-x-[3px] active:translate-y-[3px]
                transition-all duration-100
                flex items-center justify-center gap-3
                ${variants[variant]} 
                ${className}
            `}
        >
            {children}
        </button>
    );
};

const Slider = ({ label, value, min, max, step=1, onChange, unit }: { label: string, value: number, min: number, max: number, step?: number, onChange: (val: number) => void, unit: string }) => {
    return (
        <div className="mb-8 relative font-sans">
            <div className="flex justify-between mb-2 items-center">
                <span className="text-xs font-bold uppercase tracking-widest bg-bauhaus-black text-white px-2 py-1">{label}</span>
                <span className="text-sm font-mono font-bold border-b-2 border-bauhaus-yellow">
                    {value} {unit}
                </span>
            </div>
            <div className="relative h-6 w-full flex items-center">
                <input 
                    type="range" 
                    min={min} max={max} step={step}
                    value={value}
                    onChange={(e) => onChange(parseFloat(e.target.value))}
                    className="w-full z-10 opacity-0 cursor-pointer h-full absolute"
                />
                 {/* Custom Visual Track */}
                 <div className="w-full h-[2px] bg-bauhaus-black absolute top-1/2 -translate-y-1/2"></div>
                 {/* Custom Visual Thumb */}
                 <div 
                    className="h-4 w-4 bg-bauhaus-blue border-2 border-bauhaus-black absolute top-1/2 -translate-y-1/2 pointer-events-none transition-all duration-75"
                    style={{ left: `${((value - min) / (max - min)) * 100}%`, transform: 'translate(-50%, -50%)' }}
                 ></div>
            </div>
        </div>
    );
}

const StudentSlide = ({ group, title, speaker, source, children, demo, color = "bg-bauhaus-blue" }: { group: string, title: string, speaker: string, source: string, children?: React.ReactNode, demo: React.ReactNode, color?: string }) => (
    <div className="border-[3px] border-bauhaus-black bg-white p-6 md:p-8 relative shadow-hard group hover:-translate-y-1 transition-transform">
      <div className={`absolute -top-4 -left-1 ${color} text-white px-4 py-1 font-mono text-sm uppercase tracking-widest transform -rotate-2 border-2 border-bauhaus-black`}>
         {group}
      </div>
      <div className="flex flex-col md:flex-row justify-between items-start mb-6 mt-4 gap-4">
          <div>
              <h3 className="text-2xl font-display uppercase leading-none mb-2">{title}</h3>
              <div className="flex flex-wrap gap-2">
                 <div className="flex items-center gap-2 text-bauhaus-darkgray font-mono text-xs uppercase bg-bauhaus-bg inline-block px-2 py-1 border border-bauhaus-gray">
                    <Mic2 className="w-3 h-3" /> Presenter: {speaker}
                 </div>
                 <div className="flex items-center gap-2 text-white font-mono text-xs uppercase bg-bauhaus-black inline-block px-2 py-1 border border-bauhaus-black">
                    {source.includes('Video') ? <Video className="w-3 h-3" /> : <FileText className="w-3 h-3" />}
                    Source: {source}
                 </div>
              </div>
          </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="font-sans text-sm space-y-4">
               <div className="relative">
                  <MessageSquareQuote className="absolute -top-3 -left-2 w-8 h-8 text-bauhaus-gray/30" />
                  <div className="pl-6 italic text-lg leading-relaxed text-bauhaus-darkgray">
                      "{children}"
                  </div>
               </div>
          </div>
          <div className="border-2 border-bauhaus-black p-4 bg-bauhaus-bg">
              {demo}
          </div>
      </div>
    </div>
  );

// --- Animation Components (Geometric Style) ---

const DemoHeadOn = () => (
    <div className="relative w-full h-32 bg-white overflow-hidden">
      <div className="absolute inset-0 bg-grid-line bg-[length:20px_20px] opacity-20"></div>
      <div className="absolute top-2 left-2 text-[10px] font-mono bg-bauhaus-black text-white px-1">1D ELASTIC</div>
      {/* Blue Sphere (Ball 1) */}
      <div className="absolute w-10 h-10 bg-bauhaus-blue border-[3px] border-bauhaus-black rounded-full animate-[demoHeadOnBlue_3s_infinite_linear] z-10 top-1/2 -translate-y-1/2 flex items-center justify-center">
          <div className="w-2 h-2 bg-white rounded-full"></div>
      </div>
      {/* Red Sphere (Ball 2) */}
      <div className="absolute w-10 h-10 bg-bauhaus-red border-[3px] border-bauhaus-black rounded-full animate-[demoHeadOnRed_3s_infinite_linear] top-1/2 -translate-y-1/2 flex items-center justify-center">
           <div className="w-2 h-2 bg-white rounded-full"></div>
      </div>
      <div className="absolute w-full h-[2px] bg-bauhaus-black top-1/2 -translate-y-1/2 -z-10"></div>
      <style>{`
        @keyframes demoHeadOnBlue {
          0% { left: 10%; }
          40% { left: 45%; } 
          100% { left: 45%; } /* Stops after hit */
        }
        @keyframes demoHeadOnRed {
          0% { left: 55%; }
          40% { left: 55%; }
          100% { left: 90%; } /* Moves after hit */
        }
      `}</style>
    </div>
);

const DemoWall = () => (
    <div className="relative w-full h-32 bg-white overflow-hidden border-r-[8px] border-bauhaus-black">
       <div className="absolute inset-0 bg-grid-line bg-[length:20px_20px] opacity-20"></div>
       <div className="absolute top-2 left-2 text-[10px] font-mono bg-bauhaus-black text-white px-1">WALL REBOUND</div>
       
       {/* Trajectory */}
       <div className="absolute top-1/2 left-0 w-full h-[1px] bg-bauhaus-black border-dashed opacity-50"></div>

       {/* Ball moving right then left */}
       <div className="absolute w-10 h-10 bg-bauhaus-yellow border-[3px] border-bauhaus-black rounded-full top-1/2 -translate-y-1/2 animate-[demoWall_2s_infinite_linear] z-10"></div>
       
       {/* Vector Arrow overlay */}
       <div className="absolute right-12 top-1/2 -translate-y-8 flex flex-col gap-1">
            <div className="flex items-center gap-1">
                <ArrowRight className="w-3 h-3" /> <span className="text-[9px] font-mono">p_in</span>
            </div>
            <div className="flex items-center gap-1">
                <ArrowRight className="w-3 h-3 rotate-180" /> <span className="text-[9px] font-mono">p_out</span>
            </div>
       </div>

       <style>{`
        @keyframes demoWall {
            0% { left: 10%; background-color: #F3C703; }
            45% { left: calc(100% - 50px); background-color: #F3C703; } /* Pre-impact */
            50% { left: calc(100% - 40px); background-color: #E93627; } /* Impact compression */
            55% { left: calc(100% - 50px); background-color: #F3C703; }
            100% { left: 10%; background-color: #F3C703; }
        }
       `}</style>
    </div>
);

const DemoOblique = () => (
    <div className="relative w-full h-32 bg-white overflow-hidden flex items-center justify-center border-b-2 border-l-2 border-bauhaus-black m-2">
        <div className="w-full h-full absolute inset-0 bg-grid-dot opacity-20"></div>
        <div className="absolute top-2 left-2 text-[10px] font-mono bg-bauhaus-black text-white px-1">2D OBLIQUE</div>
        
        {/* Line of Centers */}
        <div className="absolute w-[100px] h-[1px] bg-red-500 top-[40%] left-[50%] rotate-45 origin-left opacity-50 z-0"></div>

        {/* Ball 1 (Blue) - Incoming */}
        <div className="absolute w-8 h-8 bg-bauhaus-blue border-2 border-bauhaus-black rounded-full animate-[obliqueBlue_3s_infinite_ease-out] z-10"></div>
        
        {/* Ball 2 (Red) - Target */}
        <div className="absolute w-8 h-8 bg-bauhaus-red border-2 border-bauhaus-black rounded-full animate-[obliqueRed_3s_infinite_ease-out] z-10"></div>
        
        <style>{`
            @keyframes obliqueBlue {
                0% { left: 10%; top: 35%; }
                40% { left: 50%; top: 35%; } /* Impact */
                100% { left: 80%; top: 10%; } /* Deflect Up */
            }
            @keyframes obliqueRed {
                0% { left: 52%; top: 45%; } /* Offset position */
                40% { left: 52%; top: 45%; } /* Impact wait */
                100% { left: 80%; top: 80%; } /* Deflect Down */
            }
        `}</style>
    </div>
);

// --- Theme Hero Component (Refined) ---
const ThemeHero = () => {
    return (
        <div className="relative bg-bauhaus-yellow text-bauhaus-black p-8 md:p-12 mb-16 overflow-hidden border-[3px] border-bauhaus-black shadow-hard">
            
            {/* 3. Rich Background Texture */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
                 {/* Physics Arrows Pattern */}
                 <div className="absolute inset-0 bg-[radial-gradient(#000_1px,transparent_1px)] bg-[size:20px_20px]"></div>
                 
                 {/* Decorative Vectors */}
                 <ArrowRight className="absolute top-20 left-[20%] w-32 h-32 text-bauhaus-black -rotate-12 opacity-20" />
                 <TrendingUp className="absolute bottom-40 right-[10%] w-48 h-48 text-bauhaus-black opacity-10" />
                 <MousePointer2 className="absolute top-10 right-10 w-24 h-24 text-bauhaus-black rotate-[135deg] opacity-20" />
                 
                 {/* Geometric Accents */}
                 <div className="absolute top-1/2 left-10 w-0 h-0 border-l-[50px] border-l-transparent border-t-[80px] border-t-bauhaus-black opacity-20 rotate-45"></div>
                 <div className="absolute bottom-20 left-1/3 w-20 h-20 border-4 border-bauhaus-black rounded-full opacity-10"></div>
            </div>

            <div className="relative z-10 flex flex-col min-h-[60vh] justify-between">
                {/* Top Bar */}
                <div className="flex justify-between items-center border-b border-black/10 pb-4">
                    <div className="flex items-center gap-3">
                        <div className="w-3 h-3 bg-bauhaus-black rounded-full animate-pulse"></div>
                        <span className="font-mono text-xs md:text-sm tracking-[0.2em] uppercase text-bauhaus-black/60">
                            Physics Laboratory // Session 04
                        </span>
                    </div>
                    <div className="font-mono text-xs md:text-sm text-bauhaus-red font-bold">
                        <span className="opacity-70 text-bauhaus-black">FORMULA:</span> p = mv
                    </div>
                </div>

                {/* 1. & 2. Consolidated Visual Focus & Core Dynamics */}
                <div className="py-20 relative flex flex-col items-center justify-center text-center">
                    
                    {/* "MOMENTUM" - Top Layer */}
                    <div className="font-display text-4xl md:text-6xl tracking-widest uppercase mb-4 relative z-0 opacity-80 mix-blend-multiply">
                        Momentum
                    </div>

                    {/* The "Impact" Zone */}
                    <div className="relative inline-block mt-4">
                        
                        {/* 2. Shattered Text Effect */}
                        <h1 className="relative font-display text-[18vw] lg:text-[220px] leading-[0.8] uppercase tracking-tighter text-bauhaus-black z-10">
                            <span className="relative inline-block">
                                B
                                {/* Crack SVG */}
                                <svg className="absolute top-0 left-0 w-full h-full pointer-events-none z-20 overflow-visible" viewBox="0 0 100 100">
                                     <path d="M40,0 L60,40 L30,60 L70,100" stroke="#F3C703" strokeWidth="2" fill="none" />
                                </svg>
                            </span>
                            <span className="relative inline-block -rotate-3 translate-y-2">R</span>
                            <span className="relative inline-block rotate-2">E</span>
                            <span className="relative inline-block -skew-x-6">A</span>
                            <span className="relative inline-block">
                                K
                                {/* Debris Shards */}
                                <div className="absolute -top-10 -right-10 w-0 h-0 border-l-[20px] border-l-transparent border-b-[40px] border-b-bauhaus-black rotate-45"></div>
                            </span>
                        </h1>

                        {/* 1. Enhanced Dynamic Black 8-Ball - The "Impactor" */}
                        {/* Position adjusted to top-[96%] left-[63%] to sit below E's bar and reveal A */}
                        <div className="absolute top-[96%] left-[63%] -translate-x-1/2 -translate-y-1/2 w-[35vw] h-[35vw] md:w-64 md:h-64 z-20 group">
                             {/* Radial Speed Lines (Behind Ball) */}
                             <div className="absolute inset-[-50%] bg-[conic-gradient(from_0deg,transparent_0deg,rgba(0,0,0,0.1)_10deg,transparent_20deg,rgba(233,54,39,0.2)_40deg,transparent_60deg)] animate-[spin_4s_linear_infinite_reverse] rounded-full scale-150"></div>
                             <div className="absolute inset-[-20%] border-2 border-dashed border-bauhaus-red/50 rounded-full animate-spin"></div>

                             {/* The Ball Itself */}
                             <div className="w-full h-full bg-black rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.4)] flex items-center justify-center relative overflow-hidden border-[6px] border-bauhaus-black/10">
                                 {/* Dynamic Shine */}
                                 <div className="absolute top-[15%] left-[15%] w-[30%] h-[20%] bg-white/20 rounded-full rotate-[-45deg] blur-[4px]"></div>
                                 <div className="absolute bottom-[10%] right-[10%] w-[80%] h-[80%] bg-gradient-to-tl from-bauhaus-red/20 to-transparent rounded-full opacity-50"></div>
                                 
                                 {/* White Circle & Number */}
                                 <div className="w-[50%] h-[50%] bg-white rounded-full flex items-center justify-center shadow-inner">
                                     <span className="font-display text-[15vw] md:text-7xl text-black leading-none -mt-2 group-hover:scale-110 transition-transform duration-75">8</span>
                                 </div>
                             </div>
                        </div>
                    </div>
                </div>

                {/* 4. High Contrast Black Card Footer */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8 mt-8 border-t-2 border-bauhaus-black/20">
                    <div className="bg-bauhaus-black text-white p-6 border-l-[6px] border-bauhaus-red shadow-hard relative overflow-hidden group hover:-translate-y-1 transition-transform">
                        <div className="absolute right-0 top-0 opacity-10 transform translate-x-1/2 -translate-y-1/2">
                            <Target className="w-32 h-32 text-white" />
                        </div>
                        <h3 className="font-display uppercase text-lg mb-2 tracking-widest text-bauhaus-yellow flex items-center gap-2">
                             <Target className="w-5 h-5" /> Mission Objective
                        </h3>
                        <p className="font-sans text-sm text-gray-300 leading-relaxed max-w-sm relative z-10">
                            Deconstruct the mechanics of the perfect break through vector analysis and collision theory.
                        </p>
                    </div>

                    <div className="bg-bauhaus-black text-white p-6 border-l-[6px] border-bauhaus-blue shadow-hard relative overflow-hidden group hover:-translate-y-1 transition-transform">
                         <div className="absolute right-0 top-0 opacity-10 transform translate-x-1/2 -translate-y-1/2">
                            <Atom className="w-32 h-32 text-white" />
                        </div>
                         <h3 className="font-display uppercase text-lg mb-2 tracking-widest text-bauhaus-blue flex items-center gap-2">
                            <Atom className="w-5 h-5" /> Key Concepts
                         </h3>
                         <div className="flex gap-2 flex-wrap relative z-10">
                            {['Conservation', 'Impulse', 'Restitution', 'Vectors'].map(t => (
                                <span key={t} className="text-[10px] font-mono font-bold bg-white text-bauhaus-black border border-white px-3 py-1 uppercase hover:bg-bauhaus-red hover:text-white hover:border-bauhaus-red transition-colors cursor-default">
                                    {t}
                                </span>
                            ))}
                         </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- Page 1: Student Presentations (Recap) ---
const StudentPresentations = () => (
    <div className="space-y-16">
        
        {/* New Theme Hero */}
        <ThemeHero />

        {/* Header - Simplified Context - SIZE INCREASED */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b-[3px] border-bauhaus-black items-end">
            <div className="md:col-span-8">
                 <div className="flex items-center gap-3 mb-4">
                     <div className="w-4 h-4 bg-bauhaus-red rounded-full animate-pulse"></div>
                     <span className="font-mono text-xs uppercase tracking-widest text-bauhaus-red">Live Session In Progress</span>
                 </div>
                 <h2 className="text-6xl md:text-7xl lg:text-8xl font-display text-bauhaus-black leading-[0.9] tracking-tighter uppercase">
                    Teach-Back <span className="text-bauhaus-blue">Phase</span>.
                 </h2>
            </div>
            <div className="md:col-span-4">
                <div className="bg-bauhaus-yellow p-6 border-[3px] border-bauhaus-black shadow-hard-sm">
                    <p className="font-bold uppercase text-sm mb-2 flex items-center gap-2">
                        <BookOpen className="w-4 h-4" />
                        Flipped Model
                    </p>
                    <p className="text-sm font-sans mb-3 opacity-90">
                        Students have studied the core materials at home. Now, groups will present the key physics principles.
                    </p>
                </div>
            </div>
        </div>

        {/* Presentations Stack - Reorganized for extensive coverage */}
        <div className="space-y-12">
            
            {/* 1. Conservation (Direct) */}
            <StudentSlide 
                group="Group Alpha" 
                title="Linear Momentum (1D)" 
                speaker="Sarah & James"
                source="Pre-Class Module: Newton's 3rd Law"
                color="bg-bauhaus-blue"
                demo={<DemoHeadOn />}
            >
                In a closed system, Total Momentum is constant (p_before = p_after). 
                For a head-on elastic collision between equal masses, velocities are exchanged.
                <br/>
                <span className="font-mono text-xs bg-gray-200 px-1 mt-2 inline-block">Formula: m1u1 + m2u2 = m1v1 + m2v2</span>
            </StudentSlide>

            {/* 2. Wall Rebound (Vector) */}
            <StudentSlide 
                group="Group Beta" 
                title="Wall Rebound (Vectors)" 
                speaker="Marcus"
                source="Pre-Class Module: Vectors"
                color="bg-bauhaus-black"
                demo={<DemoWall />}
            >
                Momentum is a <strong>vector</strong>. When a ball hits a cushion, its speed might stay similar, but its velocity flips direction (v becomes -v). 
                This represents a massive change in momentum (Delta p = -mv - mv = -2mv), requiring a significant force from the rail.
            </StudentSlide>

            {/* 3. Oblique (2D) */}
            <StudentSlide 
                group="Group Gamma" 
                title="Oblique (2D) Collisions" 
                speaker="Elena"
                source="Textbook Chapter 4.3"
                color="bg-bauhaus-red"
                demo={<DemoOblique />}
            >
                In 2D "Cut Shots", we analyze forces along the <strong>Line of Centers</strong>.
                Momentum is conserved in both x and y axes independently.
                For elastic collisions (m1=m2), the balls always separate at a <strong>90° angle</strong>.
            </StudentSlide>

            {/* 4. Restitution (e) */}
            <StudentSlide 
                group="Group Delta" 
                title="Coefficient of Restitution (e)" 
                speaker="David"
                source="Video: Energy Loss"
                color="bg-bauhaus-yellow"
                demo={
                    <div className="h-32 flex items-center justify-center bg-bauhaus-bg border-2 border-bauhaus-black font-mono text-center p-4">
                        <div>
                            <div className="text-xl font-bold mb-2">e = v_separation / v_approach</div>
                            <div className="text-xs text-bauhaus-darkgray">
                                e=1: Perfectly Elastic<br/>
                                e=0: Perfectly Inelastic (Stick)
                            </div>
                        </div>
                    </div>
                }
            >
                Real billiard balls aren't perfectly elastic. We use 'e' to measure "bounciness".
                'e' is the ratio of relative speed after collision to relative speed before.
                In our game, we assume e ≈ 0.95, meaning slight energy loss on every hit.
            </StudentSlide>

        </div>

        <div className="bg-bauhaus-black text-white p-8 border-l-[6px] border-bauhaus-blue mt-12 relative overflow-hidden">
             {/* Abstract Decor */}
            <div className="absolute right-0 top-0 w-32 h-32 bg-white/10 rounded-full translate-x-1/2 -translate-y-1/2"></div>
            
            <h3 className="font-display uppercase text-xl mb-4 flex items-center gap-3 relative z-10">
                <CheckCircle2 className="w-6 h-6 text-bauhaus-yellow" />
                Professor's Validation
            </h3>
            <p className="font-mono text-sm opacity-90 max-w-3xl relative z-10 leading-relaxed">
                <span className="text-bauhaus-yellow">VERIFIED:</span> We have covered the four pillars required for the upcoming simulation:
                1. <strong>Conservation</strong> allows us to predict outcomes.
                2. <strong>Vector nature</strong> explains cushion bounces.
                3. <strong>2D Geometry</strong> explains the cut angles (Oblique).
                4. <strong>Restitution (e)</strong> adds realism to the energy loss.
                <br/><br/>
                Next Step: Enter the <strong>Mechanics Lab</strong> to verify these vector interactions on the pool table.
            </p>
        </div>
    </div>
);

// --- Page 2: In-Class (Active Lab) ---
const CollaborativeLab = () => {
    const [massCue, setMassCue] = useState(5);
    const [massTarget, setMassTarget] = useState(5);
    const [velocity1, setVelocity1] = useState(25);
    const [angle, setAngle] = useState(0); 

    const [balls, setBalls] = useState<any[]>([]);
    const [isPlaying, setIsPlaying] = useState(false);
    const [history, setHistory] = useState<any[]>([]);
    
    const reqRef = useRef<number>(0);
    const collisionProcessed = useRef(false);

    const reset = () => {
        setIsPlaying(false);
        collisionProcessed.current = false;
        
        const newBalls = [];
        
        // 1. Cue Ball
        newBalls.push({ 
            id: 0, x: 180, y: 200, vx: 0, vy: 0, 
            mass: massCue, color: '#FFFFFF', label: 'C', type: 'cue' 
        });

        // 2. Rack of Balls
        const startX = 550;
        const startY = 200;
        const radius = BALL_RADIUS;
        const rowGap = Math.sqrt(3) * radius + 2; 

        const colors = ['#E93627', '#2853C3', '#F3C703', '#121212', '#E93627', '#2853C3'];
        const labels = ['1', '2', '3', '8', '5', '6']; 

        newBalls.push({ id: 1, x: startX, y: startY, vx: 0, vy: 0, mass: massTarget, color: colors[0], label: labels[0], type: 'solid' });
        newBalls.push({ id: 2, x: startX + rowGap, y: startY - radius - 1, vx: 0, vy: 0, mass: massTarget, color: colors[1], label: labels[1], type: 'solid' });
        newBalls.push({ id: 3, x: startX + rowGap, y: startY + radius + 1, vx: 0, vy: 0, mass: massTarget, color: colors[2], label: labels[2], type: 'solid' });
        newBalls.push({ id: 4, x: startX + rowGap*2, y: startY - (radius*2) - 2, vx: 0, vy: 0, mass: massTarget, color: colors[3], label: labels[3], type: 'solid' });
        newBalls.push({ id: 5, x: startX + rowGap*2, y: startY, vx: 0, vy: 0, mass: massTarget, color: colors[5], label: labels[5], type: 'solid' }); 
        newBalls.push({ id: 6, x: startX + rowGap*2, y: startY + (radius*2) + 2, vx: 0, vy: 0, mass: massTarget, color: colors[4], label: labels[4], type: 'solid' });

        setBalls(newBalls);
    };

    useEffect(() => {
        setBalls(prev => prev.map(b => {
             if (b.type === 'cue') return { ...b, mass: massCue };
             if (b.type === 'solid') return { ...b, mass: massTarget };
             return b;
        }));
    }, [massCue, massTarget]);

    useEffect(() => {
        reset();
    }, []);

    const run = () => {
        collisionProcessed.current = false;
        setBalls(prev => {
            const newBalls = prev.map(b => ({...b}));
            let cue = newBalls.find(b => b.id === 0);
            if (cue && cue.x < -500) { cue.x = 180; cue.y = 200; cue.vx = 0; cue.vy = 0; }
            if (cue) {
                const rad = angle * (Math.PI / 180);
                cue.vx = velocity1 * Math.cos(rad);
                cue.vy = velocity1 * Math.sin(rad);
            }
            return newBalls;
        });
        setIsPlaying(true);
    };

    useEffect(() => {
        if (!isPlaying) return;
        const update = () => {
            let hitOccurred = false;
            let allStopped = true;
            setBalls(current => {
                const next = current.map(b => ({...b}));
                next.forEach(b => {
                    b.x += b.vx; b.y += b.vy; b.vx *= FRICTION; b.vy *= FRICTION;
                    if(Math.abs(b.vx) > 0.05 || Math.abs(b.vy) > 0.05) allStopped = false;
                    else { b.vx = 0; b.vy = 0; }
                });
                const pockets = [{x:0,y:0}, {x:TABLE_WIDTH/2,y:0}, {x:TABLE_WIDTH,y:0}, {x:0,y:TABLE_HEIGHT}, {x:TABLE_WIDTH/2,y:TABLE_HEIGHT}, {x:TABLE_WIDTH,y:TABLE_HEIGHT}];
                next.forEach(b => {
                   if(b.x > -500) {
                       for (const p of pockets) { if (Math.hypot(b.x - p.x, b.y - p.y) < POCKET_RADIUS) { b.x = -1000; b.vx = 0; b.vy = 0; } }
                   }
                });
                next.forEach(b => {
                    if (b.x > -500) {
                        if (b.x < BALL_RADIUS) { b.x = BALL_RADIUS; b.vx *= -1; }
                        else if (b.x > TABLE_WIDTH - BALL_RADIUS) { b.x = TABLE_WIDTH - BALL_RADIUS; b.vx *= -1; }
                        if (b.y < BALL_RADIUS) { b.y = BALL_RADIUS; b.vy *= -1; }
                        else if (b.y > TABLE_HEIGHT - BALL_RADIUS) { b.y = TABLE_HEIGHT - BALL_RADIUS; b.vy *= -1; }
                    }
                });
                for (let i = 0; i < next.length; i++) {
                    for (let j = i + 1; j < next.length; j++) {
                        const b1 = next[i]; const b2 = next[j];
                        if (b1.x < -500 || b2.x < -500) continue;
                        const dx = b2.x - b1.x; const dy = b2.y - b1.y; const distSq = dx*dx + dy*dy; const minDist = BALL_RADIUS * 2;
                        if (distSq < minDist * minDist) {
                            const dist = Math.sqrt(distSq); const theta = Math.atan2(dy, dx); const sin = Math.sin(theta); const cos = Math.cos(theta);
                            const v1 = { x: b1.vx * cos + b1.vy * sin, y: b1.vy * cos - b1.vx * sin };
                            const v2 = { x: b2.vx * cos + b2.vy * sin, y: b2.vy * cos - b2.vx * sin };
                            const v1F = ((b1.mass - b2.mass) * v1.x + 2 * b2.mass * v2.x) / (b1.mass + b2.mass);
                            const v2F = ((b2.mass - b1.mass) * v2.x + 2 * b1.mass * v1.x) / (b1.mass + b2.mass);
                            v1.x = v1F; v2.x = v2F;
                            const v1Final = { x: v1.x * cos - v1.y * sin, y: v1.y * cos + v1.x * sin };
                            const v2Final = { x: v2.x * cos - v2.y * sin, y: v2.y * cos + v2.x * sin };
                            b1.vx = v1Final.x * RESTITUTION; b1.vy = v1Final.y * RESTITUTION; b2.vx = v2Final.x * RESTITUTION; b2.vy = v2Final.y * RESTITUTION;
                            const overlap = minDist - dist;
                            b1.x -= (overlap / 2) * Math.cos(theta); b1.y -= (overlap / 2) * Math.sin(theta); b2.x += (overlap / 2) * Math.cos(theta); b2.y += (overlap / 2) * Math.sin(theta);
                            hitOccurred = true;
                        }
                    }
                }
                const shouldRecord = !collisionProcessed.current && (hitOccurred || allStopped);
                if (shouldRecord) {
                    collisionProcessed.current = true;
                    let totalP = 0;
                    next.forEach(b => { if(b.x > -500) totalP += b.mass * b.vx; });
                    setHistory(prev => [{
                        runId: prev.length + 1, m_cue: massCue, m_targets: massTarget,
                        p_initial: massCue * (velocity1 * Math.cos(angle * Math.PI / 180)),
                        p_final: totalP, result: hitOccurred ? 'COLLISION' : 'MISS'
                    }, ...prev]);
                }
                if (allStopped && isPlaying) {
                    setTimeout(() => {
                        setIsPlaying(false);
                        setBalls(current => {
                            const cue = current.find(b => b.id === 0);
                            if (cue && cue.x < -500) {
                                const copy = current.map(b => ({...b}));
                                copy[0].x = 180; copy[0].y = 200; copy[0].vx = 0; copy[0].vy = 0;
                                return copy;
                            }
                            return current;
                        });
                    }, 100);
                }
                return next;
            });
            reqRef.current = requestAnimationFrame(update);
        };
        reqRef.current = requestAnimationFrame(update);
        return () => cancelAnimationFrame(reqRef.current);
    }, [isPlaying]);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2 space-y-8">
                
                {/* Lab Instruction Card */}
                <div className="bg-bauhaus-yellow p-6 border-[3px] border-bauhaus-black shadow-hard flex gap-4 items-start">
                    <div className="w-10 h-10 bg-black text-white flex items-center justify-center shrink-0">
                        <Users className="w-6 h-6" />
                    </div>
                    <div>
                        <h3 className="font-bold uppercase text-lg mb-1">Group Verification Task</h3>
                        <p className="text-sm font-sans">
                            <strong>Mission:</strong> Verify Group Beta's claim that momentum is conserved. <br/>
                            1. Set Projectile Mass (m1) to 5kg and Target Mass (m2) to 5kg.<br/>
                            2. Record Initial Momentum (p_in).<br/>
                            3. Run simulation and record Final Momentum (p_out).<br/>
                        </p>
                    </div>
                </div>

                {/* Visual Frame for the Table */}
                <div className="bg-white border-[3px] border-bauhaus-black shadow-hard p-4">
                    <div className="flex justify-between items-center mb-4 border-b-2 border-bauhaus-black pb-2">
                        <div className="font-display uppercase text-xl tracking-widest">
                            Lab<span className="text-bauhaus-red">.Experiment</span>
                        </div>
                        <div className="flex gap-2">
                            <div className="w-3 h-3 bg-bauhaus-red rounded-full"></div>
                            <div className="w-3 h-3 bg-bauhaus-yellow rounded-full"></div>
                            <div className="w-3 h-3 bg-bauhaus-blue rounded-full"></div>
                        </div>
                    </div>

                    <div className="relative overflow-hidden aspect-[2/1] select-none bg-bauhaus-gray/20 border-2 border-bauhaus-black">
                         {/* Grid Floor */}
                        <div className="absolute inset-0 bg-grid-line bg-[length:40px_40px] opacity-30"></div>

                        {/* Pockets */}
                        {[
                            {x:0,y:0}, {x:TABLE_WIDTH/2,y:0}, {x:TABLE_WIDTH,y:0},
                            {x:0,y:TABLE_HEIGHT}, {x:TABLE_WIDTH/2,y:TABLE_HEIGHT}, {x:TABLE_WIDTH,y:TABLE_HEIGHT}
                        ].map((p,i) => (
                            <div key={i} className="absolute z-0 transform -translate-x-1/2 -translate-y-1/2" style={{ left: `${(p.x / TABLE_WIDTH) * 100}%`, top: `${(p.y / TABLE_HEIGHT) * 100}%` }}>
                                <div className="w-12 h-12 bg-bauhaus-black border-2 border-white"></div>
                            </div>
                        ))}

                        {balls.map(b => b.x > -500 && (
                            <div key={b.id} 
                                className="absolute rounded-full flex items-center justify-center font-mono font-bold text-xs z-10"
                                style={{
                                    width: BALL_RADIUS*2, height: BALL_RADIUS*2,
                                    left: `${(balls[0] && balls[0].type === 'cue' && b.id === 0) ? (b.x / TABLE_WIDTH) * 100 : (b.x / TABLE_WIDTH) * 100}%`,
                                    top: `${(b.y / TABLE_HEIGHT) * 100}%`,
                                    transform: 'translate(-50%, -50%)',
                                    backgroundColor: b.color,
                                    border: '2px solid #121212',
                                    color: (b.color === '#FFFFFF' || b.color === '#F3C703') ? 'black' : 'white',
                                }}
                            >
                                {b.type === 'solid' && (
                                    <span>{b.label}</span>
                                )}
                            </div>
                        ))}
                        
                        {!isPlaying && balls[0] && balls[0].x > -500 && (
                            <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-20">
                                <div 
                                    className="absolute h-0 origin-left border-b-2 border-bauhaus-black"
                                    style={{
                                        width: '1200px', 
                                        left: `${(balls[0].x / TABLE_WIDTH) * 100}%`,
                                        top: `${(balls[0].y / TABLE_HEIGHT) * 100}%`,
                                        transform: `rotate(${angle}deg)`
                                    }}
                                >
                                     <div className="absolute left-[200px] -top-2 w-4 h-4 border-t-2 border-r-2 border-bauhaus-black rotate-45"></div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Ledger / Data Table */}
                <div className="bg-white border-[3px] border-bauhaus-black shadow-hard p-0">
                    <div className="bg-bauhaus-black text-white p-2 font-mono text-sm flex justify-between">
                        <span>LAB_NOTEBOOK_ENTRY.CSV</span>
                        <span>[RECORDING]</span>
                    </div>
                    <div className="overflow-x-auto max-h-48 overflow-y-auto custom-scrollbar p-4">
                        <table className="w-full text-left border-collapse font-mono text-sm">
                            <thead className="text-bauhaus-black border-b-2 border-bauhaus-black">
                                <tr>
                                    <th className="py-2 uppercase">Trial #</th>
                                    <th className="py-2 uppercase">Event</th>
                                    <th className="py-2 uppercase">p_init (kg·m/s)</th>
                                    <th className="py-2 uppercase">p_final (kg·m/s)</th>
                                </tr>
                            </thead>
                            <tbody className="text-bauhaus-black">
                                {history.length === 0 ? (
                                    <tr>
                                        <td colSpan={4} className="py-8 text-center text-bauhaus-gray">
                                            // AWAITING EXPERIMENTAL DATA
                                        </td>
                                    </tr>
                                ) : (
                                    history.map((row, i) => (
                                        <tr key={i} className="border-b border-bauhaus-gray hover:bg-bauhaus-yellow/20">
                                            <td className="py-2 font-bold">{row.runId.toString().padStart(3, '0')}</td>
                                            <td className="py-2">
                                                <span className={`px-1 text-xs font-bold uppercase ${row.result === 'COLLISION' ? 'bg-bauhaus-red text-white' : 'bg-bauhaus-gray text-black'}`}>
                                                    {row.result}
                                                </span>
                                            </td>
                                            <td className="py-2">{row.p_initial.toFixed(2)}</td>
                                            <td className="py-2 font-bold">{row.p_final.toFixed(2)}</td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <div className="lg:col-span-1">
                <Card className="sticky top-28" variant="white">
                    <div className="flex items-center gap-3 pb-4 border-b-[3px] border-bauhaus-black mb-6">
                        <div className="w-8 h-8 bg-bauhaus-black text-white flex items-center justify-center">
                            <LayoutGrid className="w-5 h-5" />
                        </div>
                        <h2 className="text-2xl font-display uppercase">Settings</h2>
                    </div>
                    
                    <div className="space-y-2">
                        <div className="bg-bauhaus-bg p-4 border-2 border-bauhaus-black">
                            <div className="text-xs font-bold uppercase mb-4 text-bauhaus-blue">Variable 1: Projectile</div>
                            <Slider label="Mass (kg)" value={massCue} min={1} max={20} unit="kg" onChange={setMassCue} />
                            <Slider label="Speed (m/s)" value={velocity1} min={10} max={40} unit="m/s" onChange={setVelocity1} />
                            <Slider label="Angle (θ)" value={angle} min={-180} max={180} unit="deg" onChange={setAngle} />
                        </div>

                        <div className="bg-bauhaus-bg p-4 border-2 border-bauhaus-black">
                             <div className="text-xs font-bold uppercase mb-4 text-bauhaus-red">Variable 2: Target</div>
                            <Slider label="Mass (kg)" value={massTarget} min={1} max={20} unit="kg" onChange={setMassTarget} />
                        </div>

                        <div className="pt-6 flex flex-col gap-4">
                            <Button onClick={run} variant="primary" className="w-full">
                                <Play className="w-4 h-4 fill-current" /> EXECUTE TRIAL
                            </Button>
                            <Button onClick={reset} variant="outline" className="w-full">
                                <RotateCcw className="w-4 h-4" /> RESET TABLE
                            </Button>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
};

// --- Page 3: Post-Class (Assessment) ---
const PlenaryAssessment = () => {
    const [question, setQuestion] = useState("Phenomenon: Describe changes in velocity and direction after impact. Were there any unexpected outcomes?");
    const [answer, setAnswer] = useState("");
    const [feedback, setFeedback] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [mode, setMode] = useState<'observation' | 'theory' | 'application' | 'challenge'>('observation');

    const checkAnswer = async () => {
        if(!answer.trim()) return;
        setLoading(true);
        try {
            const ai = new GoogleGenAI({ apiKey: API_KEY });
            const prompt = `
                Context: A-Level Physics Flipped Classroom. Plenary Session (Post-Lab).
                Current Category: ${mode.toUpperCase()}
                Role: Teaching Assistant.
                
                Question: "${question}"
                Student Response: "${answer}"
                
                Task: Provide constructive feedback. 
                1. Acknowledge correct physics principles (Momentum, Impulse, Vector Components, Restitution).
                2. Correct misconceptions gently.
                3. Keep it brief (max 3 sentences).
            `;
            const result = await ai.models.generateContent({
                model: 'gemini-3-flash-preview',
                contents: prompt
            });
            setFeedback(result.text);
        } catch (e) {
            setFeedback("ERROR: ASSESSMENT SERVER OFFLINE.");
        } finally {
            setLoading(false);
        }
    };

    const questions = {
        observation: [
            { id: 1, text: "Phenomenon: Describe changes in velocity and direction after impact. Were there any unexpected outcomes?" },
            { id: 2, text: "Comparison: Why did the cue ball stop dead for some groups but continue moving for others?" },
            { id: 3, text: "Error Analysis: How does table friction affect the 'Closed System' assumption in our calculations?" }
        ],
        theory: [
            { id: 1, text: "Premises: What specific conditions must be met for Total Momentum to remain strictly constant?" },
            { id: 2, text: "90° Rule: Under what specific physical conditions (mass, elasticity) does the 90° separation angle occur?" },
            { id: 3, text: "Restitution (e): Using 'e', explain why a perfect 'Stun Shot' stops the cue ball dead." }
        ],
        application: [
            { id: 1, text: "Real World: How do modern car Crumple Zones utilize the Impulse equation (J=FΔt)?" },
            { id: 2, text: "Snooker Physics: Explain the physical difference between a 'Follow Shot' and a 'Draw Shot'." },
            { id: 3, text: "Inelastic Scenarios: If balls stick together (perfectly inelastic), is momentum still conserved?" }
        ],
        challenge: [
            { id: 1, text: "Multi-Body: In a chain reaction of 3 balls, is system momentum still conserved? Why?" },
            { id: 2, text: "Vector Analysis: Decompose the velocity vectors for an oblique collision at 45 degrees." },
            { id: 3, text: "Design: How would you redesign this experiment to better minimize external forces?" }
        ]
    };

    const categories = [
        { id: 'observation', label: '1. Observe', icon: Microscope, color: 'bg-bauhaus-blue' },
        { id: 'theory', label: '2. Theory', icon: BrainCircuit, color: 'bg-bauhaus-black' },
        { id: 'application', label: '3. Apply', icon: LifeBuoy, color: 'bg-bauhaus-red' },
        { id: 'challenge', label: '4. Extend', icon: Rocket, color: 'bg-bauhaus-yellow' }
    ];

    return (
        <div className="max-w-5xl mx-auto">
            <div className="flex flex-col items-start mb-16 border-l-[12px] border-bauhaus-black pl-8">
                <h2 className="text-6xl font-display uppercase text-bauhaus-black mb-2">Plenary Session</h2>
                <div className="text-xl font-mono text-bauhaus-darkgray uppercase">Discussion & Analysis</div>
            </div>

            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2 mb-12 border-b-[3px] border-bauhaus-black pb-0">
                {categories.map((cat) => {
                    const isActive = mode === cat.id;
                    const Icon = cat.icon;
                    return (
                        <button
                            key={cat.id}
                            onClick={() => { setMode(cat.id as any); setQuestion(questions[cat.id as keyof typeof questions][0].text); setFeedback(null); setAnswer(""); }}
                            className={`
                                flex items-center gap-2 px-6 py-4 font-display text-sm uppercase tracking-widest border-t-[3px] border-x-[3px] border-bauhaus-black -mb-[3px] transition-all
                                ${isActive 
                                    ? `${cat.color} ${cat.id === 'challenge' ? 'text-black' : 'text-white'} translate-y-[3px]` 
                                    : 'bg-white text-black hover:bg-bauhaus-gray/20'
                                }
                            `}
                        >
                            <Icon className="w-4 h-4" />
                            {cat.label}
                        </button>
                    );
                })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                {/* Questions Sidebar */}
                <div className="md:col-span-4 space-y-0 border-[3px] border-bauhaus-black bg-white">
                    <div className="p-4 bg-bauhaus-bg border-b-2 border-bauhaus-black font-mono text-xs uppercase tracking-widest opacity-60">
                        Discussion Points
                    </div>
                    {questions[mode].map((q, i) => (
                        <button 
                            key={i} 
                            onClick={() => { setQuestion(q.text); setFeedback(null); setAnswer(""); }} 
                            className={`
                                text-left w-full p-6 border-b border-bauhaus-black font-sans font-bold transition-all last:border-b-0 group
                                ${question === q.text ? 'bg-bauhaus-black text-white' : 'hover:bg-bauhaus-yellow hover:text-black'}
                            `}
                        >
                            <div className="flex justify-between items-start mb-2">
                                <span className="font-mono text-xs opacity-50 uppercase">Item 0{i+1}</span>
                                {question === q.text && <CheckCircle2 className="w-4 h-4 text-bauhaus-green" />}
                            </div>
                            <div className="leading-snug text-sm">{q.text}</div>
                        </button>
                    ))}
                </div>

                {/* Interaction Card */}
                <div className="md:col-span-8 flex flex-col h-full">
                    <Card className="flex-1 p-8 md:p-12 relative overflow-hidden bg-white" variant="white">
                        {/* Dynamic Background Icon based on Category */}
                        {mode === 'observation' && <Microscope className="absolute -right-8 -bottom-8 w-64 h-64 text-bauhaus-blue opacity-5" />}
                        {mode === 'theory' && <BrainCircuit className="absolute -right-8 -bottom-8 w-64 h-64 text-bauhaus-black opacity-5" />}
                        {mode === 'application' && <LifeBuoy className="absolute -right-8 -bottom-8 w-64 h-64 text-bauhaus-red opacity-5" />}
                        {mode === 'challenge' && <Rocket className="absolute -right-8 -bottom-8 w-64 h-64 text-bauhaus-yellow opacity-10" />}

                        <div className="space-y-8 relative z-10">
                            <div>
                                <div className="flex items-center gap-3 mb-4">
                                    <span className={`px-3 py-1 font-mono text-xs uppercase font-bold border border-bauhaus-black ${
                                        mode === 'observation' ? 'bg-bauhaus-blue text-white' :
                                        mode === 'theory' ? 'bg-bauhaus-black text-white' :
                                        mode === 'application' ? 'bg-bauhaus-red text-white' :
                                        'bg-bauhaus-yellow text-black'
                                    }`}>
                                        {mode.toUpperCase()}
                                    </span>
                                    <div className="h-[1px] flex-grow bg-bauhaus-black opacity-20"></div>
                                </div>
                                <h3 className="text-xl md:text-2xl font-sans font-bold text-bauhaus-black leading-tight">
                                    {question}
                                </h3>
                            </div>
                            
                            <div className="relative group">
                                <div className="absolute -top-3 left-4 bg-white px-2 font-mono text-xs font-bold text-bauhaus-black z-10">
                                    YOUR ANALYSIS
                                </div>
                                <textarea 
                                    className="w-full h-48 p-6 bg-bauhaus-bg border-[3px] border-bauhaus-black font-mono text-sm text-bauhaus-black focus:outline-none focus:border-bauhaus-blue focus:shadow-hard-blue transition-all resize-none"
                                    placeholder="Enter your hypothesis or explanation here..."
                                    value={answer}
                                    onChange={e => setAnswer(e.target.value)}
                                />
                            </div>
                             
                             <div className="flex justify-between items-center pt-4">
                                <span className="font-mono text-xs text-bauhaus-gray">
                                    AI_TA_STATUS: {loading ? 'ANALYZING...' : 'ONLINE'}
                                </span>
                                <Button onClick={checkAnswer} variant="black" className="px-10">
                                    {loading ? <span className="animate-pulse">PROCESSING...</span> : "SUBMIT RESPONSE"}
                                </Button>
                             </div>
                        </div>
                    </Card>

                    {feedback && (
                        <div className="mt-8 animate-in slide-in-from-bottom-4 duration-500">
                             <div className="bg-white border-[3px] border-bauhaus-black p-0 shadow-hard relative">
                                <div className="bg-bauhaus-black text-white p-3 flex items-center gap-2">
                                    <Zap className="w-4 h-4 text-bauhaus-yellow" />
                                    <span className="font-mono text-xs uppercase tracking-widest">Feedback Report</span>
                                </div>
                                <div className="p-8 flex gap-6">
                                    <div className="shrink-0 w-12 h-12 bg-bauhaus-gray/20 rounded-full flex items-center justify-center border-2 border-bauhaus-black">
                                        <div className="w-2 h-2 bg-bauhaus-black rounded-full animate-ping"></div>
                                    </div>
                                    <p className="font-sans text-lg font-medium leading-relaxed text-bauhaus-darkgray">
                                        {feedback}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

// --- Main App ---
const App = () => {
    const [section, setSection] = useState<'presentations' | 'lab' | 'plenary'>('presentations');

    return (
        <div className="font-sans min-h-screen relative text-bauhaus-black bg-bauhaus-bg overflow-x-hidden selection:bg-bauhaus-red selection:text-white">
            {/* Navbar - Structural Header */}
            <nav className="sticky top-0 z-50 bg-white border-b-[3px] border-bauhaus-black">
                 <div className="max-w-6xl mx-auto h-20 flex items-center justify-between px-6">
                    <div className="flex items-center gap-4 cursor-pointer group" onClick={() => setSection('presentations')}>
                        <div className="w-10 h-10 bg-bauhaus-black flex items-center justify-center group-hover:bg-bauhaus-red transition-colors">
                            <Triangle className="w-6 h-6 text-white fill-current" />
                        </div>
                        <div className="flex flex-col">
                            <span className="font-display text-2xl uppercase tracking-tighter leading-none">MECHANICS<br/>LAB</span>
                        </div>
                    </div>
                    
                    <div className="hidden md:flex">
                        {[
                            { id: 'presentations', label: '1: Teach-Back' },
                            { id: 'lab', label: '2: Workshop' },
                            { id: 'plenary', label: '3: Plenary' }
                        ].map((item) => (
                            <button
                                key={item.id}
                                onClick={() => setSection(item.id as any)}
                                className={`text-sm font-bold uppercase tracking-widest px-6 h-20 border-l-[3px] border-bauhaus-black transition-colors first:border-l-0 md:first:border-l-[3px]
                                    ${section === item.id 
                                        ? 'bg-bauhaus-yellow text-black' 
                                        : 'bg-white hover:bg-bauhaus-blue hover:text-white'
                                    }`}
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>
                </div>
            </nav>

            <main className="relative pb-20">
                {section === 'presentations' && (
                    <Section className="pb-32">
                        <StudentPresentations />
                        <div className="mt-32 flex justify-center">
                            <Button onClick={() => setSection('lab')} variant="secondary" className="text-xl px-16 py-6 shadow-hard">
                                Begin Workshop <ArrowRight className="w-6 h-6" />
                            </Button>
                        </div>
                    </Section>
                )}

                {section === 'lab' && (
                    <Section>
                         <div className="flex flex-col items-center mb-16 text-center">
                            <div className="w-20 h-2 bg-bauhaus-black mb-6"></div>
                            <h2 className="text-6xl font-display uppercase text-bauhaus-black mb-4">Workshop</h2>
                            <p className="font-mono text-sm bg-white border border-bauhaus-black px-4 py-1">
                                MODULE: M1_COLLISIONS
                            </p>
                        </div>
                        <CollaborativeLab />
                        <div className="mt-24 text-center">
                             <Button onClick={() => setSection('plenary')} variant="outline" className="text-xl font-bold">
                                Finish & Evaluate <ChevronRight className="w-6 h-6" />
                            </Button>
                        </div>
                    </Section>
                )}

                {section === 'plenary' && (
                    <Section>
                        <PlenaryAssessment />
                    </Section>
                )}
            </main>
            
            <footer className="bg-bauhaus-black text-white py-16 mt-20 border-t-[3px] border-bauhaus-red">
                 <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
                     <div className="md:col-span-2">
                         <h4 className="font-display uppercase text-2xl mb-4">Form Follows Pedagogy</h4>
                         <p className="font-sans text-sm opacity-70 max-w-md">
                             This application embodies the Flipped Classroom model. Students lead the initial review, enabling deeper collaborative work during class time.
                         </p>
                     </div>
                     <div>
                         <h5 className="font-mono text-xs uppercase text-bauhaus-yellow mb-4">Class Structure</h5>
                         <ul className="space-y-2 font-sans text-sm">
                             <li><a href="#" className="hover:text-bauhaus-red">1. Student Recap</a></li>
                             <li><a href="#" className="hover:text-bauhaus-red">2. Workshop</a></li>
                             <li><a href="#" className="hover:text-bauhaus-red">3. Plenary</a></li>
                         </ul>
                     </div>
                     <div>
                         <h5 className="font-mono text-xs uppercase text-bauhaus-blue mb-4">Department</h5>
                         <div className="flex gap-4">
                             <div className="w-8 h-8 bg-white rounded-full"></div>
                             <div className="w-8 h-8 bg-bauhaus-red"></div>
                             <div className="w-8 h-8 bg-bauhaus-blue triangle"></div>
                         </div>
                     </div>
                 </div>
                 <div className="max-w-6xl mx-auto px-6 mt-12 pt-8 border-t border-white/20 text-xs font-mono text-center opacity-50">
                     © 2024 FLIPPED CLASSROOM INITIATIVE.
                 </div>
            </footer>
        </div>
    );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);