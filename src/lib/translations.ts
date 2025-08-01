import type { Locale } from './types';

type TranslationKey = 
  | 'appName' | 'tagline' | 'products' | 'cart' | 'addToCart' | 'stock' 
  | 'inStock' | 'outOfStock' | 'checkout' | 'total' | 'emptyCart' 
  | 'continueShopping' | 'shoppingCart' | 'quantity' | 'remove' | 'restock'
  | 'paymentModalTitle' | 'paymentModalDescription' | 'phoneNumber'
  | 'payNow' | 'processingPayment' | 'paymentSuccessful' | 'paymentSuccessDescription' | 'close'
  | 'accounting' | 'transactions' | 'addTransaction' | 'date' | 'amount' | 'type' | 'description'
  | 'income' | 'expense' | 'allTransactions' | 'noTransactions' | 'lowStock';

const translations: Record<Locale, Record<TranslationKey, string>> = {
  en: {
    appName: 'LinguaPOS',
    tagline: 'Your Multilingual Point of Sale',
    products: 'Products',
    cart: 'Cart',
    addToCart: 'Add to Cart',
    stock: 'Stock',
    inStock: 'In Stock',
    outOfStock: 'Out of Stock',
    lowStock: 'Low Stock',
    checkout: 'Checkout',
    total: 'Total',
    emptyCart: 'Your cart is empty.',
    continueShopping: 'Continue Shopping',
    shoppingCart: 'Shopping Cart',
    quantity: 'Qty',
    remove: 'Remove',
    restock: 'Restock',
    paymentModalTitle: 'M-Pesa Payment',
    paymentModalDescription: 'Enter your phone number to simulate payment.',
    phoneNumber: 'Phone Number',
    payNow: 'Pay Now',
    processingPayment: 'Processing...',
    paymentSuccessful: 'Payment Successful!',
    paymentSuccessDescription: 'Your order has been placed.',
    close: 'Close',
    accounting: 'Accounting',
    transactions: 'Transactions',
    addTransaction: 'Add Transaction',
    date: 'Date',
    amount: 'Amount',
    type: 'Type',
    description: 'Description',
    income: 'Income',
    expense: 'Expense',
    allTransactions: 'All Transactions',
    noTransactions: 'No transactions yet.',
  },
  sv: {
    appName: 'LinguaPOS',
    tagline: 'Ditt Flerspråkiga Kassasystem',
    products: 'Produkter',
    cart: 'Varukorg',
    addToCart: 'Lägg i varukorg',
    stock: 'Lager',
    inStock: 'I lager',
    outOfStock: 'Slut i lager',
    lowStock: 'Lågt lager',
    checkout: 'Gå till kassan',
    total: 'Totalt',
    emptyCart: 'Din varukorg är tom.',
    continueShopping: 'Fortsätt handla',
    shoppingCart: 'Varukorg',
    quantity: 'Antal',
    remove: 'Ta bort',
    restock: 'Fyll på lager',
    paymentModalTitle: 'M-Pesa Betalning',
    paymentModalDescription: 'Ange ditt telefonnummer för att simulera betalning.',
    phoneNumber: 'Telefonnummer',
    payNow: 'Betala nu',
    processingPayment: 'Bearbetar...',
    paymentSuccessful: 'Betalning genomförd!',
    paymentSuccessDescription: 'Din beställning har lagts.',
    close: 'Stäng',
    accounting: 'Bokföring',
    transactions: 'Transaktioner',
    addTransaction: 'Lägg till transaktion',
    date: 'Datum',
    amount: 'Belopp',
    type: 'Typ',
    description: 'Beskrivning',
    income: 'Inkomst',
    expense: 'Utgift',
    allTransactions: 'Alla transaktioner',
    noTransactions: 'Inga transaktioner än.',
  },
};

export const getTranslator = (locale: Locale) => (key: TranslationKey): string => {
  return translations[locale]?.[key] ?? translations.en[key];
};
