import { safeSetLocalStorage } from "../services/safeStorage";

export interface Transaction {
  id: string;
  tierId: "free" | "pro" | "enterprise" | "sohil_sir";
  amountPaid: number;
  currency: string;
  date: string;
  invoiceNumber: string;
  paymentMethod: string;
  status: "Settled" | "Processing" | "Void";
}

export class BillingEngine {
  private transactions: Transaction[] = [];

  constructor() {
    this.loadTransactions();
  }

  private loadTransactions() {
    const saved = localStorage.getItem("jsj_v39_transactions");
    if (saved) {
      try {
        this.transactions = JSON.parse(saved);
      } catch (e) {
        this.generateDefaultTransactions();
      }
    } else {
      this.generateDefaultTransactions();
    }
  }

  private generateDefaultTransactions() {
    this.transactions = [
      {
        id: "tx_9a8f2",
        tierId: "pro",
        amountPaid: 29.00,
        currency: "USD",
        date: new Date(Date.now() - 30 * 24 * 3600000).toISOString().split("T")[0], // 30 days ago
        invoiceNumber: "INV-2026-004",
        paymentMethod: "Stripe Card ****8812",
        status: "Settled"
      },
      {
        id: "tx_3c4d1",
        tierId: "pro",
        amountPaid: 29.00,
        currency: "USD",
        date: new Date().toISOString().split("T")[0], // Today
        invoiceNumber: "INV-2026-042",
        paymentMethod: "Stripe Card ****8812",
        status: "Settled"
      }
    ];
    this.saveTransactions();
  }

  private saveTransactions() {
    safeSetLocalStorage("jsj_v39_transactions", this.transactions);
  }

  public getTransactions(): Transaction[] {
    return this.transactions;
  }

  public createBill(tierId: Transaction["tierId"], price: number, paymentMethod = "Stripe Checkout Node"): Transaction {
    const tx: Transaction = {
      id: "tx_" + Math.random().toString(36).substr(2, 5),
      tierId,
      amountPaid: price,
      currency: "USD",
      date: new Date().toISOString().split("T")[0],
      invoiceNumber: `INV-2026-${Math.floor(100 + Math.random() * 900)}`,
      paymentMethod,
      status: "Settled"
    };

    this.transactions.unshift(tx);
    this.saveTransactions();
    return tx;
  }
}
