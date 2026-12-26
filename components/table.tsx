
import React from "react";

type TableComponentsProps = {
    title?: string;
    columns?: string[];
    rows?: TableComponentsRowProps[];
};

type TableComponentsRowProps = {
    name: string;
    gmail: string;
    age: number;
};

export default function TableComponents({
    title,
    columns = [],
    rows = [],
}: TableComponentsProps) {
    return (
        <section>
            <h1>{title}</h1>

            <table className="border border-zinc-200">
                <thead>
                    {columns.length > 0 ? (
                        <tr>
                            {columns.map((column, index) => (
                                <th
                                    key={index}
                                    className="border border-zinc-200 px-4 py-2"
                                >
                                    {column}
                                </th>
                            ))}
                        </tr>
                    ) : (
                        <tr>
                            <th>No columns provided</th>
                        </tr>
                    )}
                </thead>

                <tbody>
                    {rows.length > 0 ? (
                        rows.map((row, rowIndex) => (
                            <tr key={rowIndex}>
                                <td className="border border-zinc-200 px-4 py-2">
                                    {row.name}
                                </td>

                                <td className="border border-zinc-200 px-4 py-2">
                                    {row.gmail}
                                </td>

                                <td className="border border-zinc-200 px-4 py-2">
                                    {row.age}
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan={columns.length || 3}>
                                No rows provided
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </section>
    );
}
