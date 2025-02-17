import React, { createContext, useState, useEffect } from 'react';

export const DataContext = createContext({
    data: {},
    loading: true,
});

export function DataProvider({ children }) {
    const [data, setData] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchData() {
            try {
                const authHeader = 'Basic ' + btoa('nataraz_admin:15faebdf0871c972305a'); //shinataraz:12345shi Создаем заголовок авторизации
                
                // Выполняем параллельные запросы с авторизацией         (axios instance elave eleyersen)
                const [videoResponse, partnerResponse] = await Promise.all([
                    fetch('/api/v1/general/', {
                        method: 'GET',
                        headers: { 'Authorization': authHeader },
                    })
                        .then(res => res.json())
                        .catch(() => undefined),  // Если запрос не удался, установим значение как undefined

                    fetch('/api/v1/partners/', {
                        method: 'GET',
                        headers: { 'Authorization': authHeader },
                    })
                        .then(response => {
                            return response.json();
                        })
                        .catch(() => undefined)
                ]);

                setData({
                    videoData: videoResponse,
                    partnersData: partnerResponse,
                });
            } catch (error) {
                console.error("Ошибка загрузки данных", error);
                setData({ videoData: undefined, partnersData: undefined }); // Установим undefined для всех данных при ошибке
            } finally {
                setLoading(false);
            }
        }

        fetchData();
    }, []);

    return (
        <DataContext.Provider value={{ data, loading }}>
            {children}
        </DataContext.Provider>
    );
}
