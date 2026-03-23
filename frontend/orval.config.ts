import { defineConfig } from 'orval';

export default defineConfig({
    memoryGameApi: {
        input: '../backend/docs/openapi.json',
        output: {
            target: 'src/api/generated.ts',
            schemas: 'src/api/model',
            client: 'react-query',
            override: {
                mutator: {
                    path: 'src/api/client.ts',
                    name: 'api',
                },
                useNamedParameters: true,
            },
        },
    },
});
