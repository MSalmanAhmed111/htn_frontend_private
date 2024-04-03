"use client";
import { DocumentProps, PDFDownloadLink } from "@react-pdf/renderer";
import {
    JSXElementConstructor,
    ReactElement,
    useMemo,
} from "react";

export default function GeneratePDF({
                                        children,
                                        filename,
                                    }: {
    children: ReactElement<DocumentProps, string | JSXElementConstructor<any>>;
    filename: string;
}) {

    return useMemo(
        () => (
            <PDFDownloadLink document={children} fileName={`${filename}.pdf`}>
                {({ loading }) => (loading ? 'loading...' : 'download')}
            </PDFDownloadLink>
        ),
        [],
    )
}