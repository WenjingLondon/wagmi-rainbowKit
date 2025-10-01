
// TokenSelector.tsx 

import React from "react";

export default function TokenSelector({ tokens, selectedToken, onSelect }) {
  return (
    <select
      value={selectedToken ? selectedToken.address : ""}
      onChange={(e) => {
        const token = tokens.find(t => t.address === e.target.value);
        if (token) onSelect(token);
      }}
    >
      {tokens.map((token) => (
        <option key={token.address} value={token.address}>
          {token.symbol}
        </option>
      ))}
    </select>
  );
}

