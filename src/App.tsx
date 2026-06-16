/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Palette, Film, Megaphone, ArrowRight } from "lucide-react";

// Components
import { Header } from "./components/Header";
import { RibbonBackground } from "./components/RibbonBackground";
import { MainTitle } from "./components/MainTitle";
import { PolaroidProfile } from "./components/PolaroidProfile";
import { GridSections } from "./components/GridSections";
import { CreatorSection } from "./components/CreatorSection";
import { TheaterSection } from "./components/TheaterSection";
import { DesignKnot } from "./components/DesignKnot";
import { ShortformKnot } from "./components/ShortformKnot";
import { PrKnot } from "./components/PrKnot";

// Data
import {
  profileData,
  educationData,
  activitiesData,
  licenseData,
  toolsData,
  creatorContent,
  theaterContent
} from "./data";

// Motion variants for interactive knot untying
const knotLoopLeftVariants = {
  tied: { 
    pathLength: 1, 
    rotate: 0, 
    x: 0, 
    y: 0, 
    opacity: 1,
    transition: { type: "spring", stiffness: 80, damping: 15 } 
  },
  untying: { 
    pathLength: [1, 0.4, 0],
    x: -30,
    y: -8,
    rotate: -25,
    opacity: [1, 0.8, 0],
    transition: { duration: 0.9, ease: "easeInOut" } 
  }
};

const knotLoopRightVariants = {
  tied: { 
    pathLength: 1, 
    rotate: 0, 
    x: 0, 
    y: 0, 
    opacity: 1,
    transition: { type: "spring", stiffness: 80, damping: 15 } 
  },
  untying: { 
    pathLength: [1, 0.4, 0],
    x: 30,
    y: -8,
    rotate: 25,
    opacity: [1, 0.8, 0],
    transition: { duration: 0.9, ease: "easeInOut" } 
  }
};

const knotTailLeftVariants = {
  tied: { 
    y: 0, 
    x: 0, 
    rotate: 0, 
    opacity: 1, 
    pathLength: 1,
    transition: { type: "spring", stiffness: 80, damping: 15 } 
  },
  untying: { 
    y: 20, 
    x: -12, 
    rotate: -35, 
    opacity: [1, 0.5, 0], 
    pathLength: [1, 0.8, 0],
    transition: { duration: 0.9, ease: "easeOut" } 
  }
};

const knotTailRightVariants = {
  tied: { 
    y: 0, 
    x: 0, 
    rotate: 0, 
    opacity: 1, 
    pathLength: 1,
    transition: { type: "spring", stiffness: 80, damping: 15 } 
  },
  untying: { 
    y: 20, 
    x: 12, 
    rotate: 35, 
    opacity: [1, 0.5, 0], 
    pathLength: [1, 0.8, 0],
    transition: { duration: 0.9, ease: "easeOut" } 
  }
};

const knotCoreVariants = {
  tied: { 
    scale: 1, 
    opacity: 1,
    transition: { duration: 0.3 } 
  },
  untying: { 
    scale: [1, 1.4, 0], 
    opacity: [1, 1, 0],
    transition: { duration: 0.7, ease: "easeOut" } 
  }
};

