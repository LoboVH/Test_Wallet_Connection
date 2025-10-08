import { useContext, FC, createContext, useState, useCallback, ReactNode, useEffect } from 'react';
import Web3 from 'web3';

interface WalletContextType {
  account: string | null;
  isConnected: boolean;
  connectWallet: () => Promise<void>;
  error: string | null;
  resetError: () => void;
}

export const WalletContext = createContext<WalletContextType | undefined>(undefined);

export const WalletProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [account, setAccount] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [web3, setWeb3] = useState<Web3 | null>(null);
  const isConnected = !!account;

  useEffect(() => {
    if (window.ethereum) {
      if (window.ethereum.isMetaMask) {
        setWeb3(new Web3(window.ethereum));
      } else {
        setError('Non-MetaMask Ethereum provider detected. Please use MetaMask.');
      }
    } else {
      setError('Please install MetaMask. Download it from https://metamask.io/');
    }
  }, []);

  const connectWallet = useCallback(async () => {
    if (!window.ethereum || !web3) {
      setError('Please install MetaMask. Download it from https://metamask.io/');
      return;
    }

    try {
      await window.ethereum.request({ method: 'eth_requestAccounts' });
      const accounts = await web3.eth.getAccounts();
      if (accounts.length > 0) {
        setAccount(accounts[0]);
        setError(null);
      } else {
        setError('No accounts found. Please connect your wallet.');
      }
    } catch (err: any) {
      if (err.code === 4001) {
        setError('Connection rejected by user.');
      } else {
        setError('An error occurred during connection. Please try again.');
      }
      console.error('Wallet connection error:', err);
    }
  }, [web3]);

  const resetError = useCallback(() => {
    setError(null);
  }, []);

  useEffect(() => {
    if (window.ethereum) {
      const handleAccountsChanged = (accounts: string[]) => {
        setAccount(accounts.length > 0 ? accounts[0] : null);
      };

      window.ethereum.on('accountsChanged', handleAccountsChanged);

      return () => {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
      };
    }
  }, []);

  return (
    <WalletContext.Provider value={{ account, isConnected, connectWallet, error, resetError }}>
      {children}
    </WalletContext.Provider>
  );
};

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (undefined === context) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
};