export const metadata = {
  title: "DocQA App",
  description: "A Document Question Answering System built with LangChain and Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
    >
      <body>{children}</body>
    </html>
  );
}
