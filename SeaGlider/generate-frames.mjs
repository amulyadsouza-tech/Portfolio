import fs from 'fs';
import path from 'path';

const outDir = path.join(process.cwd(), 'public', 'frames');
if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
}

for (let i = 1; i <= 120; i++) {
    // Generate frame string
    const svgStr = generateFrame(i, 120);
    const fileName = `frame_${String(i).padStart(4, '0')}.svg`;
    fs.writeFileSync(path.join(outDir, fileName), svgStr);
    process.stdout.write(`Generated ${fileName}\r`);
}
console.log("\nFinished generating 120 frames.");

function generateFrame(frame, totalFrames) {
    let t = (frame - 1) / (totalFrames - 1);
    
    // Calculate explode amounts
    let explodeAmount = 0;
    if (t > 0.16 && t <= 0.41) {
        explodeAmount = (t - 0.16) / 0.25;
    } else if (t > 0.41 && t <= 0.66) {
        explodeAmount = 1;
    } else if (t > 0.66 && t <= 0.83) {
        explodeAmount = 1;
    } else if (t > 0.83 && t <= 1.0) {
        explodeAmount = 1 - (t - 0.83) / 0.17;
    }
    
    // easing (smoothstep)
    explodeAmount = explodeAmount * explodeAmount * (3 - 2 * explodeAmount); 
    
    const cx = 960;
    const cy = 540;
    
    const shellOffset = explodeAmount * 250;
    const noseOffset = explodeAmount * 350;
    const internalVerticalOffset = explodeAmount * 120;
    const internalHorizontalOffset = explodeAmount * 180;
    const alphaShell = Math.max(0.2, 1 - (explodeAmount * 0.8));

    // Colors matching "deep-tech oceanic"
    // Deep blue glows: #0033CC
    // Cyan electric: #00D6FF

    const svg = `<svg width="1920" height="1080" viewBox="0 0 1920 1080" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <filter id="glowBlue" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="20" result="blur" />
                <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
            <filter id="glowCyan" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="15" result="blur" />
                <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
            <linearGradient id="metalTop" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="rgba(30, 40, 50, ${alphaShell})"/>
                <stop offset="100%" stop-color="rgba(10, 15, 20, ${alphaShell})"/>
            </linearGradient>
            <linearGradient id="metalBottom" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="rgba(10, 15, 20, ${alphaShell})"/>
                <stop offset="100%" stop-color="rgba(5, 8, 12, ${alphaShell})"/>
            </linearGradient>
            <linearGradient id="batteryGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stop-color="rgba(0, 51, 204, 0.4)"/>
                <stop offset="100%" stop-color="rgba(0, 150, 255, 0.6)"/>
            </linearGradient>
        </defs>
        
        <!-- Totally transparent so it mixes perfectly over the background -->
        <rect width="1920" height="1080" fill="transparent" />

        <g transform="translate(${cx}, ${cy})">
            
            <!-- Internals -->
            <!-- AI / Nav Module (Cyan) -->
            <g transform="translate(0, ${-internalVerticalOffset})">
                <path d="M-80,-40 L80,-40 L100,0 L80,40 L-80,40 L-100,0 Z" fill="rgba(0, 214, 255, 0.15)" stroke="#00D6FF" stroke-width="4" filter="url(#glowCyan)" opacity="${explodeAmount > 0.05 ? 1 : 0}" />
                <circle cx="0" cy="0" r="15" fill="#00D6FF" filter="url(#glowCyan)" opacity="${explodeAmount > 0.05 ? 1 : 0}" />
            </g>
            
            <!-- Battery Array (Deep Blue) -->
            <g transform="translate(${-internalHorizontalOffset}, 0)">
                <rect x="-240" y="-30" width="160" height="60" rx="4" fill="url(#batteryGrad)" stroke="#0033CC" stroke-width="4" filter="url(#glowBlue)" opacity="${explodeAmount > 0.05 ? 1 : 0}" />
                <rect x="-220" y="-20" width="20" height="40" fill="#00D6FF" opacity="${explodeAmount > 0.05 ? 0.8 : 0}" />
                <rect x="-190" y="-20" width="20" height="40" fill="#00D6FF" opacity="${explodeAmount > 0.05 ? 0.8 : 0}" />
                <rect x="-160" y="-20" width="20" height="40" fill="#00D6FF" opacity="${explodeAmount > 0.05 ? 0.8 : 0}" />
                <rect x="-130" y="-20" width="20" height="40" fill="#00D6FF" opacity="${explodeAmount > 0.05 ? 0.8 : 0}" />
            </g>

            <!-- Propulsion Unit -->
            <g transform="translate(${internalHorizontalOffset}, 0)">
                <polygon points="120,-30 220,-20 220,20 120,30" fill="rgba(0, 100, 255, 0.2)" stroke="#0033CC" stroke-width="4" filter="url(#glowBlue)" opacity="${explodeAmount > 0.05 ? 1 : 0}" />
                <line x1="120" y1="0" x2="220" y2="0" stroke="#00D6FF" stroke-width="4" filter="url(#glowCyan)" opacity="${explodeAmount > 0.05 ? 1 : 0}" />
            </g>

            <!-- Wiring & Data Links (Dotted Lines) -->
            <g opacity="${explodeAmount > 0.3 ? explodeAmount : 0}">
                <line x1="-160" y1="${-internalVerticalOffset * 0.5}" x2="-80" y2="${-internalVerticalOffset}" stroke="#00D6FF" stroke-width="2" stroke-dasharray="8,8" />
                <line x1="80" y1="${-internalVerticalOffset}" x2="160" y2="0" stroke="#00D6FF" stroke-width="2" stroke-dasharray="8,8" />
                <line x1="-80" y1="0" x2="120" y2="0" stroke="#0033CC" stroke-width="4" stroke-dasharray="10,5" />
            </g>

            <!-- EXTERNAL SHELL -->
            <!-- Top Hull -->
            <path d="M-300,0 C-150,-180 150,-180 350,0 Z" fill="url(#metalTop)" stroke="rgba(255, 255, 255, ${0.1 + alphaShell * 0.3})" stroke-width="3" transform="translate(0, ${-shellOffset})" />
            <path d="M-250,0 C-100,-140 100,-140 300,0" fill="none" stroke="rgba(0, 214, 255, ${explodeAmount > 0.1 ? 0.8 : 0})" stroke-width="2" stroke-dasharray="10,15" filter="url(#glowCyan)" transform="translate(0, ${-shellOffset})" />
            
            <!-- Bottom Hull -->
            <path d="M-300,0 C-150,180 150,180 350,0 Z" fill="url(#metalBottom)" stroke="rgba(255, 255, 255, ${0.1 + alphaShell * 0.3})" stroke-width="3" transform="translate(0, ${shellOffset})" />
            
            <!-- Nose Cone / Sensory Dome -->
            <path d="M-300,0 C-400,-10 -500,-10 -550,0 C-500,10 -400,10 -300,0 Z" fill="rgba(5, 10, 15, ${alphaShell})" stroke="#00D6FF" stroke-width="4" filter="url(#glowCyan)" transform="translate(${-noseOffset}, 0)" />
            <!-- Nose grid rings -->
            <ellipse cx="-350" cy="0" rx="10" ry="20" fill="none" stroke="#00D6FF" stroke-width="2" transform="translate(${-noseOffset}, 0)" opacity="${explodeAmount > 0.05 ? 1 : 0.2}" />
            <ellipse cx="-400" cy="0" rx="5" ry="12" fill="none" stroke="#00D6FF" stroke-width="2" transform="translate(${-noseOffset}, 0)" opacity="${explodeAmount > 0.05 ? 1 : 0.2}" />

            <!-- Tail / Fins -->
            <g transform="translate(${shellOffset}, 0)">
                <!-- Main Fin -->
                <path d="M350,0 L450,-80 L420,0 L450,80 Z" fill="url(#metalTop)" stroke="rgba(255, 255, 255, ${0.1 + alphaShell * 0.3})" stroke-width="3" />
                <path d="M370,0 L420,-50" fill="none" stroke="#0033CC" stroke-width="4" filter="url(#glowBlue)" opacity="${explodeAmount > 0.05 ? 1 : 0}" />
                <path d="M370,0 L420,50" fill="none" stroke="#0033CC" stroke-width="4" filter="url(#glowBlue)" opacity="${explodeAmount > 0.05 ? 1 : 0}" />
            </g>

        </g>
    </svg>`;
    
    return svg;
}
