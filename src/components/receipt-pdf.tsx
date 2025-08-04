
"use client";

import React, { useState, useEffect } from 'react';
import { Document, Page, Text, View, StyleSheet, PDFDownloadLink } from '@react-pdf/renderer';
import type { Order } from "@/lib/types";
import { Button } from './ui/button';
import { Download } from 'lucide-react';

function formatCurrency(amount: number) {
    return new Intl.NumberFormat('en-KE', { style: 'currency', currency: 'KES' }).format(amount);
}

const ReceiptDocument = ({ order, t }: { order: Order, t: Function }) => {
    // StyleSheet.create must be run inside the component to avoid server-side execution.
    const styles = StyleSheet.create({
      page: { fontFamily: 'Helvetica', fontSize: 11, padding: 30, flexDirection: 'column' },
      header: { textAlign: 'center', marginBottom: 20 },
      headerTitle: { fontSize: 18, fontWeight: 'bold' },
      orderInfo: { fontSize: 9, color: 'grey' },
      table: { display: "flex", width: 'auto', borderStyle: 'solid', borderWidth: 1, borderRightWidth: 0, borderBottomWidth: 0 },
      tableRow: { flexDirection: 'row' },
      tableColHeader: { width: '25%', borderStyle: 'solid', borderWidth: 1, borderLeftWidth: 0, borderTopWidth: 0, backgroundColor: '#f2f2f2', padding: 5, fontWeight: 'bold' },
      tableCol: { width: '25%', borderStyle: 'solid', borderWidth: 1, borderLeftWidth: 0, borderTopWidth: 0, padding: 5 },
      total: { textAlign: 'right', marginTop: 20, fontSize: 14, fontWeight: 'bold' }
    });

    return (
      <Document>
        <Page size="A4" style={styles.page}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>{t('appName')}</Text>
            <Text style={styles.orderInfo}>Order ID: {order.orderId}</Text>
            <Text style={styles.orderInfo}>Date: {new Date(order.date).toLocaleString()}</Text>
          </View>
           <View style={styles.table}>
                <View style={styles.tableRow}>
                    <View style={styles.tableColHeader}><Text>Item</Text></View>
                    <View style={styles.tableColHeader}><Text>Quantity</Text></View>
                    <View style={styles.tableColHeader}><Text>Price</Text></View>
                    <View style={styles.tableColHeader}><Text>Total</Text></View>
                </View>
                {order.items.map(item => (
                    <View style={styles.tableRow} key={item.id}>
                        <View style={styles.tableCol}><Text>{item.name}</Text></View>
                        <View style={styles.tableCol}><Text>{item.quantity}</Text></View>
                        <View style={styles.tableCol}><Text>{formatCurrency(item.discount_price || item.price)}</Text></View>
                        <View style={styles.tableCol}><Text>{formatCurrency((item.discount_price || item.price) * item.quantity)}</Text></View>
                    </View>
                ))}
            </View>
          <Text style={styles.total}>{t('total')}: {formatCurrency(order.total)}</Text>
        </Page>
      </Document>
    );
};

export function ClientReceiptPDF({ order, t }: { order: Order, t: Function }) {
    const [isClient, setIsClient] = useState(false)
 
    useEffect(() => {
        setIsClient(true)
    }, [])

    if (!isClient) {
        return (
            <Button className="w-full" variant="secondary" disabled>
                <Download className="mr-2" />
                Generating PDF...
            </Button>
        );
    }
    
    return (
        <PDFDownloadLink
            document={<ReceiptDocument order={order} t={t} />}
            fileName={`receipt-${order.orderId}.pdf`}
            className="w-full"
        >
            {({ loading }) => (
            <Button className="w-full" variant="secondary" disabled={loading}>
                <Download className="mr-2" />
                {loading ? 'Generating PDF...' : 'Download PDF'}
            </Button>
            )}
        </PDFDownloadLink>
    )
}
