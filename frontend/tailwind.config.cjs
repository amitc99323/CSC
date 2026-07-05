const colors = {
  primary: "#B30000",
  secondary: "#004AAD",
  accent: "#FFD400",
  success: "#00A651",
  danger: "#D32F2F",
  background: "#F5F7FA",
  white: "#FFFFFF",
  text: "#1E293B"
};

module.exports = {
  content: [
    "./app/**/*.{ts,tsx,js,jsx}",
    "./components/**/*.{ts,tsx,js,jsx}"
  ],
  theme: {
    extend: {
      colors: colors,
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui"]
      },
      spacing: {
        4: "1rem",
        8: "2rem",
        12: "3rem",
        16: "4rem",
        20: "5rem",
        24: "6rem",
        32: "8rem",
        40: "10rem",
        48: "12rem",
        64: "16rem",
        96: "24rem"
      },
      borderRadius: {
        sm: "8px",
        md: "12px",
        lg: "20px",
        card: "24px"
      },
      boxShadow: {
        sm: "0 1px 2px rgba(30,41,59,0.04)",
        md: "0 6px 18px rgba(30,41,59,0.08)",
        lg: "0 8px 30px rgba(30,41,59,0.12)",
        xl: "0 20px 50px rgba(30,41,59,0.14)"
      }
    }
  },
  plugins: []
};
