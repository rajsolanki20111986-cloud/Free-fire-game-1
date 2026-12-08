/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Component, type ErrorInfo, type ReactNode, useEffect } from 'react';
import { Lobby } from './Lobby';

interface BoundaryState {
  hasError: boolean;
}

class LobbyErrorBoundary extends Component<{ children: ReactNode }, BoundaryState> {
  state: BoundaryState = { hasError: false };

  static getDerivedStateFromError(): BoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Lobby render boundary caught error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-[#161e2b] p-6 text-center text-white">
          <h1 className="font-['Chakra_Petch',sans-serif] text-2xl font-bold tracking-wider uppercase">
            Rocket Racing Lobby
          </h1>
          <p className="max-w-sm text-sm text-slate-300">
            Lobby display could not start cleanly. Tap reload to reopen the garage.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-[4px] bg-[#facc15] px-6 py-2.5 font-['Chakra_Petch',sans-serif] text-sm font-black tracking-wider text-slate-950 hover:bg-yellow-300"
          >
            RELOAD LOBBY
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  useEffect(() => {
    document.body.dataset.state = 'lobby';
  }, []);

  return (
    <main className="w-screen h-screen h-dvh overflow-hidden bg-[#161e2b]">
      <LobbyErrorBoundary>
        <Lobby />
      </LobbyErrorBoundary>
    </main>
  );
}
