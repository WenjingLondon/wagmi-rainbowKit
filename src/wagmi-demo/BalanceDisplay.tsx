//BalanceDisplay.tsx

import React, { useState, useEffect } from "react";
import { useBalance, useAccount } from "wagmi";

export default function BalanceDisplay() {
	const { address, isConnected } = useAccount();

	const { data: ethBalance, isLoading: ethLoading } = useBalance({ address });
	const { data: usdcBalance, isLoading: usdcLoading } = useBalance({
    address,
    token: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
  });

    const { data: daiBalance, isLoading: daiLoading } = useBalance({
    address,
    token: "0x6B175474E89094C44Da98b954EedeAC495271d0F",
  });

	const [ethUsd, setEthUsd] = useState<number | null>(null);


    useEffect(() => {
    async function fetchEthPrice() {
      const res = await fetch(
        "https://api.coingecko.com/api/v3/simple/price?ids=ethereum&vs_currencies=usd"
      );
      const json = await res.json();
      setEthUsd(Number(ethBalance?.formatted) * json.ethereum.usd);
    }

    if (ethBalance) fetchEthPrice();
  }, [ethBalance]);

  return (
    <div>
      <h3>Balance Display</h3>

      {ethLoading ? (
        <p>Loading ETH...</p>
      ) : (
        <p>
          ETH: {ethBalance?.formatted} ≈ ${ethUsd?.toFixed(2)}
        </p>
      )}

      {usdcLoading ? (
        <p>Loading USDC...</p>
      ) : (
        <p>USDC: {usdcBalance?.formatted} ≈ ${usdcBalance?.formatted}</p>
      )}

      {daiLoading ? (
        <p>Loading DAI...</p>
      ) : (
        <p>DAI: {daiBalance?.formatted} ≈ ${daiBalance?.formatted}</p>
      )}
    </div>
  );
}


