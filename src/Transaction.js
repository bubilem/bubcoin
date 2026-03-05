/**
 * Třída reprezentující transakci ve frontě (mempool).
 */
class Transaction {
  /**
   * @param {string} from - Odesílatel (adresa/jméno)
   * @param {string} to - Příjemce (adresa/jméno)
   * @param {number} amount - Částka převodu
   */
  constructor(from, to, amount) {
    this.from = from;
    this.to = to;
    this.amount = amount;
  }
}

module.exports = Transaction;
