import { extendZodWithOpenApi } from '@asteasolutions/zod-to-openapi';
import { z } from 'zod';

extendZodWithOpenApi(z);

import './game.openapi';
import { OpenApiGeneratorV3 } from '@asteasolutions/zod-to-openapi';
import { registry } from './registry';

import { writeFileSync } from 'fs';

const generator = new OpenApiGeneratorV3(registry.definitions);

const document = generator.generateDocument({
    openapi: '3.0.0',
    info: {
        title: 'Memory Game API',
        version: '1.0.0',
    },
    tags: [
        {
            name: 'Games',
            description: 'Endpoints for managing memory games',
        },
    ],
    servers: [{ url: 'http://localhost:3000/api', description: 'Local' }],
});

writeFileSync('./docs/openapi.json', JSON.stringify(document, null, 4));
