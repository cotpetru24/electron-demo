import { Center, Title, Button, Stack } from '@mantine/core';
import { useSearchParams } from 'react-router';
import { useEffect, useState } from 'react';

import type { WindowData } from '../../shared/models/WindowData.js';

export default function SecondWindow() {

    const [searchParams] = useSearchParams();

    const rawData = searchParams.get('data');

    const [data, setData] = useState<WindowData | null>(
        rawData ? JSON.parse(rawData) : null
    );

    useEffect(() => {
        const unsubscribe = window.electronAPI?.onWindowDataReceived(
            data => setData(data)
        );

        return unsubscribe;
    }, []);

    return (
        <Center h="100vh">
            <Stack>
                <Title order={2}>{data?.message}</Title>

                <Button onClick={() => window.electronAPI?.closeWindow()}>
                    Close Window
                </Button>
            </Stack>
        </Center>
    );
}