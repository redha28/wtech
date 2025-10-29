import { ApiProperty } from '@nestjs/swagger';

export class ApiResponseDto<T> {
  @ApiProperty({ description: 'Response data' })
  data?: T;

  @ApiProperty({ example: 'Operation successful' })
  message: string;

  @ApiProperty({ required: false, description: 'Error details if any' })
  error?: any;

  constructor(message: string, data?: T, error?: any) {
    this.message = message;
    this.data = data;
    this.error = error;
  }
}
