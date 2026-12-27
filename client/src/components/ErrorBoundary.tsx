import { Component, type ReactNode } from "react";

export default class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className="site-frame message-page">
        <h1>Algo deu errado.</h1>
        <p>Não foi possível mostrar esta página. Recarregue para tentar de novo.</p>
        <button className="button-primary" type="button" onClick={() => window.location.reload()}>Recarregar página</button>
      </main>
    );
  }
}
