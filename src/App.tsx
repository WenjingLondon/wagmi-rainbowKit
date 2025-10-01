
// App.tsx
import React, { useState } from "react";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useAccount, useBalance } from "wagmi";
import TokenSelector from "./wagmi-demo/TokenSelector";
import BalanceDisplay from "./wagmi-demo/BalanceDisplay";

interface Token {
  symbol: string;
  address: string;
}

export default function App() {
  const { address, isConnected } = useAccount();
  const [selectedToken, setSelectedToken] = useState<Token | null>(null);

  const tokens: Token[] = [
    { symbol: "ETH", address: "0x0000000000000000000000000000000000000000" },
    { symbol: "USDC", address: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48" },
    { symbol: "DAI", address: "0x6B175474E89094C44Da98b954EedeAC495271d0F" },
  ];

  const { data: selectedBalance } = useBalance({
    address: isConnected ? address : undefined,
    token: selectedToken?.address,
  });

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f9f9f9', padding: 24 }}>
      <div style={{ padding: 16, backgroundColor: 'white', borderRadius: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
        
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h1>My DeFi Dashboard</h1>
          <ConnectButton />
        </div>

        {/* Balance Display */}
        <BalanceDisplay />

        {/* Token Selector */}
        <div style={{ marginTop: 24 }}>
          <TokenSelector
            tokens={tokens}
            selectedToken={selectedToken}
            onSelect={setSelectedToken}
          />

          {selectedToken && selectedBalance && (
            <p
              style={{
                marginTop: 12,
                color: "#333",
                fontWeight: 500,
              }}
            >
              {selectedToken.symbol} Balance: {selectedBalance.formatted}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}




