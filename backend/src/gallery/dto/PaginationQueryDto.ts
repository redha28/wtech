import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsPositive, Min } from 'class-validator';

export class PagiantionQueryDto {
  @ApiProperty({
    example: 1,
    minimum: 1,
    description: 'The page number to retrieve',
    default: 1,
  })
  @IsOptional()
  @IsPositive()
  @Min(1)
  page?: number;

  @ApiProperty({
    example: 10,
    minimum: 1,
    description: 'limit of items per page',
    default: 10,
  })
  @IsOptional()
  @IsPositive()
  @Min(1)
  limit?: number = 10;
}

export class PaginationMeta {
  @ApiProperty({})
  total: number;

  @ApiProperty({})
  page: number;

  @ApiProperty({})
  limit: number;

  @ApiProperty({})
  totalPages: number;

  @ApiProperty({})
  hasNextPage: boolean;

  @ApiProperty({})
  hasPreviousPage: boolean;
}

export class PaginationResponseDto<T> {
  @ApiProperty({})
  data: T[];
  @ApiProperty({ type: PaginationMeta })
  meta: PaginationMeta;

  @ApiProperty({ example: 'Operation successful' })
  message: string;

  constructor(
    data: T[],
    total: number,
    page: number,
    limit: number,
    message: string = 'Operation successful',
  ) {
    const totalPages = Math.ceil(total / limit);
    this.data = data;
    this.meta = {
      total,
      page,
      limit,
      totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    };
    this.message = message;
  }
}
