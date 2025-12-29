import jsPDF from 'jspdf';
import 'jspdf-autotable';

export const exportToPDF = (products, shopName = 'My Shop') => {
    const doc = new jsPDF();
    const date = new Date().toLocaleDateString();

    // Add Header
    doc.setFontSize(20);
    doc.setTextColor(79, 70, 229); // indigo-600
    doc.text(shopName, 14, 22);

    doc.setFontSize(11);
    doc.setTextColor(100);
    doc.text(`Inventory Report - ${date}`, 14, 30);

    // Add Table
    const tableData = products.map(p => [
        p.name,
        p.quantity.toString(),
        `Rs. ${Number(p.price).toFixed(2)}`
    ]);

    doc.autoTable({
        startY: 40,
        head: [['Product Name', 'Quantity', 'Price']],
        body: tableData,
        theme: 'striped',
        headStyles: { fillColor: [79, 70, 229] },
        margin: { top: 40 },
    });

    doc.save(`inventory_${date.replace(/\//g, '-')}.pdf`);
};
