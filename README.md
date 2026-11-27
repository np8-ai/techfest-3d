# Techfest IIT Bombay — 3D Interactive Cybernetic Odyssey

> Asia's Largest Science & Technology Festival • Indian Institute of Technology Bombay

A 3D interactive web experience designed for **Techfest IIT Bombay** ([techfest.org](https://techfest.org)). Engineered using **Three.js, GSAP ScrollTrigger, Tailwind CSS, and Web Audio API**, featuring real-time 3D camera transitions synchronized to user scroll, interactive geometry morphing, particle constellations, and synthesized audio feedback.

---

## 🌟 3D Features & Interactive Mechanisms

1. **Continuous 3D Camera Scroll Choreography (GSAP ScrollTrigger)**:
   - **Chapter 01 (Hero / Quantum Nexus)**: Centered perspective with interactive mouse-orbiting gyroscope rings and Quantum Orb.
   - **Chapter 02 (International Robowars)**: Camera tilts and glides into the arena with combat lighting, showing rotating weapon discs with speed overdrive controls.
   - **Chapter 03 (Tech Exhibitions)**: Camera sweeps right; user can click to morph 3D core topologies (Quantum Icosahedron, Torus Synthesis, Crystal Octahedron).
   - **Chapter 04 (Technoholix Night Shows)**: Camera glides over Powai Lake night sky with live laser spectra controls (Cyan, Magenta, Matrix).
   - **Chapter 05 (Passport Access)**: Celebratory 3D spin on pass issuance.

2. **Real-time 3D Mouse Parallax & Recenter Controls**:
   - Gyroscopic reaction to cursor position and touch.
   - Quick "Recenter 3D" HUD button to re-align the camera.

3. **3D Particle Cloud & Starfield Engine**:
   - 1,200 particle field drifting smoothly in WebGL space with additive blending.
   - "Trigger 3D Pulse" button explodes particle density and scale.

4. **Synthesized Web Audio SFX**:
   - Built-in sound synthesis (no external MP3/WAV files required) generating retro-futuristic acoustic frequencies with a global toggle.

---

## 🚀 How to Run Locally

### Direct in Browser:
Open `index.html` in Chrome, Firefox, Edge, or Safari.

### With a Local Web Server:
```bash
# Using Python
python -m http.server 3000

# Using Node npx
npx serve .
```
Open `http://localhost:3000`

---

## 📋 Submission Deliverables Checklist
- [x] **Complete 3D Codebase**: Self-contained with Three.js & GSAP ScrollTrigger.
- [ ] **GitHub Repository**: Push this directory to your GitHub account.
- [ ] **Demo Video Recording**: 60-90 second screen recording walking through the 3D scroll and interactions, uploaded to Google Drive with **"Anyone with the link can view"** enabled.
