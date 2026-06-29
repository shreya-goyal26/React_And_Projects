import { useEffect, useState } from "react";

function useCurrencyInfo(currency) {

    const [data, setData] = useState({});

    useEffect(() => {
        if (!currency) return;

        fetch(
            `https://latest.currency-api.pages.dev/v1/currencies/${currency}.json`
        )
            .then((res) => {
                if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
                return res.json();
            })
            .then((res) => setData(res[currency]))
            .catch((err) => console.error("Currency fetch failed:", err));

    }, [currency]);

    return data;
}

export default useCurrencyInfo;