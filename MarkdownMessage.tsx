import React from "react";
import ReactMarkdown from "react-markdown";
import CodeBlock from "./CodeBlock";

interface MarkdownMessageProps {
  content: string;
  theme?: "dark" | "light";
}

export default function MarkdownMessage({ content, theme = "dark" }: MarkdownMessageProps) {
  return (
    <div className={`markdown-body ${theme === "dark" ? "text-[#F5F7FA]" : "text-slate-900"}`}>
      <ReactMarkdown
        components={{
          code({ inline, className, children, ...props }: any) {
            const match = /language-(\w+)/.exec(className || "");
            const stringChildren = String(children).replace(/\n$/, "");
            
            if (!inline && (match || stringChildren.includes("\n"))) {
              return (
                <CodeBlock
                  language={match ? match[1] : undefined}
                  value={stringChildren}
                  theme={theme}
                />
              );
            }
            return (
              <code className={className} {...props}>
                {children}
              </code>
            );
          },
          a({ href, children }) {
            return (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#00D4FF] hover:underline font-medium inline-flex items-center gap-0.5"
              >
                {children}
              </a>
            );
          }
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
