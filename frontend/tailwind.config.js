export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
  safelist: [
  'data-[closed]:opacity-0',
  'data-[closed]:-translate-x-full',
  'group-data-[open]:bg-indigo-600',
]

}
