import React from 'react';

// Isolate statistical notation so it reads left-to-right inside Arabic text.
const notation = /(~\s*(?:donor\s*\+\s*condition|condition)|\|log2FC\|\s*>=\s*1|padj\s*<\s*0\.05)/g;

const ScientificText = ({ children }) => {
  if (typeof children !== 'string') return children;
  return children.split(notation).map((part, index) => index % 2
    ? <bdi dir="ltr" className="scientific-notation" key={index}>{part}</bdi>
    : <React.Fragment key={index}>{part}</React.Fragment>);
};

export default ScientificText;