export default function App() {
  const [activeTab, setActiveTab] = useState<"main" | "design" | "shortform" | "pr">("main");
  const [untyingKnot, setUntyingKnot] = useState<"design" | "shortform" | "pr" | null>(null);

  const handleUnravelKnot = (tabId: "design" | "shortform" | "pr") => {
    if (untyingKnot) return;
    setUntyingKnot(tabId);
    setTimeout(() => {
      setActiveTab(tabId);
      setUntyingKnot(null);
      // Wait for tab animation to register then scroll
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 50);
    }, 1000);
  };

  return (
    <div className="relative min-h-screen bg-transparent text-[#2A2522] overflow-x-hidden font-sans select-none pb-24 pt-16">
      {/* 1. Ribbon Background Lines */}
      <RibbonBackground />

      {/* 2. Top-level Persistent Header */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Container with tab-based animation */}
      <div className="relative z-10 w-full">
        <AnimatePresence mode="wait">
          
          {/* TAB 1: MAIN HOME PAGE */}
          {activeTab === "main" && (
            <motion.div
              key="main-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="w-full"
            >
              {/* Hero Header with Title & Majors */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
              >
                <MainTitle />
              </motion.div>

              {/* Polaroid Profile Details */}
              <motion.div
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.2 }}
              >
                <PolaroidProfile data={profileData} />
              </motion.div>

              {/* Separator / Spacer */}
              <div className="h-10 sm:h-20"></div>

              {/* Experience, Education, License & Tool Grid */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
              >
                <GridSections
                  education={educationData}
                  activities={activitiesData}
                  licenses={licenseData}
                  tools={toolsData}
                />
              </motion.div>

              {/* All-In-One Creator Section (Elevator selfie) */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
              >
                <CreatorSection content={creatorContent} />
              </motion.div>

              {/* Theater Experience Section (Drama stage) */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
              >
                <TheaterSection content={theaterContent} />
              </motion.div>

              {/* Knot Shortcuts Navigation Menu */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="max-w-7xl mx-auto px-4 sm:px-8 mt-16 sm:mt-24 mb-12"
              >
                <div className="text-center space-y-3 mb-10">
                  <div className="flex justify-center -mb-2">
                    <svg className="w-12 h-12 text-[#ffb8df]" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M32 32C28 24 16 20 16 26C16 32 28 32 32 32Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="#ffb8df" fillOpacity="0.1" />
                      <path d="M32 32C36 24 48 20 48 26C48 32 36 32 32 32Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="#ffb8df" fillOpacity="0.1" />
                      <circle cx="32" cy="32" r="2.5" fill="currentColor" />
                    </svg>
                  </div>
                  <h3 className="font-sans font-black text-2xl sm:text-3xl text-[#2A2522]">
                    매듭 풀어보기
                  </h3>
                  <p className="text-xs sm:text-sm text-[#494949]/70 font-sans max-w-md mx-auto leading-relaxed">
                    대학 생활 동안 정성 들여 묶어낸 세 갈래의 홍유채의 매듭들을 직접 하나씩 살펴보세요.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Card 1: Design Knot */}
                  <button
                    onClick={() => handleUnravelKnot("design")}
                    disabled={untyingKnot !== null}
                    className={`group relative flex flex-col text-left bg-[#fffcf5]/80 backdrop-blur-sm rounded-3xl p-6 sm:p-8 transition-all duration-500 cursor-pointer focus:outline-none ${
                      untyingKnot === "design"
                        ? "border border-[#ffb8df] scale-95 opacity-90 rotate-1 bg-[#fff6ec] ring-2 ring-[#ffb8df]/40 shadow-[0_0_24px_rgba(255,184,223,0.3)]"
                        : "border border-[#ffb8df]/25 hover:border-[#ffb8df]/65 hover:bg-[#fff9f0]/90 shadow-[0_4px_24px_rgba(255,184,223,0.04)] hover:shadow-[0_12px_32px_rgba(255,184,223,0.12)]"
                    }`}
                    id="shortcut-card-design"
                  >
                    {/* Interactive Knot SVG container */}
                    <div className="relative w-full h-32 flex items-center justify-center bg-[#ffb8df]/5 rounded-2xl border border-[#ffb8df]/15 overflow-hidden mb-5 group-hover:bg-[#ffb8df]/10 transition-all duration-300">
                      <svg className="w-24 h-24 drop-shadow-[0_4px_12px_rgba(255,184,223,0.15)]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <motion.path
                          d="M 50,50 C 32,22 12,28 22,50 C 32,72 50,50 50,50"
                          stroke="#ff8ac3"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          variants={knotLoopLeftVariants}
                          animate={untyingKnot === "design" ? "untying" : "tied"}
                        />
                        <motion.path
                          d="M 50,50 C 68,22 88,28 78,50 C 68,72 50,50 50,50"
                          stroke="#ff8ac3"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          variants={knotLoopRightVariants}
                          animate={untyingKnot === "design" ? "untying" : "tied"}
                        />
                        <motion.path
                          d="M 47,53 C 38,66 26,82 16,86"
                          stroke="#ff8ac3"
                          strokeWidth="3"
                          strokeLinecap="round"
                          variants={knotTailLeftVariants}
                          animate={untyingKnot === "design" ? "untying" : "tied"}
                        />
                        <motion.path
                          d="M 53,53 C 62,66 74,82 84,86"
                          stroke="#ff8ac3"
                          strokeWidth="3"
                          strokeLinecap="round"
                          variants={knotTailRightVariants}
                          animate={untyingKnot === "design" ? "untying" : "tied"}
                        />
                        <motion.circle
                          cx="50"
                          cy="50"
                          r="6"
                          fill="#ff8ac3"
                          stroke="#fff"
                          strokeWidth="1.5"
                          variants={knotCoreVariants}
                          animate={untyingKnot === "design" ? "untying" : "tied"}
                        />
                      </svg>
                      {/* Interaction hint */}
                      <div className="absolute bottom-2 inset-x-0 text-center text-[9px] font-bold text-[#ff8ac3]/70 tracking-wider">
                        {untyingKnot === "design" ? "매듭이 풀리는 중..." : "매듭 풀러 가기 🎀"}
                      </div>
                    </div>

                    <span className="text-[10px] font-bold text-[#ff8ac3] tracking-widest font-mono uppercase mb-1">KNOT 01 - BRAND & DESIGN</span>
                    <h4 className="font-sans font-black text-xl text-[#2A2522] mb-3 flex items-center gap-1.5">
                      디자인 매듭
                      <ArrowRight className="w-4 h-4 text-[#ffb8df] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                    </h4>
                    <p className="text-xs text-[#555]/85 leading-relaxed font-sans mb-4">
                      다양한 시각 매체 연구를 통해 쌓은 UI/UX 및 브랜드 디자인 포트폴리오를 확인해 보세요.
                    </p>
                    <div className="mt-auto pt-2 text-xs font-bold text-[#ff8ac3] flex items-center gap-1">
                      {untyingKnot === "design" ? "풀리는 중..." : "풀어서 기록 보기 →"}
                    </div>
                  </button>

                  {/* Card 2: Shortform Knot */}
                  <button
                    onClick={() => handleUnravelKnot("shortform")}
                    disabled={untyingKnot !== null}
                    className={`group relative flex flex-col text-left bg-[#fffcf5]/80 backdrop-blur-sm rounded-3xl p-6 sm:p-8 transition-all duration-500 cursor-pointer focus:outline-none ${
                      untyingKnot === "shortform"
                        ? "border border-[#fffb96] scale-95 opacity-90 -rotate-1 bg-[#fffee3] ring-2 ring-[#fffb96]/40 shadow-[0_0_24px_rgba(252,250,215,0.4)]"
                        : "border border-[#fffb96]/25 hover:border-[#fffb96]/65 hover:bg-[#fffee3]/90 shadow-[0_4px_24px_rgba(252,250,215,0.04)] hover:shadow-[0_12px_32px_rgba(252,250,215,0.15)]"
                    }`}
                    id="shortcut-card-shortform"
                  >
                    {/* Interactive Knot SVG container */}
                    <div className="relative w-full h-32 flex items-center justify-center bg-[#fcfac3]/15 rounded-2xl border border-[#b09e41]/20 overflow-hidden mb-5 group-hover:bg-[#fcfac3]/25 transition-all duration-300">
                      <svg className="w-24 h-24 drop-shadow-[0_4px_12px_rgba(218,174,0,0.15)]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <motion.path
                          d="M 50,50 C 32,22 12,28 22,50 C 32,72 50,50 50,50"
                          stroke="#b09e41"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          variants={knotLoopLeftVariants}
                          animate={untyingKnot === "shortform" ? "untying" : "tied"}
                        />
                        <motion.path
                          d="M 50,50 C 68,22 88,28 78,50 C 68,72 50,50 50,50"
                          stroke="#b09e41"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          variants={knotLoopRightVariants}
                          animate={untyingKnot === "shortform" ? "untying" : "tied"}
                        />
                        <motion.path
                          d="M 47,53 C 38,66 26,82 16,86"
                          stroke="#b09e41"
                          strokeWidth="3"
                          strokeLinecap="round"
                          variants={knotTailLeftVariants}
                          animate={untyingKnot === "shortform" ? "untying" : "tied"}
                        />
                        <motion.path
                          d="M 53,53 C 62,66 74,82 84,86"
                          stroke="#b09e41"
                          strokeWidth="3"
                          strokeLinecap="round"
                          variants={knotTailRightVariants}
                          animate={untyingKnot === "shortform" ? "untying" : "tied"}
                        />
                        <motion.circle
                          cx="50"
                          cy="50"
                          r="6"
                          fill="#b09e41"
                          stroke="#fff"
                          strokeWidth="1.5"
                          variants={knotCoreVariants}
                          animate={untyingKnot === "shortform" ? "untying" : "tied"}
                        />
                      </svg>
                      {/* Interaction hint */}
                      <div className="absolute bottom-2 inset-x-0 text-center text-[9px] font-bold text-[#b09e41]/80 tracking-wider">
                        {untyingKnot === "shortform" ? "매듭이 풀리는 중..." : "매듭 풀러 가기 💛"}
                      </div>
                    </div>

                    <span className="text-[10px] font-bold text-[#b09e41] tracking-widest font-mono uppercase mb-1">KNOT 02 - INSTAGRAM REELS</span>
                    <h4 className="font-sans font-black text-xl text-[#2A2522] mb-3 flex items-center gap-1.5">
                      숏폼 매듭
                      <ArrowRight className="w-4 h-4 text-[#b09e41] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                    </h4>
                    <p className="text-xs text-[#555]/85 leading-relaxed font-sans mb-4">
                      아이돌 엔하이픈의 팬메이드 동영상 및 트렌디하고 강력한 임팩트의 숏폼 콘텐츠 기획입니다.
                    </p>
                    <div className="mt-auto pt-2 text-xs font-bold text-[#b09e41] flex items-center gap-1">
                      {untyingKnot === "shortform" ? "풀리는 중..." : "풀어서 기록 보기 →"}
                    </div>
                  </button>

                  {/* Card 3: PR Knot */}
                  <button
                    onClick={() => handleUnravelKnot("pr")}
                    disabled={untyingKnot !== null}
                    className={`group relative flex flex-col text-left bg-[#fffcf5]/80 backdrop-blur-sm rounded-3xl p-6 sm:p-8 transition-all duration-500 cursor-pointer focus:outline-none ${
                      untyingKnot === "pr"
                        ? "border border-[#CAE4B2] scale-95 opacity-90 rotate-1 bg-[#f6faee] ring-2 ring-[#CAE4B2]/40 shadow-[0_0_24px_rgba(202,228,178,0.4)]"
                        : "border border-[#CAE4B2]/25 hover:border-[#CAE4B2]/65 hover:bg-[#f6faee]/90 shadow-[0_4px_24px_rgba(202,228,178,0.04)] hover:shadow-[0_12px_32px_rgba(202,228,178,0.15)]"
                    }`}
                    id="shortcut-card-pr"
                  >
                    {/* Interactive Knot SVG container */}
                    <div className="relative w-full h-32 flex items-center justify-center bg-[#CAE4B2]/15 rounded-2xl border border-[#CAE4B2]/30 overflow-hidden mb-5 group-hover:bg-[#CAE4B2]/25 transition-all duration-300">
                      <svg className="w-24 h-24 drop-shadow-[0_4px_12px_rgba(109,138,84,0.15)]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <motion.path
                          d="M 50,50 C 32,22 12,28 22,50 C 32,72 50,50 50,50"
                          stroke="#6d8a54"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          variants={knotLoopLeftVariants}
                          animate={untyingKnot === "pr" ? "untying" : "tied"}
                        />
                        <motion.path
                          d="M 50,50 C 68,22 88,28 78,50 C 68,72 50,50 50,50"
                          stroke="#6d8a54"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          variants={knotLoopRightVariants}
                          animate={untyingKnot === "pr" ? "untying" : "tied"}
                        />
                        <motion.path
                          d="M 47,53 C 38,66 26,82 16,86"
                          stroke="#6d8a54"
                          strokeWidth="3"
                          strokeLinecap="round"
                          variants={knotTailLeftVariants}
                          animate={untyingKnot === "pr" ? "untying" : "tied"}
                        />
                        <motion.path
                          d="M 53,53 C 62,66 74,82 84,86"
                          stroke="#6d8a54"
                          strokeWidth="3"
                          strokeLinecap="round"
                          variants={knotTailRightVariants}
                          animate={untyingKnot === "pr" ? "untying" : "tied"}
                        />
                        <motion.circle
                          cx="50"
                          cy="50"
                          r="6"
                          fill="#6d8a54"
                          stroke="#fff"
                          strokeWidth="1.5"
                          variants={knotCoreVariants}
                          animate={untyingKnot === "pr" ? "untying" : "tied"}
                        />
                      </svg>
                      {/* Interaction hint */}
                      <div className="absolute bottom-2 inset-x-0 text-center text-[9px] font-bold text-[#6d8a54]/80 tracking-wider">
                        {untyingKnot === "pr" ? "매듭이 풀리는 중..." : "매듭 풀러 가기 💚"}
                      </div>
                    </div>

                    <span className="text-[10px] font-bold text-[#6d8a54] tracking-widest font-mono uppercase mb-1">KNOT 03 - PUBLIC RELATIONS</span>
                    <h4 className="font-sans font-black text-xl text-[#2A2522] mb-3 flex items-center gap-1.5">
                      홍보 매듭
                      <ArrowRight className="w-4 h-4 text-[#6d8a54] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                    </h4>
                    <p className="text-xs text-[#555]/85 leading-relaxed font-sans mb-4">
                      미디어스쿨 학생회 '서로' 홍보국 및 연극 동아리 '한림극회' 홍보국으로 활약한 기록입니다.
                    </p>
                    <div className="mt-auto pt-2 text-xs font-bold text-[#5e7a46] flex items-center gap-1">
                      {untyingKnot === "pr" ? "풀리는 중..." : "풀어서 기록 보기 →"}
                    </div>
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}

          {/* TAB 2: DESIGN KNOT */}
          {activeTab === "design" && (
            <motion.div
              key="design-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="w-full"
            >
              <DesignKnot />
            </motion.div>
          )}

          {/* TAB 3: SHORTFORM KNOT */}
          {activeTab === "shortform" && (
            <motion.div
              key="shortform-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="w-full"
            >
              <ShortformKnot />
            </motion.div>
          )}

          {/* TAB 4: PR KNOT */}
          {activeTab === "pr" && (
            <motion.div
              key="pr-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="w-full"
            >
              <PrKnot />
            </motion.div>
          )}

        </AnimatePresence>
      </div>

      {/* Footer credits - humble, minimal, and premium */}
      <footer className="w-full text-center mt-12 py-8 border-t border-[#ffb8df]/25 text-[11px] font-mono tracking-widest text-[#494949]/50 z-10 relative">
        <p>© {new Date().getFullYear()} HONG YU CHAE. ALL RIGHTS RESERVED.</p>
        <p className="mt-1 text-[9px] hover:text-[#ffb8df] transition-colors">
          DESIGN REPLICATION PROJECT. MADE WITH REACT + TAILWIND.
        </p>
      </footer>
    </div>
  );
}

