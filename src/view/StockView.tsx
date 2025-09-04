"use client"

import Checkbox from "@/component/Checkbox";
import SearchInput from "@/component/SearchInput";
import StockTable from "@/component/StockTable";
import { data } from "@/data/stock";
import { useState } from "react";

const StockView = () => {
    const [searchText, setSearchText] = useState<string>("");
    const [showStock, setShowStock] = useState<boolean>(false);

    const filterData = data.filter((row) => {
        const matchesSearch =
            row.name.toLowerCase().includes(searchText.toLowerCase()) ||
            row.price.includes(searchText);

        const matchesStock = !showStock || row.stocked;

        return matchesSearch && matchesStock;
    });

    return (
        <div className="w-full flex flex-col gap-7 items-center p-4">
            <div className="flex flex-col gap-2">
                <SearchInput value={searchText} onChange={(e) => setSearchText(e.target.value)} />
                <Checkbox checked={showStock} onChange={(e) => setShowStock(e.target.checked)}>
                    Only show products in stock
                </Checkbox>
            </div>
            <StockTable data={filterData} />
        </div>
    );
};

export default StockView;
