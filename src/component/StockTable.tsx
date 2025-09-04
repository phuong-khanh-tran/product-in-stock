import { StockType } from "@/schema/stock";
import { FC } from "react";
import classNames from "classnames";

interface TableProps {
    data: StockType[];
}

const StockTable: FC<TableProps> = ({ data }) => {
    return (
        <table className="border border-collapse border-gray-300 max-w-[500px] w-full">
            <thead>
                <tr>
                    <th className="p-2 border border-gray-300">Name</th>
                    <th className="p-2 border border-gray-300">Price</th>
                </tr>
            </thead>
            <tbody>
                {data.flatMap((row, index, source) => {
                    const isFirstInCategory = index === 0 || row.category !== source[index - 1].category;

                    return [
                        isFirstInCategory && (
                            <tr>
                                <th colSpan={2} className="text-center">{row.category}</th>
                            </tr>
                        ),
                            <tr>
                                <td className={classNames({ "text-red-600": !row.stocked }, "p-2 border border-gray-300" )}>{row.name}</td>
                                <td className="p-2 border border-gray-300">{row.price}</td>
                            </tr>
                    ];
                })}
            </tbody>
        </table>
    );
};

export default StockTable;
