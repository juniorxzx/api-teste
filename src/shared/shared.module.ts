import { Module } from '@nestjs/common';
import { HashService } from './crypto/hash.service';

@Module({
  providers: [HashService],
  exports: [HashService],
})
export class SharedModule {}
