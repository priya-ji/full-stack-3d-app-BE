import { Module } from '@nestjs/common';
import { createLogger } from './logger';

@Module({
  providers: [
    {
      provide: 'LOGGER',
      useValue: createLogger('APP'),
    },
  ],
  exports: ['LOGGER'],
})
export class LoggerModule {}
