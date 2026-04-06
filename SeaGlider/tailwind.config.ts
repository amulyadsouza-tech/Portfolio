import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "#050505",
                foreground: "#ffffff",
                ocean: {
                    dark: "#0A0A0C",
                    deep: "#04101A",
                },
                primary: {
                    blue: "#0033CC",
                    cyan: "#00D6FF",
                }
            },
            fontFamily: {
                sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'gradient-subtle': 'linear-gradient(to right, rgba(255,255,255,0.8), rgba(0,214,255,0.8))',
            }
        },
    },
    plugins: [],
};
export default config;
